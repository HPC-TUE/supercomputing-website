/** GPUs per group on Umbrella, counted from the hardware tables in the Technical Specifications documentation. */
export type GpuClass = 'datacenter' | 'workstation' | 'consumer';

export const gpuClasses: Record<string, GpuClass> = {
  A30: 'datacenter', L4: 'datacenter', 'L40s': 'datacenter', A40: 'datacenter', 'A100 80GB': 'datacenter', H100: 'datacenter',
  P100: 'datacenter', V100: 'datacenter', K80: 'datacenter',
  'RTX PRO 6000': 'workstation', 'RTX A5000': 'workstation', 'RTX A4500': 'workstation', 'Quadro RTX 6000': 'workstation',
  'RTX 2080 Ti': 'consumer', 'RTX 3090 Ti': 'consumer', 'TITAN Xp': 'consumer', 'TITAN RTX': 'consumer',
};

export const classLabels: Record<GpuClass, string> = { datacenter: 'Data center', workstation: 'Workstation', consumer: 'Desktop' };

export const umbrellaGpus: { group: string; models: Record<string, number> }[] = [
  { group: 'Generic', models: { L4: 12, A30: 8 } },
  { group: 'EE', models: { 'RTX 2080 Ti': 15, 'A100 80GB': 8, 'RTX PRO 6000': 8, 'RTX A4500': 3, K80: 2, 'TITAN RTX': 2, 'RTX 3090 Ti': 2, 'Quadro RTX 6000': 1 } },
  { group: 'BmE', models: { 'RTX 2080 Ti': 12, H100: 8, 'TITAN Xp': 8, 'A100 80GB': 3, A30: 2 } },
  { group: 'M&CS', models: { 'RTX 2080 Ti': 6, V100: 2 } },
  { group: 'APSE', models: { P100: 4, V100: 2, 'L40s': 1 } },
  { group: 'ID', models: { V100: 4 } },
  { group: 'BE', models: { A40: 2 } },
  { group: 'CE&C', models: { 'RTX A5000': 2 } },
  { group: 'ME', models: { H100: 1 } },
];

/** One entry per model, oldest first. `dies`, `hbm` and `gddr` shape the simplified 3D drawing of the chip. */
export type GpuSpec = { name: string; year: number; arch: string; memory: string; dies?: number; hbm?: number; gddr?: number };

export const gpuSpecs: GpuSpec[] = [
  { name: 'K80', year: 2014, arch: 'Kepler', memory: '24 GB GDDR5, 12 GB per GPU', dies: 2, gddr: 12 },
  { name: 'P100', year: 2016, arch: 'Pascal', memory: '16 GB HBM2', hbm: 4 },
  { name: 'V100', year: 2017, arch: 'Volta', memory: '16 GB HBM2', hbm: 4 },
  { name: 'TITAN Xp', year: 2017, arch: 'Pascal', memory: '12 GB GDDR5X', gddr: 12 },
  { name: 'RTX 2080 Ti', year: 2018, arch: 'Turing', memory: '11 GB GDDR6', gddr: 11 },
  { name: 'Quadro RTX 6000', year: 2018, arch: 'Turing', memory: '24 GB GDDR6', gddr: 12 },
  { name: 'TITAN RTX', year: 2018, arch: 'Turing', memory: '24 GB GDDR6', gddr: 12 },
  { name: 'A40', year: 2020, arch: 'Ampere', memory: '48 GB GDDR6', gddr: 12 },
  { name: 'A100 80GB', year: 2021, arch: 'Ampere', memory: '80 GB HBM2e', hbm: 5 },
  { name: 'A30', year: 2021, arch: 'Ampere', memory: '24 GB HBM2', hbm: 3 },
  { name: 'RTX A4500', year: 2021, arch: 'Ampere', memory: '20 GB GDDR6', gddr: 10 },
  { name: 'RTX A5000', year: 2021, arch: 'Ampere', memory: '24 GB GDDR6', gddr: 12 },
  { name: 'RTX 3090 Ti', year: 2022, arch: 'Ampere', memory: '24 GB GDDR6X', gddr: 12 },
  { name: 'H100', year: 2022, arch: 'Hopper', memory: '80 GB', hbm: 6 },
  { name: 'L4', year: 2023, arch: 'Ada Lovelace', memory: '24 GB GDDR6', gddr: 6 },
  { name: 'L40s', year: 2023, arch: 'Ada Lovelace', memory: '48 GB GDDR6', gddr: 12 },
  { name: 'RTX PRO 6000', year: 2025, arch: 'Blackwell', memory: '96 GB GDDR7', gddr: 16 },
];

export const b200: GpuSpec = { name: 'B200', year: 2024, arch: 'Blackwell', memory: 'HBM3e', dies: 2, hbm: 8 };
export const b300: GpuSpec = { name: 'B300', year: 2025, arch: 'Blackwell Ultra', memory: '288 GB HBM3e', dies: 2, hbm: 8 };
