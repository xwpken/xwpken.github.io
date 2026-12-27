(function () {
  const root = document.getElementById("robot-demo");
  if (!root) return;

  const canvas = document.getElementById("robot-canvas");
  const ctx = canvas.getContext("2d");
  const speedInput = document.getElementById("robot-speed-slider");
  const speedOut = document.getElementById("robot-speed-out");
  const toggleBtn = document.getElementById("robot-toggle");
  const resetBtn = document.getElementById("robot-reset");
  const anglesOut = document.getElementById("robot-angles");

  const params = { speed: parseFloat(speedInput.value) };
  const TWO_PI = Math.PI * 2;
  const DRAW_TIME = 26; // seconds per full drawing at 1x (slower than the old 0.5x)
  const TRAVEL_TIME = 1.0; // base pen-up move time at 1x (scaled by angular distance)
  const INK = "#1f2328";
  const ACCENT = (getComputedStyle(document.documentElement)
    .getPropertyValue("--global-theme-color")
    .trim() || "#2f6fed");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------------------------
  // Planar two-link arm (fixed shoulder + upper arm + forearm + pen). The pen
  // traces the outline and internal voids of a cantilever-beam topology
  // optimization result. Each stroke uses a fixed IK elbow branch that stays
  // inside the canvas; pen-up moves interpolate the joint angles directly so
  // the elbow never snaps from one side of the shoulder to the other.
  // ---------------------------------------------------------------------------
  let cssW = 0, cssH = 0;
  let shoulder = { x: 0, y: 0 }, L1 = 0, L2 = 0;
  let cx = 0, cy = 0, boxW = 0, boxH = 0;

  let strokes = [];
  let totalLength = 0;
  let completed = [];
  let strokeIdx = 0;
  let strokeDist = 0;
  let mode = "draw"; // "draw" | "travel" | "done"
  let travelFromPose = null, travelToPose = null, travelT = 0, travelDur = 1;
  let running = !reduceMotion;
  let lastTime = 0;
  let currentIK = null;

  // ---------------------------------------------------------------------------
  // Trace geometry: silhouette + voids of a cantilever-beam topology
  // optimization result (matching the truss-like reference shape).
  // ---------------------------------------------------------------------------
  // outlines (outer silhouette + internal voids) of the cantilever-beam
  // topology optimization result, in raw beam coordinates (y up)
  const BEAM_LOOPS = [[[-129.75,64.21],[-124.4,64.5],[-119.03,64.5],[-113.66,64.5],[-108.3,64.5],[-102.93,64.5],[-97.56,64.5],[-92.2,64.5],[-86.83,64.5],[-81.46,64.5],[-76.09,64.5],[-70.73,64.5],[-65.36,64.5],[-59.99,64.5],[-54.63,64.5],[-49.26,64.5],[-43.89,64.5],[-38.52,64.5],[-33.16,64.5],[-27.79,64.5],[-22.42,64.5],[-17.06,64.5],[-11.69,64.5],[-6.32,64.5],[-0.95,64.5],[4.41,64.5],[9.78,64.5],[15.13,64.23],[20.41,63.28],[25.42,61.48],[30.51,59.83],[35.75,58.67],[40.9,57.16],[46.11,55.89],[51.25,54.46],[56.35,52.87],[61.62,51.84],[66.63,49.97],[71.33,47.38],[75.76,44.39],[80.33,41.57],[84.81,38.63],[89.29,35.68],[93.9,32.94],[98.35,29.97],[102.73,26.88],[107.39,24.22],[111.94,21.37],[116.53,18.6],[121.1,15.78],[125.84,13.31],[129.92,9.89],[131.97,5.09],[132.0,-0.28],[131.92,-5.64],[129.55,-10.31],[125.32,-13.51],[120.63,-16.09],[116.06,-18.89],[111.47,-21.67],[106.92,-24.52],[102.27,-27.19],[97.87,-30.24],[93.43,-33.23],[88.84,-36.0],[84.35,-38.94],[79.86,-41.88],[75.33,-44.73],[70.85,-47.66],[66.14,-50.23],[61.08,-51.96],[55.82,-53.02],[50.7,-54.56],[45.58,-56.05],[40.36,-57.3],[35.21,-58.81],[29.98,-59.97],[24.88,-61.62],[19.86,-63.36],[14.58,-64.32],[9.23,-64.5],[3.86,-64.5],[-1.51,-64.5],[-6.88,-64.5],[-12.24,-64.5],[-17.61,-64.5],[-22.98,-64.5],[-28.34,-64.5],[-33.71,-64.5],[-39.08,-64.5],[-44.45,-64.5],[-49.81,-64.5],[-55.18,-64.5],[-60.55,-64.5],[-65.92,-64.5],[-71.28,-64.5],[-76.65,-64.5],[-82.02,-64.5],[-87.38,-64.5],[-92.75,-64.5],[-98.12,-64.5],[-103.49,-64.5],[-108.85,-64.5],[-114.22,-64.5],[-119.59,-64.5],[-124.95,-64.5],[-130.27,-64.02],[-132.0,-59.31],[-131.96,-53.95],[-130.51,-48.88],[-125.75,-46.59],[-120.88,-44.36],[-116.0,-42.14],[-111.21,-39.73],[-106.47,-37.22],[-101.71,-34.76],[-96.92,-32.34],[-92.29,-29.64],[-87.57,-27.09],[-82.85,-24.55],[-78.14,-21.97],[-73.36,-19.54],[-68.75,-16.8],[-63.98,-14.37],[-59.33,-11.72],[-54.6,-9.2],[-49.87,-6.67],[-45.43,-3.68],[-42.18,0.28],[-45.85,4.04],[-50.36,6.93],[-55.1,9.43],[-59.8,12.02],[-64.5,14.56],[-69.24,17.06],[-73.84,19.81],[-78.63,22.23],[-83.32,24.83],[-88.05,27.37],[-92.78,29.9],[-97.43,32.57],[-102.18,35.04],[-106.97,37.47],[-111.69,40.01],[-116.52,42.34],[-121.39,44.58],[-126.28,46.76],[-130.82,49.34],[-131.99,54.5],[-131.96,59.87],[-129.75,64.21]],[[61.45,35.09],[59.98,33.75],[58.75,32.17],[57.55,30.57],[56.28,29.02],[55.0,27.5],[53.73,25.95],[52.63,24.28],[51.52,22.62],[50.31,21.03],[49.25,19.34],[48.12,17.69],[47.06,15.99],[45.7,14.53],[44.35,13.07],[43.33,11.35],[42.16,9.72],[40.9,8.17],[39.58,6.67],[38.65,4.9],[37.5,3.27],[36.34,1.66],[36.05,-0.3],[36.61,-2.19],[37.88,-3.74],[38.91,-5.45],[39.96,-7.14],[41.29,-8.63],[42.53,-10.2],[43.65,-11.86],[44.73,-13.54],[46.15,-14.94],[47.41,-16.49],[48.43,-18.21],[49.6,-19.83],[50.66,-21.52],[51.89,-23.11],[52.93,-24.81],[54.13,-26.41],[55.36,-27.98],[56.68,-29.48],[57.91,-31.06],[59.12,-32.65],[60.37,-34.21],[62.03,-35.27],[64.01,-35.27],[65.75,-34.32],[67.46,-33.29],[69.23,-32.35],[70.88,-31.23],[72.58,-30.19],[74.28,-29.13],[75.95,-28.03],[77.64,-26.96],[79.4,-26.02],[81.05,-24.88],[82.62,-23.65],[84.4,-22.73],[86.09,-21.66],[87.72,-20.51],[89.41,-19.43],[91.13,-18.41],[92.8,-17.31],[94.59,-16.44],[96.28,-15.41],[97.86,-14.19],[99.63,-13.26],[101.19,-12.03],[102.72,-10.74],[104.42,-9.68],[106.21,-8.79],[107.9,-7.74],[109.56,-6.61],[111.23,-5.51],[112.76,-4.23],[114.28,-2.93],[115.73,-1.59],[116.24,0.3],[115.38,2.07],[113.8,3.3],[112.31,4.64],[110.72,5.85],[109.06,6.96],[107.39,8.06],[105.68,9.1],[103.88,9.96],[102.25,11.11],[100.75,12.44],[99.08,13.53],[97.36,14.53],[95.81,15.8],[94.02,16.66],[92.29,17.65],[90.6,18.71],[88.89,19.76],[87.22,20.85],[85.59,22.01],[83.86,23.0],[82.13,24.0],[80.57,25.26],[78.87,26.3],[77.12,27.27],[75.45,28.38],[73.77,29.45],[72.05,30.48],[70.39,31.58],[68.69,32.63],[66.92,33.57],[65.25,34.66],[63.41,35.38],[61.45,35.09]],[[9.49,49.04],[8.31,47.42],[7.17,45.77],[6.31,43.96],[5.76,42.03],[4.7,40.33],[3.87,38.52],[2.86,36.81],[2.0,35.02],[1.35,33.12],[1.04,31.14],[1.33,29.17],[2.56,27.61],[4.05,26.26],[5.62,25.02],[7.03,23.6],[8.57,22.32],[10.15,21.07],[11.67,19.77],[13.31,18.61],[14.82,17.29],[16.46,16.14],[17.98,14.83],[19.62,13.67],[21.18,12.44],[22.56,10.98],[24.13,9.74],[25.81,8.64],[27.49,7.54],[29.27,6.62],[31.16,5.98],[33.07,6.45],[34.64,7.68],[35.82,9.29],[36.83,11.02],[38.03,12.62],[39.25,14.22],[40.59,15.71],[41.74,17.35],[42.95,18.94],[44.18,20.53],[45.32,22.18],[46.6,23.72],[47.75,25.37],[48.95,26.97],[50.0,28.67],[51.09,30.35],[52.26,31.98],[53.53,33.53],[54.67,35.17],[54.8,37.14],[53.6,38.64],[51.74,39.36],[49.86,40.06],[47.97,40.73],[46.06,41.34],[44.19,42.07],[42.24,42.48],[40.25,42.77],[38.36,43.44],[36.5,44.17],[34.52,44.5],[32.55,44.84],[30.78,45.77],[28.89,46.4],[26.91,46.71],[25.0,47.31],[23.01,47.54],[21.07,48.01],[19.25,48.85],[17.34,49.43],[15.33,49.5],[13.33,49.56],[11.33,49.73],[9.49,49.04]],[[31.39,-5.94],[29.48,-6.53],[27.69,-7.43],[26.0,-8.5],[24.32,-9.61],[22.73,-10.83],[21.34,-12.27],[19.81,-13.55],[18.16,-14.69],[16.64,-16.0],[15.0,-17.15],[13.48,-18.46],[11.86,-19.64],[10.32,-20.92],[8.76,-22.18],[7.2,-23.44],[5.78,-24.86],[4.22,-26.11],[2.73,-27.45],[1.41,-28.96],[1.04,-30.91],[1.29,-32.9],[1.93,-34.79],[2.72,-36.62],[3.8,-38.3],[4.56,-40.15],[5.67,-41.82],[6.24,-43.74],[7.07,-45.56],[8.17,-47.23],[9.35,-48.86],[11.1,-49.72],[13.1,-49.58],[15.1,-49.5],[17.11,-49.45],[19.04,-48.94],[20.86,-48.1],[22.78,-47.56],[24.77,-47.36],[26.69,-46.77],[28.66,-46.44],[30.58,-45.88],[32.34,-44.92],[34.3,-44.52],[36.28,-44.24],[38.15,-43.52],[40.03,-42.84],[42.01,-42.5],[43.98,-42.15],[45.84,-41.41],[47.75,-40.79],[49.65,-40.16],[51.52,-39.43],[53.41,-38.77],[54.74,-37.36],[54.73,-35.39],[53.68,-33.7],[52.39,-32.17],[51.24,-30.53],[50.11,-28.88],[49.09,-27.16],[47.88,-25.56],[46.75,-23.9],[45.46,-22.36],[44.31,-20.72],[43.1,-19.12],[41.87,-17.54],[40.73,-15.89],[39.4,-14.39],[38.16,-12.82],[36.97,-11.2],[35.92,-9.5],[34.8,-7.85],[33.27,-6.56],[31.39,-5.94]],[[-27.7,-8.62],[-29.46,-9.6],[-31.25,-10.55],[-33.05,-11.47],[-34.71,-12.61],[-36.52,-13.45],[-38.47,-14.0],[-40.34,-14.76],[-42.03,-15.85],[-43.89,-16.63],[-45.71,-17.49],[-47.52,-18.38],[-49.36,-19.2],[-51.1,-20.21],[-52.77,-21.36],[-54.51,-22.37],[-56.31,-23.3],[-58.13,-24.16],[-59.85,-25.22],[-61.6,-26.24],[-63.45,-27.04],[-65.2,-28.04],[-67.03,-28.91],[-68.74,-29.97],[-70.56,-30.86],[-72.21,-32.01],[-73.99,-32.96],[-75.88,-33.69],[-77.58,-34.76],[-79.34,-35.73],[-81.1,-36.73],[-82.87,-37.69],[-84.68,-38.6],[-86.42,-39.61],[-88.12,-40.71],[-89.95,-41.56],[-91.77,-42.41],[-93.48,-43.49],[-95.08,-44.71],[-96.05,-46.38],[-94.57,-47.35],[-92.59,-47.02],[-90.63,-46.57],[-88.61,-46.5],[-86.59,-46.49],[-84.58,-46.35],[-82.61,-45.89],[-80.66,-45.39],[-78.73,-44.76],[-76.73,-44.51],[-74.72,-44.46],[-72.75,-44.05],[-70.87,-43.31],[-68.93,-42.75],[-66.93,-42.49],[-64.95,-42.12],[-63.06,-41.4],[-61.1,-40.93],[-59.13,-40.51],[-57.22,-39.85],[-55.32,-39.18],[-53.34,-38.77],[-51.41,-38.19],[-49.5,-37.55],[-47.51,-37.18],[-45.54,-36.74],[-43.69,-35.93],[-41.73,-35.52],[-39.73,-35.24],[-37.84,-34.52],[-35.95,-33.83],[-33.96,-33.48],[-32.01,-33.0],[-30.05,-32.52],[-28.07,-32.15],[-26.27,-31.25],[-24.38,-30.58],[-22.36,-30.43],[-20.42,-29.92],[-18.58,-29.08],[-16.65,-28.5],[-14.74,-27.86],[-12.98,-26.91],[-12.29,-25.1],[-13.02,-23.24],[-14.11,-21.55],[-15.06,-19.77],[-16.32,-18.2],[-17.56,-16.61],[-18.88,-15.08],[-20.04,-13.43],[-21.2,-11.78],[-22.46,-10.21],[-23.9,-8.8],[-25.77,-8.12],[-27.7,-8.62]],[[-95.61,47.16],[-95.73,45.41],[-94.24,44.07],[-92.62,42.87],[-90.83,41.93],[-88.97,41.15],[-87.22,40.15],[-85.52,39.05],[-83.73,38.12],[-81.93,37.2],[-80.18,36.19],[-78.39,35.27],[-76.73,34.12],[-74.88,33.32],[-73.04,32.49],[-71.35,31.4],[-69.6,30.41],[-67.85,29.4],[-66.07,28.45],[-64.29,27.5],[-62.48,26.61],[-60.67,25.72],[-58.95,24.66],[-57.19,23.67],[-55.35,22.85],[-53.61,21.82],[-51.88,20.78],[-50.21,19.64],[-48.41,18.74],[-46.55,17.96],[-44.78,16.98],[-42.89,16.28],[-41.15,15.26],[-39.36,14.34],[-37.45,13.68],[-35.51,13.13],[-33.86,11.98],[-32.1,10.99],[-30.32,10.03],[-28.52,9.12],[-26.72,8.22],[-24.73,8.33],[-23.11,9.5],[-21.81,11.04],[-20.55,12.63],[-19.47,14.33],[-18.17,15.87],[-16.92,17.46],[-15.57,18.96],[-14.58,20.71],[-13.54,22.44],[-12.52,24.18],[-12.39,26.15],[-13.86,27.48],[-15.72,28.25],[-17.68,28.75],[-19.55,29.52],[-21.42,30.27],[-23.42,30.5],[-25.41,30.83],[-27.2,31.76],[-29.1,32.4],[-31.09,32.71],[-33.02,33.32],[-35.01,33.61],[-36.95,34.18],[-38.83,34.91],[-40.77,35.44],[-42.78,35.65],[-44.65,36.39],[-46.57,37.0],[-48.55,37.37],[-50.52,37.82],[-52.41,38.53],[-54.38,38.98],[-56.33,39.49],[-58.21,40.24],[-60.16,40.75],[-62.14,41.14],[-64.06,41.78],[-65.98,42.38],[-67.99,42.59],[-69.96,43.01],[-71.86,43.69],[-73.76,44.35],[-75.78,44.5],[-77.79,44.59],[-79.74,45.09],[-81.68,45.65],[-83.64,46.16],[-85.63,46.46],[-87.65,46.5],[-89.67,46.51],[-91.67,46.74],[-93.62,47.29],[-95.61,47.16]],[[-3.59,21.2],[-5.11,19.88],[-6.54,18.46],[-7.96,17.04],[-9.31,15.55],[-10.53,13.95],[-11.82,12.43],[-12.78,10.65],[-13.95,9.03],[-15.12,7.39],[-16.38,5.82],[-17.46,4.12],[-18.49,2.4],[-19.22,0.53],[-18.96,-1.43],[-18.0,-3.2],[-16.98,-4.94],[-15.77,-6.54],[-14.6,-8.17],[-13.36,-9.76],[-12.33,-11.48],[-11.28,-13.19],[-9.96,-14.7],[-8.7,-16.27],[-7.29,-17.71],[-5.87,-19.13],[-4.42,-20.53],[-2.73,-21.58],[-0.76,-21.48],[0.88,-20.34],[2.45,-19.08],[4.18,-18.06],[5.81,-16.87],[7.36,-15.6],[8.87,-14.26],[10.56,-13.17],[12.11,-11.89],[13.62,-10.57],[15.21,-9.34],[16.8,-8.1],[18.38,-6.85],[19.93,-5.57],[21.41,-4.22],[22.9,-2.87],[24.3,-1.43],[24.72,0.47],[23.7,2.15],[22.21,3.51],[20.69,4.82],[19.24,6.21],[17.63,7.42],[16.06,8.68],[14.47,9.91],[12.9,11.17],[11.41,12.52],[9.74,13.65],[8.15,14.87],[6.65,16.22],[5.05,17.44],[3.38,18.55],[1.68,19.63],[0.17,20.96],[-1.67,21.69],[-3.59,21.2]],[[-8.61,-33.86],[-10.49,-34.61],[-12.4,-35.27],[-14.4,-35.5],[-16.41,-35.69],[-18.31,-36.38],[-20.25,-36.94],[-22.23,-37.34],[-24.17,-37.9],[-26.05,-38.64],[-28.02,-39.09],[-30.0,-39.52],[-31.92,-40.15],[-33.86,-40.7],[-35.81,-41.22],[-37.77,-41.74],[-39.69,-42.35],[-41.68,-42.74],[-43.58,-43.42],[-45.46,-44.16],[-47.45,-44.5],[-49.44,-44.8],[-51.35,-45.46],[-53.26,-46.11],[-55.19,-46.71],[-57.11,-47.33],[-59.12,-47.55],[-61.0,-48.2],[-62.54,-49.5],[-62.28,-51.02],[-60.31,-51.45],[-58.29,-51.5],[-56.27,-51.5],[-54.25,-51.5],[-52.23,-51.5],[-50.21,-51.5],[-48.18,-51.5],[-46.16,-51.5],[-44.14,-51.5],[-42.12,-51.5],[-40.1,-51.5],[-38.08,-51.5],[-36.05,-51.5],[-34.03,-51.5],[-32.01,-51.5],[-29.99,-51.5],[-27.97,-51.5],[-25.95,-51.5],[-23.92,-51.5],[-21.9,-51.5],[-19.88,-51.5],[-17.86,-51.5],[-15.84,-51.5],[-13.82,-51.5],[-11.79,-51.5],[-9.77,-51.5],[-7.75,-51.5],[-5.73,-51.5],[-3.71,-51.5],[-1.69,-51.49],[0.32,-51.28],[1.88,-50.08],[2.21,-48.12],[1.94,-46.12],[1.32,-44.21],[0.44,-42.39],[-0.43,-40.57],[-1.12,-38.67],[-2.08,-36.9],[-3.19,-35.21],[-4.64,-33.85],[-6.62,-33.54],[-8.61,-33.86]],[[-61.72,51.21],[-62.99,49.88],[-61.48,48.55],[-59.7,47.65],[-57.69,47.44],[-55.75,46.9],[-53.82,46.3],[-51.92,45.62],[-50.0,45.0],[-48.04,44.54],[-46.03,44.31],[-44.13,43.63],[-42.24,42.92],[-40.28,42.46],[-38.33,41.94],[-36.39,41.36],[-34.43,40.84],[-32.48,40.33],[-30.57,39.68],[-28.6,39.21],[-26.62,38.8],[-24.72,38.12],[-22.81,37.48],[-20.83,37.06],[-18.87,36.58],[-16.98,35.86],[-14.99,35.52],[-12.98,35.38],[-11.04,34.82],[-9.16,34.09],[-7.22,33.56],[-5.21,33.67],[-3.54,34.74],[-2.42,36.42],[-1.32,38.11],[-0.68,40.02],[0.17,41.86],[1.07,43.67],[1.82,45.54],[2.14,47.54],[2.11,49.53],[0.86,51.06],[-1.09,51.48],[-3.12,51.5],[-5.14,51.5],[-7.16,51.5],[-9.18,51.5],[-11.2,51.5],[-13.22,51.5],[-15.25,51.5],[-17.27,51.5],[-19.29,51.5],[-21.31,51.5],[-23.33,51.5],[-25.35,51.5],[-27.38,51.5],[-29.4,51.5],[-31.42,51.5],[-33.44,51.5],[-35.46,51.5],[-37.48,51.5],[-39.51,51.5],[-41.53,51.5],[-43.55,51.5],[-45.57,51.5],[-47.59,51.5],[-49.61,51.5],[-51.64,51.5],[-53.66,51.5],[-55.68,51.5],[-57.7,51.5],[-59.72,51.48],[-61.72,51.21]]];

  function makeBeamRawStrokes() {
    return BEAM_LOOPS.map(function (stroke) {
      return stroke.map(function (p) { return { x: p[0], y: p[1] }; });
    });
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const changed = Math.abs(w - cssW) > 0.5 || Math.abs(h - cssH) > 0.5;
    cssW = w;
    cssH = h;
    shoulder = { x: cssW * 0.5, y: cssH - 26 };
    // original tuned link length: long enough for the beam, short enough to stay in view
    L1 = L2 = Math.min((cssH - 40) * 0.62, cssW * 0.32);

    // beam workspace: wide and flat, sitting comfortably above the shoulder
    cx = cssW * 0.5;
    cy = cssH * 0.47;
    boxW = Math.min(cssW * 0.54, 360);
    boxH = boxW / 2.047;

    // shrink slightly if the far corner would straighten the arm too much
    const reach = (L1 + L2) * 0.9;
    const halfW = boxW / 2;
    const dy = Math.abs(shoulder.y - (cy - boxH / 2));
    const cornerDist = Math.hypot(halfW, dy);
    if (cornerDist > reach) {
      const factor = Math.max(0.45, reach / cornerDist);
      boxW *= factor;
      boxH *= factor;
    }
    if (changed) rebuild();
  }

  // raw beam coords (y up) -> screen pixels (y down), fitted to the workspace
  function fitStrokes(rawStrokes) {
    const rawW = 264;
    const rawH = 129;
    const s = Math.min(boxW / rawW, boxH / rawH);
    const ox = cx;
    const oy = cy;
    return rawStrokes.map(function (stroke) {
      return stroke.map(function (p) {
        return { x: ox + p.x * s, y: oy - p.y * s };
      });
    });
  }

  function elbowInside(e) {
    return e.x >= 2 && e.x <= cssW - 2 && e.y >= 2 && e.y <= cssH - 4;
  }

  function runLengths(valid) {
    const n = valid.length;
    const runs = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
      let len = 0;
      while (len < n && valid[(i + len) % n]) len++;
      runs[i] = len;
    }
    return runs;
  }

  // Pick one fixed IK branch per stroke run so the elbow stays in the canvas.
  // Closed loops that cannot use a single branch (the outer silhouette) are
  // split into two arcs that meet at a point; the pen-up transition between
  // them interpolates the joint angles smoothly.
  function branchPlanForLoop(pts) {
    const n = pts.length;
    const valid = [new Array(n), new Array(n)];
    const elbows = [new Array(n), new Array(n)];
    for (let b = 0; b < 2; b++) {
      for (let i = 0; i < n; i++) {
        const ik = solveIK(pts[i], b);
        elbows[b][i] = ik.elbow;
        valid[b][i] = elbowInside(ik.elbow);
      }
    }

    const full = [];
    for (let b = 0; b < 2; b++) {
      if (valid[b].every(Boolean)) full.push(b);
    }
    if (full.length) {
      let bestBranch = full[0];
      let bestCost = Infinity;
      for (let k = 0; k < full.length; k++) {
        const b = full[k];
        let cost = 0;
        for (let i = 1; i < n; i++) {
          cost += Math.hypot(
            elbows[b][i].x - elbows[b][i - 1].x,
            elbows[b][i].y - elbows[b][i - 1].y
          );
        }
        if (cost < bestCost) { bestCost = cost; bestBranch = b; }
      }
      return [{ points: pts, branch: bestBranch }];
    }

    const runs = [runLengths(valid[0]), runLengths(valid[1])];
    let best = null;
    for (let mid = 0; mid < n; mid++) {
      for (let start = 0; start < n; start++) {
        if (start === mid) continue;
        const len1 = ((mid - start + n) % n) + 1;
        const len2 = ((start - mid + n) % n) + 1;
        for (let b1 = 0; b1 < 2; b1++) {
          if (runs[b1][start] < len1) continue;
          for (let b2 = 0; b2 < 2; b2++) {
            if (runs[b2][mid] < len2) continue;
            const sep = Math.hypot(
              elbows[b1][mid].x - elbows[b2][mid].x,
              elbows[b1][mid].y - elbows[b2][mid].y
            );
            if (!best || sep < best.sep) {
              best = { start: start, mid: mid, b1: b1, b2: b2, len1: len1, len2: len2, sep: sep };
            }
          }
        }
      }
    }
    if (best) {
      const arc1 = [];
      const arc2 = [];
      for (let k = 0; k < best.len1; k++) arc1.push(pts[(best.start + k) % n]);
      for (let k = 0; k < best.len2; k++) arc2.push(pts[(best.mid + k) % n]);
      return [
        { points: arc1, branch: best.b1 },
        { points: arc2, branch: best.b2 },
      ];
    }

    // Extremely small canvas fallback: keep the branch that strays least.
    let fallback = 0;
    let bad = Infinity;
    for (let b = 0; b < 2; b++) {
      let count = 0;
      for (let i = 0; i < n; i++) if (!valid[b][i]) count++;
      if (count < bad) { bad = count; fallback = b; }
    }
    return [{ points: pts, branch: fallback }];
  }

  function prepareStrokes(fittedLoops) {
    strokes = [];
    totalLength = 0;
    fittedLoops.forEach(function (pts) {
      if (!pts || pts.length < 2) return;
      const plans = branchPlanForLoop(pts);
      plans.forEach(function (plan) {
        const spts = plan.points;
        if (!spts || spts.length < 2) return;
        const cum = [0];
        for (let i = 1; i < spts.length; i++) {
          cum.push(cum[i - 1] + Math.hypot(spts[i].x - spts[i - 1].x, spts[i].y - spts[i - 1].y));
        }
        const len = cum[cum.length - 1];
        if (len < 0.5) return;
        strokes.push({ points: spts, cum: cum, length: len, branch: plan.branch });
        totalLength += len;
      });
    });
  }

  function pointAtDistance(stroke, d) {
    const cum = stroke.cum;
    if (d <= 0) return stroke.points[0];
    if (d >= stroke.length) return stroke.points[stroke.points.length - 1];
    let lo = 0, hi = cum.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] <= d) lo = mid;
      else hi = mid;
    }
    const seg = cum[hi] - cum[lo] || 1;
    const f = (d - cum[lo]) / seg;
    const a = stroke.points[lo];
    const b = stroke.points[hi];
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
  }

  function rebuild() {
    completed = [];
    strokeIdx = 0;
    strokeDist = 0;
    travelT = 0;
    travelFromPose = null;
    travelToPose = null;
    prepareStrokes(fitStrokes(makeBeamRawStrokes()));
    if (reduceMotion) {
      strokes.forEach(function (s) { completed.push(s.points); });
      const last = strokes[strokes.length - 1];
      currentIK = last
        ? solveIK(last.points[last.points.length - 1], last.branch)
        : solveIK({ x: cx, y: cy }, 0);
      mode = "done";
      return;
    }
    if (!strokes.length) {
      currentIK = solveIK({ x: cx, y: cy }, 0);
      mode = "done";
      return;
    }
    mode = "draw";
    currentIK = solveIK(strokes[0].points[0], strokes[0].branch);
  }

  // Analytic 2-link IK. branch = 0 keeps the elbow on the +theta2 side,
  // branch = 1 mirrors it across the shoulder-to-tip line.
  function solveIK(target, branch) {
    const dx = target.x - shoulder.x;
    const dy = target.y - shoulder.y;
    const rawDist = Math.hypot(dx, dy) || 1e-3;
    let r = Math.min(rawDist, L1 + L2 - 0.5);
    if (r < 1e-3) r = 1e-3;
    const ux = dx / rawDist;
    const uy = dy / rawDist;
    const tx = shoulder.x + ux * r;
    const ty = shoulder.y + uy * r;

    let cos2 = (r * r - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    cos2 = Math.max(-1, Math.min(1, cos2));
    const base = Math.atan2(ty - shoulder.y, tx - shoulder.x);
    const elbowAngle = Math.acos(cos2);
    const theta2 = (branch === 0 ? 1 : -1) * elbowAngle;
    const theta1 = base - Math.atan2(L2 * Math.sin(theta2), L1 + L2 * Math.cos(theta2));
    const elbow = {
      x: shoulder.x + L1 * Math.cos(theta1),
      y: shoulder.y + L1 * Math.sin(theta1),
    };
    const tip = {
      x: elbow.x + L2 * Math.cos(theta1 + theta2),
      y: elbow.y + L2 * Math.sin(theta1 + theta2),
    };
    return { theta1: theta1, theta2: theta2, elbow: elbow, tip: tip };
  }

  function poseFromAngles(theta1, theta2) {
    const elbow = {
      x: shoulder.x + L1 * Math.cos(theta1),
      y: shoulder.y + L1 * Math.sin(theta1),
    };
    const tip = {
      x: elbow.x + L2 * Math.cos(theta1 + theta2),
      y: elbow.y + L2 * Math.sin(theta1 + theta2),
    };
    return { theta1: theta1, theta2: theta2, elbow: elbow, tip: tip };
  }

  function angleDiff(from, to) {
    let d = to - from;
    while (d > Math.PI) d -= TWO_PI;
    while (d < -Math.PI) d += TWO_PI;
    return d;
  }

  function travelDuration(from, to) {
    const d = Math.max(
      Math.abs(angleDiff(from.theta1, to.theta1)),
      Math.abs(angleDiff(from.theta2, to.theta2))
    );
    return Math.min(1.5, 0.45 * TRAVEL_TIME + d * 0.45);
  }

  function setDrawPose(stroke, d) {
    currentIK = solveIK(pointAtDistance(stroke, d), stroke.branch);
  }

  function updateAngles(ik) {
    const d1 = (ik.theta1 * 180) / Math.PI;
    const d2 = (ik.theta2 * 180) / Math.PI;
    anglesOut.textContent = "θ₁ " + d1.toFixed(0) + "° · θ₂ " + d2.toFixed(0) + "°";
  }

  function advance(dt) {
    if (!strokes.length) { mode = "done"; running = false; toggleBtn.textContent = "Replay"; return; }
    if (mode === "done") return;
    if (mode === "travel") {
      travelT += dt;
      const rawF = Math.min(1, travelT / (travelDur / Math.max(0.1, params.speed)));
      // ease in/out so the pen-up move feels natural
      const f = rawF * rawF * (3 - 2 * rawF);
      const d1 = angleDiff(travelFromPose.theta1, travelToPose.theta1);
      const d2 = angleDiff(travelFromPose.theta2, travelToPose.theta2);
      currentIK = poseFromAngles(
        travelFromPose.theta1 + d1 * f,
        travelFromPose.theta2 + d2 * f
      );
      if (rawF >= 1) {
        currentIK = travelToPose;
        mode = "draw";
        strokeDist = 0;
      }
      return;
    }

    const speed = (totalLength / DRAW_TIME) * params.speed;
    let remain = speed * dt;
    let guard = 0;
    while (remain > 0 && guard++ < 50) {
      const stroke = strokes[strokeIdx];
      const left = stroke.length - strokeDist;
      if (remain < left) {
        strokeDist += remain;
        remain = 0;
        setDrawPose(stroke, strokeDist);
      } else {
        remain -= left;
        completed.push(stroke.points);
        strokeDist = stroke.length;
        setDrawPose(stroke, strokeDist);
        if (strokeIdx >= strokes.length - 1) {
          mode = "done";
          running = false;
          toggleBtn.textContent = "Replay";
          return;
        }
        const endPose = currentIK;
        const next = strokes[strokeIdx + 1];
        const nextPose = solveIK(next.points[0], next.branch);
        const dTheta = Math.max(
          Math.abs(angleDiff(endPose.theta1, nextPose.theta1)),
          Math.abs(angleDiff(endPose.theta2, nextPose.theta2))
        );
        strokeIdx += 1;
        strokeDist = 0;
        if (dTheta < 0.002) {
          currentIK = nextPose;
          continue;
        }
        mode = "travel";
        travelFromPose = endPose;
        travelToPose = nextPose;
        travelT = 0;
        travelDur = travelDuration(endPose, nextPose);
        currentIK = endPose;
        return;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Plain pen sketch: white canvas, ink outlines, blue pen stroke, no frame.
  // ---------------------------------------------------------------------------
  function drawPedestal() {
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(shoulder.x, shoulder.y + 6);
    ctx.lineTo(shoulder.x, cssH - 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(shoulder.x - 16, cssH - 10);
    ctx.lineTo(shoulder.x + 16, cssH - 10);
    ctx.stroke();
    ctx.restore();
  }

  function tracePolyline(pts) {
    if (!pts || pts.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
  }

  function drawTrace() {
    ctx.save();
    ctx.strokeStyle = ACCENT;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let i = 0; i < completed.length; i++) tracePolyline(completed[i]);

    if (mode === "draw" && strokes[strokeIdx] && strokeDist > 0) {
      const stroke = strokes[strokeIdx];
      const cum = stroke.cum;
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        if (cum[i] <= strokeDist) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
        } else {
          const p = pointAtDistance(stroke, strokeDist);
          ctx.lineTo(p.x, p.y);
          break;
        }
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawLimb(a, b) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8.2;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.restore();
  }

  function drawArm(ik) {
    drawPedestal();
    drawLimb(shoulder, ik.elbow);
    drawLimb(ik.elbow, ik.tip);

    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ik.elbow.x, ik.elbow.y, 5.2, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(shoulder.x, shoulder.y, 10, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(shoulder.x, shoulder.y, 3.2, 0, TWO_PI);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(ik.tip.x, ik.tip.y, 4.6, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = ACCENT;
    ctx.beginPath();
    ctx.arc(ik.tip.x, ik.tip.y, 2.1, 0, TWO_PI);
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    resize();
    ctx.clearRect(0, 0, cssW, cssH);
    drawTrace();
    const ik = currentIK || solveIK({ x: cx, y: cy }, 0);
    updateAngles(ik);
    drawArm(ik);
  }

  function frame(now) {
    if (!lastTime) lastTime = now;
    let elapsed = (now - lastTime) / 1000;
    lastTime = now;
    if (elapsed > 0.06) elapsed = 0.06;
    if (running) advance(elapsed);
    draw();
    window.requestAnimationFrame(frame);
  }

  speedInput.addEventListener("input", function () {
    params.speed = parseFloat(speedInput.value);
    speedOut.textContent = params.speed.toFixed(1) + "×";
  });
  toggleBtn.addEventListener("click", function () {
    if (mode === "done") {
      if (reduceMotion) return;
      rebuild();
      running = true;
      toggleBtn.textContent = "Pause";
      lastTime = 0;
      draw();
      return;
    }
    running = !running;
    toggleBtn.textContent = running ? "Pause" : "Play";
    lastTime = 0;
  });

  resetBtn.addEventListener("click", function () {
    if (reduceMotion) return;
    rebuild();
    running = true;
    toggleBtn.textContent = "Pause";
    lastTime = 0;
    draw();
  });

  toggleBtn.textContent = running ? "Pause" : "Play";
  resize();
  rebuild();
  window.addEventListener("resize", function () { resize(); draw(); });
  draw();
  window.requestAnimationFrame(frame);
})();
