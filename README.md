# dsh-harunosakura-theme

**English** · [中文](README.zh.md)

A DeepSeek Harness Web GUI theme plugin that brings the "haruno sakura" palette to the
interface: light is cream paper with cherry pink, dark is plum dusk sakura or moonlit
violet sakura, accented with new-leaf green and stamen gold.

## Three variants

| Variant | Scheme | When it applies |
| --- | --- | --- |
| Sakura Bloom | Light | Light appearance (system light while following the system) |
| Sakura Dusk | Dark | Dark appearance with "Sakura Dusk" selected |
| Night Sakura | Dark | Dark appearance with "Night Sakura" selected |

### Screenshots

| Sakura Bloom | Sakura Dusk | Night Sakura |
| --- | --- | --- |
| ![The Web GUI with a cream paper background and cherry-pink accents](docs/screenshots/bloom.png) | ![The Web GUI with a plum background and pink-violet accents](docs/screenshots/dusk.png) | ![The Web GUI with a midnight-violet background and cherry-pink accents](docs/screenshots/night.png) |

The built-in Light / Dark / Follow System preference still decides whether the interface
is light or dark; the plugin only layers sakura alias tokens on top, so system palette
switching, the appearance cards, and font settings all keep working.

## Palette

| Role | Sakura Bloom | Sakura Dusk | Night Sakura |
| --- | --- | --- | --- |
| base background | `#fdf6f3` | `#1e151a` | `#16131d` |
| card surface | `#fffbfa` | `#271c22` | `#1f1a29` |
| primary skra (cherry pink) | `#a83258` | `#f2a3ba` | `#f4a6c2` |
| error love | `#a8352e` | `#f28b80` | `#f78f8f` |
| wisteria iris | `#784c8a` | `#d3a6dc` | `#c9a8f2` |
| new leaf | `#306944` | `#93cba1` | `#92c9a5` |
| stamen gold | `#81530d` | `#e9b76f` | `#ecc37b` |
| text | `#443039` | `#f7e9e9` | `#f0e8f6` |


## Usage

1. After installing and enabling the plugin, the interface switches theme automatically.
2. Open **Settings > General** and find the **Sakura palette** row:
   - **Sakura Bloom** is the light variant; clicking switches the appearance to light;
   - **Sakura Dusk** and **Night Sakura** are the two dark variants; clicking switches the appearance to dark;
   - clicking a variant card replaces **Follow System**; clicking the already selected card leaves the appearance unchanged. To restore it, pick again with the **Appearance** cards above.
3. The bottom of the row shows the current dark variant and its save state.

The dark variant is stored in the profile configuration: `config.darkVariant` of the
`harunosakura-theme` plugin row, written by the DSH settings service into the profile's
`cordis.patch.yml`. It therefore survives a refresh, a DSH restart, and other browsers;
you can also edit the row directly to set it by hand.


## Known limitations

- Saving depends on the profile enabling the DSH settings service and `configForms`
  (shipped with the web app). Without that service the theme still applies, but there is
  no settings row and nothing can be saved; edit `config.darkVariant` in the profile
  patch by hand in that case.
- "Light" always means Sakura Bloom; there is no second light variant.
- The theme stacks on top of the built-in palette; "Follow System" only switches between
  the system's light and dark appearance, not between whole sakura palettes by time of day.
- If another token theme plugin is enabled at the same time, the plugin loaded later wins
  for tokens with the same name; keep one theme plugin to avoid conflicting choices.
- The settings row is currently available in English and Chinese; other interface
  languages fall back to English.


## Third-party

The palette structure and framework are inspired by the Rosé Pine theme.
