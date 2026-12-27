$(document).ready(function () {
  // add toggle functionality to abstract, award and bibtex buttons
  $("a.abstract").click(function () {
    $(this).parent().parent().find(".abstract.hidden").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.award").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.bibtex").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden").toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // note table of contents
  $(".technical-note").each(function () {
    var $note = $(this);
    var $article = $note.find(".post-content").first();
    var $toc = $note.find("#toc-sidebar");
    if (!$article.length || !$toc.length) return;

    var $headings = $article.find("h1, h2, h3").filter(function () {
      return !$(this).attr("data-toc-skip");
    });
    if ($headings.filter("h1").length === 1 && $headings.first().is("h1")) {
      $headings = $headings.slice(1);
    }

    if (!$headings.length) {
      $note.find(".note-layout").addClass("note-layout--no-toc");
      $note.find(".note-toc").remove();
      return;
    }

    var minLevel = 6;
    $headings.each(function () {
      minLevel = Math.min(minLevel, parseInt(this.tagName.charAt(1), 10));
    });

    var items = [];
    $headings.each(function () {
      var $heading = $(this);
      var id = $heading.attr("id");
      if (!id) {
        var base = $heading.text().trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-").replace(/^-+|-+$/g, "") || "section";
        id = base;
        var suffix = 1;
        while (document.getElementById(id)) {
          id = base + "-" + suffix++;
        }
        $heading.attr("id", id);
      }
      var level = parseInt(this.tagName.charAt(1), 10);
      var depth = Math.min(Math.max(level - minLevel, 0), 2);
      var $link = $("<a></a>", {
        "class": "note-toc__link note-toc__link--depth-" + depth,
        "href": "#" + id,
        "text": $heading.text(),
      });
      $toc.append($link);
      items.push({ id: id, $link: $link });
    });

    var $links = $toc.find(".note-toc__link");
    var updateToc = function () {
      var current = items[0];
      for (var i = 0; i < items.length; i++) {
        var heading = document.getElementById(items[i].id);
        if (heading && heading.getBoundingClientRect().top <= 110) {
          current = items[i];
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = items[items.length - 1];
      }
      $links.removeClass("is-active");
      if (current) current.$link.addClass("is-active");
    };

    var ticking = false;
    $(window).on("scroll.noteToc resize.noteToc", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        updateToc();
        ticking = false;
      });
    });
    updateToc();
  });

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let jupyterTheme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (jupyterTheme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });

  // trigger popovers
  $('[data-toggle="popover"]').popover({
    trigger: "hover",
  });
});
