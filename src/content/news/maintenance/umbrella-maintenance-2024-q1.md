---
title: Umbrella Maintenance 2024 Q1
slug: umbrella-maintenance-2024-q1
type: maintenance
date: "2023-12-13"
summary: >-
  TU/e Umbrella HPC Cluster has a scheduled downtime for maintenance from Monday 12 Feb 09:00 CET to Wednesday 14 Feb
  17:00 CET. The cluster will be unavailable during this time. Please make sure that your jobs are finished before the
  start of the maintenance or that they are able to continue after they were (hard)…
image: /assets/images/maintenance.webp
categories:
  - Umbrella
authors:
  - e.loomeijer
  - a.van.hoof
  - a.c.m.bertens
start: 2024-02-12T09:00
end: 2024-02-14T17:00
---

TU/e Umbrella HPC Cluster has a scheduled downtime for maintenance from **Monday 12 Feb 09:00 CET** to **Wednesday 14 Feb 17:00 CET**. The cluster will be unavailable during this time. Please make sure that your jobs are finished before the start of the maintenance or that they are able to continue after they were (hard) killed/cancelled.

Please read further for more information about the maintenance and expected changes.

:::caution

All running jobs on Monday 12 February 2024 09:00 will be cancelled!

The operating system (OS) in the cluster will be changed from CentOS Linux 7 to Rocky Linux 8.
:::

## What will happen?

- OS Upgrade/Replacement: the current OS running in the cluster is CentOS Linux 7 which will reach end of life (EOL) on June 30, 2024. It is therefore decided to upgrade the OS to [Rocky Linux 8](https://rockylinux.org/). To upgrade the OS there can be no running jobs on the cluster and all nodes need to reboot.
- Cluster Manager Replacement: the current cluster manager software, Bright Cluster Manager, will be replaced by TrinityX. To upgrade this software there can be no running jobs on the cluster and all nodes need to reboot.
- Maintenance: upgrade of the job scheduler (Slurm). The scheduler (Slurm) has a newer version available that fixes bugs and has additional functionality and features.
- Security: firmware updates (hardware) Because a part of the nodes (especially the login nodes and storage nodes) have been continuously running for a long time, their operating system and firmware(s) are out-of-date and need a refresh. OS and firmware upgrades will address security issues. For nodes that are accessible from the TU/e Campus directly this is an urgent issue. For this the nodes need to reboot without any jobs running on those nodes.

## What is the impact?

After the upgrade/replacement of the OS from CentOS7 to Rocky8 it is not guaranteed that you applications are still able to run. Especially self-compiled C/C++/FORTRAN code can have dependencies on the OS that are no longer valid.

- This maintenance involves all nodes for all departments being part of the TU/e HPC Umbrella Cluster. Head nodes, login nodes, storage nodes, compute nodes and GPU nodes. See also [Technical Specifications](/docs/umbrella/specifications/)
- During the downtime/maintenance no compute jobs will be running nor can be started or scheduled.
- All running jobs on Monday 12 February 2024 09:00 will be cancelled.
- All login nodes will be rebooted killing any processes running and the nodes are unavailable during maintenance

## What do you need to do?

- Make sure your jobs are finished before Monday 12 February 2024 or that they are able to continue after they were (hard) killed/cancelled.
- Do not try to use the cluster in any way during the maintenance window.
- Check if the applications/code that you are using is still able to execute on the new OS after the maintenance.

:::danger

Data (incl. home directories) in the HPC Cluster is NOT backed up. The HPC Cluster is not a solution for archiving your work!

You are FULLY responsible for your own data management!
:::

## Questions?

For questions and remarks please contact [hpcsupport@tue.nl](mailto:hpcsupport@tue.nl)
