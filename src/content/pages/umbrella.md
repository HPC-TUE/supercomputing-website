---
title: Umbrella HPC Cluster
---

Umbrella is TU/e's central HPC cluster. It brings together CPU and GPU servers that departments have bought, and the Supercomputing Center Infra Team runs them as one system. You log in with your TU/e account and run your work as batch jobs with Slurm, or interactively in the browser through [Open OnDemand](https://hpc.tue.nl).

## Umbrella or Spike-1?

TU/e has two clusters for research, and they work differently:

|  | Umbrella | Spike-1 |
|---|---|---|
| **What it is** | General-purpose HPC cluster with CPU and GPU nodes from many departments | NVIDIA DGX B200 system for large AI workloads |
| **Good for** | Simulations, data analysis, everyday GPU work, interactive sessions | Large-scale and distributed AI training, models that need a lot of GPU memory |
| **How you run work** | Slurm batch jobs, modules, Open OnDemand | Containers scheduled by Run:ai |
| **Who can use it** | Everyone with a TU/e account (generic nodes); departmental nodes for their own groups | TU/e researchers and students in the associated departments, after an application |
| **Documentation** | [Umbrella documentation](/documentation/) on this site | [docs.spike.tue.nl](https://docs.spike.tue.nl) |

Most projects start on Umbrella. If your work outgrows it, see [Spike-1](/spike-1/) or [the other platforms](/platforms/), or [ask us](/contact/).

## What you can use

**Generic nodes** are open to everyone with a TU/e account:

- CPU partition `tue.default.q`: 1,056 threads and about 6 TB of memory in total
- GPU partition `tue.gpu.q`: 8 NVIDIA A30 (split into smaller MIG slices) and 12 NVIDIA L4 GPUs

**Departmental nodes** are bought by departments and research groups, and only they can use them. Departments with nodes on Umbrella: APSE, BE, BmE, CE&C, EE, ID, M&CS, ME and MaTe. Some partitions belong to smaller groups and need approval from the owner.

In total Umbrella has about 120 GPUs, from older cards up to NVIDIA H100s. Run `sinfo` on a login node to see which partitions you can use. All nodes and partitions are listed in the [technical specifications](/documentation/specifications/).

| Software | |
|---|---|
| Operating system | Rocky Linux 8 |
| Scheduler | Slurm |
| Software modules | Lmod, built with EasyBuild, plus the [EESSI](/documentation/software/eessi/) software stack |
| Web access | Open OnDemand at [hpc.tue.nl](https://hpc.tue.nl) |

## How to get access

1. Ask your supervisor for permission.
2. Fill in the [account request form](https://tue.topdesk.net/tas/public/ssp/content/serviceflow?unid=a745121fa0ab45f2b24aaaf64060760f) in TopDesk.
3. Read the [cluster policies](/documentation/policies/) before you start.

An account is valid for one year. Renew it through the same form before it expires, because an expired account is removed together with its data. Then follow the [getting started steps](/documentation/steps/access/) to log in.

## Storage and your data

- **Home directory:** 200 GiB by default.
- **Scratch:** fast temporary space while your jobs run.
- **Project space:** shared storage for a group, on [request](https://tue.topdesk.net/tas/public/ssp/content/serviceflow?unid=f950a580c8e34a7abb7d37d102c788e8).

> **Important**
>
> Nothing on Umbrella is backed up, including your home directory. Keep your own copies, and store long-term data elsewhere (see the [Storage Finder](https://storagefinder.tue.nl)). High-classified data must **not** be stored on Umbrella: ask a data steward if you are unsure about your data.

More in [file systems](/documentation/filesystems/).

## Documentation and help

Everything about using Umbrella is in the [Umbrella documentation](/documentation/): logging in, submitting jobs, software, data transfer and the [knowledge base](/documentation/kb/).

Some departments also run their own local clusters. These are not part of Umbrella: ask the Research IT contact of your department about them.

Questions? [Contact the Supercomputing Center](/contact/).
