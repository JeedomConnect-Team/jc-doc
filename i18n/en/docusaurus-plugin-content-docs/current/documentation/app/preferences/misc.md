---
title: Language, updates and debug
keywords: ["update", "language", "English", "French", "debug mode"]
---

## Updates *(Android APK and computers)* {#updates}

This card exists in the APK version for Android and on computers (Windows, macOS, Linux). The versions of the Play Store and the App Store are updated by their store.

- **Check for updates**: shows the installed version and looks for the latest published version.
- **Check automatically**: looks for new versions when the app opens, then every 12 hours at most.
- **Install without asking** *(computer)*: the update installs by itself when the window is closed, then the app starts again without being shown. Requires keeping the app next to the clock when the window is closed.

When a version is available, the app offers **Update**, **Later** or **Skip this version**. It is downloaded from GitHub, checked, then installed; the app closes during the installation. On Android, the first time, the system asks you to allow JeeConnect to install unknown apps.

### "Update" does nothing on 1.31.0 *(Android APK)* {#update-1310}

Version 1.31.0, still named "Jeedom Connect" on the phone, doesn't show the permission request: tapping **Update** has no effect. The Play Store versions are not affected. To move to the next version:

1. In the app, tap **Update** and leave it open.
2. In the Android settings, open **Apps → Jeedom Connect → Install unknown apps** (the name varies between phones) and turn the permission on.
3. Go back to the app: the download starts by itself. If not, tap **Check for updates** again.
4. Confirm the installation. If Play Protect suggests a scan, accept it, or tap **More details** then **Install without scanning**.

You can also download the APK from [GitHub](https://github.com/JeedomConnect-Team/JeedomConnect/releases/latest) and install it over the app, without uninstalling it: your settings are kept.

## Language {#langue}

Language of the app: **Automatic** (that of the device), French, English, Spanish, Catalan, German or Italian. The change applies at once.

## Debug {#debug}

<Figures>
  <Figure src="/img/app/prefDebug.png" alt="The Debug card" width="360px" />
</Figures>

### Enable logs {#activer-les-logs}

Records the activity of the app in a file, on the device.

:::warning
The logs can slow the app down: turn them on while you reproduce a problem, then turn them off.
:::

### Log access {#accès-aux-logs}

Shows the [logs](/docs/documentation/app/pages/logs#les-logs-de-lapplication) recorded, to **share** or to **clear**. Read them again before publishing them: they may contain the address of your Jeedom and your API key.

### Performance measurements {#mesures-de-performance}

- **Page transitions** *(Android)*: animations when pages open and when the bottom menu changes. Turn them off if the app isn't smooth.
- **Enable measurements**: measures how responsive the app is, if it is slow. Restart the app to measure the startup too, use it normally, then come back here and tap **Update** to get the report. **Share** lets you send it with your request for help, **Reset** starts the measurements again.
