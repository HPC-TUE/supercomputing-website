---
title: Technical Specifications
slug: documentation/specifications
---

:::note

|                       | Software Stack                                               |
|----------------------:|--------------------------------------------------------------|
|      Operating System | [Rocky Linux 8](https://rockylinux.org/) |
|    Cluster Management | [TrinityX](https://github.com/clustervision/trinityX)        |
|         Module System | [Lmod](https://lmod.readthedocs.io/en/latest/)               |
| Software Build System | [EasyBuild](https://docs.easybuild.io/)                      |
|     Remote Web Access | [Open Ondemand](https://openondemand.org/)                   |

:::

## Partition/Queues

Depending on your department/research group, you can get access to
certain parts (partitions/queues) of the TU/e Umbrella HPC Cluster.
The tables below list the specifications of the clusters per department.
In case you are not a part of the below-mentioned departments, and you
still would like to compute, you can use the [generic nodes](#generic-nodes).

To find out which cluster partition(s)/queue(s) you have access to,
issue the `sinfo` command without parameters on a login node. It will
print out a list of partitions (queues) you have access
to.

Read how to select these clusters, or even specific nodes within them,
in the [Submit Jobs](/documentation/steps/jobs/) tutorial.

## Hardware

### Generic Nodes

Generic computing nodes are freely available to everyone with a TU/e account. These shared resources provide easy access
to high-performance computing capabilities, enabling users from any discipline to carry out a wide range of
computational tasks.

| Type                                                 | Threads     | Memory    | Processor/GPU                                                                                     |
|------------------------------------------------------|-------------|-----------|---------------------------------------------------------------------------------------------------|
| **[hpc.tue.nl](https://hpc.tue.nl)** | **96^SMT^** | **256GB** |                                                                                                   |
| tue-login001                                         | 48^SMT^     | 128GB     | 1x [AMD EPYC 9254](https://www.amd.com/en/products/cpu/amd-epyc-9254) @ 2.90GHz   |
| tue-login002                                         | 48^SMT^     | 128GB     | 1x [AMD EPYC 7402P](https://www.amd.com/en/products/cpu/amd-epyc-7402p) @ 2.80GHz |

| Type                                     | Threads   | Memory       | Processor/GPU                                                                                                                                                                                                                                |
|------------------------------------------|-----------|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **_tue.default.q_**                      | **_1056_** | **_6016GB_** |                                                                                                                                                                                                                                              |
| **⤷ tue.cpu1.q**                         | **128**   | **1024GB**   |                                                                                                                                                                                                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp; 2x ^(computeB)^ | 64        | 512GB        | 2x [AMD EPYC 7513](https://www.amd.com/en/products/cpu/amd-epyc-7513) @ 2.60GHz                                                                                                                                              |
| **⤷ tue.cpu2.q**                         | **288**   | **1152GB**   |                                                                                                                                                                                                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp; 3x ^(computeA)^ | 96        | 384GB        | 1x [AMD EPYC 9654P](https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9654p.html) @ 2.40GHz                                                                                |
| **⤷ tue.cpu3.q**                         | **640**   | **3840GB**   |                                                                                                                                                                                                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp; 5x ^(computeD)^ | 128        | 768GB        | 1x [AMD EPYC 9755](https://www.amd.com/en/products/processors/server/epyc/9005-series/amd-epyc-9755.html) @ 2.70GHz                                                                                                                                              |
| **_tue.gpu.q_**                          | **_256_**  | **_1024GB_**  |                                                                                                                                                                                                                                              |
| **⤷ tue.gpu1.q**                         | **32**    | **256GB**    |                                                                                                                                                                                                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp; 1x ^(gpuA)^                              | 32        | 256GB        | 2x [AMD EPYC 7313](https://www.amd.com/en/products/cpu/amd-epyc-7313) @ 3.00GHz<br/>8x [NVIDIA A30](https://www.nvidia.com/en-gb/data-center/products/a30-gpu/) (MIG: 1g.6gb)                                    |
| **⤷ tue.gpu2.q**                         | **32**    | **256GB**    |                                                                                                                                                                                                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp; 1x ^(gpuB)^                              | 32        | 256GB        | 2x [AMD EPYC 9124](https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9124.html) @ 3.00GHz<br/>4x [NVIDIA L4](https://www.nvidia.com/en-us/data-center/l4/) |
| **⤷ tue.gpu3.q**                         | **192^SMT^**    | **512GB**    |                                                                                                                                                                                                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp; 1x ^(gpuC)^                              | 192^SMT^        | 512GB        | 2x [AMD EPYC 9454](https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9454.html) @ 2.75GHz<br/>8x [NVIDIA L4](https://www.nvidia.com/en-us/data-center/l4/) |

### Departmental Nodes

Departmental computing nodes are reserved for specific departments or research groups within TU/e. Access to these
resources is restricted, and in cases where nodes are allocated to smaller groups, explicit approval from the queue
owner is required. These nodes are intended to support more specialized or intensive computational tasks aligned with
departmental research priorities.

**APSE**

| Partition/Nodes    | Threads  | Memory     | Processor/GPU                                                                                                                                                                                                                                                                         |
|--------------------|----------|------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **phys.default.q** |          |            |                                                                                                                                                                                                                                                                                       |
| 9x ^(computeA)^    | 64       | 256GB      | 2x [AMD EPYC 7502](https://www.amd.com/en/products/cpu/amd-epyc-7502) @ 2.50GHz                                                                                                                                                                                       |                                                                                                                                   |
| 15x ^(computeD)^   | 32       | 64GB       | 2x [Intel Xeon E5-2683 v4](https://ark.intel.com/products/91749/intel-xeon-processor-e5-2683-v4-40m-cache-2-10-ghz) @ 2.10GHz                                                                                                                                        |
| 9x ^(computeF)^    | 36       | 96GB       | 2x [Intel Xeon Gold 6240](https://www.intel.com/content/www/us/en/products/sku/192503/intel-xeon-gold-6240-processor-24-75m-cache-2-60-ghz.html) @ 2.60GHz                                                                                                            |
| 10x ^(computeM)^   | 96       | 384GB      | 1x [AMD EPYC 9654P](https://www.amd.com/en/products/cpu/amd-epyc-9654p) @ 2.40GHz                                                                                                                                                                                     |
| 13x ^(computeO)^   | 128      | 384GB      | 1x [AMD EPYC 9755](https://www.amd.com/en/products/processors/server/epyc/9005-series/amd-epyc-9755.html) @ 2.70GHz                                                                                                                                                   |
| **phys.gpu.q**     | **36**   | **384GB**  |                                                                                                                                                                                                                                                                                       |
| 2x ^(gpuA)^        | 12       | 128GB      | 2x [Intel Xeon E5-2643 v4](https://ark.intel.com/products/92981/intel-xeon-processor-e5-2643-v4-20m-cache-3-40-ghz) @ 3.40GHz<br/>2x [NVIDIA Tesla P100-PCIE-16GB](https://www.nvidia.com/en-us/data-center/tesla-p100/)                              |
| 1x ^(gpuB)^        | 12       | 128GB      | 2x [Intel Xeon Gold 6128](https://www.intel.com/content/www/us/en/products/sku/124990/intel-xeon-gold-6128-processor-19-25m-cache-3-40-ghz.html) @ 3.40GHz<br/>2x [NVIDIA Tesla V100-PCIE-16GB](https://www.nvidia.com/en-us/data-center/tesla-v100/) |
| **phys.bigmem.q**  | **312**  | **4480GB** |                                                                                                                                                                                                                                                                                       |
| 6x ^(computeE)^    | 24       | 256GB      | 2x [Intel Xeon E5-2650 v4](https://ark.intel.com/products/92986/intel-xeon-processor-e5-2650-v4-25m-cache-2-20-ghz) @ 2.20GHz                                                                                                                                         |
| 1x ^(computeG)^    | 24       | 384GB      | 2x [Intel Xeon Silver 4214](https://www.intel.com/content/www/us/en/products/sku/192470/intel-xeon-silver-4214-processor-16-5m-cache-2-20-ghz.html) @ 2.20GHz                                                                                                         |
| 2x ^(computeK)^    | 48       | 1024GB     | 2x [AMD EPYC 7413](https://www.amd.com/en/products/cpu/amd-epyc-7413) @ 2.65GHz                                                                                                                                                                                       |
| 1x ^(computeL)^    | 48       | 512GB      | 2x [AMD EPYC 7402](https://www.amd.com/en/products/cpu/amd-epyc-7402) @ 2.80GHz                                                                                                                                                                                       |
| **phys-and.cpu1.q**| **48**   | **256GB**  |                                                                                                                                                                                                                                                                                       |
| 1x ^(computeI)^    | 48       | 256GB      | 2x [AMD EPYC 7352](https://www.amd.com/en/products/cpu/amd-epyc-7352) @ 2.30GHz                                                                                                                                                                                       |
| **phys.edu.q**     | **192**  | **768GB**  |                                                                                                                                                                                                                                                                                       |
| 3x ^(computeJ)^    | 64       | 256GB      | 2x [AMD EPYC 7502](https://www.amd.com/en/products/cpu/amd-epyc-7502) @ 2.50GHz                                                                                                                                                                                       |
| **phys.psn.q**     | **64**   | **128GB**  |                                                                                                                                                                                                                                                                                       |
| 1x ^(computeH)^    | 64       | 128GB      | 2x [AMD EPYC 7542](https://www.amd.com/en/products/cpu/amd-epyc-7542) @ 2.90GHz                                                                                                                                                                                       |
| **phys-cqt.feynman.q** | **48**   | **192GB**  |
| 1x ^(gpuC)^        | 48       | 384GB      | 1x [AMD EPYC 9475F](https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9454p.html) @ 2.75GHz<br/>1x [NVIDIA L40s 48GB](https://www.nvidia.com/en-us/data-center/l40s/)                               |
| **phys-cqt.vdwaals.q** | **48**   | **384GB**  |
| 1x ^(computeN)^    | 48       | 384GB      | 1x [AMD EPYC 9454P](https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9454p.html) @ 2.75GHz                                                                                                                         |

**BE**

| Partition/Nodes      | Threads | Memory     | Processor/GPU                                                                                                                                                                      |
|----------------------|---------|------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **be.research.q**    | **480** | **4096GB** |                                                                                                                                                                                    |
| 6x ^(computeA)^      | 64      | 512GB      | 2x [AMD EPYC 7452](https://www.amd.com/en/products/cpu/amd-epyc-7452) @ 2.35GHz                                                                                    |
| 1x ^(computeF)^      | 96      | 1024GB     | 2x [AMD EPYC 7643](https://www.amd.com/en/products/cpu/amd-epyc-7643) @ 2.30GHz                                                                                    |
| **be.gpuresearch.q** | **24**  | **128GB**  |                                                                                                                                                                                    |
| 1x ^(gpuA)^          | 24      | 128GB      | 2x [AMD EPYC 7272](https://www.amd.com/en/products/cpu/amd-epyc-7272) @ 2.90GHz<br/>1x [NVIDIA A40](https://www.nvidia.com/en-us/data-center/a40/) |
| **be.student.q**     | **188** | **2048GB** |                                                                                                                                                                                    |
| 3x ^(computeC)^      | 24      | 256GB      | 2x [Intel Xeon E5-2670 v3](https://ark.intel.com/products/81709/intel-xeon-processor-e5-2670-v3-30m-cache-2-30-ghz) @ 2.30GHz                                      |
| 1x ^(computeD)^      | 20      | 256GB      | 2x [Intel Xeon E5-2650 v3](https://ark.intel.com/products/81704/intel-xeon-processor-e5-2650-v3-25m-cache-2-30-ghz) @ 2.30GHz                                      |
| 1x ^(computeF)^      | 96      | 1024GB     | 2x [AMD EPYC 7643](https://www.amd.com/en/products/cpu/amd-epyc-7643) @ 2.30GHz                                                                                    |
| **be.gpustudent.q**  | **24**  | **128GB**  |                                                                                                                                                                                    |
| 1x ^(gpuA)^          | 24      | 128GB      | 2x [AMD EPYC 7272](https://www.amd.com/en/products/cpu/amd-epyc-7272) @ 2.90GHz<br/>1x [NVIDIA A40](https://www.nvidia.com/en-us/data-center/a40/) |

**BmE**

| Partition/Nodes       | Threads | Memory     | Processor/GPU                                                                                                                                                                                                                                                                                       |
|-----------------------|---------|------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **bme-image.gpu1.q**  | **48**  | **384GB**  |                                                                                                                                                                                                                                                                                                     |
| 1x ^(gpuC)^           | 48      | 384GB      | 2x [Intel Xeon Silver 4214](https://www.intel.com/content/www/us/en/products/sku/192470/intel-xeon-silver-4214-processor-16-5m-cache-2-20-ghz.html) @ 2.20GHz<br/>8x [NVIDIA GeForce RTX 2080 Ti](https://www.nvidia.com/en-us/geforce/graphics-cards/rtx-2080-ti/) |
| **bme-image.gpu2.q**  | **112** | **704GB**  |                                                                                                                                                                                                                                                                                                     |
| 1x ^(gpuA)^           | 40^HT^  | 448GB      | 2x [Intel Xeon E5-2640 v4](https://ark.intel.com/products/91765/intel-xeon-processor-e5-2640-v4-25m-cache-2-40-ghz) @ 2.40GHz<br/>8x [NVIDIA TITAN Xp](https://www.nvidia.com/en-us/geforce/products/10series/titan-xp/)                                            |
| 1x ^(gpuB)^           | 40      | 128GB      | 2x [Intel Xeon E5-2640 v4](https://ark.intel.com/products/91765/intel-xeon-processor-e5-2640-v4-25m-cache-2-40-ghz) @ 2.40GHz<br/>4x [NVIDIA GeForce RTX 2080 Ti](https://www.nvidia.com/en-us/geforce/graphics-cards/rtx-2080-ti/)                                 |
| 1x ^(gpuE)^           | 32      | 128GB      | 2x [AMD EPYC 7313](https://www.amd.com/en/products/cpu/amd-epyc-7313) @ 3.00GHz<br/>2x [NVIDIA A30](https://www.nvidia.com/en-us/data-center/products/a30-gpu/)                                                                                                                  |
| **bme.gpumolml.q**    | **32**  | **128GB**  |                                                                                                                                                                                                                                                                                                     |
| 1x ^(gpuD)^           | 32      | 128GB      | 2x [AMD EPYC 7313](https://www.amd.com/en/products/cpu/amd-epyc-7313) @ 3.00GHz<br/>3x [NVIDIA A100 80GB PCIe](https://www.nvidia.com/en-us/data-center/a100/)                                                                                                      |
| **bme.gpu2.q**        | **128** | **1024GB** |                                                                                                                                                                                                                                                                                                     |
| 2x ^(gpuF)^           | 64      | 512GB      | 2x [Intel Xeon Gold 6548N](https://www.intel.com/content/www/us/en/products/sku/237567/intel-xeon-gold-6548n-processor-60m-cache-2-80-ghz/specifications.html) @ 2.40GHz<br/>4x [NVIDIA H100](https://www.nvidia.com/en-us/data-center/h100/)                       |

**CE&C**

| Partition/Nodes     | Threads  | Memory     | Processor/GPU                                                                                                                                                                                                                                                                     |
|---------------------|----------|------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **chem.default.q**  | **384**  | **1536GB** |                                                                                                                                                                                                                                                                                   |
| 6x ^(computeB)^     | 64       | 256GB      | 2x [AMD EPYC 7452](https://www.amd.com/en/products/cpu/amd-epyc-7452) @ 2.35GHz                                                                                                                                                                                   |
| **chem.gpu.q**      | **16**   | **192GB**  |                                                                                                                                                                                                                                                                                   |
| 1x ^(gpuA)^         | 16       | 192GB      | 2x [Intel Xeon Gold 6234](https://www.intel.com/content/www/us/en/products/sku/192448/intel-xeon-gold-6234-processor-24-75m-cache-3-30-ghz.html) @ 3.30GHz<br/>2x [NVIDIA RTX A5000](https://www.nvidia.com/en-us/design-visualization/rtx-a5000) |
| **chem.longterm.q** | **128**  | **512GB**  |                                                                                                                                                                                                                                                                                   |
| 2x ^(computeB)^     | 64       | 256GB      | 2x [AMD EPYC 7452](https://www.amd.com/en/products/cpu/amd-epyc-7452) @ 2.35GHz                                                                                                                                                                                   |
| **chem.smm01.q**    | **1024** | **8192GB** |                                                                                                                                                                                                                                                                                   |
| 16x ^(computeA)^    | 64       | 512GB      | 2x [AMD EPYC 7601](https://www.amd.com/en/products/cpu/amd-epyc-7601) @ 2.20GHz                                                                                                                                                                                   |
| **chem.smm02.q**    | **240**  | **2560GB** |                                                                                                                                                                                                                                                                                   |
| 5x ^(computeF)^     | 48       | 512GB      | 2x [AMD EPYC 7F72](https://www.amd.com/en/products/cpu/amd-epyc-7f72) @ 3.20GHz                                                                                                                                                                                   |
| **chem.smm03.q**    | **192**  | **6912GB** |                                                                                                                                                                                                                                                                                   |
| 6x ^(computeG)^     | 32       | 1152GB     | 2x [AMD EPYC 9374F](https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9374f.html) @ 3.85GHz                                                                                                                     |

**EE**

| Partition/Nodes          | Threads  | Memory     | Processor/GPU                                                                                                                                                                                                                                                                                                    |
|--------------------------|----------|------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **elec.default.q**       | **64**   | **512GB**  |                                                                                                                                                                                                                                                                                                                  |
| 1x ^(computeA)^          | 64       | 512GB      | 2x [AMD EPYC 7601](https://www.amd.com/en/products/cpu/amd-epyc-7601) @ 2.20GHz                                                                                                                                                                                                                  |
| **elec-aria.gpu1.q**     |          | **96GB**   |                                                                                                                                                                                                                                                                                                                  |
| 1x ^(gpuI)^              | 192^SMT^ | 1536GB     | 2x [AMD EPYC 9455](https://www.amd.com/en/products/processors/server/epyc/9005-series/amd-epyc-9455.html) @ 3.15GHz<br/>8x [NVIDIA RTX PRO 6000](https://www.nvidia.com/en-us/products/workstations/professional-desktop-gpus/rtx-pro-6000/)                                     |
| **elec-cs.cpu.q**        | **96**   | **768GB**  |                                                                                                                                                                                                                                                                                                                  |
| 2x ^(computeC)^          | 48       | 384GB      | 1x [AMD EPYC 9474F](https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9474f.html) @ 3.60GHz                                                                                                                                                    |  
| **elec-em.gpu.q**        | **20**   | **256GB**  |                                                                                                                                                                                                                                                                                                                  |
| 1x ^(gpuB)^              | 20       | 256GB      | 2x [Intel Xeon E5-2687W v3](https://ark.intel.com/products/81061/intel-xeon-processor-e5-2687w-v3-25m-cache-3-10-ghz) @ 3.10GHz<br/>2x [NVIDIA Tesla K80](https://www.nvidia.com/en-us/data-center/tesla-k80/)                                                                   |
| **elec-es.gpu1.q**       | **32**   | **768GB**  |                                                                                                                                                                                                                                                                                                                  |
| 1x ^(gpuA)^              | 32       | 768GB      | 2x [Intel Xeon Gold 5218](https://www.intel.com/content/www/us/en/products/sku/192444/intel-xeon-gold-5218-processor-22m-cache-2-30-ghz.html) @ 2.30GHz<br/>7x [NVIDIA GeForce RTX 2080 Ti](https://www.nvidia.com/en-us/geforce/graphics-cards/rtx-2080-ti/)                    |
| **elec-ees-empso.cpu.q** | **96**   | **768GB**  |                                                                                                                                                                                                                                                                                                                  |
| 1x ^(computeB)^          | 96       | 768GB      | 2x [AMD EPYC 9474F](https://www.amd.com/en/products/cpu/amd-epyc-9474f) @ 3.60GHz                                                                                                                                                                                                                |
| **elec-es.gpu2.q**       | **64**   | **1024GB** |                                                                                                                                                                                                                                                                                                                  |
| 1x ^(gpuD)^              | 64^SMT^  | 1024GB     | 2x [AMD EPYC 7343](https://www.amd.com/en/products/cpu/amd-epyc-7343) @ 3.20GHz<br/>8x [NVIDIA A100 80GB PCIe](https://www.nvidia.com/en-us/data-center/a100/)                                                                                                                   |
| **elec-phi.gpu.q**       | **64**   | **256GB**  |                                                                                                                                                                                                                                                                                                                  |
| 1x ^(gpuC)^              | 64       | 256GB      | 2x [AMD EPYC 7542](https://www.amd.com/en/products/cpu/amd-epyc-7542) @ 2.90GHz<br/>1x [NVIDIA Quadro RTX 6000](https://www.nvidia.com/en-us/design-visualization/quadro/rtx-6000/)                                                                                              |
| **elec-vca.gpu.q**       | **48**   | **96GB**   |                                                                                                                                                                                                                                                                                                                  |
| 1x ^(gpuE)^              | 48^SMT^  | 96GB       | 1x [AMD EPYC 7402P](https://www.amd.com/en/products/cpu/amd-epyc-7402p) @ 2.80GHz<br/>2x [NVIDIA TITAN RTX](https://www.nvidia.com/en-us/geforce/graphics-cards/titan-rtx)                                                                                                       |
| 1x ^(gpuF)^              | 64^HT^   | 9192B      | 1x [Intel Xeon Silver 4216](https://www.intel.com/content/www/us/en/products/sku/193394/intel-xeon-silver-4216-processor-22m-cache-2-10-ghz/specifications.html) @ 2.10GHz<br/>8x [NVIDIA GeForce RTX 2080 Ti](https://www.nvidia.com/en-us/geforce/graphics-cards/rtx-2080-ti/) |
| 1x ^(gpuG)^              | 48^SMT^  | 128GB      | 1x [AMD EPYC 7443P](https://www.amd.com/en/products/processors/server/epyc/7003-series/amd-epyc-7443p.html) @ 2.85GHz<br/>3x [NVIDIA RTX A4500](https://www.nvidia.com/en-us/design-visualization/rtx-a4500/)                                                                    |
| 1x ^(gpuH)^              | 48^SMT^  | 96GB       | 1x [AMD EPYC 7402P](https://www.amd.com/en/products/cpu/amd-epyc-7402p) @ 2.80GHz<br/>2x [NVIDIA GeForce RTX 3090 Ti](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3090-3090ti/)                                                                            |

**ID**

| Partition/Nodes | Threads | Memory    | Processor/GPU                                                                                                                                                                                                                                                                         |
|-----------------|---------|-----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **id.fe.q**     | **24**  | **256GB** |                                                                                                                                                                                                                                                                                       |
| 2x ^(gpuA)^     | 12      | 128GB     | 2x [Intel Xeon Gold 6128](https://www.intel.com/content/www/us/en/products/sku/124990/intel-xeon-gold-6128-processor-19-25m-cache-3-40-ghz.html) @ 3.40GHz<br/>2x [NVIDIA Tesla V100-PCIE-16GB](https://www.nvidia.com/en-us/data-center/tesla-v100/) |

**M&CS**

| Partition/Nodes   | Threads | Memory     | Processor/GPU                                                                                                                                                                                                                                                                                     |
|-------------------|---------|------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **mcs.default.q** | **576** | **6144GB** |                                                                                                                                                                                                                                                                                                   |
| 12x ^(computeA)^  | 48      | 512GB      | 2x [Intel Xeon Platinum 8260](https://www.intel.com/content/www/us/en/products/sku/192476/intel-xeon-platinum-8260-processor-35-75m-cache-2-40-ghz.html) @ 2.40GHz                                                                                                                |
| **mcs.gpu.q**     | **72**  | **512GB**  |                                                                                                                                                                                                                                                                                                   |
| 1x ^(gpuA)^       | 16      | 256GB      | 2x [Intel Xeon Gold 6134](https://www.intel.com/content/www/us/en/products/sku/192440/intel-xeon-gold-6134-processor-24-75m-cache-3-20-ghz.html) @ 3.20GHz<br/>2x [NVIDIA Tesla V100-PCIE-16GB](https://www.nvidia.com/en-us/data-center/tesla-v100/)             |
| 1x ^(gpuB)^       | 56      | 256GB      | 2x [Intel Xeon Gold 6238R](https://www.intel.com/content/www/us/en/products/sku/198196/intel-xeon-gold-6238r-processor-38-5m-cache-2-20-ghz.html) @ 2.20GHz<br/>6x [NVIDIA GeForce RTX 2080 Ti](https://www.nvidia.com/en-us/geforce/graphics-cards/rtx-2080-ti/) |

**ME**

| Partition/Nodes        | Threads  | Memory      | Processor/GPU                                                                                                                                                 |
|------------------------|----------|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **mech.pf.q**          | **1280** | **11008GB** |                                                                                                                                                               |
| 9x ^(computeA)^        | 64       | 512GB       | 2x [AMD EPYC 7601](https://www.amd.com/en/products/cpu/amd-epyc-7601) @ 2.20GHz                                                               |
| 7x ^(computeB)^        | 64       | 768GB       | 2x [AMD EPYC 7542](https://www.amd.com/en/products/cpu/amd-epyc-7542) @ 2.90GHz                                                               |
| 4x ^(computeE)^        | 64       | 512GB       | 2x [AMD EPYC 7513](https://www.amd.com/en/products/cpu/amd-epyc-7513) @ 2.60GHz                                                               |
| **mech.pf-student.q**  | **384**  | **1536GB**  |                                                                                                                                                               |
| 3x ^(computeC)^        | 128^SMT^ | 512GB       | 2x [AMD EPYC 7452](https://www.amd.com/en/products/cpu/amd-epyc-7452) @ 2.35GHz                                                               |
| **mech.student.q**     | **128**  | **1024GB**  |                                                                                                                                                               |
| 1x ^(computeD)^        | 128      | 1024GB      | 2x [AMD EPYC 7742](https://www.amd.com/en/products/cpu/amd-epyc-7742) @ 2.25GHz                                                               |
| **mech-cst-mov.cpu.q** | **192**  | **768GB**   |                                                                                                                                                               |
| 1x ^(computeG)^        | 192      | 768GB       | 2x [AMD EPYC 9654](https://www.amd.com/en/products/cpu/amd-epyc-9654) @ 2.40GHz                                                               |
| **mech-cem.cpu.q**     | **960**  | **3840GB**  |                                                                                                                                                               |
| **⤷ mech-cem.cpu1.q**                         | **576**   | **2304GB**   |                                                                                                                                      |
| &nbsp;&nbsp;&nbsp;&nbsp; 6x ^(computeH)^ | 96        | 384GB        | 1x [AMD EPYC 9654P](https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9654p.html) @ 2.40GHz |
| **⤷ mech-cem.cpu2.q**                         | **384**   | **1536GB**   |                                                                                                                                      |
| &nbsp;&nbsp;&nbsp;&nbsp; 3x ^(computeJ)^ | 128        | 512GB        | 1x [AMD EPYC 9745](https://www.amd.com/en/products/processors/server/epyc/9005-series/amd-epyc-9745.html) @ 2.40GHz      |
| **mech-dc.cpu1.q**     | **256**  | **1536GB**  |                                                                                                                                                               |
| 2x ^(computeI)^        | 128      | 768GB       | 1x [AMD EPYC 9755](https://www.amd.com/en/products/processors/server/epyc/9005-series/amd-epyc-9755.html) @ 2.70GHz                           |
| **mech-mom-cm.cpu1.q** | **128**  | **512GB**   |                                                                                                                                                               |
| 2x ^(computeF)^        | 64       | 256GB       | 1x [AMD EPYC 7713P](https://www.amd.com/en/products/cpu/amd-epyc-7713p) @ 2.00GHz                                                             |
| **mech-mom-cm.gpu1.q** | **64**   | **384GB**   |                                                                                                                                                               |
| 1x ^(gpuA)^            | 64       | 384GB       | 1x [AMD EPYC 9354P](https://www.amd.com/en/products/processors/server/epyc/4th-generation-9004-and-8004-series/amd-epyc-9354p.html) @ 2.00GHz<br/>1x [NVIDIA H100](https://www.nvidia.com/en-us/data-center/h100/) |

**MaTe**

| Partition/Nodes | Threads | Memory     | Processor/GPU                                                                                     |
|-----------------|---------|------------|---------------------------------------------------------------------------------------------------|
| **mate.cpu.q**  | **144** | **1152GB** |                                                                                                   |
| 3x ^(computeA)^ | 48      | 384GB      | 1x [AMD EPYC 9474F](https://www.amd.com/en/products/cpu/amd-epyc-9474f) @ 3.60GHz |

#### Investment Options

[This](/documentation/specifications/configs/2024/) is a proposal for standard node
configurations. In what form this will be implemented, **if at all**, is not
known yet.
