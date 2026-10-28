/**
 * Single source of truth for portal facts. Every number here comes from the existing
 * documentation (Umbrella specifications, Spike-1 page, docs.spike.tue.nl); edit here, not in pages.
 */
import authors from './generated/authors.json';
import team from './generated/team.json';
import media from './generated/media.json';
import keynotes from './generated/keynotes.json';

export { authors, team, media, keynotes };

export const nav = [
  { label: 'Platforms', href: '/platforms/' },
  { label: 'Expertise', href: '/expertise/' },
  { label: 'Training', href: '/training/' },
  { label: 'News', href: '/news/' },
  { label: 'About', href: '/about/' },
  { label: 'Docs', href: '/docs/' },
] as const;

/** Hardware showcase (bento grid). `span` controls the grid size of each tile. */
export const hardware = [
  {
    id: 'gpu', span: 'lg', platform: 'Spike-1', kicker: 'GPU compute', value: '32', unit: '× NVIDIA B200',
    detail: '4 NVIDIA DGX B200 systems, 8 Blackwell GPUs each, with native FP4/FP8 for training and inference.',
    spark: [12, 18, 22, 30, 28, 36, 42, 40, 48, 56],
  },
  {
    id: 'hbm', span: 'sm', platform: 'Spike-1', kicker: 'GPU memory', value: '192', unit: 'GB HBM3e per GPU',
    detail: 'Large models fit on fewer GPUs: over 6 TB of HBM3e across the system.',
  },
  {
    id: 'fabric', span: 'sm', platform: 'Spike-1', kicker: 'Interconnect', value: 'NVLink', unit: '+ InfiniBand',
    detail: 'NVLink mesh inside each node, InfiniBand between nodes for multi-node training.',
  },
  {
    id: 'storage', span: 'md', platform: 'Spike-1', kicker: 'Parallel storage', value: '250', unit: 'TB DDN',
    detail: 'High-performance DDN project space mounted at /data, with S3 sync for data transfer.',
    spark: [30, 32, 31, 35, 40, 38, 44, 47, 46, 50],
  },
  {
    id: 'cpu', span: 'md', platform: 'Umbrella', kicker: 'Generic CPU queue', value: '1,056', unit: 'threads · 6 TB RAM',
    detail: 'tue.default.q: AMD EPYC nodes open to everyone with a TU/e account, scheduled by Slurm.',
    spark: [20, 26, 24, 33, 30, 38, 36, 41, 39, 45],
  },
  {
    id: 'scratch', span: 'sm', platform: 'Umbrella', kicker: 'Scratch', value: '8', unit: 'TiB per user',
    detail: 'Fast shared scratch (/scratch-shared), files older than 14 days are removed. 200 GiB home.',
  },
  {
    id: 'site', span: 'sm', platform: 'Spike-1', kicker: 'Sustainability', value: 'Kajaani', unit: 'Finland',
    detail: 'Spike-1 runs in an energy-efficient data center in Finland, away from the congested Dutch grid.',
  },
] as const;

