# Input UI Upgrade

A responsive, dependency-free HTML/CSS/JavaScript recreation of the supplied **INPUT UI UPGRADE** video.

## What the video shows
- A blue uppercase “INPUT UI UPGRADE” heading and “HTML | CSS | JS” subtitle.
- Basic Input: a Username label and standard text field.
- Premium Input: a soft grey rounded field with a floating Username label, purple focus styling and a live character counter.
- The premium field has a 30-character limit.
- The video demonstrates typing in the premium input; the label floats above the text and the counter updates.

## Implemented
- Floating label animates when the field is focused or contains text.
- Live character counter displays `current/30`.
- Maximum input length is 30 characters.
- Purple focus border and subtle focus ring.
- Accessible label, live counter, keyboard focus, and reduced-motion support.
- Basic input is independently editable.
- Responsive layout for desktop and mobile.

## Run locally
No package installation or build step is needed.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure

```text
input-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The uploaded clip is 10.13 seconds long. The visible UI and interaction have been recreated from its frames. The tiny code samples shown at the bottom of the video are not legible enough to recover verbatim, so this is a complete runnable implementation of the demonstrated design and behavior, not a byte-for-byte extraction of the creator's original source.
