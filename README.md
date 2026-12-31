# Baterka

Send a message with your iPhone's flashlight, and read it on another iPhone with the camera.

Baterka (Czech for "flashlight") is a small web app that uses Morse code. One person types a message and the flashlight blinks it. The other person points the camera at the light and the text appears on the screen. The phones are not connected in any way, there is only the light. The app runs in the browser, can be added to the Home Screen, and works offline after the first use. There is no account and nothing to install from the App Store.

## What it does

- **Send by flashlight:** type a message, tap the button and point the back of the phone at the other person.
- **Read a signal:** keep the flashing light inside the circle. Letters appear as they arrive, and a wrong letter can still be corrected as more of the message comes in.
- **Finds the speed by itself:** the reading phone does not need to know how fast the other one is sending.
- **Three speeds:** Slow, Normal and Fast.
- **Repeat:** sends the message again and again until you stop it, so the other person has time to find your light.
- **Zoom:** 2× and 4× for a light that is further away.
- **Screen instead of flashlight:** the whole screen can flash if the flashlight is not available.

It can also read Morse code from other lights, as long as the timing is regular.

## Put it on your iPhone

1. Open the app's address in Safari: https://liqq24.github.io/baterka/
2. Tap **Share → Add to Home Screen**.
3. Open it once from the new icon while online. After that, it also works offline.

Both people need the app on their phone.

### If it keeps asking for the camera

iPhone treats the flashlight as part of the camera, so sending needs the camera permission too. iPhone forgets this permission for Home Screen web apps when they are closed. Setting **Settings → Apps → Safari → Camera** to **Allow** should stop the question. Note that this allows the camera for all websites.

## How a message is sent

| Part | Light |
|---|---|
| Getting ready | A few quick blinks, then a steady light for about 1.5 seconds |
| Start sign | `−·−·−` |
| Message | International Morse code: a dash is three dots long, letters are three dots apart, words seven |
| End sign | `·−·−·` |

A dot takes 0.3 seconds at Slow, 0.2 at Normal and 0.12 at Fast. If the flashlight cannot keep up, the app slows down.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: pages, styles and code |
| `sw.js` | Saves the app for offline use |
| `manifest.webmanifest` | Name, colours and icon for the Home Screen |
| `icon.png` | App icon |

There is no build step and no server code. The version number is at the bottom of **Settings**.

## Privacy

The camera picture is read on the phone and is not saved or uploaded. Your last message and settings are stored only in the browser on your device. Anyone who can see the light can read the message. The app goes online only to load itself.

## Limits

- Morse code has no accents, so "café" is sent as "CAFE". Emoji and some signs are left out.
- It is slow. At Normal speed, a short sentence takes about a minute.
- Darkness works best. In daylight, or with other bright or moving lights inside the circle, letters can be wrong. Do not rely on it in an emergency.
- Sending by flashlight needs a recent version of iOS.
- Fast flashes more than three times a second, which can be a problem for people with photosensitive epilepsy.

The code was written with the help of Claude.

## Use of the code

This is a personal project. You are welcome to use the app and read the code. If you want to copy the code, change it, or publish your own version, please ask first by [opening an issue](https://github.com/Liqq24/baterka/issues).

The app is provided as is, with no guarantee that it works.
