# PokeCatch Keep Alive

[简体中文](README.zh-CN.md)

A small, unofficial Manifest V3 browser extension that attempts to keep PokeCatch running in the background or continuously, depending on the selected mode. No picture-in-picture window, gameplay automation, or external services.

## Quick start

**[Download ready-to-install ZIP](downloads/pokecatch-keepalive-v1.0.0.zip?raw=true)**

1. Download the ZIP above and extract it.
2. Open `chrome://extensions/` (Chrome) or `edge://extensions/` (Edge).
3. Enable **Developer mode**, click **Load unpacked**, and select the extracted `pokecatch-keepalive` folder containing `manifest.json`. Disable older copies.
4. Open PokeCatch and switch to another tab or application. The extension attempts to activate automatically (`ON`); returning to the game disconnects it (`AUTO`). Click its toolbar icon from any tab to cycle AUTO → ON → OFF → AUTO.

Chrome/Edge only; experimental. No build step. Review the permissions and disclaimer below before use.

## Modes and status

| Mode | Behavior |
| --- | --- |
| AUTO (default) | Connect only in the background; disconnect on return |
| ON | Keep eligible game tabs connected even in the foreground |
| OFF | Disconnect all game tabs and disable automatic connections |

Click the toolbar icon to cycle modes. The selected mode is saved locally across browser restarts. Hover over the icon to see the selected mode, connection count and errors. ON as a badge indicates a successful connection in either AUTO or ON mode; WAIT indicates a loading tab in ON mode; ERR indicates an error. AUTO can also indicate no eligible game tab. Closing or navigating away from a game tab ends its connection. Canceling the native debugger warning pauses that tab for the session; changing modes clears these pauses. State is checked on browser events and approximately every 30 seconds.

## Permissions and privacy

- `debugger`: sends Chromium's `Emulation.setFocusEmulationEnabled` command. This permission is powerful; review the source before installing.
- `storage`: stores the global mode locally and per-tab cancellation state in session storage.
- `alarms`: periodically reconciles state.
- Host permissions: `https://pokecatch-online.app/*` and `https://pokecatch-online.netlify.app/*` only. The code also checks exact origins before attaching.

No analytics, external network requests, credential collection, save editing, or automated gameplay are implemented. Chrome/Edge may show their native debugging warning; the extension does not suppress it.

## Compatibility and limitations

Designed for Chrome 120+ and Chromium-based Edge with equivalent APIs. Firefox is not supported. Browser integration and actual game throughput have not been verified. Focus emulation does not guarantee removal of timer throttling, sleeping tabs, or freezing. The browser and computer must remain running. `ON` confirms a connection, not gameplay progress. Disable sleeping tabs for the game if necessary. This project is not affiliated with the game developers; check game rules before use.

## Development

No build step or dependencies. Run `node --check background.js` for a syntax check. See [TESTING.md](TESTING.md) for manual verification and [CHANGELOG.md](CHANGELOG.md) for release history.

## Disclaimer

This is an independent, unofficial, experimental project. It is not affiliated with, endorsed by, or supported by PokeCatch, Pokémon, their respective rights holders, Google, Microsoft, or Mozilla. Names and marks identify compatibility only; no rights in third-party games, assets or trademarks are granted.

- **Game rules:** Focus emulation may be considered prohibited assistance even without automated gameplay. Verify the applicable terms and obtain permission if necessary. Account restrictions, suspension, bans or loss of progress are possible. The project does not claim official approval or immunity from enforcement.
- **Reliability:** No guarantee of continuous operation, normal battle speed, rewards, or compatibility with any browser or game version. Browser updates, throttling, freezing, sleep, network failures and debugger conflicts may interrupt operation. The ON badge indicates a debugger connection, not verified gameplay progress.
- **Security and privacy:** The debugger permission is powerful. Review the source, use trusted releases, and consider a separate browser profile. Do not assume host allowlisting eliminates all risks. This version does not intentionally collect or transmit personal information; browser and game services have their own privacy practices. Modified forks may behave differently.
- **System and data:** Background operation may increase CPU usage, memory consumption, power use and heat. Interruptions or unexpected behavior may result in lost progress or data. Back up game saves where supported. Disable or uninstall the extension if unexpected behavior occurs.
- **Support and liability:** Provided as is, without guarantees of maintenance, support, fitness, security or uninterrupted operation. Use is voluntary and at your own risk. To the extent permitted by applicable law, warranty disclaimers and liability limitations are governed by the MIT License. Nothing excludes rights or remedies that cannot lawfully be excluded.

## License

[MIT License](LICENSE). Modification, commercial use and redistribution are permitted, provided the copyright notice and permission notice are retained in all copies or substantial portions. The license does not grant rights to third-party game assets or trademarks.
