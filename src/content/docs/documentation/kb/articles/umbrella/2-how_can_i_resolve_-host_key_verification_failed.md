---
title: How can I resolve 'Host key verification failed'?
slug: documentation/kb/articles/umbrella/2-how_can_i_resolve_-host_key_verification_failed
tags:
  - Umbrella
  - Knowledge Base
  - SSH
---

This error suggests a mismatch in known host keys.

- **Windows (MobaXterm)**: Navigate to Settings > Configuration > SSH for host key management.
- **Windows (OpenSSH), Linux, MacOS**: Edit or remove the conflicting entry in the ~/.ssh/known_hosts file. Use the
  following command to remove the host entry:
    ```shell
    ssh-keygen -R hpc.tue.nl
    ```

To verify the SSH key fingerprints from the server you can consult the following table:

| Key Length | Fingerprint                                        | Hostname   | Key Type           |
|------------|----------------------------------------------------|------------|--------------------|
| 256        | SHA256:4+mAJLnlvzJxodrsm2gHLuL+xZUUE+p3csWY9vUpaYo | hpc.tue.nl | ECDSA              |
| 256        | SHA256:Gev3AI5J7V9NWZRjmEfouU37ygEpIyF4pGSYumJ+lIc | hpc.tue.nl | ED25519            |
| 3072       | SHA256:iQY0NCJzN+P22vrBcqSX8jEYofGZd8TDKZrAv4c5hQ0 | hpc.tue.nl | RSA                |
