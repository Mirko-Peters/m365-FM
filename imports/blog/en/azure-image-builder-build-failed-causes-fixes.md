---
title: "Azure Image Builder Build Failed: Common Causes and Fixes"
summary: "Azure Image Builder build failed? Most failures come from identity permissions, network paths, timeouts or scripts. Check run status and customization.log."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [azure-image-builder, managed-identity, azure-compute-gallery, hashicorp-packer, azure-policy]
video: UGlA2QeKYbs
video_title: "Mastering Azure Image Builder: Automate Your VM Images"
video_date: 2026-12-02
keypoints:
  - "Azure Image Builder template submission errors show up on the image template itself; check ProvisioningState and ProvisioningErrorMessage."
  - "For a failed build, LastRunStatus shows where the run stopped and customization.log in the packerlogs container shows which customizer failed."
  - "Azure Image Builder needs a user-assigned managed identity and has no access to resources in other resource groups unless you grant it explicitly."
  - "A script or inline command that returns a nonzero exit code fails the build, and a script waiting for input runs until the build timeout."
  - "The default build timeout is 4 hours, and the default Gen1 build VM Standard_D1_v2 can run out of resources on Windows builds."
  - "IP-based allow-listing of Azure Image Builder service IPs on a storage firewall is not supported; use an ACI subnet allowed in the storage firewall."
faq:
  - q: "Can I update an existing Azure Image Builder template after a failed build?"
    a: "Not in place. Microsoft documents the error 'Update/Upgrade of image templates is currently not supported' and says to delete the failed template and submit it again. Keep the template definition in source control so a resubmit is quick."
  - q: "Why does my build fail with 'Azure Container Instances provider not registered'?"
    a: "Image Builder runs part of every build in a temporary Azure Container Instance. Register the provider with az provider register -n Microsoft.ContainerInstance and start the build again. Each build can use up to one container instance with four standard cores, so check that quota too."
  - q: "Does the build VM have access to my managed identity during the build?"
    a: "No. Microsoft states that Image Builder uses the user-assigned identity only when the template is submitted, and the build VM does not have access to it during the build. Scripts that need private files must reach them through storage access granted to the identity and a network path that works."
  - q: "My Azure DevOps pipeline shows 'Operation was canceled'. Is the image broken?"
    a: "This usually means the pipeline gave up, not the build itself. Microsoft notes that Microsoft-hosted agents stop after 60 minutes for private projects. Host your own agent or shorten the build so the pipeline waits long enough."
  - q: "Should I give the Image Builder identity Contributor on the subscription to stop permission errors?"
    a: "No. Microsoft lists the specific actions the identity needs, such as image write and gallery version write on the distribution resource group. My recommendation: use a custom role with those actions per resource group, so a faulty script or a misused identity cannot touch the rest of the subscription."
---

When an Azure Image Builder build fails, the cause is rarely the image itself. It is almost always one of four things around it: missing permissions for the managed identity, a network path the build VM can't use, a timeout or undersized build VM, or a script that returns an error or waits for input. Start with the run status, then read customization.log.

