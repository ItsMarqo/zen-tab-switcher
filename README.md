# Zen Vertical Tab Switcher

<p align="center">
  <img src="icon.png" alt="Zen Vertical Tab Switcher Icon" width="128" height="128">
</p>

<p align="center">
  A lightweight extension for <strong>Zen Browser</strong> (and Firefox) that lets you cycle through visible tabs in your current Workspace using <code>Ctrl + Up Arrow</code> and <code>Ctrl + Down Arrow</code>.
</p>

---

## Features

- **Zen Browser Workspace-aware:** Filters out hidden tabs (`hidden: false`) so you only navigate within your active Workspace.
- **True visual order:** Follows the exact top-to-bottom order of your vertical tab bar.
- **Wrap-around navigation:** Loops seamlessly from the last tab back to the first (and vice versa).
- **Privacy-first:** No invasive permissions, no access to browsing history or URLs, and zero data collection (`data_collection_permissions: none`).
- **Customizable shortcuts:** Rebind keys anytime directly from your browser's add-on manager without editing code.

---

## Keyboard Shortcuts

| Action | Windows / Linux | macOS |
| :--- | :--- | :--- |
| Previous tab (up) | `Ctrl` + `↑` | `Control` + `↑` |
| Next tab (down) | `Ctrl` + `↓` | `Control` + `↓` |

### Changing the shortcuts

If a shortcut conflicts with your OS (such as Mission Control on macOS):

1. Open `about:addons` in Zen Browser.
2. Click the gear icon in the top-right corner.
3. Select **Manage Extension Shortcuts**.
4. Assign your preferred key combination to **Zen Vertical Tab Switcher**.

---

## Installation

### From Mozilla Add-ons (Recommended)

1. Visit the [Mozilla Add-ons (AMO) listing](https://addons.mozilla.org/firefox/addon/zen-vertical-tab-switcher/).
2. Click **Add to Firefox** from Zen Browser and confirm the installation.

### Temporary Installation (Development / Testing)

1. Clone or download this repository:
   ```bash
   git clone [https://github.com/YOUR-USERNAME/zen-tab-switcher.git](https://github.com/YOUR-USERNAME/zen-tab-switcher.git)
   ```
2. Open `about:debugging#/runtime/this-firefox` in Zen Browser.
3. Click **Load Temporary Add-on...**
4. Select the project's `manifest.json` file.

---

## Project Structure

```text
zen-tab-switcher/
├── manifest.json   # Manifest V3 configuration, shortcuts, and metadata
├── background.js   # Workspace-aware tab switching logic
├── icon.png        # Extension icon (128x128 px)
└── README.md       # Project documentation
```

---

## Customization & Packaging

### Skip pinned tabs

To ignore pinned tabs when cycling, add `pinned: false` inside `browser.tabs.query` in `background.js`:

```javascript
const tabs = await browser.tabs.query({
  currentWindow: true,
  hidden: false,
  pinned: false
});
```

### Build `.zip` package for Mozilla Add-ons

Compress the extension files directly from the project root (without including a parent folder):

```bash
zip -r zen-tab-switcher.zip manifest.json background.js icon.png
```

---

## Compatibility

- **Zen Browser** (current releases based on Gecko/Firefox 142+).
- **Mozilla Firefox** `142.0` or newer.

---

## Privacy

This extension runs 100% locally. It does not collect, store, or transmit telemetry, browsing history, or personal data. It only queries the index and active state of visible tabs in the current window when you trigger a shortcut.

---

## License

Distributed under the [MIT License](LICENSE). See the `LICENSE` file for more details.