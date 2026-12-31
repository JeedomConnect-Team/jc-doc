---
title: Voice recognition
description: "Controlling Jeedom with your voice, with a button or a wake word."
keywords: ["microphone", "voice", "voice command", "wake word", "voice assistant", "hotword", "interactions", "speech recognition"]
---

Say “turn on the living room” and Jeedom takes care of it. There are two ways to start listening:

- **a tap** on the microphone of the header bar;
- **a wake word** to say, without touching the device.

<Figures>
  <Figure src="/img/app/prefVoice.png" alt="The voice recognition preferences" width="300px">Voice recognition</Figure>
  <Figure src="/img/app/prefHotword.png" alt="The choice of the wake word and its sensitivity" width="300px">The wake word</Figure>
</Figures>

## Getting started {#activer}

Open `Preferences` → `Speech Recognition`.

<Steps>

1. Turn on **Show icon** to have the microphone in the header bar.
2. With **Send to**, choose what becomes of your sentence (table below).
3. To talk without touching the device, also turn on the **[wake word](#mot-cle)**.

</Steps>

| Send to | What happens |
|---|---|
| **Interactions** | Jeedom understands the sentence with its interactions and answers. **Reply**: in a pop-up, aloud or in a command |
| **Command** | The sentence is sent to the chosen command |
| **Scenario** | The chosen scenario is launched with the sentence |

:::tip Nothing is understood?
With **Interactions**, it is Jeedom that interprets the sentence. Check that it knows the request in `Outils` (Tools) → `Interactions`, with its test button.
:::

### Who is listening? {#moteur}

- **Android and iPhone**: the voice engine of the phone. If there is none on your Android device, install [Google's](https://play.google.com/store/apps/details?id=com.google.android.googlequicksearchbox).
- **Computer**: a model to download once, one per language, with **Enable voice recognition**. Everything then happens on the computer: your voice never leaves it.

## The wake word {#mot-cle}

The app waits for a word, then listens to your sentence. This detection takes place **entirely on the device**, with the [openWakeWord](https://github.com/dscripka/openWakeWord) engine: no account, no online service.

- **Activate** starts listening. The microphone permission is asked for if needed.
- **Configuration** chooses the word and its sensitivity.

Three words are provided: **Hey Jarvis**, **Alexa** and **Computer**. The **sensitivity** is 60% originally: the higher it is, the better the word is heard, but the app may be triggered by itself.

### Your own word {#personnaliser}

You can import a word trained with openWakeWord, in your own language for example. It is created with its [training notebook](https://github.com/dscripka/openWakeWord/blob/main/notebooks/automatic_model_training.ipynb), which gives a `.tflite` file.

Tap **+** at the top of the `Wake word` card and choose the file: the word joins the list. To delete it, swipe it sideways; a banner lets you undo for a few seconds.

### When the app isn't on screen {#fonctionnement-en-arrière-plan}

| | The wake word is listened for... |
|---|---|
| **Android, APK version** | All the time, with the [service](./service/android.md) on |
| **Android, Play Store version** | Only with the app on screen: Google doesn't allow keeping the microphone |
| **iPhone, iPad** | Only with the app on screen: Apple doesn't allow keeping the microphone |
| **Computer** | As long as the app is open, even [without a window](./service/ordinateur.md) |

:::note License
The word `Alexa` uses an [openWakeWord](https://github.com/dscripka/openWakeWord) model by David Scripka, under the [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en) license.
:::