export const platforms = [
  {
    id: 'umbrella', name: 'Umbrella HPC Cluster', tag: 'TU/e', href: '/docs/umbrella/',
    summary: 'The TU/e HPC cluster, built from departmental CPU and GPU resources and managed by the Supercomputing Center Infra Team.',
    who: 'TU/e employees and students with a TU/e account. Generic nodes are open to everyone at TU/e; departmental partitions to their own groups.',
    best: 'Batch jobs with Slurm, simulations, data analysis and interactive work through Open OnDemand.',
    access: { label: 'Request an account', href: '/docs/umbrella/steps/request/' },
  },
  {
    id: 'spike-1', name: 'Spike-1', tag: 'TU/e', href: '/platforms/spike-1/',
    summary: 'NVIDIA DGX B200 platform for AI research: 32 B200 GPUs, 250 TB DDN storage, Run:ai scheduling and hosted LLMs.',
    who: 'TU/e researchers and students in the associated departments.',
    best: 'Large-scale and distributed training, workloads that need a lot of GPU memory, container-based AI workflows.',
    access: { label: 'Application and intake', href: '/platforms/spike-1/' },
  },
  {
    id: 'snellius', name: 'Snellius', tag: 'National', href: 'https://www.surf.nl/en/services/snellius-the-national-supercomputer',
    summary: 'The Dutch national supercomputer, hosted by SURF.',
    who: 'Researchers at Dutch institutions.',
    best: 'Workloads that outgrow TU/e systems.',
    access: { label: 'Through SURF — we help you apply', href: '/about/#contact' },
  },
  {
    id: 'eurohpc', name: 'EuroHPC', tag: 'European', href: 'https://eurohpc-ju.europa.eu/',
    summary: 'Pan-European supercomputers such as LUMI and Leonardo.',
    who: 'Researchers and organisations in Europe.',
    best: 'The largest simulations and AI workloads.',
    access: { label: 'EuroHPC access calls — we help you apply', href: '/about/#contact' },
  },
] as const;

export const expertise = [
  {
    id: 'hpc', title: 'High-Performance Computing', icon: 'server',
    text: 'Running large simulations and data analyses on parallel clusters. We advise on which infrastructure suits your workload, help you optimize your code, and help you scale up when your research outgrows its current system.',
    points: ['From workstation to Umbrella, Snellius and EuroHPC', 'HPC primers, parallel job submission and efficiency training'],
  },
  {
    id: 'ai', title: 'AI & LLMs', icon: 'brain',
    text: 'GPU computing for deep learning and large-scale model training, and sovereign large language models hosted at TU/e on Spike-1 — no external vendor in between.',
    points: ['Spike-1: NVIDIA DGX B200 with AI engineering support', 'Workshops on LLM hosting, RAG and deep learning'],
  },
  {
    id: 'simulation', title: 'Simulation', icon: 'cube',
    text: 'Support for simulation and modelling software — ANSYS, COMSOL, Abaqus, STAR-CCM+, LAMMPS, CP2K, OpenFOAM — from your first run to scaling up and visualizing the results.',
    points: ['How-to guides for the Umbrella cluster', 'CFD with OpenFOAM, COMSOL and visualization training'],
  },
  {
    id: 'quantum', title: 'Quantum Computing', icon: 'atom',
    text: 'What quantum computing is, what it is not, and how it relates to supercomputing — with hands-on sessions on Quantum Inspire at the Eindhoven Quantum Computing Workshop.',
    points: ['Quantum 101, Quantum @ SURF, Quantum & CFD', 'Hands-on with Quantum Inspire'],
  },
] as const;

/** Role-based pathways shown under the hero. */
export const pathways = [
  {
    id: 'researchers', title: 'For academic researchers', icon: 'flask',
    text: 'Find the right platform, get access, and get help optimizing and scaling your work.',
    links: [
      { label: 'Compare platforms', href: '/platforms/' },
      { label: 'Get an Umbrella account', href: '/docs/umbrella/steps/request/' },
      { label: 'Apply for Spike-1', href: '/platforms/spike-1/' },
    ],
  },
  {
    id: 'industry', title: 'For industry & SMEs', icon: 'building',
    text: 'Consultancy, assignments for companies and external research institutions, and training for professionals.',
    links: [
      { label: 'Work with us', href: '/pathways/industry/' },
      { label: 'Contact the team', href: '/about/#contact' },
    ],
  },
  {
    id: 'students', title: 'For students', icon: 'school',
    text: 'HPC Schools and workshops, compute for your thesis on Umbrella, and step-by-step getting-started guides.',
    links: [
      { label: 'HPC School', href: '/training/' },
      { label: 'Getting started', href: '/docs/umbrella/steps/request/' },
    ],
  },
] as const;

