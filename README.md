# Islands Dark

<a href="https://www.buymeacoffee.com/bwya77" style="margin-right: 10px;">
    <img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black" />
</a>
<a href="https://github.com/sponsors/bwya77">
    <img src="https://img.shields.io/badge/sponsor-30363D?style=for-the-badge&logo=GitHub-Sponsors&logoColor=#EA4AAA" />
</a>


A dark color theme for Visual Studio Code inspired by the easemate IDE. Features floating glass-like panels, rounded corners, smooth animations, and a deeply refined UI.

- [easemate](https://x.com/easemate)
- [easemate Nav](https://x.com/Jakubantalik/status/1952672176450215944)
- [easemate effects](https://x.com/aaroniker/status/1989727838992539655)


![Islands Dark Screenshot](assets/CleanShot%202026-02-19%20at%2019.37.59@2x.png)

## Features

- Deep dark canvas (`#131217`) with floating panels
- Glass-effect borders with directional light simulation (brighter top/left, subtle bottom/right)
- Rounded corners on all panels, notifications, command palette, and sidebars
- Pill-shaped activity bar with glass selection indicators
- Breadcrumb bar and status bar that dim when not hovered
- Tab close buttons that fade in on hover
- Smooth transitions on sidebar selections, scrollbars, and status bar
- Pill-shaped scrollbar thumbs
- Color-matched icon glow effect (works best with [Seti Folder](https://marketplace.visualstudio.com/items?itemName=l-igh-t.vscode-theme-seti-folder) icon theme)
- Warm syntax highlighting with comprehensive language support (JS/TS, Python, Go, Rust, HTML/CSS, JSON, YAML, Markdown)
- IBM Plex Mono in the editor, FiraCode Nerd Font Mono in the terminal

![Islands Dark Screenshot UI](assets/CleanShot%202026-02-14%20at%2021.45.00@2x.png)

## Installation

Install Islands Dark like a normal **VS Code extension**. No bootstrap, shell, PowerShell, or settings-copy scripts are required.

The extension contributes:

- The **Islands Dark** color theme
- Default editor/UI preferences
- The Custom UI Style stylesheet as extension defaults
- Companion extension recommendations through the extension pack

### Install from VS Code

1. Open **Extensions** in VS Code (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Search for **Islands Dark**.
3. Install the extension.
4. Reload VS Code if prompted.

The extension applies the **Islands Dark** color theme through VS Code `configurationDefaults`, not by overwriting your user `settings.json`. That makes the default non-destructive: if you uninstall the extension, VS Code removes the contributed defaults automatically. If you already have a color theme configured, select **Preferences: Color Theme** > **Islands Dark** manually.

### Apply from the Command Palette

You can also apply the theme explicitly from VS Code commands:

1. Open the **Command Palette** (`Ctrl+Shift+P` / `Cmd+Shift+P`).
2. Run **Islands Dark: Apply Theme**.

This explicit command writes `workbench.colorTheme` to your user settings, because that is how VS Code persists a selected color theme. Before uninstalling, run **Islands Dark: Restore Previous Theme** to revert to the theme that was active before the command changed it. The extension still does not modify your settings automatically during installation or startup.

### Install from a VSIX

If you have a packaged `.vsix` file, install it through the VS Code UI:

1. Open **Extensions**.
2. Select the `...` menu.
3. Choose **Install from VSIX...**.
4. Select the Islands Dark `.vsix` file.

### Full glass UI

The color theme works by itself. The floating glass panels, rounded workbench surfaces, and animation CSS require the companion **Custom UI Style** extension because VS Code does not allow color themes to modify workbench CSS directly. Islands Dark ships the `custom-ui-style.stylesheet` through reversible VS Code `configurationDefaults`, so once the companion extension is installed/enabled it can read the provided stylesheet without copying settings manually. Uninstalling Islands Dark removes those contributed defaults.

### Run and Debug in VS Code

This repo includes a launch configuration for local extension development without requiring any script or installed extensions:

1. Open this repository in VS Code.
2. Open **Run and Debug** (`Ctrl+Shift+D` / `Cmd+Shift+D`).
3. Select **Run Islands Dark Extension (Clean Host)**.
4. Press **F5**.

VS Code opens a clean **Extension Development Host** with this repo loaded through `--extensionDevelopmentPath`, isolated user data from `.vscode/debug-user-data`, an isolated empty extension directory from `.vscode/debug-extensions`, and `--disable-extensions` so your regular extensions do not affect the debug session. The debug profile already sets `workbench.colorTheme` to **Islands Dark**, so the color theme is applied automatically when the host starts.

> **Note:** The clean debug host intentionally disables other extensions. That means it is ideal for testing the packaged color theme itself. The glass/floating CSS still requires the separate **Custom UI Style** extension when you want to test the full customized UI.

## What the CSS customizations do

| **Element** | **Effect** |
|-------------|------------|
| **Canvas** | Deep dark background (`--islands-bg-canvas`) behind all panels |
| **Sidebar** | Floating with rounded corners (`--islands-panel-radius`), glass borders, drop shadow |
| **Editor** | Floating with rounded corners (`--islands-panel-radius`), glass borders, browser-tab effect |
| **Activity bar** | Pill-shaped with glass inset shadows, circular selection indicator |
| **Command center** | Pill-shaped with glass effect |
| **Bottom panel** | Floating with rounded corners (`--islands-panel-radius`), glass borders |
| **Right sidebar** | Floating with rounded corners (`--islands-panel-radius`), glass borders |
| **Notifications** | Rounded corners (`--islands-widget-radius`), glass borders, deep drop shadow |
| **Command palette** | Rounded corners (`--islands-widget-radius`), glass borders, rounded list rows |
| **Scrollbars** | Pill-shaped thumbs with fade transition |
| **Tabs** | Browser-tab style (active tab open at bottom), close button fades in on hover |
| **Breadcrumbs** | Hidden until hover with smooth fade transition |
| **Status bar** | Dimmed text that brightens on hover |
| **File icons** | Color-matched glow via drop-shadow (best with Seti Folder icon theme) |

## Customization

All key visual properties are controlled by CSS custom properties defined at the top of the `custom-ui-style.stylesheet` in `settings.json`. Edit the variables on `.monaco-workbench` to quickly adjust the look:

```json
".monaco-workbench": {
    "--islands-panel-radius": "24px",
    "--islands-widget-radius": "14px",
    "--islands-input-radius": "12px",
    "--islands-item-radius": "6px",
    "--islands-panel-gap": "8px",
    "--islands-panel-top": "8px",
    "--islands-bg-canvas": "#121216",
    "--islands-bg-surface": "#181a1d",
    "background-color": "var(--islands-bg-canvas) !important"
}
```

### Colors

| **Variable** | **Default** | **Applies to** |
|--------------|-------------|----------------|
| `--islands-bg-canvas` | `#121216` | Deep background behind all panels (workbench, title bar, status bar, activity bar) |
| `--islands-bg-surface` | `#181a1d` | Panel/surface background (chat input, editor widgets) |

These two colors define the theme's depth. The canvas is the darker base layer visible between panels, while the surface is the slightly lighter color used for interactive elements. To override the theme's panel colors (sidebar, editor, terminal backgrounds), use VS Code's `workbench.colorCustomizations` in your settings.

### Border Radius

| **Variable** | **Default** | **Applies to** |
|--------------|-------------|----------------|
| `--islands-panel-radius` | `24px` | Sidebar, editor, terminal/bottom panel, auxiliary bar |
| `--islands-widget-radius` | `14px` | Notifications, chat input, command palette |
| `--islands-input-radius` | `12px` | Search bars, SCM commit input, buttons, hover tooltips |
| `--islands-item-radius` | `6px` | List rows, tabs, pane headers, terminal tabs |

For example, to make everything sharper, set all values to `8px`. For a fully rounded look, try `32px` / `20px` / `16px` / `8px`. Pill-shaped elements (activity bar, scrollbar thumbs, command center, badges) are not affected by these variables.

### Panel Spacing

| **Variable** | **Default** | **Applies to** |
|--------------|-------------|----------------|
| `--islands-panel-gap` | `8px` | Horizontal spacing between sidebar, editor, chat/auxiliary bar, terminal, and notifications |
| `--islands-panel-top` | `8px` | Top margin of panels (space below the title bar) |

Increase to `12px` or `16px` for a more spaced-out layout, or reduce to `4px` for a tighter look.

## Troubleshooting

### Changes aren't taking effect
Try disabling and re-enabling Custom UI Style:
1. **Command Palette** > **Custom UI Style: Disable**
2. Reload VS Code
3. **Command Palette** > **Custom UI Style: Enable**
4. Reload VS Code

### "Corrupt installation" warning
This is expected after enabling Custom UI Style. Dismiss it or select **Don't Show Again**.

### Previously used "Custom CSS and JS Loader" extension
If you previously used the **Custom CSS and JS Loader** extension (`be5invis.vscode-custom-css`), it may have injected CSS directly into VS Code's `workbench.html` that persists even after disabling. If styles conflict, reinstall VS Code to get a clean `workbench.html`, then use only **Custom UI Style**.

## Uninstalling

Uninstall Islands Dark through VS Code; no uninstall script is required:

1. If you used **Islands Dark: Apply Theme**, first run **Islands Dark: Restore Previous Theme** from the Command Palette to revert the explicit user setting written by that command.
2. Open **Extensions** (`Ctrl+Shift+X` / `Cmd+Shift+X`).
3. Search for **Islands Dark** in your installed extensions.
4. Select **Uninstall**.
5. Choose a different color theme from **Preferences: Color Theme** if VS Code does not switch automatically.

If you only used the extension defaults, uninstalling Islands Dark is enough: VS Code removes those contributed defaults automatically. If you also installed the companion **Custom UI Style** extension and no longer need the glass UI CSS, disable or uninstall it from the same Extensions view.

## Credits

Inspired by the [JetBrains Islands Dark](https://www.jetbrains.com/) UI theme.

## License

MIT
