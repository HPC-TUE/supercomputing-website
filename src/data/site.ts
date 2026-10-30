/** Portal content, copied from the live site. Pages only hold layout. */
import team from './generated/team.json';
import media from './generated/media.json';
import keynotes from './generated/keynotes.json';
import authors from './generated/authors.json';
import schoolStatus from './generated/school-status.json';

export { team, media, keynotes, authors, schoolStatus };

export const nav = [
  { label: 'Platforms', href: '/platforms/', children: [
    { label: 'Overview', href: '/platforms/' },
    { label: 'Umbrella HPC Cluster', href: '/documentation/' },
    { label: 'Spike-1', href: '/spike-1/' },
  ] },
  { label: 'Expertise', href: '/expertise/' },
  { label: 'Training', href: '/hpc-school/' },
  { label: 'News', href: '/blog/', children: [
    { label: 'News', href: '/blog/' },
    { label: 'In the media', href: '/media/' },
  ] },
  { label: 'Contact', href: '/contact/' },
];

export const stats = [
  ['32', 'NVIDIA B200 GPUs on Spike-1'],
  ['9', 'departments and groups with compute in Umbrella'],
  ['15+', 'trainings and workshops since 2023'],
  ['2', 'HPC Schools every year'],
];

export const help = [
  { icon: 'account-tie-voice', title: 'Consulting & support', text: 'Advice on which compute infrastructure suits your research, hands-on help optimizing your code, and help getting access to the right systems.', href: '/contact/', cta: 'Contact us' },
  { icon: 'school', title: 'Training', text: 'HPC Schools and workshops for students, researchers and professionals from academia and industry.', href: '/hpc-school/', cta: 'HPC School' },
  { icon: 'domain', title: 'Working with industry', text: 'We also take on assignments from external research institutions and industry. Companies in the region can access AI computing power through Supercomputing Brabant.', href: '/contact/', cta: 'Get in touch' },
  { icon: 'newspaper-variant-outline', title: 'News & events', text: 'Announcements, workshops and stories from the TU/e supercomputing community.', href: '/blog/', cta: 'Latest news' },
];

export const tueCards = [
  { icon: 'server', title: 'Umbrella HPC Cluster', text: 'The TU/e HPC cluster, built from departmental CPU and GPU resources and managed by the Supercomputing Center Infra Team. Access with your TU/e account.', href: '/documentation/', cta: 'Umbrella documentation' },
  { icon: 'chip', title: 'Spike-1', text: 'GPU platform for AI research and hosted large language models, funded by EAISI and TU/e departments.', href: '/spike-1/', cta: 'About Spike-1' },
];

export const steps = [
  { level: 'Personal', name: 'Laptop / Workstation', systems: '' },
  { level: 'Departmental', name: 'Clusters', systems: 'Specials / Silos' },
  { level: 'Institutional', name: 'TU/e', systems: 'Umbrella · Spike-1', home: true },
  { level: 'National', name: 'SURF', systems: 'Snellius' },
  { level: 'International', name: 'EuroHPC', systems: 'LUMI · Leonardo · …' },
];
export const sccTools = ['Consulting', 'Code optimization', 'Training', 'Software', 'Access & paperwork'];

export const platforms = [
  { name: 'Umbrella HPC Cluster', tag: 'TU/e', icon: 'server',
    summary: 'The TU/e HPC cluster, built from departmental CPU and GPU resources and managed by the Supercomputing Center Infra Team.',
    who: 'TU/e employees and students with a TU/e account. Generic nodes are open to everyone at TU/e; departmental partitions to their own groups.',
    best: 'Batch jobs with Slurm, simulations, data analysis, and interactive work through Open OnDemand.',
    access: 'Request an account', accessHref: '/documentation/steps/request/', cta: 'Umbrella documentation', href: '/documentation/' },
  { name: 'Spike-1', tag: 'TU/e', icon: 'chip',
    summary: 'NVIDIA DGX B200 platform for AI research: 4 nodes with 32 B200 GPUs, 250 TB DDN storage, Run:ai scheduling and hosted large language models.',
    who: 'TU/e researchers and students in the associated departments.',
    best: 'Large-scale and distributed training, workloads that need a lot of GPU memory, and container-based AI workflows.',
    access: 'Application and intake with an SCC AI engineer', accessHref: '/spike-1/#how-to-apply', cta: 'About Spike-1', href: '/spike-1/' },
  { name: 'Snellius', tag: 'National', icon: 'server-network',
    summary: 'The Dutch national supercomputer, hosted by SURF.',
    who: 'Researchers at Dutch institutions.',
    best: 'Workloads that outgrow TU/e systems.',
    access: 'Through SURF. We can help you prepare your application.', accessHref: '/contact/', cta: 'Snellius at SURF', href: 'https://www.surf.nl/en/services/snellius-the-national-supercomputer' },
  { name: 'EuroHPC', tag: 'European', icon: 'earth',
    summary: 'Pan-European supercomputers such as LUMI and Leonardo.',
    who: 'Researchers and organisations in Europe.',
    best: 'The largest simulations and AI workloads.',
    access: 'Through EuroHPC access calls. We can help you prepare your application.', accessHref: '/contact/', cta: 'EuroHPC', href: 'https://eurohpc-ju.europa.eu/' },
];

export const quickAccess = [
  { name: 'Umbrella', links: [
    { label: 'Open OnDemand (hpc.tue.nl)', href: 'https://hpc.tue.nl' },
    { label: 'Documentation', href: '/documentation/' },
    { label: 'Knowledge Base', href: '/documentation/kb/' },
  ] },
  { name: 'Spike-1', links: [
    { label: 'Run:ai (spike.run.ai)', href: 'https://spike.run.ai' },
    { label: 'Documentation', href: 'https://docs.spike.tue.nl' },
    { label: 'Hosted LLMs', href: 'https://docs.spike.tue.nl/llm-hosting/' },
  ] },
];

export const partners = [
  { name: 'Supercomputing Brabant', url: 'https://www.supercomputingbrabant.nl', logo: '/assets/images/logo/sc-brabant-wall.png' },
  { name: 'SURF', url: 'https://www.surf.nl', logo: '/assets/images/sponsor/surf.nl.svg' },
  { name: 'EuroCC Netherlands', url: 'https://eurocc-netherlands.nl', logo: '/assets/images/sponsor/eurocc-netherlands.nl.svg' },
  { name: 'EuroHPC Joint Undertaking', url: 'https://eurohpc-ju.europa.eu', logo: '/assets/images/sponsor/eurohpc-ju-trimmed.png' },
  { name: 'NVIDIA', url: 'https://www.nvidia.com', logo: '/assets/images/logo/nvidia-wordmark.webp' },
  { name: 'MDCS.ai', url: 'https://mdcs.ai', logo: '/assets/images/logo/mdcs.webp' },
];

export const contact = {
  email: 'supercomputing@tue.nl', phone: '+31 (0)40 247 2010', tel: '+31402472010',
  address: ['Eindhoven University of Technology', 'Neuron 1.105', 'Laplace 32', '5612 AJ Eindhoven'],
  hours: 'Available from 9:00 to 17:00 on business days',
  maps: 'https://www.google.com/maps/search/?api=1&query=Neuron%2C%20Laplace%2032%2C%205612%20AJ%20Eindhoven',
  embed: 'https://maps.google.com/maps?q=Neuron%2C%20Laplace%2032%2C%205612%20AJ%20Eindhoven&z=17&hl=en&output=embed',
};