/** Interactive system architecture (nodes + edges) for the platforms page. */
export const architecture = {
  nodes: [
    { id: 'user', x: 60, y: 200, label: 'Researcher', group: 'entry',
      specs: [['Account', 'TU/e account (Umbrella) or TU/e SSO (Spike-1)'], ['Network', 'TU/e network or VPN (eduVPN)']] },
    { id: 'ood', x: 250, y: 120, label: 'Open OnDemand', group: 'umbrella',
      specs: [['URL', 'hpc.tue.nl'], ['Offers', 'Files, jobs, terminal, Jupyter, MATLAB, ParaView in the browser']] },
    { id: 'login', x: 250, y: 220, label: 'Login nodes', group: 'umbrella',
      specs: [['Nodes', 'tue-login001, tue-login002'], ['Total', '96 threads, 256 GB RAM'], ['Access', 'SSH or Open OnDemand']] },
    { id: 'slurm', x: 450, y: 170, label: 'Slurm scheduler', group: 'umbrella',
      specs: [['Workload manager', 'Slurm'], ['Software', 'Lmod + EasyBuild modules, EESSI'], ['OS', 'Rocky Linux 8 (TrinityX)']] },
    { id: 'cpu', x: 650, y: 100, label: 'CPU partitions', group: 'umbrella',
      specs: [['tue.default.q', '1,056 threads · 6,016 GB'], ['Processors', 'AMD EPYC 7513 / 9654P / 9755'], ['Departmental', 'Partitions for 9 departments and groups']] },
    { id: 'gpu', x: 650, y: 200, label: 'GPU partitions', group: 'umbrella',
      specs: [['tue.gpu.q', '256 threads · 1,024 GB'], ['GPUs', 'NVIDIA A30 (MIG) and L4']] },
    { id: 'fs', x: 850, y: 150, label: 'File systems', group: 'umbrella',
      specs: [['Home', '200 GiB, no backup'], ['Scratch-shared', '8 TiB, 14-day expiry'], ['Scratch-node', '$TMPDIR, very fast, node-local']] },
    { id: 'runai', x: 450, y: 330, label: 'Run:ai', group: 'spike',
      specs: [['Scheduling', 'Fair-share GPU scheduling of containers'], ['Containers', 'Images built with Podman, stored in Harbor']] },
    { id: 'dgx', x: 650, y: 330, label: 'DGX B200 nodes', group: 'spike',
      specs: [['Systems', '4 × NVIDIA DGX B200'], ['GPUs', '32 × B200, 192 GB HBM3e each'], ['Fabric', 'NVLink + InfiniBand'], ['Software', 'NVIDIA AI Enterprise']] },
    { id: 'ddn', x: 850, y: 330, label: 'DDN storage', group: 'spike',
      specs: [['Capacity', '250 TB'], ['Mount', '/data'], ['Transfer', 'S3 sync, rsync']] },
  ],
  edges: [
    ['user', 'ood'], ['user', 'login'], ['ood', 'slurm'], ['login', 'slurm'], ['slurm', 'cpu'], ['slurm', 'gpu'],
    ['cpu', 'fs'], ['gpu', 'fs'], ['user', 'runai'], ['runai', 'dgx'], ['dgx', 'ddn'],
  ],
} as const;

export const partners = [
  { name: 'SURF', logo: '/assets/images/sponsor/surf.nl.svg', url: 'https://www.surf.nl' },
  { name: 'EuroCC Netherlands', logo: '/assets/images/sponsor/eurocc-netherlands.nl.svg', url: 'https://www.eurocc-netherlands.nl' },
  { name: 'EuroHPC JU', logo: '/assets/images/sponsor/eurohpc-ju.png', url: 'https://eurohpc-ju.europa.eu' },
  { name: 'Supercomputing Brabant', logo: '/assets/images/logo/sc-brabant-wall.png', url: 'https://www.supercomputingbrabant.nl' },
] as const;

export const contact = {
  email: 'supercomputing@tue.nl',
  phone: '+31 (0)40 247 2010',
  address: ['Eindhoven University of Technology', 'Neuron 1.105', 'Laplace 32', '5612 AJ Eindhoven'],
  hours: '9:00–17:00 on business days',
};
