---
title: "Azure IoT Hub Device Provisioning Service: How to Use DPS"
summary: "Azure IoT Hub Device Provisioning Service (DPS) assigns devices to the right IoT hub at first boot, so no hub connection string is baked into the image."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [azure-iot-hub-device-provisioning-service, azure-iot-hub, azure-functions, iot-hub-device-twin, industrial-iot]
video: uyT6Zo11FcU
video_title: "Azure IoT Hub vs DPS: How to Provision 100,000 Devices"
video_date: 2026-12-06
keypoints:
  - "Azure IoT Hub Device Provisioning Service (DPS) registers a device in the right linked IoT hub at runtime, so the factory image needs no IoT hub connection string."
  - "DPS supports three attestation methods: X.509 certificates, TPM and symmetric keys. Microsoft recommends X.509 or TPM for stringent security requirements."
  - "Enrollment groups support X.509 and symmetric key attestation. TPM devices use individual enrollments."
  - "DPS offers four allocation policies: evenly weighted distribution (default), lowest latency, static configuration and custom allocation through an Azure Function."
  - "A DPS instance handles 1,000 device registrations per minute by default and can link up to 50 IoT hubs, a limit that can't be raised."
  - "Microsoft recommends not provisioning on every reboot: cache the hub assignment and re-register only when the hub connection fails."
faq:
  - q: "Does every device need its own enrollment in DPS?"
    a: "No. An enrollment group covers every device that shares an attestation method, such as all devices whose X.509 certificates chain to one CA certificate. Individual enrollments are for single devices, TPM devices or exceptions that need their own settings, such as a desired device ID."
  - q: "Can I use DPS with only one IoT hub?"
    a: "Yes. Zero-touch provisioning to a single hub is one of the scenarios Microsoft lists for DPS. Keep the default evenly weighted policy and link only that hub. You gain per-device credentials and the option to add hubs later without reimaging devices."
  - q: "How do I block a compromised device or batch?"
    a: "Disable its enrollment entry. For X.509, DPS walks the certificate chain from the leaf upward and applies the first entry it finds. A disabled group entry for an intermediate certificate blocks every device under it, while a disabled individual entry blocks only that device."
  - q: "Does DPS stay in the data path after provisioning?"
    a: "No. After DPS returns the hub and device ID, the device connects and talks to its IoT hub directly. DPS is involved again only when the device requests reprovisioning."
  - q: "Can DPS provision nested IoT Edge devices?"
    a: "No. Microsoft Learn states that DPS doesn't support provisioning nested IoT Edge devices in parent and child hierarchies. Plan a separate onboarding path for those gateways."
---

Azure IoT Hub Device Provisioning Service (DPS) is the Azure service that decides, at a device's first boot, which IoT hub it joins and with which identity. You need DPS once devices ship from one factory image to many sites, hubs or customers. Connection strings work for ten devices; for 100,000, DPS is the safer default.

This guide covers how DPS works, attestation, allocation, setup and fleet-scale limits.

## What does the Azure IoT Hub Device Provisioning Service do?

DPS registers devices in the right IoT hub without human intervention. The device knows only the global endpoint `global.azure-devices-provisioning.net`, the ID scope of your DPS instance and its own credentials. At runtime:

1. The device connects to DPS and presents its credentials.
2. DPS checks the enrollment list, picks a linked hub and registers the device there.
3. DPS returns the hub and device ID.
4. The device connects to that hub directly. DPS is out of the loop until reprovisioning.

DPS can only assign devices to **linked IoT hubs**. Linked hubs can sit in any Azure region and in other subscriptions.

## When should you use DPS instead of connection strings?

Use DPS when the factory can't know the final hub or when one leaked secret must not compromise the fleet. A connection string in a standard image is a shared secret: if it leaks, every device built from that image is exposed.

Microsoft lists these DPS scenarios: zero-touch provisioning without hub details in the factory, load balancing across hubs, routing devices to their owner's solution (multitenancy), isolating solutions by use case, connecting to the lowest-latency hub, reprovisioning after a change, and rolling keys when you don't use X.509.

My rule of thumb: if a device leaves a building you control, give it a DPS bootstrap path, not a hub connection string.

## Which attestation method should you choose?

Attestation is how a device proves its identity to DPS. Pick it before production starts, because it defines what the factory injects and records.

| Method | How the device proves identity | Enrollment types | Best fit |
|---|---|---|---|
| X.509 certificates | Leaf certificate that chains to a verified CA certificate | Individual or enrollment group | Large fleets with a PKI, per-batch or per-customer control |
| TPM | Nonce challenge against the TPM endorsement key | Individual only | Hardware-bound identity on managed gateways |
| Symmetric key | SAS token signed with a shared key | Individual or enrollment group | Prototypes, legacy devices, low security requirements |

**X.509** scales best. An enrollment group is tied to a root or intermediate CA certificate, and every device whose chain includes it can register. The device must send its full chain up to the verified certificate, or authentication fails. Microsoft strongly recommends an HSM on production devices to protect the private key.

