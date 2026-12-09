---
title: Spike-1 GPU Cluster
---

Spike-1 is TU/e's most powerful GPU system: four NVIDIA DGX B200 servers with 32 B200 GPUs in total. It is built for AI research that needs a lot of GPU power or memory, such as training large models across several GPUs. You run your work in containers, which Run:ai schedules on the GPUs, and you get support from the AI engineers of the Supercomputing Center.

## Spike-1 and Spike-A

Spike-1 and Spike-A are hosted and run in the same place at TU/e, but they are separate systems for different users:

|  | Spike-1 | Spike-A |
|---|---|---|
| **For** | TU/e researchers and students | Companies and organisations, mainly in Brabant |
| **Hardware** | 4 NVIDIA DGX B200 servers (32 B200 GPUs) | NVIDIA DGX B300 servers |
| **Provided by** | TU/e Supercomputing Center | [Supercomputing Brabant](https://www.supercomputingbrabant.nl), with TU/e |
| **How to get access** | [Apply as a TU/e researcher](#how-to-apply) | Through [Supercomputing Brabant](https://www.supercomputingbrabant.nl) |

The rest of this page is about Spike-1. Supercomputing Brabant is a regional initiative that helps companies in Brabant use AI computing, with expert support. TU/e is a founding partner and hosts its systems.

## Is Spike-1 right for your project?

Spike-1 is meant for work that really needs this hardware. If your project runs fine on one GPU, start on [Umbrella](/umbrella/) or [Snellius](https://www.surf.nl/en/services/snellius-the-national-supercomputer) instead.

Spike-1 is a good fit if your project needs, for example:

- Training across several GPUs or several servers
- More GPU memory than other systems offer
- Features of the newest NVIDIA GPUs (Blackwell), such as FP4 precision
- The NVIDIA AI Enterprise software
- More capacity or longer run times than Umbrella or Snellius allow

You don't need to tick every box. Not sure? [Contact us](https://tue.topdesk.net/tas/public/ssp/content/detail/service?unid=eb5df64a462d462da58051df1095be64) and we'll help you choose.

## What you get

|  |  |
|---:|---|
| Hardware | 4× [NVIDIA DGX B200](https://www.nvidia.com/en-us/data-center/dgx-platform/), 32 NVIDIA B200 GPUs |
| Connections | NVLink between the GPUs in a server, InfiniBand between servers |
| Storage | 250 TB of fast [DDN](https://www.ddn.com/) storage |
| Scheduling | [Run:ai](https://www.nvidia.com/en-us/software/run-ai/) |
| Containers | Your own container images, stored in the Harbor registry |
| Software | [NVIDIA AI Enterprise](https://www.nvidia.com/en-us/data-center/products/ai-enterprise/) (full licence) |
| Hosted LLMs | Open large language models through an OpenAI-compatible API (see below) |
| Log in | [spike.run.ai](https://spike.run.ai) |
| Documentation | [docs.spike.tue.nl](https://docs.spike.tue.nl) |

**How you work on Spike-1:** you package your code and software in a container image, and submit it as a workload in Run:ai. Run:ai gives your workload the GPUs it asks for. This keeps your environment the same every time you run it. The [Spike documentation](https://docs.spike.tue.nl) explains it step by step, and we help you during onboarding.

## Hosted large language models

TU/e researchers with Spike-1 access can use open, sovereign LLMs that run on Spike-1 itself, through an OpenAI-compatible API, with no outside company in between. The API is reachable from the TU/e network or over VPN. See the [announcement](/blog/2026/spike-1-provides-sota-sovereign-llms-access-to-all-tue-researchers/) for how to request access, and [LLM hosting](https://docs.spike.tue.nl/llm-hosting/) for the details.

## How to apply

1. Check that your department is one of the associated departments below.
2. Fill in the [Spike-1 request form](https://tue.topdesk.net/tas/public/ssp/content/serviceflow?unid=93e8b8b00471499593597171aaddaf34) in TopDesk.
3. An AI engineer of the Supercomputing Center discusses your project with you and helps you get started.

> **Important**
>
> Access to Spike-1 is for a fixed period. When it ends, your access, data and workloads are **deleted**. Plan where you keep your results in your data management plan.

### Associated departments

| Abbreviation | Department or institute |
|---:|---|
| EAISI | Eindhoven Artificial Intelligence Systems Institute |
| M&CS | Mathematics & Computer Science |
| EE | Electrical Engineering |
| BME | Biomedical Engineering |
| ME | Mechanical Engineering |
| ID | Industrial Design |
| CE | Chemical Engineering & Chemistry |
| IEIS | Industrial Engineering & Innovation Sciences |
| EHCI | Eindhoven Hendrik Casimir Institute |

## Data rules

Spike-1 follows the same security rules as Snellius. You may **not** use Spike-1 for:

- Personal data that is not anonymised or pseudonymised
- Processing live data from end users
- Data classified above "high"

Ask your data steward if you are unsure about your data.

## Support

The Supercomputing Center is TU/e's centre of excellence for AI computing. Our AI engineers help you get the most out of Spike-1: from building containers to distributed training and using the GPUs well. We work with you during onboarding and throughout your project, and we like to learn from your research too.

Questions? [Contact the Supercomputing Center](https://tue.topdesk.net/tas/public/ssp/content/detail/service?unid=eb5df64a462d462da58051df1095be64).
