---
title: Slurm Viewer
slug: docs/umbrella/steps/jobs/slurmviewer
---

Slurm Viewer^[](https://gitlab.com/lkeb/slurm_viewer)^ (**slurm-viewer**) is a Graphical Command Line
Interface to the Slurm Scheduler. View the status of a SLURM cluster, including nodes and partitions/queues. It is
available as a [module](/docs/umbrella/steps/software/) on the login node and needs initialization once.

Load the module

```shell
[user@umbrella]$ module load Umbrella/2024
[user@umbrella]$ module load SlurmViewer
```

Start SlurmViewer

```shell
[user@umbrella]$ slurm-viewer
```
The interface can be used with a mouse (it's clickable)

![SlurmViewerExample](/legacy/documentation/steps/jobs/SlurmViewerExample.png)
