// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-notes",
          title: "notes",
          description: "Learning notes on computational mechanics, scientific computing, and artificial",
          section: "Navigation",
          handler: () => {
            window.location.href = "/notes/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "note-notes-ai",
        title: "Artificial Intelligence",
        description: "Notes on artificial intelligence, with a focus on the logical reasoning and mathematical foundations behind the algorithms.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/ai/";
        },
      },{id: "note-notes-ai-sparse-ad",
        title: "An illustrated guide to automatic sparse differentiation",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/ai/sparse_ad/";
        },
      },{id: "note-notes-ai-unified-diffusion",
        title: "Understanding Diffusion Models: A Unified Perspective",
        description: "The goal of generative modeling is to learn to $model$ its true data distribution $p(\u0026#92;boldsymbol{x})$.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/ai/unified_diffusion/";
        },
      },{id: "note-notes-continuum-chen-01-stress",
        title: "Chapter 1 Stress analysis",
        description: "\u0026#92;left[",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/continuum/chen/01_stress/";
        },
      },{id: "note-notes-continuum-chen-02-strain",
        title: "Chapter 2 Strain analysis",
        description: "物体内物质点A的位置矢量 $\u0026#92;pmb{r}=x\u0026#92;pmb{e}\u0026#95;x+y\u0026#92;pmb{e}\u0026#95;y+z\u0026#92;pmb{e}\u0026#95;z$，外力作用下A的位置矢量变为 $\u0026#92;pmb{R}=x\u0026#39;\u0026#92;pmb{e}\u0026#95;x+y\u0026#39;\u0026#92;pmb{e}\u0026#95;y+z\u0026#39;\u0026#92;pmb{e}\u0026#95;z$",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/continuum/chen/02_strain/";
        },
      },{id: "note-notes-continuum-chen",
        title: "About this book",
        description: "@book{Chen2007,",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/continuum/chen/";
        },
      },{id: "note-notes-continuum",
        title: "Continuum Mechanics",
        description: "Notes on continuum mechanics, including vectors, tensors, stress, and strain.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/continuum/";
        },
      },{id: "note-notes-continuum-tensor-eigenchris",
        title: "Tensors for begineers",
        description: "+ **Tensor** : an object is ```invariant``` under a change of coordinates, and ...\\",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/continuum/tensor_eigenchris/";
        },
      },{id: "note-notes-continuum-tensor-holzapfel",
        title: "Chapter 1 Introduction to Vectors and Tensors",
        description: "**Kronecker delta**  $\u0026#92;,\u0026#92;delta\u0026#95;{ij} = \u0026#92;boldsymbol{e}\u0026#95;i\u0026#92;cdot\u0026#92;boldsymbol{e}\u0026#95;j$",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/continuum/tensor_holzapfel/";
        },
      },{id: "note-notes-fem-2007-jacob-fish-fish-fem-1",
        title: "Chapter 2  Direct Approach for Discrete Systems",
        description: "Step 1. Preprocessing",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2007_jacob_fish/Fish_FEM_1/";
        },
      },{id: "note-notes-fem-2007-jacob-fish-fish-fem-2",
        title: "Chapter 3 Strong and weak forms of one-dimensional problems",
        description: "**Strong form**: Governing equations along with the boundary conditions",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2007_jacob_fish/Fish_FEM_2/";
        },
      },{id: "note-notes-fem-2007-jacob-fish-fish-fem-3",
        title: "Chapter 4 Approximation of trial solutions, weight functions and Gauss quadrature for one-dimensional...",
        description: "Continuity + Completeness -----\u003e Convergence of FEM",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2007_jacob_fish/Fish_FEM_3/";
        },
      },{id: "note-notes-fem-2007-jacob-fish-fish-fem-4",
        title: "Chapter 5 Finite element formulation for one-dimensional problem",
        description: "**Discretization** : Weak form ----\u003e a finite number of discrete equations (System equations)",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2007_jacob_fish/Fish_FEM_4/";
        },
      },{id: "note-notes-fem-2007-jacob-fish-fish-fem-5",
        title: "Chapter 6 Strong and weak forms for multidimensional scalar field problems",
        description: "**Green's theorem**:",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2007_jacob_fish/Fish_FEM_5/";
        },
      },{id: "note-notes-fem-2007-jacob-fish-fish-fem-6",
        title: "Chapter 7 Approximations of trial solutions, weight functions and guass quadrature for multidimensional...",
        description: "Improve the solution of the finite element soulutions: 1) Element size $h\u0026#92;rightarrow0$ , 2) Higher order approximation polynominal",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2007_jacob_fish/Fish_FEM_6/";
        },
      },{id: "note-notes-fem-2007-jacob-fish",
        title: "About this book",
        description: "@book{fish2007first,",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2007_jacob_fish/";
        },
      },{id: "note-notes-fem-2015-kim-nlfem-kim-1-2",
        title: "Chapter 1 Preliminary Concepts",
        description: "Cartesian vectors: ~",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/NLFEM_KIM_1.2/";
        },
      },{id: "note-notes-fem-2015-kim-nlfem-kim-1-3",
        title: "Chapter 1 Preliminary Concepts",
        description: "**Surface traction** is defined as the internal force per unit area or the force intensity acting on the cut plane with normal $\u0026#92;boldsymbol{n}$ acting on a specific point $P$:",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/NLFEM_KIM_1.3/";
        },
      },{id: "note-notes-fem-2015-kim-nlfem-kim-1-4",
        title: "Chapter 1 Preliminary Concepts",
        description: "Three fundamental laws of mechanics:",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/NLFEM_KIM_1.4/";
        },
      },{id: "note-notes-fem-2015-kim-nlfem-kim-1-5",
        title: "Chapter 1 Preliminary Concepts",
        description: "Element level approximations (polynomial) of solutions",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/NLFEM_KIM_1.5/";
        },
      },{id: "note-notes-fem-2015-kim-nlfem-kim-2",
        title: "Chapter 2 Nonlinear Finite Element Analysis Procedure",
        description: "~",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/NLFEM_KIM_2/";
        },
      },{id: "note-notes-fem-2015-kim-nlfem-kim-3-2",
        title: "Chapter 3 Element Analysis for Nonlinear Elastic Systems",
        description: "The description of the mapping from initial to current configuration is given by",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/NLFEM_KIM_3.2/";
        },
      },{id: "note-notes-fem-2015-kim-nlfem-kim-3-3",
        title: "Chapter 3 Element Analysis for Nonlinear Elastic Systems",
        description: "Technical notes by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/NLFEM_KIM_3.3/";
        },
      },{id: "note-notes-fem-2015-kim-nlfem-kim-4-1-2",
        title: "Chapter 4 Element Analysis for Elastoplastic Problems",
        description: "The *hypoelasticity* constitutive relation is given in terms of the rate of stress and strain, where the **rate** means an **increment** in static analysis.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/NLFEM_KIM_4.1\u00262/";
        },
      },{id: "note-notes-fem-2015-kim-nlfem-kim-4-3",
        title: "Chapter 4 Element Analysis for Elastoplastic Problems",
        description: "The **maximum shear stress** can be defined with the three **principal stresses** $\u0026#92;sigma\u0026#95;1\u0026#92;geq\u0026#92;sigma\u0026#95;2\u0026#92;geq\u0026#92;sigma\u0026#95;3$ as follows:",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/NLFEM_KIM_4.3/";
        },
      },{id: "note-notes-fem-2015-kim",
        title: "About this book",
        description: "@book{kim2026introduction,",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2015_kim/";
        },
      },{id: "note-notes-fem-2016-bonet",
        title: "About this book",
        description: "@book{bonet2016nonlinear,",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2016_bonet/";
        },
      },{id: "note-notes-fem-2016-bonet-kinematics",
        title: "Chapter 4 Kinematics",
        description: "motion of particle $\u0026#92;rightarrow$ mapping $\u0026#92;phi$",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/2016_bonet/kinematics/";
        },
      },{id: "note-notes-fem-civil-euler-bernoulli",
        title: "Euler-Bernoulli Beam Element",
        description: "The Euler-Bernoulli beam theory states that **cross-sections remain plane and perpendicular to the neutral axis after deformation**. This implies that transverse shear deformation is zero. The theory directly describes axial deformation and bending; torsion is not part of the original kinematic hypothesis but can be superimposed independently via Saint-Venant's torsion theory. The following derivations assume **linear elasticity** and **small deformations**. Extension to large deformations will be discussed later.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/civil/euler_bernoulli/";
        },
      },{id: "note-notes-fem",
        title: "Finite Element Method",
        description: "Notes on the finite element method, covering theory, implementation, and applications, particularly in solid mechanics.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/fem/";
        },
      },{id: "note-notes-misc-cm-rxd-day-01",
        title: "理论架构",
        description: "函数逼近（全局，分段（网格，点集））",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/cm_rxd/day_01/";
        },
      },{id: "note-notes-misc-cm-rxd-day-02",
        title: "无网格方法",
        description: "Technical notes by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/cm_rxd/day_02/";
        },
      },{id: "note-notes-misc-constitutive-bai",
        title: "Tensor calculus and constitutive relations",
        description: "Similarly, we have",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/constitutive_bai/";
        },
      },{id: "note-notes-misc-elastic-surface",
        title: "Homogenization - elastic modulus at different angles",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/elastic_surface/";
        },
      },{id: "note-notes-misc-fdm",
        title: "Finite difference method",
        description: "From the Taylor series expansion, we can get",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/fdm/";
        },
      },{id: "note-notes-misc-fem-notes-01-equation",
        title: "Strong and Weak form",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/fem_notes/01.equation/";
        },
      },{id: "note-notes-misc-fem-notes-02-discretization",
        title: "Finite element discretization",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/fem_notes/02.discretization/";
        },
      },{id: "note-notes-misc-fem-notes-05-bc-neumann",
        title: "Neumann boundary conditions",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/fem_notes/05.bc_neumann/";
        },
      },{id: "note-notes-misc-fem-notes-refer",
        title: "Surface integral",
        description: "parameterized cell$\u0026#92;quad\u0026#92;leftarrow\u0026#92;quad$reference cell$\u0026#92;quad\u0026#92;leftarrow\u0026#92;quad$physical cell",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/fem_notes/refer/";
        },
      },{id: "note-notes-misc",
        title: "Miscellaneous",
        description: "Notes on differential equations, scientific computing, and numerical methods.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/";
        },
      },{id: "note-notes-misc-linear-elasticity",
        title: "Linear elasticity",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/linear_elasticity/";
        },
      },{id: "note-notes-misc-python-ode",
        title: "About this book",
        description: "@book{Sundnes2024,",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/python_ode/";
        },
      },{id: "note-notes-misc-python-ode-pyode-appendix",
        title: "Appendix",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/python_ode/pyode_appendix/";
        },
      },{id: "note-notes-misc-python-ode-pyode-ch1",
        title: "Chapter 1 Programming a Simple ODE Solver",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/python_ode/pyode_ch1/";
        },
      },{id: "note-notes-misc-python-ode-pyode-ch2",
        title: "Chapter 2 Improving the Accuracy",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/python_ode/pyode_ch2/";
        },
      },{id: "note-notes-misc-python-ode-pyode-ch3",
        title: "Chapter 3 Stable Solvers for Stiff ODE Systems",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/python_ode/pyode_ch3/";
        },
      },{id: "note-notes-misc-python-ode-pyode-ch4",
        title: "Chapter 4 Adaptive Time Step Methods",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/python_ode/pyode_ch4/";
        },
      },{id: "note-notes-misc-python-ode-pyode-ch5",
        title: "Chapter 5 Modeling Infectious Diseases",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/misc/python_ode/pyode_ch5/";
        },
      },{id: "note-notes-robots-readme",
        title: "oh-my-robots",
        description: "This repository contains my self-learning notes and code experiments for robot simulation.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/robots/README/";
        },
      },{id: "note-notes-robots-demos-two-link",
        title: "A two-link planar robot system",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/robots/demos/two_link/";
        },
      },{id: "note-notes-robots-notes-modern-robotics-readme",
        title: "Modern Robotics",
        description: "Reading notes for the Chinese paperback edition:",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/robots/notes/modern_robotics/README/";
        },
      },{id: "note-notes-robots-notes-modern-robotics-ch2-configuration-space",
        title: "Chapter 2 Configuration Space",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/robots/notes/modern_robotics/ch2-configuration-space/";
        },
      },{id: "note-notes-robots-notes-tutorial-mujoco-01-basics",
        title: "Tutorial 01 - Basics",
        description: "Jupyter notebook by Weipeng Xu.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/robots/notes/tutorial_mujoco/01-basics/";
        },
      },{id: "note-notes-robots-notes-tutorial-mujoco-readme",
        title: "MuJoCo Tutorial Notes",
        description: "Notes and notebooks from working through MuJoCo.",
        section: "Notes",
        handler: () => {
          window.location.href = "/notes/robots/notes/tutorial_mujoco/README/";
        },
      },{id: "projects-difflib",
          title: 'DiffLiB',
          description: "High-fidelity and differentiable simulation framework for lithium-ion batteries",
          section: "Projects",handler: () => {
              window.location.href = "/projects/difflib/";
            },},{id: "projects-femat",
          title: 'FEMAT',
          description: "Finite Element Analysis in MATLAB",
          section: "Projects",handler: () => {
              window.location.href = "/projects/femat/";
            },},{id: "projects-jax-fem",
          title: 'JAX-FEM',
          description: "A Differentiable Finite Element Method Library based on JAX (Collaborator)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/jax_fem/";
            },},{id: "projects-topax",
          title: 'topax',
          description: "Topology optimization with differentiable finite element analysis",
          section: "Projects",handler: () => {
              window.location.href = "/projects/topax/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%77%78%75%62%79@%63%6F%6E%6E%65%63%74.%75%73%74.%68%6B", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/xwpken", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Weipeng-Xu-4/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=wNQmcPEAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/weipeng-xu-201028403", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
