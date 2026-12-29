# Sticky Notes

Sticky notes on any webpage, pinned to the exact page and saved in **your own SurrealDB**, so they follow you across browsers and devices.

![Sticky notes in the margins of an article](screenshot-notes.jpg)

- Open the OpenScript popup on any page and press **Add sticky note**.
- Drag, resize, collapse and recolor notes. They scroll with the page.
- Saves as you type. If you go offline, notes are kept and saved later.
- **All sticky notes** searches every note and opens its page.

![All sticky notes panel](screenshot-panel.jpg)

## Setup

Add your SurrealDB address, user and password as secrets. The user needs the Editor or Owner role, because the script creates its table on first use. If the namespace or database doesn't exist yet, the user must be allowed to create it.

Notes go straight from your browser to your database and nowhere else.