**TPM** binds identity to the chip, so a cloned OS disk doesn't carry the identity to another board. TPM works only with individual enrollments, so the factory must capture each device's endorsement key and feed it into enrollment. A wrong mapping rejects a healthy device in the field.

**Symmetric key** is the simplest option. Microsoft describes it as a "Hello world" approach and recommends TPM or X.509 for stringent security requirements. With groups, each device gets a derived key (HMAC-SHA256 of its registration ID with the group key). The group key itself must never land on a device.

## How do DPS allocation policies work?

An allocation policy decides which linked hub a device gets:

- **Evenly weighted distribution** (default): DPS uses a weighted hash. With the default equal weights, linked hubs are equally likely to receive devices, and you can adjust a hub's allocation weight.
- **Lowest latency**: the device goes to its lowest-latency hub, which is how you geo-shard a global fleet.
- **Static configuration**: the hub named in the enrollment entry wins.
- **Custom allocation**: DPS calls your [Azure Function](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-functions-when-to-use/) with device and enrollment data, and the function returns the hub and, optionally, an initial device twin. Custom can't be the instance default, so set it on the enrollment. Use it for multitenancy based on sales transaction data.

My recommendation: start with static or evenly weighted per enrollment group and move to custom allocation only when the rule depends on data outside DPS, such as which customer bought the device.

## How do you set up DPS for a device fleet?

Set up DPS in this order:

1. **Link your IoT hubs** (up to 50 per DPS instance).
2. **Pick the attestation method** from the table above.
3. **Create enrollments:** groups for X.509 or symmetric key batches, individual entries for TPM devices and exceptions.
4. **Set the allocation and reprovisioning policy** on each enrollment.
5. **Configure the device** with the global endpoint, the ID scope and its own credentials.

## How do you provision 100,000 devices without hitting limits?

Microsoft Learn lists these defaults for one DPS instance:

| Limit | Default | Adjustable |
|---|---|---|
| Device registrations | 1,000 per minute | Yes |
| Registrations / individual enrollments | 1,000,000 each | Yes |
| Enrollment groups (X.509) | 100 | Yes |
| Enrollment groups (symmetric key) | 100 | No |
| Linked IoT hubs | 50 | No |
| Device polling | 5 per 10 seconds per device | No |

At the default rate, 100,000 devices registering at once need at least 100 minutes. Plan around that:

- **Don't provision on every reboot.** Cache the assigned hub on the device, connect directly, and go back to DPS only if that connection fails. A registration status lookup also counts against the registration limit.
- **Back off properly.** For HTTP 429, wait for the Retry-After header. For 5xx errors, use exponential backoff with the first retry at least five seconds later.
- **Roll out updates in phases.** A fleet-wide re-registration can exceed the quota.

## What happens when a device moves or is replaced?

Each enrollment carries a reprovisioning policy. **Reprovision and migrate data** (the default) moves the device and its updated [device twin](https://www.m365.fm/entity/iot-hub-device-twin/) state to the new hub. **Reprovision and reset to initial config** applies the initial configuration stored in DPS, which suits a factory reset. **Never reprovision** keeps the device on its hub and exists for backward compatibility.

A replacement unit brings its own TPM or certificate identity. Your service process must enroll it and link it to the failed device's asset record.

## What happens after DPS provisions a device?

DPS solves onboarding, not data flow. Once the device is in its hub, IoT Hub handles identity, twins and commands, and [IoT Hub message routing](https://www.m365.fm/entity/iot-hub-message-routing/) sends telemetry onward. If you are still deciding between a device hub and a plain ingestion stream, read [Azure IoT Hub vs Event Hubs](https://www.m365.fm/community/u/mirko-p/blog/azure-iot-hub-vs-event-hubs/) first.

## Related

- [Azure IoT Hub Device Provisioning Service](https://www.m365.fm/entity/azure-iot-hub-device-provisioning-service/)
- [Azure IoT Hub](https://www.m365.fm/entity/azure-iot-hub/)
- [Industrial IoT](https://www.m365.fm/entity/industrial-iot/)

## Sources

- [What is Azure IoT Hub Device Provisioning Service? (Microsoft Learn)](https://learn.microsoft.com/azure/iot-dps/about-iot-dps)
- [IoT Hub Device Provisioning Service terminology (Microsoft Learn)](https://learn.microsoft.com/azure/iot-dps/concepts-service)
- [X.509 certificate attestation (Microsoft Learn)](https://learn.microsoft.com/azure/iot-dps/concepts-x509-attestation)
- [Symmetric key attestation (Microsoft Learn)](https://learn.microsoft.com/azure/iot-dps/concepts-symmetric-key-attestation)
- [TPM attestation (Microsoft Learn)](https://learn.microsoft.com/azure/iot-dps/concepts-tpm-attestation)
- [IoT Hub Device reprovisioning concepts (Microsoft Learn)](https://learn.microsoft.com/azure/iot-dps/concepts-device-reprovision)
- [How to use allocation policies (Microsoft Learn)](https://learn.microsoft.com/azure/iot-dps/how-to-use-allocation-policies)
