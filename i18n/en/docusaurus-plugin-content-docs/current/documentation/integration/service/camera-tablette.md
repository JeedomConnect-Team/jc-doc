---
title: The device as a camera
description: "Streaming the camera of an Android tablet on the local network, and detecting faces."
keywords: ["streaming", "wall tablet", "surveillance", "baby monitor", "motion detection"]
---

:::note
This feature is only available in the **APK version** for Android, with the [service](./android.md) on.
:::

A wall tablet can also be used as a camera. Its picture is streamed in **RTSP** on your local network, to be shown in a [Camera widget](/docs/documentation/widgets/types/camera), recorded by Frigate or used by another program.

<Steps>

1. Open `Preferences` → `Service and actions` → `Service management`.
2. In the **Video streaming service** card, check **Activate**.
3. Write down the address shown, in the form `rtsp://<ip of the device>:<port>`.

</Steps>

| Option | Effect |
|---|---|
| **Face detection** | Updates the `Visage présent` (Face present) command when someone is in front of the device |
| **Port** | The port of the stream |
| **Source of the stream** | Front or back camera |
| **Disable audio** | The picture without the sound |
| **Camera orientation** | Landscape or portrait |
| **Horizontal flip** | Swaps the left and the right |
| **Resolution**, **Bitrate** | The quality of the picture |

*Example*: with `Visage présent`, the tablet lights up when you stand in front of it, and turns off when you leave.

A scenario can start and stop the streaming with the [`Modifier Préférences Appli`](/docs/documentation/plugin/equipment/actions#preferences) (Change app preferences) command, parameter `Activer le serveur de streaming` (Enable the streaming server).
