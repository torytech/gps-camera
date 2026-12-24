# GPS Camera

A web GPS camera app. Take a photo and stamp it with a satellite map
thumbnail, city/state/country, full address, latitude/longitude, and
date/time — matching the classic GPS Map Camera layout.

## Features

- Phone camera capture (rear and selfie) and laptop webcam live preview
- Live GPS location with address lookup (OpenStreetMap)
- Manual location: search an address or enter coordinates
- Developer panel: add a picture, enter mock location details, live re-stamp
- Download, share, and an on-device photo gallery
- Photos stay on the device; nothing is uploaded

## Run locally

```bash
node server.js
# open http://localhost:3000
```

Camera and geolocation require a secure context: `localhost` works for
testing; in production serve over HTTPS.

## Deploy on Railway

1. Create a new Railway project from this GitHub repository.
2. Railway detects Node and runs `npm start` automatically.
3. In the service settings, generate a public domain.
4. Open the domain in Chrome on your phone and allow camera + location.
