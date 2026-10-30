---
title: Environment modules available
slug: documentation/software
tags:
  - Software
---

Available environment modules in the TU/e Umbrella HPC cluster are for software build from source or binaries and are installed in a central location, available to all nodes (including the login nodes) in the HPC Umbella Cluster.

The following modules are already available, on request new ones can be added.

[Umbrella Commercial software modules](/documentation/software/commercial/)

:   For most of these modules a license is needed. More info: [Licenses](/documentation/software/licenses/)

[Umbrella Non-Commercial software modules](/documentation/software/non-commercial/)

:   Open Source software or free to use, the Open Source License may vary.

[EESSI software modules](/documentation/software/eessi/)

:   The European Environment for Scientific Software Installations (EESSI) provides a collection of software modules for research and academic use. EESSI is also available on Snellius [Snellius EESSI wiki](https://servicedesk.surf.nl/wiki/spaces/WIKI/pages/127336516/EESSI+software+environment) and other European HPC clusters.

[Python related software modules](/documentation/software/python/)

:::note[Environment modules are not Python packages]
Software modules are **not** python modules but they do have a relation, loading specific software modules will also make Python modules available for 'import'
:::

---

![Lmod logo](/legacy/documentation/software/Lmod-logo.png)

: The TU/e Umbrella HPC cluster uses [lmod](https://lmod.readthedocs.io/) a LUA based environment module system.
