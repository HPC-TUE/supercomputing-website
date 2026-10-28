---
title: "Step 1: Prerequisites"
slug: docs/umbrella/steps/access/ssh/step-1
---

<div class="stepper-wrapper">
  <div class="stepper-item active">
    <div class="step-counter">1</div>
    <div class="step-name">Prerequisites</div>
  </div>
  <div class="stepper-item">
    <div class="step-counter">2</div>
    <div class="step-name">Generate Keypair</div>
  </div>
  <div class="stepper-item">
    <div class="step-counter">3</div>
    <div class="step-name">Using Public Keys</div>
  </div>
  <div class="stepper-item">
    <div class="step-counter">4</div>
    <div class="step-name">Using Private Keys</div>
  </div>
  <div class="stepper-item">
    <div class="step-counter">5</div>
    <div class="step-name">Completed</div>
  </div>
</div>

1. **Ensure everything is up-to-date**:

    Install the latest updates of your [Operating System](https://en.wikipedia.org/wiki/Operating_system).

    :::tip[Keep your software up-to-date!]

    Regularly check and install updates of your operating system and installed software.
    :::

2. **Install required software**:

    Begin by selecting your current [operating system](https://en.wikipedia.org/wiki/Operating_system), as
    this will determine how you generate and use your SSH keys. If you already have done this before, you can skip this
    step and click the **Continue** button below.

    **Windows**

    **MobaXterm**

    For Windows users, we recommend installing MobaXterm. Follow the steps below to download and install MobaXterm.

    1. **Visit the MobaXterm Website**

        Directly download MobaXterm from the [official website](https://mobaxterm.mobatek.net).

    2. **Select the Edition**

        The free [Home Edition](https://mobaxterm.mobatek.net/download-home-edition.html) is
        generally adequate, offering a choice between a Portable Edition and an Installer Edition.

        - If uncertain, opt for the **Installer Edition** for ease of use.

    **PowerShell**

    OpenSSH should be available by default on most Windows 11 installations. For Windows 10 or if manual installation is required, refer to the [Microsoft documentation](https://learn.microsoft.com/en-us/windows-server/administration/openssh/openssh_install_firstuse?tabs=gui#install-openssh-for-windows) for further instructions.

    !!! note "Only install the "OpenSSH Client"."

        You'll only need to install the **OpenSSH Client**! Please **do not** install the "OpenSSH Server" unless you're sure it's needed.

    <details>
    <summary>GUI Applications/X11 Forwarding</summary>

    For loading X11/GUI applications from the terminal, consider installing the following tool: [VcXsrv](https://sourceforge.net/projects/vcxsrv/)

    This will facilitate GUI applications and X11 forwarding on your system.

    </details>

    **Linux**

    No extra software is needed. SSH is usually already installed.

    Please refer to documentation of your [Linux distro](https://www.cyberciti.biz/faq/find-linux-distribution-name-version-number/) if this isn't the case.

    **MacOS**

    You don't need to install anything extra. SSH is already set up and ready to use in the [terminal](https://support.apple.com/guide/terminal/open-or-quit-terminal-apd5265185d-f365-44cb-8b09-71a064a42125/mac).

    :::note[Other SSH clients]

    While there are many software solutions available for SSH. It's not something we'll actively support and is at your own risk.
    :::

[Continue](/docs/umbrella/steps/access/ssh/step-2/)
