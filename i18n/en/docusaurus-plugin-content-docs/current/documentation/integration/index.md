---
title: Integration
sidebar_label: Overview
pagination_label: Integration
description: "What your device and Jeedom can do together: notifications, position, service, voice, car."
---

The app doesn't only show your home: it also puts your device at Jeedom's service. Jeedom can warn you, know where you are, know the battery of the phone, run an action on the living room tablet or appear in your car.

Everything is **optional** and is set device by device.

<LinkCards>
  <LinkCard to="/docs/documentation/integration/notifications" icon="bell-outline" title="Notifications">Messages, photos, buttons and questions sent by Jeedom</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc" icon="map-marker-radius-outline" title="Geolocation">Knowing who is at home, acting when you leave or arrive</LinkCard>
  <LinkCard to="/docs/documentation/integration/service" icon="cellphone-cog" title="The device in Jeedom">Its information, and the actions Jeedom can run on it</LinkCard>
  <LinkCard to="/docs/documentation/integration/speechRecognition" icon="microphone-outline" title="Voice recognition">Talking to Jeedom, with a button or a wake word</LinkCard>
  <LinkCard to="/docs/documentation/integration/car" icon="car-outline" title="Car">Android Auto, Apple CarPlay and cars with Android built in</LinkCard>
  <LinkCard to="/docs/documentation/integration/distance" icon="earth" title="Away from home">Cameras and web pages available from outside</LinkCard>
</LinkCards>

## What do you want to do? {#besoins}

| You want to... | See |
|---|---|
| Be warned when a door opens, with a photo | [Sending a notification](./notifications/envoyer.md) · [Sending pictures](./notifications/images.md) |
| Answer a question from Jeedom on your phone | [Asking a question (Ask)](./notifications/envoyer.md#ask) |
| Turn the house off when everyone has left | [Geolocation](./geoloc/index.md) |
| Open the gate when arriving | [Geolocation with tracking](./geoloc/index.md#geofencingTracking), or from the [car screen](./car/index.md) |
| Know when the battery of the phone is low | [Android service](./service/android.md) |
| Make the living room tablet speak, turn its screen on | [Actions on the device](./service/actions.md) |
| Use a wall tablet as a camera | [The device as a camera](./service/camera-tablette.md) |
| See your cameras live, far from home | [Cameras away from home](./cameraTurn.md) |

## Depending on your device {#appareils}

| | Android<br/>Play Store | Android<br/>APK | iPhone, iPad | Computer |
|---|:-:|:-:|:-:|:-:|
| [Notifications](./notifications/index.md) | ✅ | ✅ | ✅ | ✅ |
| [Geolocation](./geoloc/index.md) | ✅ | ✅ | ✅ | App open |
| [Information of the device](./service/index.md) | ✅ | ✅ | Battery, app open | ✅ |
| [Actions on the device](./service/actions.md) | ✅ | ✅ | App open | ✅ |
| [Text messages](./service/actions.md#sms), [step count](./service/android.md#steps), [device as a camera](./service/camera-tablette.md) | | ✅ | | |
| [Microphone button](./speechRecognition.md) | ✅ | ✅ | ✅ | ✅ |
| [Wake word](./speechRecognition.md#mot-cle) | App open | ✅ | App open | ✅ |
| [Car](./car/index.md) | ✅ | | ✅ | |

The list of all the features, app included, is in the [introduction](../intro.md#features).