Azure VM Image Builder is a managed Azure service built on HashiCorp Packer. It creates a temporary build VM, runs your customizers in order, generalizes the result and distributes it to Azure Compute Gallery, a managed image or a VHD. Every step has its own way to fail, so the first job is to find out which step stopped. For the template format and the AVD route, see [Azure Image Builder for AVD: building images as code](https://www.m365.fm/community/u/mirko-p/blog/azure-image-builder-for-avd-building-images-as-code/).

## Common Azure Image Builder build errors at a glance

| Error message | Likely cause | Fix |
|---|---|---|
| `Not authorized to access the resource`, `AuthorizationFailed` | Managed identity lacks a role | Grant the missing action on the right resource group |
| `Error downloading '<file>' to '<local file>'` | File unreachable, wrong name or unsupported cipher suite | Store files in an Azure storage account with a working network path |
| `context deadline exceeded` | Build ran past `buildTimeoutInMinutes` (default 4 hours) | Find the last customizer; remove prompts, raise the timeout or VM size |
| `Cancelling builder after context cancellation` | Service lost contact over port 22 or 5986 | Check scripts that change the firewall, SSH or WinRM |
| `Packer build command has failed: exit status 1` | A customizer failed | Search customization.log for `(telemetry)` |
| `IMAGE_STATE_UNDEPLOYABLE` | Sysprep ran before the guest agent was ready | Use a larger VM or add a 60-second sleep |
| `Azure Container Instances provider not registered for your subscription` | Provider missing in the subscription | Run `az provider register -n Microsoft.ContainerInstance` |
| `RequestDisallowedByPolicy` | Azure Policy blocks a build resource, for example a Key Vault with public access disabled | Check the policy assignment; Image Builder needs the key vault with public access enabled |

## Where do I find the Azure Image Builder error?

Check the status on the image template first, then the logs in the staging resource group. Which property you read depends on whether the template was rejected or the build failed.

- **Template rejected on submission:** the error is on the template, not in customization.log. Read `ProvisioningState` and `ProvisioningErrorMessage` with `Get-AzImageBuilderTemplate` or `az image builder show`.
- **Build failed:** read `LastRunStatus` and `LastRunStatusMessage`, then open the storage account in the `IT_` staging resource group, the `packerlogs` container, and the folder of the run. Download `customization.log`, or `validation.log` if validation failed.
- **Build still running:** open the container instance `vmimagebuilder-build-container-...` in the staging group and use the **Logs** tab.

Microsoft's tip for long logs: search for `(telemetry)` to find the customizer that failed. A generic message such as `Packer build command has failed: exit status 1` only tells you to look there.

## Which errors point to permissions?

Errors like `Not authorized to access the resource`, `AuthorizationFailed` or `The resource operation completed with terminal provisioning state 'Failed'` usually mean the identity lacks a role; Microsoft also names a conflict with the staging resource group as a cause of the terminal "Failed" state. Azure Image Builder requires a **user-assigned [managed identity](https://www.m365.fm/entity/managed-identity/)**, and it has no access to resources in other resource groups of the subscription until you grant it.

Grant only the actions the build needs:

| Task | Required actions or role | Scope |
|---|---|---|
| Distribute a managed image | `Microsoft.Compute/images/write`, `read`, `delete` | Distribution resource group |
| Distribute to Azure Compute Gallery | Image actions plus `galleries/read`, `galleries/images/read`, `galleries/images/versions/read` and `versions/write` | Gallery resource group |
| Customize an existing custom image | `Microsoft.Compute/images/read` | Source resource group |
| Use an existing virtual network | `Microsoft.Network/virtualNetworks/read`, `subnets/join/action` | VNet resource group |
| Read scripts from a private container | Storage Blob Data Reader | The storage container |

Microsoft also documents one case that needs more: with a preexisting resource group and VNet and a Windows source image, an error on `Microsoft.Compute/disks/write` is fixed by giving the Azure Virtual Machine Image Builder service principal Contributor on that resource group.

My rule of thumb: when a build fails on permissions, add the one missing action, never a broad role. The build identity should not become an all-access account.

## Why can't the build VM reach my files?

If the log shows `Error downloading '<file>' to '<local file>'`, the file is unreachable or the name is wrong. Microsoft notes that some repositories use cipher suites the service doesn't support and recommends storing files in an Azure storage account.

Private storage needs two things: Storage Blob Data Reader for the identity, and a network path. The build VM itself does not get the managed identity during the build, so check how your scripts download files. For a storage account behind a firewall, Microsoft requires that you bring both your own build VM subnet and a container instance subnet (`subnetId` and `containerInstanceSubnetId`, API version 2024-02-01 or later), delegate the container subnet to `Microsoft.ContainerInstance/containerGroups`, and allow it in the storage firewall. IP-based allow-listing of Image Builder service IPs is not supported.

Two more network traps: `Cancelling builder after context cancellation` means the service lost contact with the build VM over port 22 (Linux) or 5986 (Windows), often because a script changed the firewall or WinRM. And the `File` customizer is meant for downloads under 20 MB; for larger installers, download in a script.

## Why does my build time out?

The build exceeded `buildTimeoutInMinutes`, which defaults to 4 hours. The message reads `context deadline exceeded`. Find the last customizer in the log; a hidden interactive prompt is the usual reason.

Resource exhaustion is the second cause. The default build VM for Gen1 images, Standard_D1_v2, has 1 vCPU and 3.5 GB of memory (Gen2 images default to Standard_D2ds_v4), and Microsoft lists low-resource errors (exit code 101) and a hanging Windows Modules Installer as symptoms. Set a larger VM size in the template. A `context deadline exceeded` while waiting for Azure Compute Gallery means replication didn't finish in time; raise the timeout. See [Azure Compute Gallery versions and replication](https://www.m365.fm/community/u/mirko-p/blog/azure-compute-gallery-for-avd-images-versions-and-replication/) for planning replicas.

## How do I stop scripts from breaking the build?

Azure Image Builder fails the build when a script or inline command returns a nonzero exit code. Scripts must exit with 0 and must not wait for input, so use silent install switches such as `apt-get install -y`.

My recommendation, also the advice from the video: test every script on a normal VM first, keep scripts small with one job each, and make a script fail loudly when a required step didn't complete. A script that reports success after an installer failed produces a bad image quietly. For Windows Server 2016, Microsoft documents restart error 1190 and advises raising `restartTimeout` from 15 to 30 minutes.

Generalization can fail too. If customizations finish in under about three seconds, Sysprep can run before the guest agent is ready, ending in `IMAGE_STATE_UNDEPLOYABLE`; Microsoft suggests a larger VM or a 60-second sleep. Background on generalizing is in [Sysprep explained](https://www.m365.fm/community/u/mirko-p/blog/sysprep-explained-generalizing-a-windows-image-for-avd/).

## What if the template is correct but the build still fails?

Look outside the template. `Azure Container Instances provider not registered for your subscription` needs `az provider register -n Microsoft.ContainerInstance`. `RequestDisallowedByPolicy` points to Azure Policy; Microsoft names a key vault with public network access disabled as one documented cause; Image Builder doesn't support that configuration, so the key vault needs public access enabled. Azure Container Instances quota and too many parallel builds also stop builds.

Some messages are harmless: `Builds finished but no artifacts were created` can be ignored, and `Error deleting resource. Will retry.` is mostly harmless because deletions are retried. Confirm in the logs or the staging resource group before you treat it as the cause.

## Sources

- https://learn.microsoft.com/en-us/azure/virtual-machines/linux/image-builder-troubleshoot
- https://learn.microsoft.com/en-us/azure/virtual-machines/linux/image-builder-permissions-cli
- https://learn.microsoft.com/en-us/azure/virtual-machines/linux/image-builder-networking
- https://learn.microsoft.com/en-us/azure/virtual-machines/image-builder-overview
- https://learn.microsoft.com/en-us/azure/virtual-machines/linux/image-builder-json
