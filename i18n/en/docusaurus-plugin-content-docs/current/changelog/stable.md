---
title: Changelog
description: "All the new features and fixes of JeeConnect, version by version, for the app and the Jeedom plugin."
keywords: ["what's new", "versions", "update", "version history", "fixes", "release notes"]
---

{/* English version of the page, for the site only: the app and the publishing scripts read the French file.
    In a version, only paragraphs, bullets, bold and links. The look of the site is made by
    src/rehype/changelog.js. */}

# Changelog

What changes in JeeConnect, version by version. The app and the plugin move forward together: keep [both up to date](/docs/documentation/intro#version-table).

<LinkCards>
  <LinkCard to="/download" icon="download" title="Updating the app">Phone, tablet, computer and car</LinkCard>
  <LinkCard to="/docs/help" icon="forum-outline" title="A problem after an update?">The usual solutions, and the forum</LinkCard>
</LinkCards>

## Version 2.0.2 (coming soon)

**Menus**

- [Bottom menu](/docs/documentation/app/apparence/menus#menus-du-bas): its position and its titles now have an automatic choice, according to the screen. At the bottom in portrait, on the left in landscape
- Fix position of the menu and titles that didn't follow your choice on a wide screen

**Plugin**

- Fix installation of the dependencies: it failed every time when the Python environment of the plugin was damaged. It is now created again automatically

## Version 2.0.1 (31/12/2026)

**Cameras**

- [Camera](/docs/documentation/widgets/types/camera) and [Frigate](/docs/documentation/widgets/types/frigate) widgets: new optional command “Arrêt du mouvement” (Stop the movement). The camera turns as long as the arrow is held and stops when you release it (app and plugin up to date)

**Widgets**

- A hidden element leaves its room to the others: large widget, card without a header, thermostat, lock...
- Long subtitles and texts of several lines use all the room available, and the members of a group show their subtitle
- Details of a widget: the history no longer appears twice, and it comes after the information
- Fix buttons cut off in a low widget
- Fix subtitle with a calculation such as “value * 3.25”: the calculation was shown instead of its result
- Fix room summary in the Classic style: an empty header took up room

**Display**

- Fix advanced grid on iPhone and iPad: in landscape, the layout of the portrait mode was used
- Fix advanced grid: the page of a layout without any menu had lost the places of its widgets with 2.0.0
- Fix bottom of a page left empty after typing a text in a window
- Fix lists of choices: the last lines of a short list could be hidden on a phone
- Fix top menus: the badge was cut off
- Fix location log: the times were shifted
- Update from GitHub (Android APK): an "Update ready" notification stays if the installation request does not appear

## Version 2.0.0 (31/12/2026)

Plugin and app: update both.

**The app is now called JeeConnect**

- New name and new display engine: smoother opening, scrolling and animations
- Nothing to do again after the update: your Jeedoms, your pages and your settings are kept, without signing in again.
- JeeConnect also comes to the computer, with the same pages, the same widgets and the same settings as on the phone ([download](/download))
- The app now also speaks German and Italian (Preferences → Language)

**New: dynamic widgets**

- A new style of widgets: tapping a widget opens a large view with all its controls, dragging on it sets the brightness of a light or the position of a shutter, tapping its icon turns it on or off. It is the new default style: a presentation is shown after the update, and you can keep or go back to the Classic style at any time in Preferences → Theme and interface → Widget look ([more info](/docs/documentation/widgets/apparence))
- Colors by family of widgets (lighting, heating, openings...): three palettes, or your own color for a family or a single widget
- The Rooms, Scenarios, Batteries, Health, Plugins, Messages and Timeline pages and the details of a widget are redesigned for this style. The [Batteries](/docs/documentation/app/pages/batteries), [Health](/docs/documentation/app/pages/health) and [Plugins](/docs/documentation/app/pages/plugins) pages first show what needs attention or an update, and the [Messages](/docs/documentation/app/pages/messages) page sorts the messages by day, with a filter by plugin. The [Timeline](/docs/documentation/app/pages/timeline) page shows the activity of the last 24 hours, with the icon and the state of your widgets
- A command with a confirmation is sent by sliding a knob, instead of the OK / Cancel window

**On a computer (Windows, macOS, Linux)**

- Notifications and actions received as long as the app is open, even with its window closed if it stays next to the clock. Those you missed are shown the next time it opens
- Battery, network, volume, disk and session of the computer sent to Jeedom, and commands of the equipment to act on the computer
- Wake word, starting with the computer, shortcuts of the app and unlocking with Windows Hello, Touch ID or the password of the session
- The app tells you when a new version is published and installs it. The “Install without asking” option does it by itself when the window is closed ([more info](/docs/documentation/app/preferences/misc#updates))

**Redesigned pages**

- [Automations](/docs/documentation/integration/programmation): the list first shows the next run, with the upcoming automations, those on an event and the disabled ones. Everything is set on a single page, and a sentence sums up when the automation runs
- Sign-in: the QR code of the equipment is offered first, with the camera or from a picture

**17 new widgets**

- [Lock](/docs/documentation/widgets/types/lock): lock, unlock, open the door if the lock allows it, with the state of the door, the battery and the last user
- [Garage door](/docs/documentation/widgets/types/garage): open, stop, close, or a single pulse command, with the opening or closing in progress
- [Siren](/docs/documentation/widgets/types/siren): trigger, stop, test, with the battery. Tapping its icon stops it, but never triggers it
- [Weather](/docs/documentation/widgets/types/weather): temperature, conditions, humidity, wind, rain, sun and forecast of the next 4 days. In the plugin, “Création automatique” (Automatic creation) fills the widget from your weather equipment thanks to the generic types
- [Energy](/docs/documentation/widgets/types/energy): where the electricity comes from and goes to between the solar panels, the battery, the grid and the house, with the figures of the day (production, consumption from the grid, injection, self-consumption, self-sufficiency). Also works with a meter alone
- [Tempo tariff](/docs/documentation/widgets/types/tempo): the color of today and of tomorrow (blue, white, red), the current off-peak or peak hours and the days left in the season, from the Rte Ecowatt Tempo or EDF Tempo plugins, or from your Linky
- [Air quality](/docs/documentation/widgets/types/air-quality): CO2, particles, VOC, CO and ATMO or AQI index, each on its own color scale, with the level of the worst measurement
- [Ventilation](/docs/documentation/widgets/types/fan): fan or mechanical ventilation, with the speeds, the oscillation and the modes
- [Water heater](/docs/documentation/widgets/types/water-heater): temperature, setpoint, hot water available, modes and consumption
- [Humidifier](/docs/documentation/widgets/types/humidifier) or dehumidifier: humidity, setpoint, tank to fill or empty, modes
- [Valve / watering](/docs/documentation/widgets/types/valve): open, close, open for a given time, with the flow, the volume and the soil moisture
- [Presence](/docs/documentation/widgets/types/presence): who is at home, with the photo or the initials of each person and the place of those who are away
- [Timer](/docs/documentation/widgets/types/timer): time left counting down, start, pause, resume, cancel
- [Counter](/docs/documentation/widgets/types/counter): add, remove, reset to zero, with a goal
- [Remote control](/docs/documentation/widgets/types/tv-remote): navigation, volume, channels, playback, number pad and shortcuts
- [Calendar](/docs/documentation/widgets/types/calendar): the events of Jeedom's Agenda plugin, with several calendars in the same widget, and a full page: schedule, day, 3 days, week, month and details of each event. Administrators can add, edit and delete events there
- [Robot](/docs/documentation/widgets/types/robot), vacuum or mower: state, battery, start, pause, send back to the base, locate, rooms, programs and modes, with the robot moving in the large view
- Also available in the car and in the Android device controls (for the siren: stop only; for the weather: the current temperature and conditions; for the energy: the current powers; for Tempo: the colors and the current period; for the ventilation, the water heater, the humidifier, the valve and the remote control: on / off only; for the robot: start and return to the base; for the air quality, the presence, the timer and the counter: display only; for the calendar: the event in progress or the next one). The lock and the garage door are also offered in the quick settings tiles
- A phone still on an older version of the app shows these widgets as a switch (lock, siren), a gate (garage door), a temperature (weather), a power (energy), a text (Tempo, calendar, robot) or, for the others, a switch or a simple value

**Shutter: blind with slats**

- The [Shutter](/docs/documentation/widgets/types/shutter#store-à-lamelles) widget can also set the tilt of the slats of a blind: with a slider, or with two open / close buttons

**Display**

- Clock of the header bar: both styles are redesigned, with the date, and are no longer cut. The buttons no longer go under the clock
- The weather of the clock now comes from one of your Weather widgets, whatever your weather plugin, chosen in the app (Preferences → Header bar → Clock weather) or in the plugin. The equipment chosen before remains shown as long as you don't change it ([more info](/docs/documentation/app/apparence/barre-du-haut#météo-de-lhorloge))
- “Forced display” option of a widget: new “Full width” choice, a card on the whole row whatever the number of cards per row
- Widget options: number of cards per row set separately in portrait and in landscape (automatic, or from 1 to 4 cards whatever the width of the screen, for example 2 cards on a phone in portrait). These two settings replace “Nombre max vignettes par colonne” (Max number of tiles per column) ([more info](/docs/documentation/app/apparence/widgets#cartes-par-ligne))
- Fix Button component: with a “None” or transparent background, a rectangle in the color of the theme (black in dark mode) remained behind the button
- Fix Rooms, Scenarios and Batteries pages: in landscape, the right edge went under the navigation bar or the notch of the phone
- Fix advanced grid: a menu in “Automatic” grid mode saved from the plugin didn't follow the general “Advanced grid” setting. If this setting is already on in your app, these pages switch to the advanced grid after the update; to keep one in a standard grid, choose “Standard” in the grid mode of its menu ([more info](/docs/documentation/app/mise-en-page/grille-avancee))

**JeeConnect in the car**

- Preferences → Car: as on the plugin's page since 1.31.2, a widget that has a “Display name” is presented under this name in the lists of the favorites, and the search also finds a widget by its ID
- Car and Android device controls: the Generic switch widget shows its “Text 0” / “Text 1” texts instead of ON / OFF
- Fix car: a change of state might not be shown if the screen was touched at the same time. Cars with Android built in: the manual sign-in is offered when the QR code pairing service doesn't answer (the loading never ended), and a sign-in error is shown clearly, without erasing the address typed
- Fix car: the “Pictures under conditions” of a widget whose state is inverted (“Invert” box) were shown the wrong way round, for example a closed padlock with the text “Open”
- Fix car: for a shutter whose position is inverted (“Invert” box), the position shown and the 0 / 50 / 100% buttons are now the same as in the app
- Fix Android device controls: same fix for the position slider of these shutters, and they are no longer reported “Closed” when they are partly open (app and plugin up to date)

**Cameras**

- Fix optimized video stream (go2rtc): when the stream didn't answer, the loading could go on forever. The snapshots are now shown after about thirty seconds, if the widget has a snapshot URL
- Fix stream without go2rtc: a user name or a password containing a special character (`@`, `#`, `/`, `?`, `:`...) could prevent playback
- Fix several cameras: the slot freed by a camera is given to the one waiting, and a camera no longer starts twice

**Information and menus**

- Fix values: with a slow network, the old value of a command could replace the new one and stay displayed until the next change
- Fix room summaries: they could keep their old values when many pieces of information changed at the same time in Jeedom
- Fix bottom menus shown on the left: their visibility condition wasn't taken into account
- Fix buttons of the header bar: the chosen order was lost when reopening the settings page or turning on voice recognition
- Fix automatic reload of the data: the “Never” choice wasn't kept after a restart
- iPhone: no more “title / body” notification when a question was answered on another phone, when a notification is removed or when the notification settings change
- Fix notifications with several Jeedoms: the settings and the notifications of one Jeedom no longer mix with those of another
- Fix question: it is no longer marked as answered when the answer couldn't be sent
- Wake word: better detection. The sensitivity setting worked the wrong way round: check it after the update
- Android service, GitHub version: long text messages are sent and received in full, and the necessary permissions are asked for
- Android service: the “Device startup” and “SMS received” triggers now follow their switch. They were always active: they are turned on after the update if you already use the service
- Android, Actions page: the “Shell command” sent by Jeedom can be refused, like the other actions
- Fix menus changed during a short loss of the network: the change only arrived at the next connection
- Fix WebSocket connection: an address entered with `http://` or `https://` in the plugin is accepted
- Fix unreadable configuration (plugin): a clear error is shown in the app
- Fix WebSocket connection (plugin): a command value with an invalid character could stop the daemon and leave the app in “Offline mode”. The character is replaced, and the log of the plugin says which command is concerned
- Fix “Volume” command of the phone (plugin): the value 0 was refused

**Widgets and editor**

- Fix commands sent several times: when Jeedom was slow to answer, a command launched from a notification, a shortcut, a tile, the device controls or the car could be run twice or more (a pulse gate that opens and then closes)
- Fix several Jeedoms: the actions of a Button component or of a summary member coming from another Jeedom were sent to the Jeedom shown
- Fix the app closing with a group in which a widget has no state command, a light without a brightness command, a slider action without a predefined value, or the “Choice” of a list command already saved
- Fix slider whose information is inverted: the value sent wasn't the right one
- Fix message: when the command asks for a confirmation, the message wasn't sent from the input window
- Fix group of lights: it could stay displayed as on just after being turned off
- Fix display: history of the alarm missing from its details page, “Open (NaN%)” on a shutter without a position, subtitles of the thermostat (outdoor temperature, elapsed time) and of the air conditioner
- Fix condition editor: changing a condition could change another one that looks like it, and the text typed was lost when coming back from choosing a command
- Fix editor: color taken from a command lost when confirming, color of an icon impossible to remove, minimum, maximum and unit of a command impossible to empty, duplicate commands deleted together in a list
- Fix menu and page editor: a deleted menu or item came back if the order was changed before saving
- Fix menu, page and summary editor: editing an item after moving it could replace another one
- Fix advanced grid with several sessions: resetting the layout of a menu, or changing it from a long press on this menu, had no effect in a session other than the default one
- Fix automations (plugin): after changing the command of the trigger, the automation was still triggered by the old command
- Fix automations (plugin): a condition without a command was announced as saved, it is now refused with a message
- Fix groups (plugin): an added group could take the same place as the next item, and a deleted group left its widgets in the configuration
- Fix HTML texts: forgotten tags, pictures, links and lists are shown properly, in the Dynamic style too
- Fix conditions and texts containing a command: a value with a quote or a `$` distorted the result, and a value not received yet was shown as “null”
- Fix conditions: an endless loop no longer blocks the app, and a variable created in a condition no longer changes the result of the others
- Fix badges: a text value can be compared without quotes in the condition of a color
- Fix HTML texts: sizes in `em` or `%` and headings follow the text size chosen in the widget. A text that uses them may change size
- Fix names and texts calculated by mistake: a widget named “Shutters = 45” was shown as “45”, and a date “2026-12-27” was shown as “1987”. Calculations such as `#1# * 2` still work
- On a tablet, windows no longer take the whole width of the screen
- Fix the app closing with a thermostat without a mode, an image widget without an address, a group map without a position or an automation in an unusual format
- Fix states: a plug at 0 W is no longer shown as on, a shutter whose position isn't known yet is no longer counted as closed in its group, and a value of 0 is written properly in the subtitles of doors, windows, detectors and gates
- Generic binary: the “Elapsed time” subtitle also gives the state, and a group says “Enabled / Disabled” instead of “Open / Closed”
- Fix advanced grid: a widget hidden by its condition keeps its place, and a new group takes the right height
- Fix “Display a page” action: the number of a menu alone is accepted, as it is entered in the plugin
- Fix widget customized on a device: an information or a linked widget added later in the plugin didn't appear on this device
- And about a hundred other small fixes in the editor, the histories, the maps, the shortcuts, the backup and the Classic style

**Geolocation**

- Android: entering or leaving a zone while the phone is off, or during an update, is sent to Jeedom at the next startup
- Android: with tracking, the notification stays displayed when the phone isn't moving. The GPS itself is stopped
- Tracking: a position known only to within more than 100 m is no longer sent. Entries and exits of a zone always are
- Google Maps: the “Terrain” and “Traffic” options are removed
- Android, Play Store version: the “High geofencing accuracy” option is removed, as Google no longer accepts this way of working from January 2027. For more responsive zones, turn on tracking ([more info](/docs/documentation/integration/geoloc#geofencingTracking))

**Security**

- Web View widget: Jeedom's credentials could be added to the address of another server, if the address of the page contained `index.php` and started like that of Jeedom (for example `http://192.168.1.30` with a Jeedom at `http://192.168.1.3`), or if the page went through the tunnel. They are now only sent to Jeedom
- Protected session: it stays protected when the API key of the equipment changes

**Log of the app**

- Keys and passwords are no longer written in it. A log recorded with a previous version may still contain some: erase it before sharing a new one

## Version 1.31.2 (21/12/2026)

Plugin only: the app stays at 1.31.0.

**JeeConnect in the car**

- Thermostat and air conditioner: the setpoint − / + buttons change the setpoint by the step of the widget (0.5 °C by default). For a widget without a minimum or a maximum, the range is that of the app (15 to 30 °C) instead of 0 to 100. Before, the setpoint could jump by 10 °C at each tap
- “Voiture → Configurer” (Car → Configure) page of the plugin: a widget that has a “Display name” is presented under this name in the lists of the favorites, handy when several widgets have the same name in the app. When the mouse is over a row, the ID of the widget and its name in the app are shown; the search also finds a widget by its ID or by its name in the app. The name shown in the car doesn't change

## Version 1.31.1 (20/12/2026)

Plugin only: the app stays at 1.31.0.

**JeeConnect in the car**

- Component widgets of the button type (commands and scenarios, with the confirmation of the button if it is asked for) and of the gauge type (display of the value) can be added to the car favorites. With the navigation by type, the components are sorted with the actions, the sensors or the switches ([more info](/docs/documentation/integration/car))
- A widget whose name contains an expression that can't be calculated (for example with a “+”) or that lacks a command no longer prevents opening the car settings: the “Voiture → Configurer” (Car → Configure) page of the plugin no longer gives a 500 error, and “Preferences → Car” of the app no longer loads forever. This widget is simply left out. Same fix for the Android device controls

**Fixes**

- WebSocket connection: an error of the plugin is shown in the app instead of an endless loading
- Access to the Web View widgets from outside: the tunnel no longer stops after an automatic update of its program (Cloudflare error 1033), and it is restarted automatically if it stopped
- Configuration of the plugin, Location: a negative latitude or longitude keeps its “-” sign when saved

## Version 1.31.0 (17/12/2026)

Plugin and app: update both.

No more beta version: all the new features now arrive directly in the published version, the same for everyone. Beta testers, see [what to do](/docs/documentation/faq#qBeta).

**Sessions and several Jeedoms**

- **Sessions**: several layouts (menus, pages, widgets) for the same device, created in the plugin (“Sessions” row of the equipment) or in the app, and changing sessions from the menu or the “Sessions” button of the header bar ([documentation](/docs/documentation/app/multiJeedom#les-sessions))
- Sessions: choice of the session when the app opens, and sessions protected by the fingerprint or the code of the phone (or the password of the equipment), in the Preferences
- **Several Jeedoms**: the app connects to several Jeedoms and goes from one to the other, with the notifications of each. You choose the Jeedom that receives the geolocation and the information of the phone, and the one shown in the car ([documentation](/docs/documentation/app/multiJeedom#multi-jeedom))
- Widgets of another Jeedom on a page, with their live state: a Jeedom that can't be reached doesn't block the others, its widgets are greyed out ([documentation](/docs/documentation/app/multiJeedom#widgets-dun-autre-jeedom-dans-une-page))
- Visibility conditions, badges and wallpapers: they can test a command of another Jeedom ([documentation](/docs/documentation/app/multiJeedom#conditions-sur-les-commandes-dun-autre-jeedom))
- Android: quick settings tiles and shortcuts keep their Jeedom, the device controls list the widgets of all the Jeedoms
- Preferences: “Connections and sessions” replaces “Connection settings”: connection state of each Jeedom, adding a Jeedom, managing the sessions ([documentation](/docs/documentation/app/multiJeedom#préférences--connexions-et-sessions))
- Backup of the preferences: it contains the list of the connected Jeedoms, which are connected again when restoring

**JeeConnect in the car**

- **New**: your favorite widgets on the car screen, with their live state and their icons, sorted by room, by type or following the menus of the app ([more info](/docs/documentation/integration/car))
- Apple CarPlay on the iPhone
- Android Auto on Android phones; the fine settings (setpoint, brightness, volume, position of the shutters, sliders) are only available there when the car is stopped
- **Cars with Android built in** (Android Automotive OS, “Google built-in”): a dedicated JeeConnect app, installed from the Play Store of the car and usable without a phone. Sign-in by scanning a QR code with the phone (or manually, when stopped), notifications received directly by the car ([more info](/docs/documentation/integration/car/connecter#android-integre))
- Lights (on / off and brightness), plugs, gate, shutters, scenarios, modes, choice lists, alarm, thermostat, air conditioner, sliders, media player and groups of widgets are controlled from the car screen; the actions protected by a code aren't available there
- Settings in “Preferences → Car” of the app, or in the plugin on the page of the equipment (“Voiture → Configurer”, Car → Configure)
- Notifications: new “In the car” option, in the app or in the plugin, to also show a notification on the car screen

**Cameras and Frigate**

- Frigate widget: recording on demand, start / stop button and blinking red dot on the picture while recording, on all the connected devices ([documentation](/docs/documentation/widgets/types/frigate#enregistrement-a-la-demande))
- Camera widget: two-way audio (microphone) with the optimized video stream (go2rtc), thanks to mael-chouteau ([more info](/docs/documentation/widgets/types/camera#audio-bidirectionnel))
- Camera and Frigate widgets: the port of go2rtc (`1984` by default) is set in the configuration of the plugin, for the installations where another program already uses it (go2rtc of Frigate or Home Assistant on the same machine). This conflict, now reported by a message of the plugin, gave about 30 seconds of loading and then the snapshot instead of the video ([more info](/docs/documentation/widgets/types/frigate#flux-vidéo))
- go2rtc of the plugin: its RTSP server, not used, is turned off (it took port `8554` of Frigate's restream), and stopping go2rtc no longer stops another go2rtc of the machine

**Geolocation**

- An old position (kept in the cache of the phone), received out of order or too inaccurate no longer changes the state of the zones: it is only added to the history. Fixes phantom exits, especially on iOS ([more info](/docs/documentation/integration/geoloc/positions))
- A position sent late (without a network) updates the commands without triggering a change of zone
- The entries and exits of a zone reported by the phone are applied even when the position that comes with them is inaccurate (they were ignored beyond 50 m of accuracy)
- The values are recorded in the history at their real date, including the activity and the battery
- Warning in the Preferences when the access to the position is limited (not “Always”, approximate position or location turned off)
- “Saved records” offers Unlimited / The last one only / None

**Other new features**

- New sign-in screen: QR code highlighted, address, account and equipment in three steps, two-factor code in the screen, progress of the connection. An equipment attached to another device is detached directly by an administrator
- Preferences: new “Keep the screen on” option (Theme and interface), which prevents standby as long as the app is in the foreground
- APK version (GitHub): one APK per type of processor, much lighter (about 70 MB instead of 440 MB, the universal APK is still available), and update from the app: it tells you about the new versions and installs them after a check (`Preferences` → `Updates`, automatic search can be turned off)
- APK version (GitHub): new “Step count” option of the service, which sends the steps of the day (read in Health Connect) to a new command of the equipment. It will be offered later in the Play Store version ([more info](/docs/documentation/integration/service/android#steps))
- iOS notifications: a long press on an Ask (and the Apple Watch) always offers the answers of that notification, and an answer can no longer go to another Ask
- iOS notifications: the number of unread notifications is shown on the icon of the app
- Performance: smoother and lighter app (recording of the data, display of the widgets, Scenarios page faster to open, memory), histories downloaded only once and then only completed, lighter histories in the background of the widgets
- Websocket or polling turned on / off in the plugin: the app notices it and reconnects with the right type of connection
- Errors of the app sent to the log of the plugin: they now tell the page shown, the version of the app and the place of the error, so that they can be fixed
- Plugin: the JeeConnect widgets appear in Jeedom's “Utilisé par” (Used by) lists (advanced configuration of a command, confirmation before deleting an equipment, graph of the links), for the commands, scenarios and equipment they use. The link opens the widget directly in the plugin. Thanks to dcat ([more info](/docs/documentation/widgets/commandes-jeedom#utilise-par))
- Plugin: new “Remplacer des commandes” (Replace commands) tool (More options) that replaces an equipment or commands in all the widgets and their customizations, which Jeedom's “Remplacer” tool doesn't do. It also finds the deleted commands still used by widgets ([documentation](/docs/documentation/widgets/commandes-jeedom#remplacer))
- Webview widget: pull to refresh (Android) no longer reloads the page when going back up in a page that scrolls in an inner block (Jeedom designs, Home Assistant, Grafana...)
- Subscription: a verification error is no longer shown as “no subscription”, and an expired subscription no longer appears as active
- Histories: labels of the days aligned with the bars

**Fixes**

- Fix bottom menu that could stay displayed instead of another one: the title and the background changed, but the widgets remained those of a menu seen before
- Fix switch that could operate its device by itself when coming back to a menu (Android, especially on tablets)
- Fix geolocation zones no longer watched after an update of the app (Android)
- Fix “Copier vers” (Copy to, configuration from one equipment to another), which always copied the customizations, even without the option
- Fix import of a configuration and saving of the assistant: the version of the configuration wasn't always updated, the app could keep the old one
- Fix geolocation settings sometimes applied as text, and applied again after a restoration
- Fix error message and reconnection bar shown when coming back to the app after a long time in the background
- Fix notifications sometimes shown only the next time the app opened (Android)
- Fix default notification of the automations lost after saving the notifications from the app
- Fix tap on the icons of the widgets in groups and in the modal view (Android)
- Fix horizontal scrolling of the lists in the cards of the Room, Favorites, Alarm, Summary and Generic action widgets (Android)
- Fix sliders (horizontal, vertical, circular) whose drag could be interrupted
- Fix colors of the horizontal gauge on iOS (the first color took half of the bar)
- Fix deletion of a color in the gradient editor (the wrong color could be deleted) and setting of the position of the color bands
- Fix pinch on a map that opened the menu of the widget
- Fix crash of the Button component and of the geolocation map with invalid positions in the history
- Fix error when opening the accordions
- Fix incomplete texts in the Catalan and Spanish translations
- Fix buttons of the dialog boxes cut on small screens (iPhone SE)
- Update of the display engine and of the dependencies

## Version 1.30.0 (12/10/2026)

Plugin and app: update both.

**Cameras and Frigate**

- New **Frigate camera** widget: live view, history of the events with filters and timeline, playback and download of the clips and snapshots ([more info](/docs/documentation/widgets/types/frigate))
- **Two-way audio**: talk from the microphone of the phone to the speaker of the camera (compatible cameras, through Frigate)
- **Access to the cameras from outside the local network**, without any network configuration ([more info](/docs/documentation/integration/cameraTurn))
- Sound button on the camera widgets, with an option to start the sound automatically
- New “Controls always visible” option (permanent buttons above the video)
- Zoom: goes to full screen automatically
- Optimized video stream (go2rtc): more reliable connection (automatic fallback if WebRTC fails) and lighter
- The stream and the sound stop when the app goes to the background
- Many fixes of the display of the cameras (grids, full screen, iOS)

**Other new features**

- Access to the Web View widgets from outside the local network, through an automatic tunnel ([more info](/docs/documentation/integration/webviewTunnel)), and pull-to-refresh
- Notifications: `gotoPageIdOnTap` option to open a page by tapping the notification, and options usable from a code block ([more info](/docs/documentation/integration/notifications/envoyer#options))
- Button component: pictures, background under conditions and more readable text
- Widget grids: up to 3 tiles per row
- Editing the widgets: “Doc” button to the documentation of the widget
- What's new in the version shown after each update
- Plugin: automatic reinstallation of the missing dependencies

**Fixes**

- Fix long press on the widgets and the menus, which could stop working until the app was restarted
- Fix possible freeze of the app at startup (Android)
- Fix reload of the app when changing networks
- Fix crashes (markers of the map, color picker, shortcuts of the app)
- Fix flicker of the image widget and histories sometimes not refreshed
- Fix sharing of the geolocation logs
- Update of the dependencies

## Version 1.29.0 (01/09/2026) - App

- Fix action on the icon of a widget, iOS
- Fix minor bugs
- Update of the dependencies

## Version 1.28.0 (28/08/2026) - App

- **Breaking change**: Picovoice removed (after they announced they would no longer support the free API). Replaced with OpenWakeWord
- Fix action on a summary
- Fix dark mode
- Fix position of the pop-up
- Fix refresh of the history
- New display of the modal windows
- New editing of the advanced grids
- Fix size of a group
- Fix color of the title of a group
- Fix RTSP server and wake word in the background on recent versions of Android
- Better performance of the camera widget + new setting for the network cache
- New option to turn off VLC's hardware acceleration on iOS
- Fix acceptance of the geolocation permission
- Better reading of the logs
- Update of the framework and of the dependencies

## Version 1.27.0 (29/06/2026) - App

- Fix navigation from a notification
- Update of the icon packs
- Fix badge in widgets included in a summary
- Fix display of the Rooms page
- Fix bug in the color picker
- Fix version of the binary of the geolocation library
- Update of the dependencies

## Version 1.26.0 (11/06/2026) - App

- Badges can be added to the widgets and the menus
- New controls in the logs of scenarios
- Fix quick settings tiles on Android
- Fix configuration page of the geofences in dark mode
- Fix values of the sliders
- Fix evaluation of the conditions with info commands of the other type
- Fix display of the notifications page
- Update of the dependencies and of the framework

## Version 1.25.0 (30/04/2026) - App

- New debug mode for the geolocation (`Preferences / Geolocation / Advanced settings`)
- Fix geolocation dependency
- Fix cron picker
- Fix layout of the color picker
- Fix editing of the advanced grid
- Fix crash with VLC
- Update of the dependencies and of the framework

## Version 1.17.2 (21/09/2025)

Fix enabling/disabling a scenario by an admin - blocked for all the profiles

## Version 1.17.0 (10/09/2025)

App (19/09):

- Fix of a connection bug at startup
- Fix of a snapshot refresh bug
- Fix of the reading speed of the TTS
- Update of dependencies
- Fix for the `websocket` connections: local vs external IP
- New log for the snapshots
- Smaller plugin

Plugin (20/09):

- Enabling/disabling a scenario is only possible for an admin
- Fix fatal error
- Error message on the main page of the plugin if the versions of the plugin and the app don't match
- New log for the snapshots of the cameras
- Fix of the local user check when the websocket is used

## Version 1.16.0 (24/07/2025)

*App only*

- Fix connection problem at startup
- New library for the TTS
- Change of the layout of the widgets as cards

## Version 1.15.0 (18/06/2025)

New features:

Arrival of the `Automations`: a very simple way to schedule an action (command/scenario) at a given time and/or repeatedly.  
[More info here](/docs/documentation/integration/programmation)

- New page in the plugin to see the automations saved on a JC equipment, disable/enable and delete them
- New layout of the details pages of the widgets

Fixes:

- Fix of the websocket connections
- Update of the libraries
- Ask notifications [here](https://community.jeedom.com/t/notification-et-ask/135852)
- Display of the bubbles of the gauges [here](https://community.jeedom.com/t/forme-bulle-des-jauges-slider/140399)
- Reading of the QR codes from a file
- Display of the history on the geolocation [here](https://community.jeedom.com/t/filtres-par-dates-sur-widget-localisation-historique/140064)
- Fix permission to use the service
- Only allows numeric info commands in the configuration of the GPS coordinates [here](https://community.jeedom.com/t/generation-de-carte-blanche/140043)
- Update of the links to the documentation

## Version 1.14.0 (18/04/2025)

Plugin and app!

- Update of the links to the documentation
- New link to the Privacy Policy in the app
- New community logo
- A community post can be created directly from the app: `Menu > About > Get help`
- Fix of the size and position on a page of the `top menu` type
- Update of the libraries and dependencies

## Version 1.13.0 (02/03/2025)

PLUGIN ONLY

- Fix wrong error message [here](https://community.jeedom.com/t/vnotif-2-sendnotif-x64-not-found/137257/4)
- Check of the state of the user (active or not) when a connection is already established [here](https://community.jeedom.com/t/acces-non-autorises/138599/3)

## Version 1.12.0 (26/01/2025)

PLUGIN ONLY

- Update of the python daemon, which caused a possible memory leak, first offered by Jeedom and fixed by @Mips [here](https://community.jeedom.com/t/consommation-memoire-des-demons-python-sous-deb11-bases-sur-le-plugin-template/135569)
- Management of the dependencies (necessary in 4.5) → only needed by those who use a websocket connection
- Fixes for php8
- Update of the links to the changelog and the documentation
- Log level changed from Error to Warning for the notifications that may not have been sent
- Fix of the link to the documentation

## Version 1.10.1 (05/09/2024)

PLUGIN ONLY

Fixes for the notifications:

- 100% success for Android
- only if the app is running for iOS (for now)

## Version 1.10.0 (24/06/2024)

- New features:
  - New “Delete the customization” command that takes the widgetId as an argument (specific to each JC equipment!)

- Bug fixes:
  - Fix of a fatal error on php8 for some histories

## Version 1.9.0 (14/06/2023)

- Fixes:
  - OS and PHP versions added to the community information
  - Button to create a post automatically
  - Minor fix for php8

## Version 1.8.0.1 (31/05/2023)

- Bug fixes:
  - `#room#` is now translated in the `device controls`
  - The `display name` of the widgets is also used in the configuration assistant
  - The inversion of the commands (status type) is taken into account in the `device controls`
  - Update of the daemon to avoid the “broken pipe” crashes

## Version 1.8.0 (08/04/2023)

Restart the app at least once before using the new features (that is: kill the JC app, then start it again).

- New features:
  - Minimum core version > 4.2
  - [Android 11+] Device controls of the system. Only the widgets available on the equipment of your device are offered. For now, these are supported: Alarm, Brightness, Humidity, Camera, Door, Gate, the Generic ones (Actions\*\*, Binary, Numeric, Text, Slider, Switch), Power, PIR, Plug, Scenario, Shutter, Light(s), Temperature, Air conditioner, Thermostat, Window
    - The widgets offered in this option can be reduced by checking “Hide the device” on the widget.
    - Likewise, running the command from a locked screen can be forbidden with the “Control from the lock screen” option of the widget

    [Small detail]: on the Generic action widgets → only the 1st action of the widget is run when this widget is added as a device control! :warning:

  - [Android 11+] New device controls of the `Component` type: Switch, Slider and Text
  - [Android] New `Effacer les données` (Erase the data) action command, useful if the device is lost or stolen. To confirm the action, the word `erase` has to be typed in the matching field.
  - [Android 7+]: Quick settings tiles can be added to the quick settings panel of the notification shade
  - [Android]: New `Ne pas déranger` (Do not disturb) command

  - New data structure of the items (and cleaning of the code). Be careful if you have code blocks and make changes yourself: some things may no longer work...

  - New “check all/uncheck all” buttons on the `Synthèse des widgets` (Overview of the widgets) page
  - Advanced grid: when editing, items can be frozen to set the lock and the depth of the items
  - Histories rewritten for better performance, with new options and statistics
  - New `History group` widget: several histories in a single chart
  - `Camera widget`: pinch-to-zoom or double tap
  - Components: new `Room` field
  - New `Visibility under condition` setting in the customizations of the widgets
  - Switches to `Offline` mode as soon as the equipment is disabled in Jeedom
  - Display of a history chart in the background of the widgets
  - Create relief: elevation of the tiles and widgets in the app
  - Setting to resize the background images
  - Choose the size of the top menus
  - Set a security on the commands of the `Group` widgets
  - A message can be shown in the app when a scenario is used with the `Return a text/data` instruction (keyword `scenario_return`)
  - A single search bar in the plugin
  - The visibility conditions on the widgets are taken into account in the `Details` view
  - The `step` is taken into account on various commands:
    - of the `action` type: for example 0.1 to set a temperature to the nearest 0.1 degree
    - of the `info` type: rounding of the values shown, for example 1 to show whole numbers, 0.001 for 3 decimals

  - [APK version]: SMS reception. Two new commands give the last text message received and the number of the sender

- Bug fixes:
  - Shorter opening time when editing an item
  - Fix of the action that turns on geofencing
  - Crash on the gauge when the value is above the maximum
  - Display of the gauge and circular slider that disappears
  - Crash in the slider of the color lights
  - Longer timeout of the http requests
  - `Divider` component takes the whole width on a wide screen
  - Margins of the widgets in a group
  - Automatic migration
  - Fix snapshot problem at 0%
  - Fix backup function from the app
  - Display of the images in the background
  - Display of all the widgets when editing an advanced grid (including those whose `visibility condition` is false)
  - The step is taken into account when rounding the numeric values on the widgets
  - Crash in the `Batteries` and `Rooms` pages
  - The time zone is taken into account (if the device is in another time zone than Jeedom)
  - Various bugs on the Android service and the quick settings tiles
  - Crash of the Android service in some conditions
  - Crash of the app with the webview
  - Crash when editing the grid of a group
  - [iOS]:
    - color of the needle of the gauge
    - Fix icon of the app
    - Direct action on the image of a widget
    - Fix buttons of the `History` widget
    - Fix buttons of the header bar
    - Authentication at startup
    - Selection of the theme on iOS
    - Download of the QR code from the app

## Version 1.7.0+ (08/01/2023)

PLUGIN ONLY

- Bug fixes:
  - Editing an image widget opened and saved an image component instead

## Version 1.7.0 (06/01/2023)

The big new feature of this version is the arrival of the “Components”, close cousins of the “Widget”.
They are very simple, single “raw” items that can run an action or not, without intelligence or decoration (no pictures under conditions, no details view, no frame, ...).  
Today there are 6 types of components: Divider, Button, Switch, Slider, Gauge and Picture.  
They can be added to each page, in addition to the widgets and the groups, as well as inside a group.  

For example, it becomes very easy to create a remote control, or to put a picture (of a module for example) on which any information can be placed at various spots, ...
The possibilities of customization become huge! You can now do exactly what you want, the way you want, without a style, a layout, a place or a margin being imposed on you, ...  

- Other new features:
  - Components added to the main page of the plugin
  - The position of a widget can be locked: click the padlock! When another item is brought next to a locked item, it is placed as close as possible without moving all those locked around it!
  - Different items can be placed over each other when they aren't locked:
    - component on component ✅
    - widget on component ✅
    - component on widget ✅
    - widget on widget 🚫

  - Notifications (Android): a notification can be made permanent (send a `cancel` message to remove it)
  - Editing the advanced grids: coordinates and sizes of the items shown, smaller step of the grid and items can be locked (the grids may have to be reset)
  - Groups without a name removed (--> use a divider to create a space)
  - `Visibility under conditions` field edited from the app
  - Opacity option for the background of a group
  - New `Display name` field, which gives a “readable” name shown on the main page of the plugin and of the app. The `name` field can thus contain variables or anything else, a little less readable

  - New `Obtenir infos` (Get information) command to refresh the data coming from the device
  - `geofence` action to turn geofencing on/off from the `Modifier Préférences Appli` (Change app preferences) command

  - New icons for the generic binary, numeric and text widgets (in the plugin, each widget must be opened and saved for the update to take place)
  - Wallpaper: a `command` can be used in the conditions
  - An orange `!` icon is shown on the widgets that have commands whose equipment is disabled / no longer exists
  - The previous backup of the configuration is restored automatically when the current file is corrupted

- Bug fixes:
  - Display of the apps of the device (Android)
  - Access to the histories of commands from the Details view
  - Problem when selecting modes
  - Error in the page used to edit a widget
  - Editing the colors of the bottom menu icons
  - New layout for the summary widgets
  - New name of the downloaded QR code file
  - Send button for a generic message widget in the details view
  - `Pictures under conditions` for the light widgets
  - `Shortcuts` menu on iOS
  - Case-insensitive search in the app
  - Crash of the voice recognition
  - `Ask` on a `notify all` command no longer sent the information that an answer had already been given (Android)
  - A widget must be selected in the “more widgets” items

## Version 1.6.0+ (06/12/2022)

PLUGIN ONLY

- Bug fixes:
  - The folder of the custom images wasn't created

## Version 1.6.0 (30/11/2022)

- New features:
  - Major redesign of the app:  
    - New color themes: more than 40 color themes to choose from, each with a primary/secondary color, + a customizable theme
    - These theme colors are available in the various customization items of the app
    - Options to mix the colors of the surfaces and of the items on them
    - New font for the texts, which no longer uses that of the system
    - Color setting for the header bar, transparency setting for the bottom menu
    - Choice of the default colors and transparency of the various parts of a widget (title, subtitle, status, background)
    - New organization of the `Preferences` menu

  - `Prochaine Alarme` (Next alarm): new filter to only get the next alarm of the phone if it belongs to a list of programs you want to follow.  
    Android still only gives the NEXT alarm planned in the system. So there are two cases:  
    - you don't set a filter => the command is updated each time the next alarm is changed (without really knowing where it comes from)
    - you filter, for example, only the alarms coming from the “alarm clock” package:
      - if the next alarm comes from this package --> the plugin receives the update
      - if the next alarm comes from another package --> you won't get the update
    - New `Package Prochaine Alarme` (Package of the next alarm) command that tells which package will trigger the next alarm on your phone

  - `Multiple notifications`: you can now create several commands of the `Notify all` type:  
    For example, you can create a 'Notify all - Children', a 'Notify all - Parents' and a 'Notify all - Family' --> depending on the case, you call one of these commands in your scenarios!

  - New `Visibilité Menu` (Menu visibility) command: hides/shows a menu of an equipment
  - New `Visibilité Widget` (Widget visibility) command: hides/shows a widget on <u>all the equipment</u>

  - QR code generated again automatically if needed after a change of the equipment
  - The various types of commands are split into tabs to be clearer
  - New `Gauge` display on the `Generic numeric`, `Power` and `Plug` widgets
  - When a widget is still in the configuration of your equipment but no longer available in your Jeedom, it is erased automatically
  - Display of the QR code moved to the main page of the plugin
  - The QR code can be scanned from the app with the front camera
  - JavaScript can be used in the `statusText` field of a Generic text widget  
  - Display condition of a widget or a menu: you can choose whether an item is shown depending on a condition.
  - In the `Geolocation group` widget, tapping the name of a marker leads to its own map
  - New `Zoom factor` setting on the `Geolocation group` widget
  - The `titre` (title) and `message` labels are read if they are defined on the commands of the `message` subtype, and shown in the app
  - Management of the notifications from the app
  - Notification center: option to center the content
  - New commands in the plugin:
    - `Mode sonnerie` (Ringer mode) *[Android]*: turns on a `Silent`, `Normal` or `Vibrate` ringer mode.
    - `Volume`: sets the volume of the device (in %). For Android, you can also give the audio channel to change in the `Titre` (Title) field of the command
  - The screen stays on in full screen for a camera
  - The theme can be changed from a Jeedom command
  - The sign-in QR code can be downloaded from the app
  - The `Mode sonnerie` and `Modifier Volume` actions were changed to offer a list of values. If you made scenarios with version 1.5.4, you need to edit them to take this change into account  
  - *[Android, Service]* `Volume actuel` (Current volume) info command to know the 6 volumes of the device. By default, the command holds all the volumes available, in this format: `Alarm;Call;Music;Notification;Ringtone;System;`. You can choose to keep only one type of volume, in which case the command only gives the value of this type. With `All` the values, it is up to you to create a virtual with as many commands as you want among the 6 types available.
  - New home page of the plugin, with fewer menus
  - Name of the equipment added to the QR code
  - New display on Jeedom's dashboard for the commands that have lists of choices
  - New volume change trigger in the Android service

- Bug fixes:
  - Import of the configuration of the plugin
  - The API key of JC is hidden in the logs when the daemon starts
  - Error when a top menu isn't attached to a bottom menu
  - Reading of the apps of the device in some cases
  - Sending of the actions (`TTS` type) when the app is in the background
  - Fix of the creation of a notification that crashed
  - “notify all” command deleted automatically by mistake
  - Problem with the authentication at startup on iOS
  - Crash when selecting the style of the clock
  - Running and display in the `Choice list` and `Mode` widgets
  - Clearing of the cache on iOS
  - Access to the history of an additional information
  - Automatic dark mode when coming back from the background
  - Reload of the `Webview` widget when coming back from the background
  - The `Power` command is used in the gauge of the `Plug` widget
  - Buttons of the header bar shown over the clock
  - Display of an Ask notification without options
  - Pictures under conditions in the light widgets
  - Notification permissions for Android 13
  - Mistake in the daemon, which didn't return the error messages but simply cut the connection
  - The `Modifier Volume` (Change the volume) command accepts the value "0" (with the quotes) to force the value to 0
  - `Notify all` column removed from the overview of the equipment
  - Problem with the history of the info commands of the string type
  - Margin added for the status in Tile Style 2 (it stuck out a little with the rounded corners)

## Version 1.5.1+ (18/11/2022)

Plugin only

- Bug fixes for the notifications:
  - Problem when the name of the notification, the command or the scenario contains an apostrophe
  - Wrong saving when creating a notification
  - Deletion of the action command created automatically and named `{`

## Version 1.5.0 (12/10/2022)

- New features:
  - Websocket:
    - Major work and complete rewrite of the websocket connection to make it faster and avoid different states between Jeedom and JC.  
    The status of a plugin could differ between Jeedom and JC, a command might not run, etc.  
    These problems came from a cache in the daemon, then written in php. We rewrote the various modules and moved to Python to get rid of them.  
    A new setting can be changed in the configuration, `Port Socket Démon` (Daemon socket port), used between Jeedom and the daemon (`58090` by default), whereas `Port Websocket JC` (JC websocket port) is the one used to open a connection between each JC app and the daemon (unchanged, `8090` by default).
    - The JC plugin can once again be updated from the app, even when connected with the websocket
    - New rules for the daemon:
      - stopped automatically if no equipment is configured to use the websocket
      - can't be started if no equipment is configured to use the websocket
      - started if the equipment is switched to the websocket from the app while the daemon is stopped
      - restarted automatically if an essential field of the configuration is changed (when saving the configuration)

  - Geolocation:
    - `Geolocation` widget: you can give it a name to show
    - New `Geolocation group` widget: shows several geolocation points on a single widget
    - Information message if no equipment is set to be shown on the `Localisation` (Location) map/widget
    - The road traffic can be shown on the map
    - The history of the positions can be shown

  - General - Plugin:
    - New look of the `configuration` page of the plugin
    - `Generic action`: for the commands of the message subtype, new option to `show/hide the title` or `keep the last message` (as on the `generic message`)
    - Check that the versions of the plugin and the app match: beta/beta or stable/stable, no mix
    - The `Localisation` map can be shown on the dashboard of a user who isn't an admin
    - When the preferences of the app are saved, if the backup file is identical to the previous one, the older one is deleted
    - Automatic cleaning of the backup files of the app's preferences. You can set how many to keep on the configuration page (`All` by default)

  - General - App:
    - Check that the versions of the app and the plugin match: beta/beta or stable/stable
    - New option to back up the configuration of the app automatically (done when the app starts) at regular intervals (by default: `never`)
    - New option to reload Jeedom's configuration automatically (done when the app starts) at regular intervals (by default: `every day`)
    - New `modifiedDate` and `collectDate` functions, and the `momentjs` library, for the dynamic texts
    - The sliders can be inverted in the custom settings:
      - horizontal: right `<->` left
      - vertical: top `<->` bottom
      - circular: clockwise `<->` counterclockwise

- Bug fixes:
  - Several connections when the startup of the app is protected
  - Fixes on Geofencing
  - The next alarm is set to `-1` if no alarm is planned

## Version 1.4.1 (29/08/2022)

- Bug fixes for the Geofencing/Location part of the plugin:
  - Message shown if no equipment is selected to appear on the `Localisation` map
  - Fix error if no item is shown
  - The link with the template was lost when changing a geofence zone of the equipment

## Version 1.4.0 (27/08/2022)

- New features:
  - Voice recognition and interaction:
    - Voice recognition in the app. It can send to Jeedom's interactions, a message command or a scenario
    - Detection of custom wake words (`hotword`) to start the voice recognition. Each wake word can have a different behavior (interaction, command, scenario) => `"hey my super assistant, open the shutters"`, `hey darth vader, turn off the lights`)
    - [Android] The detection of the `hotword` works all the time when the background service is on.
    - [Android] Option to leave the sound of the microphone out of the RTSP stream (to be turned on for the voice recognition)
    - Login of the user who launches an interaction added

  - Geolocation:
    - Geofencing positions defined from the plugin
      - Geofencing positions can be created and shared from the plugin
      - New search bar to find an address precisely and create the matching zone
      - A geofencing zone created on an equipment can be shared with the rest of the family (`+` button on a zone in the `my equipment` part)
    - See the location of all your JC equipment on a map. The positions are updated live each time a device moves. (Remember to allow the display on the global map on the configuration page of each equipment in the plugin)
    - `Geolocation` widget: you can customize the pin (and the color) of the marker
    - `Geolocation` (app):
      - New button on the map to go to full screen,
      - New settings: type of map (Standard, Satellite or Terrain), dark/light theme, and display of the geofences (only if the `geofencing` option is on for the equipment)
      - Bug fixes, and new option to improve geofencing
    - A widget (of Jeedom, not JC) can be added to show the map of the JC locations on the dashboard of your Jeedom

  - QR code:
    - The QR code of each equipment is shown directly on the main page of the plugin, when the mouse is over an equipment (to be chosen on the `configuration` page of the plugin, after a refresh)
    - The QR code of the equipment is hidden as soon as an essential change is in progress on the equipment. It is generated again automatically when the equipment is saved
    - The QR codes of all the JC equipment are generated again automatically if the connection addresses are changed on the configuration page of the plugin. (If the changes are made in Jeedom's `Réseaux` (Networks) configuration, it has to be done by hand)

  - General - Plugin:
    - New overview window of the JC equipment: set a number of items in one click for all your JC equipment
    - When creating a new JC equipment: `polling` chosen by default if a Jeedom DNS connection is detected
    - New filter by type of widget in the windows used to choose widgets
    - New tooltips with the name of the commands on the fields where it is sometimes cut (such as “Additional information” & co...)
    - New design of the whole configuration of the notifications in the plugin
    - New `tendance` (trend) information for the commands with a history (use: `tendance(#cmd#)`): returns 'up', 'down', 'stable' or 'null' (if not available)
    - The information taken from the history (average, min, max, trend) can be used in the conditions of the pictures under conditions  

  - General - App:
    - Swipes up/down and actions on the bottom menus handled directly from the app
    - Running a scenario: new `eqId` tag that gives the id of the equipment that launches the scenario

## Version 1.3.1 (03/07/2022)

- New option on the configuration page to choose whether the plugin handles the IPv6 connections or not → “no” by default  

## Version 1.3.0 (30/06/2022)

- New features:
  - The app can be used in offline mode, when the device isn't connected to the network (of course, the actions are impossible, and the information may no longer be up to date...!)
  - Better performance and ergonomics of the app
  - Information window to remind you to share the information about your installation with each new post on community (shown 3 days in a row if you leave the window with the “right button” :), otherwise it is shown much longer...)
  - New `Media player` widget
  - The app is translated into English, Spanish and Catalan
  - Two-factor authentication and restriction of the users to the local network when signing in (if configured in Jeedom)
  - Option to set the transparency of the widgets
  - New `Block the details view` customization
  - A device can be detached from a JC equipment from the app (admin only)
  - Reset to the default value in the customization sliders
  - Choice of the color of the title of the groups
  - Option for a history shown as bars
  - [Android] RTSP server to stream the cameras and the microphone of the device on the network
  - [Android] Live face detection (binary command created in each equipment)
  - The bottom menu can be enlarged
  - `Generic text`: customization of the status text in the widget
  - `Multimedia widget`: the cover can come from the path of a local file
  - Editing a widget in the app: the name of the widget is added automatically when a command is chosen. For the other commands, the equipment is already selected
  - Widget picker: pull to refresh to reload the list
  - New `polling` option on each equipment of the plugin
  - New `websocket` option in the app
  - The app no longer offers to update the JC plugin if the current connection uses the websocket
  - A click is possible anywhere on the tile (and no longer only on the icon) if a widget shown as a tile blocks the access to the details view
  - Option to flip the streamed video horizontally (some front cameras have a mirror effect)
  - Option to block the access to the details of a widget summary
  - In the configuration of a widget in the plugin, names of the equipment on which the widget is used
  - Daily backup of the configuration files
  - New `averageValue`, `minValue`, `maxValue` options (only for the commands with a history). (use: `average(#cmd#)` or `min(#cmd#)` or `max(#cmd#)`)
  - Check and information message if the daemon is running (and automatic) while no equipment uses the websocket
  - Version of the OS/API on each equipment in the summary of the information
  - Widgets without a name are flagged (seen with the “error” button)
  - IPv6 support for the websocket connection  

<details>

<summary>Bug fixes</summary>

- Automatic background for the light widgets.
- Light icon when the brightness is &lt; 5%.
- File picker on iOS.
- iOS notifications when the app is closed.
- Crash at startup if there is an empty object in Jeedom's configuration.
- Crash at startup on some Android devices.
- Immersive mode on some Android devices.
- Min/max of the vertical axis of the `History` widget.
- Number of plugins to update.
- Encoding of the characters in the notifications.
- Playback of the videos from outside.
- Customizations sometimes lost after changing/creating a widget.
- Empty message if changing equipment isn't possible.
- Editing a scenario without a name.
- Update button hidden when only Jeedom itself has to be updated.
- Crash with some configurations without bottom menus.
- Display of the header bar on iOS.
- Authentication at startup with Face ID.

</details>

## Version 1.2.0 (12/04/2022)

- New features:
  - Shortcuts of the app: you can set up to 4 shortcuts. They appear after a long press on the icon of the JC app on your home screen. You can choose to run a command, a scenario, or to show a page.
  - The rights of the users are taken into account (for a connection with a `limited user`) when running the scenarios and the commands
  - Going from one equipment to another without signing out and in again is possible from the `Connection settings` menu
  - New organization of the `Connection settings` menu: shows the information of the connection, signs out, handles the polling option
  - Customization of the sliders: colors, size, shape (horizontal, vertical, circular), ...
  - New color picker in the app, also available in the `Color light` and `Group of lights` widgets
  - New `Message center`
  - New `Timeline`
  - The customizations can be copied to another JC equipment
  - The `Advanced grid` setting can be chosen on each page  
  - Choice of the volume on the `TTS` command
  - The API key of an equipment can be generated again (/!\ the app must be stopped and killed before doing it in the plugin /!\ )
  - The title of the notification can be customized for an `ASK` (use the syntax: `title= My great new title | message=My question?`)
  - User information (id and name) added when running a scenario (from a widget or a menu), to find it in the logs
  - New `#userJC#` tag when running a scenario
  - `Pull to refresh` on the pages: health, plugins, messages, timeline
  - When a page is being edited (advanced grid), the main menu of JC can't be opened, to make resizing easier
  - HTML code is taken into account in the `text` widget (=> `<br>` for a line break)
  - New `Event` widget: updates a command of the info type
  - New shortcut to the `Messages` page
  - Wallpaper: finer settings of the color gradients
  - Background of the widgets: info commands can be used for the colors (for example, giving a color light widget the same background as the color of the light)
  - New management of the custom images in the app, with its own page in the preferences
  - Custom images can be deleted or added from the app
  - New options to customize the sliders
  - Customization of the size of the image of a widget
  - `WebView` widget: display of the page in the card (option), a command can be used for the URL, and JavaScript code can be injected into the page
  - `Picture` widget: the size adjusts automatically when resizing the widget in an advanced grid. Automatic background as an option, with a color that depends on the picture
  - New automatic color option depending on the theme in the color picker for the backgrounds
  - `Room` of a widget shown in the lists of widgets (group, additional widgets, ...)
  - The cache of the app can be cleared directly from the `Preferences` menu
  - The collection date of a command can be used with the `collect()` function
  - The display of a web page in a `webview` widget is off by default
  - Wider choice for the size of the buttons of the widgets
  - `App launcher` widget: choice of the app when editing/creating from the app
  - New min/max option on the history widget
  - The custom name of a command is used in the confirmation window of an action
  - New `kiko` icon pack

## Version 1.1.0 (04/01/2022)

- New features [Android only]:
  - Background service for a permanent communication between JC and the plugin. The information about the device and the actions from Jeedom are run whatever the state of the app.
  - New info commands: `Etat écran` (Screen state), `En charge` (Charging), `Etat Bluetooth` (Bluetooth state), `Etat Wifi` (Wi-Fi state), `Adresse IP` (IP address), `Réseau wifi (SSID)` (Wi-Fi network), `Prochaine Alarme` (Next alarm)
  - New action commands: `Allumer l'écran` (Turn on the screen), `Eteindre l'écran` (Turn off the screen), `Jouer un son` (Play a sound), `Commande shell` (Shell command)

- New features:
  - New action command: `TTS`
  - `Scenario` widget: security options to run the scenario
  - Direct access to the configuration of the widgets and the notifications of an equipment from the main page of the plugin
  - New link to the community forum in the `About` menu
  - The app shows the information needed to create a post on community
  - 3 sizes available for the action buttons of the widgets
  - The rounded corners of the action buttons can be set
  - Info and action commands separated on the equipment, to be easier to read
  - New `Modes in the card` option for the `Thermostat` and `Air conditioner` widgets
  - A file/picture can be used to scan the QR code
  - Small redesign of the `Preferences` page of the app
  - Update of the notification libraries (including compatibility with Android 12)  
  - The logs of the plugins are read in full

- Bug fixes:
  - The action buttons now use the color of the theme
  - Sorting of the widgets on the `Additional widgets` button
  - Title in the header bar when there is no bottom menu
  - Position of the markers on the maps
  - Status of the Color light widget
  - Position of the badge on the Plugin icon
  - Minimum radius of 30 m for a geofence
  - Fix counter of the notification badge on iOS
  - Fix crash with the clock
  - Fix editing of the widgets
  - Error when a JC equipment has no user attached
  - Fix of the value of the next alarm
  - No security can be chosen on a scenario widget
  - Fix of the choices shown by a `choice list` widget when added as an additional widget
  - Launching is possible again from the `Scenario` menu
  - `History` widget: the period set in the widget is taken into account, and not the one set in the app (menu/pref/zoom)

## Version 1.0.0+1 (17/12/2021)

Plugin update only!
Minor fix of links / documentation

## Version 1.0.0 (10/12/2021)

- New features:
  - New `Infos Community` button: opens a window with all the information we need when you create a new topic on the forum. Just click the `Copier` (Copy) button, then paste it on the forum. Everything is already formatted!
  - Creation of many widgets at once (from the plugin and from the app!): it is only possible if the commands of your equipment are properly configured with generic types (normally done by the developers of the plugins you use).  
  To check/change your commands with the right generic types, you can use the `Config types génériques` button <i>(those who already have the beta/alpha version of Jeedom's core (4.2.x) can use `Outils/Types d'équipement`)</i>  
  The tool can detect widgets that already exist, which are then highlighted and unchecked.  
  - Automatic creation of a (single) widget: if you create a single widget, you can preload the commands it needs by clicking the `Création automatique` (Automatic creation) button (same requirement as above) and selecting the equipment used to create the widget.  
  - Advanced grid mode (to be turned on in `menu/preferences`): choose the size of the widgets and place them anywhere on the screen. You are no longer limited to a standard grid of 3 or 4 widgets per row, all of the same size: you can arrange each page as you like, with spaces, large, small, long or tall widgets, ...
  - New window to configure the `Notifier tous` (Notify all) commands on the main page of the plugin
  - `Air conditioner` widget:
    - As many modes as wanted can be added - **The modes have to be created again**
    - The ventilation can use a `string` info and a `select` action
  - New `#value#` variable in the compatible widgets
  - The room is selected automatically when choosing the commands, depending on the room of the widget
  - iOS notification - Option to receive a notification as a `critical alert`, and setting of the volume of the sound (it rings even if the sound is off or in `Do Not Disturb` mode)
  - The forced display can be customized with the new `Large widget` mode
  - The history is hidden if the command has no history
  - Customization of the status for the `Tile` view
  - Customization of the min/max values on the histories
  - The `widgetId` is shown in the app
  - A widget can be duplicated
  - The notifications page can be opened without being connected
  - The layout of the widgets in a group can be set (advanced grid mode)
  - The number of positions stored by the geolocation can be set (0 to turn off the storage: the position is then sent at once or lost forever)
  - Customization of the subtitles in Large widget mode (size and color)
  - The preview can be hidden in the customization
  - New `Changelog` link in the `About` window
  - New `Air conditioner` and `Geolocation` generic types (/!\ these types are specific to JC for now)
  - Access to the logs of the scenarios and plugins from the app (only for admin users)
  - `Geolocation` widget: option to set the default zoom, optional automatic animation of the map, and marker on the last position of a track
  - `Modes` widget: option to put the modes in the content of the card (rather than in a window)
  - The `Mise à jour plugins` (Plugin updates) menu becomes `Plugins`: all the plugins available, documentation, and logs (only the main logs for now)
  - An image can be deleted from the “custom images” folder

<details>
<summary>Many bug fixes</summary>
<p>

- Connection problems at startup
- Saving of the notifications received
- Crash of the window used to share the custom settings
- Sound of the notifications on iOS
- Possible fix of the problem when tapping a widget on iOS
- Sending of the battery level
- Animation of the gif images
- Number of items (count) in the group widgets
- Display of the additional information in the details view
- Access to the pictures and videos of the notifications with the local URL on the local network
- Customization page of the generic slider widget
- Variables are added at the position of the cursor when editing texts
- The zoom buttons no longer stay greyed out
- The zoom of the history no longer changes when new data arrives
- Display of the images in a subfolder
- Display of the badges on the icons in the side menu
- Better security for 4.2: management of the download permissions
- Long click on a widget for iOS
- Content of the subgroups when there are several columns
- Better connection
- Image of the `PIR group` that stayed “red” even with 0 alerts
- Mode widget: duplicate icon removed (it was also shown on the active value)
- The picture of a notification is saved as soon as it is received
- Fix off-center animation of the FA icons
- Lock/unlock button in the large thermostat widget
- Problem when showing the widgets in a group
- Disabled groups are hidden
- No connection to the websocket if a connection is in progress
- No polling if the option is on but the websocket is used
- Creating a widget from the app was broken (no id given)
- Refresh of the pictures in the `Picture` widget
- Crash in the main grid if empty
- Fix order of the additional information
- Hiding the preview of the card when customizing
- Better refresh of all the states
- Many other small bugs fixed, improvements...

</p>
</details>
<br/>

## Version 0.23.0 (07/10/2021)

- New features:
  - New `History` widget (chart in the grid)
  - Histories: custom settings (colors, type of curve, default display...)
  - New command to show a `Pop-Up` in the app (if JC isn't being used [Android only], it is shown on the screen)
  - `Geolocation` widget: map shown in the widget as a card
  - Ask in the native notifications on iOS
  - Notifications: manual or automatic deletion of notifications
  - Notifications: filter by type of notification
  - New look of the notification center
  - `Generic action` widget: display options available in the customization
  - New `#value#` variable in the Shutter widget
  - Orphan command(s) of the widgets are shown (main page of the plugin, not on Jeedom's page!)
  - New `Notifier tous les appareils JC` (Notify all the JC devices) command, which sends the same notification to the chosen devices (box to check in the notification assistant, on the notifications to use in this case)
  - New log system in the app
  - New `Picture` widget, which shows a picture from a URL or an info command
  - New command to send text messages (APK version only). Works whatever the state of the app
  - New action commands to handle the preferences of the app from Jeedom (for now tracking, reloading the data)
  - Customization options of the summary views of widgets
  - DeepLink (to interact with other apps such as Tasker)
  - Update of (almost) all the libraries of the app, and new version of the display engine (20 to 30% faster on iOS)
  - The `Lancer App` (Launch app), `Afficher page` (Show page) and `Pop-Up` commands now only use one field in the scenarios (the former `message`). If you used the `Titre` (Title) field, edit your scenario slightly to move the information to the `message` field. (If you do it after updating the plugin, delete the action and create it again in the scenario).
  - A delay can be set between two authentications
  - New `Modifier Préférences Appli` (Change app preferences) command: changes some options of your app. Choose one in the drop-down list, then give the value if needed: `ON`, `OFF`, `MARCHE`, `ARRET`
  - The options given in the notifications are taken into account
  - Any type of file can be sent in the notifications
  - New customization to hide the status in card mode
  - Better connectivity
  - The user and the widget are sent each time a command is run
  - Many bug fixes

## Version 0.22.0 (07/09/2021)

- New features:
  - Batteries page
  - Option to turn on polling with http
  - Health page: shows the health page of your Jeedom, and handles the daemons of your plugins: status/start/stop (start/stop only possible if the user attached to the connected equipment belongs to the admin group)
  - Plugin updates page: shows the number of updates available for your plugins and runs some or all of them (only possible if the user attached to the connected equipment belongs to the admin group)
  - Advanced settings for the geolocation
  - Choice of whether the battery level of the JC equipment is shown on the `Equipement` page of your Jeedom (and on the matching JC page)
  - Editing the widgets from the app (long press on a widget)
  - Custom settings of the widgets for each device
  - Editing the menus from the app (long press)
  - Backup / restoration of the settings of the app
  - Icons / images: filters and animations
  - History: the display in detailed mode can be set individually
  - Preferences and Web interface pages can be protected
  - Lock of the interface
  - A local URL can be used in the webviews
  - Colors as a wallpaper (image, gradients, transparency)
  - Colors or image as the background of the widgets (with or without conditions)
  - Choice of the title/subtitle colors for each widget
  - Management of the rooms and the summaries from the app (remember to reload the data [preferences menu])
  - Button to reset the custom settings in each widget
  - Theme color, more colors to choose from, and automatic black/white mode
  - Group: choice of the background (in the app)
  - Size of the titles and subtitles for each widget
  - Moving a widget or a group to the place of another widget
  - Titles and subtitles under conditions: JavaScript code can be used (e.g.: `#[Réseau][PC bureau][Online]# == 1 ? "Online" : "Offline"`)
  - Customization of the wallpaper in the Details view (screenId=10), shared by all the Details views for now
  - Generic slider widget: Time mode (Jeedom format, e.g.: 145 -> 01:45, 1805 -> 18:05)
  - Generic slider widget: dialog box with the slider in tile view
  - Generic action widget: 2 new options to customize the display
  - Alarm widget: option for the modes
  - New customization: hide the content of the card
  - Option to add the altitude, the type of activity and the battery level to the position command
  - iOS: badge of the unread notifications on the icon of the app
  - iOS: image / video in the native notification
  - iOS: quick actions in the native notification
  - Many bug fixes

## Version 0.21.0 (31/05/2021)

- New features of the app:
  - Immersive mode (hides Android's status and navigation bars)
  - Wallpaper: it can depend on conditions about the current page or commands.
  - Header bar: shortcut buttons can be added and sorted
  - Header bar: clock + weather (2 styles)
  - Top menu: floating mode
  - Bottom menu: it can be placed on the left
  - Bottom menu: images can be used instead of icons
  - Choice of the action mode on the icon
  - New display of the preferences page
  - The startup of the app can be protected by a password or biometrics
  - The titles of the bottom menus can be hidden
  - New organization of the widget grid on a wide screen
  - New `Afficher page` (Show page) command: goes to a page of the app when it is in the foreground
  - New `Lancer app` (Launch app) command, which launches an app when JC is in the foreground (Android only)
  - New `App launcher` widget, which launches an app (Android only)
  - Option to center the widgets
  - Authentication for the camera stream  
  - Launcher mode: JeeConnect can replace your Android launcher
  - App launcher page to add to the buttons of the header bar. Also create links to your favorite apps (long press on the app, then `add to/remove from favorites`)
  - Notifications:
    - HTML code of the messages supported in the app
    - Links opened in the browser.
    - Action buttons aligned vertically
  - Widgets as tiles: choice between the old and the new design  
  - Configuration: default sorting of the widgets (on the main page of the plugin, and in the drop-down list to select widgets in the assistant)
  - Battery level
  - Option to show only one tile per row

- New features of the plugin:
  - Overview used to edit many widgets at once (only the data they have in common)
  - More flexible conditions of the images: conditions can be chained
  - Option to add the altitude to the position command
  - The filters and the orders chosen on the main page of the plugin are kept
  - Widget assistant: new icon on the disabled widgets
  - Export button (csv format) on the “overview” of the widgets
  - New info command for the camera snapshot
  - Widget assistant: new filters (rooms, present) to add widgets
  - New command to detach the device linked to an equipment
  - `Copier vers` (Copy to) button, which copies the configuration of an equipment to another one
  - New features for bulk processing, see the [dedicated post](https://community.jeedom.com/t/jeedom-connect-bloc-code-pour-realiser-diverses-operations/61818)

- Bug fixes:
  - Fix of the timestamp of the geolocation data
  - Bug of the sub-widgets of the details view
  - Widgets deleted although they exist in a “parent widget”
  - Information that disappeared on the equipment tab (after opening the window used to choose an icon)
  - Full text shown in the notifications
  - Geolocation point at the right place
  - Summary with a widget twice
  - Rounding of the humidity and brightness widgets
  - Window of the Mode widget can be scrolled
  - Hiding the items applies to the card mode
  - Crash of the app at startup
  - Refresh of the history
  - Elapsed time in the groups of widgets: the most recent change is used
  - Alignment in the summary widget
  - State of the scenarios with an http connection
  - Rotation of the screen after showing a webview

## Version 0.20.0 (20/04/2021)

- New features:
  - New camera widget!
  - Customization of the icons on the summaries: new “Résumé” (Summary) menu to configure in the widget assistant
  - “Non-standard” summaries (that is: added by the user) are supported
  - All the types of `action message` are supported in the `Generic action` widget
  - Tags are supported in the `Scenario` **widget**
  - New “disable hardware acceleration” option on the Webview widget
  - In the tile view, various items can be hidden: name, subtitle, status and/or image
  - Videos in the notifications
  - Clicking the icon of the tile runs an action: changes the state of a light/switch, generic action: runs the 1st action, ...
  - New display of the widgets
  - A widget is shown in error if its configuration is wrong (there should be no more white screens!)
  - New display of a slider: + and - icons on each side, and information above the slider
  - Support of Jeedom's new DNS system (automatic)
  - `About` dialog box
  - `Drag & drop` of all the objects in the assistants & widgets
  - Automatic backup of the definition of the widgets with each backup of Jeedom
  - Name of the equipment being edited shown (in the assistant window)
  - Other widgets can be placed inside a widget (in the details view)
  - `Unit` added to the additional information
  - The `step` of a slider can be set (1 by default)
  - The `title` of the widget can be hidden in the app (card mode)
  - New automatic action when a page of the bottom menu is shown (like the swipe up or down, but every time and automatically)
  - `Tags` supported for the `scenario` on the `SwipeUp`, `SwipeDown` and `Action` actions of the bottom menus
  - Position command: altitude added (new format: `latitude,longitude,altitude`)
  - New `Activité` (Activity) info command (possible values: still, on_foot, running, on_bicycle and in_vehicle)
  - The type of connection can be set for each equipment (http or websocket). Remember to generate your QR codes again

- Bug fixes:
  - Titles cut in the top menu on OnePlus
  - Android notifications are erased when the notifications are deleted in the app
  - Order of the room summaries
  - Case-insensitive search of the icons
  - List of the widgets in alphabetical order

## Version 0.19.0 (01/04/2021)

- New features:  
  - A splash screen that is easy on the eyes  
  - The actions can be protected by an alphanumeric code  
  - The path of the custom images can be changed (`plugins/JeedomConnect/data/img/user_files/` by default)  
  - `Choice list` widget (generic for the `action` commands of the `select` subtype)  
  - `Generic message` widget  
  - RTL (Right To Left) mode in the app
  - Android's navigation bar (Back, Home, Recent) follows the dark theme (if shown on the screen)  
  - Dark theme for the maps
  - New option to hide the histories
  - New option to set the default zoom on the histories

- Improvements:  
  - WebView widget:
    - hardware acceleration on.
    - Automatic login on Jeedom's pages  
  - Better performance of the History  
  - When deleting a widget, the names of the equipment that use it are shown
  - Window widget: Status now accepts numeric values (in addition to binary ones)
  - All the actions of a `generic action` are shown in card mode

- Bug fixes:  
  - Times shown wrong or one hour late  
  - 'NaN' information on the titles/subtitles
  - Alignment in the Favorites and Summary widgets, and in the tiles without a status  
  - The same room can't be selected several times in the tab of the same name  
  - Reading of the scenarios in the app (from the menu)  
  - Fix history on the Geolocation widget
  - Fix icon of the thermostat
  - Fix possible crash at startup
  - Fix crash when coming back from the webview

## Version 0.18.2 (18/03/2021)

From now on, the app (apk) can be downloaded directly and only from the Store, for the stable version as well as for the beta version (in this case, you have to register -- [read the doc](/docs/documentation/faq#qBeta))  

- New logo and splash screen
- Tile/Card mode on the Rooms page
- Access to the notifications from the bell icon at the top right of the screen
- Bug fixes:  
  - the inversion of the states is taken into account for the roller shutters

In the plugin:

- All the widgets can be exported & imported (on the configuration page of the plugin)
- New link to join the beta tester program
- Bug fixes:  
  - importing files several times in a row

## Version 0.17.1 (15/03/2021)

- Several pictures can be sent in the notifications
- The pictures of the notifications open with a click (full screen, zoom and scroll)
- Air conditioner widget: fanSpeed not limited
- New slider for the white temperature in the light widgets
- New Web View widget, which shows a design, the dashboard or any web page
- Bug fixes

## Version 0.16.0 (22/02/2021)

- Notifications: pictures can be sent
- Geolocation: Tracking mode to follow the device all the time (new `Position` command in the equipment)
- Fix widgets not deleted

## Version 0.15.4 (11/02/2021)

- Notification: compatibility with the X32 architecture
- Option to show the header bar

## Version 0.14.3 (27/01/2021)

- Fix status of the lights
- New icons for the groups of lights
- Option to invert a binary
- Widget assistant: some info fields are filled automatically
- App: option for a haptic feedback on an action
- Fix bugs in the action configuration assistant
- Fix scale of the history

## Version 0.14.0 (19/01/2021)

- Gate widget: optional status
- On/Off light widget: the status can be numeric
- Fix: title of the windows in the assistant
- New widgets: PIR group - Generic binary group - Generic slider
- Font Awesome icons added
- Fix: pictures of the notifications in the app
- App: option to set the rounded corners of the items
- An empty group starts a new row in tile mode

## Version 0.13.3 (18/01/2021)

- Connection with http
- 2 addresses can be given (local and external). The app switches automatically
- New Plug widget
- Fix: custom image on the generic switch
- Fix: rounding of the brightness of a light
- Shutters: optional status and stop action
- Update of the documentation

## Version 0.12.0

- History: fix of the bug of the zoom buttons
- History: access to the history of all the info commands from the details page
- Notification: compatibility with the 64-bit ARM machines
- Assistant: rooms added to the list of the widgets
- Scenarios: option for the access to the scenarios page. Fix of a bug on this page
- Login page: better display in landscape

## Version 0.11.0

- Notifications: the content of an existing notification can be updated
- Conditions on the status to choose the image of the widgets (Generic numeric - Temperature - Humidity - Power)
- Scenarios: new page with all the scenarios. Tapping the icon launches the scenario (if active). Greyed out icon if disabled
- The lights of a group are shown in the details view
- New notification icon
- Better geolocation. The location is read even if the device was off or in airplane mode.
- Shutter widget: a binary can be used for the state. Optional stop and slider
- Bug fixes

## Version 0.10.0

- Geolocation added

## Version 0.5.0

- New Mode widget
- New Generic action widget (other)

## Version 0.1.0

- First version
