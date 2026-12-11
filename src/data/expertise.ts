/** The four expertise topics. `html` may contain links. */
export const topics = [
  {
    "id": "high-performance-computing",
    "title": "High-Performance Computing",
    "text": "Running large simulations and data analyses on parallel clusters. We advise on which infrastructure suits your workload, help you optimize your code, and help you scale up when your research outgrows its current system.",
    "items": [
      {
        "label": "Find the right platform",
        "html": "From your own workstation and departmental systems to the TU/e <a href=\"https://docs.hpc.tue.nl/\">Umbrella HPC Cluster</a>, <a href=\"https://www.surf.nl/en/services/snellius-the-national-supercomputer\" target=\"_blank\" rel=\"noopener\">Snellius</a> at SURF, and <a href=\"https://eurohpc-ju.europa.eu/\" target=\"_blank\" rel=\"noopener\">EuroHPC</a> systems such as LUMI and Leonardo. See the <a href=\"/#find-the-right-platform\">HPC staircase</a>."
      },
      {
        "label": "Learn",
        "html": "HPC primers, massively parallel job submission and HPC efficiency sessions at our <a href=\"/hpc-school/\">HPC School</a>."
      }
    ]
  },
  {
    "id": "ai-llms",
    "title": "AI & LLMs",
    "text": "GPU computing for deep learning and large-scale model training, and large language models hosted at TU/e.",
    "items": [
      {
        "label": "Spike-1",
        "html": "NVIDIA DGX B200 platform for AI research at TU/e, with AI engineering support from our team. Companies can access AI computing power through <a href=\"https://www.supercomputingbrabant.nl\" target=\"_blank\" rel=\"noopener\">Supercomputing Brabant</a>. <a href=\"/spike-1/\">About Spike-1</a>."
      },
      {
        "label": "Sovereign LLMs",
        "html": "State-of-the-art language models hosted on Spike-1, with no external vendor in between. <a href=\"/blog/2026/spike-1-provides-sota-sovereign-llms-access-to-all-tue-researchers/\">Read the announcement</a>."
      },
      {
        "label": "Workshops",
        "html": "<a href=\"/blog/2026/workshop-towards-democratized-academic-llm-hosting/\">Towards Democratized Academic LLM Hosting</a>, <a href=\"/blog/2025/on-premises-rag-llm-hosting-with-nvidia-ai-blueprint/\">On-Premises RAG LLM Hosting</a>, <a href=\"/blog/2025/nvidias-deep-learning-workshop/\">NVIDIA's Deep Learning Workshop</a> and the <a href=\"/blog/2025/lumi-ai-workshop/\">LUMI AI Workshop</a>."
      }
    ]
  },
  {
    "id": "simulation",
    "title": "Simulation",
    "text": "Support for simulation and modelling software, from setting up your first run to scaling it up and visualizing the results.",
    "items": [
      {
        "label": "Software",
        "html": "Guides for ANSYS (Fluent, Workbench, Lumerical), COMSOL, Abaqus, STAR-CCM+, LAMMPS, CP2K and more on the Umbrella cluster. See <a href=\"https://docs.hpc.tue.nl/software/\">available software</a>."
      },
      {
        "label": "Training",
        "html": "<a href=\"/blog/2026/interested-in-cfd-with-openfoam/\">CFD with OpenFOAM</a>, <a href=\"/blog/2024/comsol-training/\">COMSOL training</a>, and scientific visualization with ParaView and Blender at our <a href=\"/hpc-school/\">HPC School</a>."
      }
    ]
  },
  {
    "id": "quantum-computing",
    "title": "Quantum Computing",
    "text": "What quantum computing is, what it is not, and how it relates to supercomputing.",
    "items": [
      {
        "label": "Eindhoven Quantum Computing Workshop",
        "html": "Part of the <a href=\"/blog/2026/autumn-hpc-school-26/\">Autumn HPC School '26</a>, with an introduction to quantum computing, quantum at SURF, quantum and CFD, hands-on sessions with Quantum Inspire and a lab tour. See <a href=\"https://quantumeindhoven.nl\" target=\"_blank\" rel=\"noopener\">quantumeindhoven.nl</a>."
      }
    ]
  }
];
