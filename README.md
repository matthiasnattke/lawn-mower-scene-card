<p align="center">
  <img src="https://raw.githubusercontent.com/matthiasnattke/lawn-mower-scene-card/main/images/icon.png" alt="" width="96" height="96">
</p>

# Lawn Mower Scene Card

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=matthiasnattke&repository=lawn-mower-scene-card&category=plugin"><img src="https://img.shields.io/badge/Home%20Assistant-Marketplace-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white" alt="Home Assistant Marketplace"></a>
  <a href="https://github.com/matthiasnattke/lawn-mower-scene-card/releases/latest"><img src="https://img.shields.io/github/v/release/matthiasnattke/lawn-mower-scene-card?style=for-the-badge&label=Release" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/matthiasnattke/lawn-mower-scene-card?style=for-the-badge" alt="License"></a>
  <a href="https://buymeacoffee.com/couch"><img src="https://img.shields.io/badge/Buy%20me%20a-coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>
</p>

Your **robot mower in the garden**: mowing by day, with headlights at night and under the snow in its winter break.

![Preview](images/preview.png)

- **A living scene** that follows the state, the sun and the season (on the southern hemisphere, too).
- **Track of the last hours** as a map with scale and north arrow, drawn from the positions in the history.
- **Next start, reason for a break and errors** in plain words.
- **Statistics:** mowing hours per month, distance, bumps and a few fun facts.
- **Finds everything by itself:** pick the mower, the sensors come from the same device.
- Texts in **all languages of Home Assistant**, following the user's language.

Made for Husqvarna Automower and similar integrations; the scene and the buttons work with every `lawn_mower` entity.

## Installation

### 1. Home Assistant Marketplace (recommended)

1. Click the button below, or open **Settings > Marketplace** and search for **Lawn Mower Scene Card**.
2. Click **Download** and confirm.
3. Reload the browser (in the app: pull down to refresh).
4. Edit a dashboard → **Add card** → search for **Lawn Mower Scene Card**. It starts with an example config.

<a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=matthiasnattke&repository=lawn-mower-scene-card&category=plugin"><img src="https://my.home-assistant.io/badges/marketplace_repository.svg" alt="Open your Home Assistant instance and open this repository in the Marketplace."></a>

> [!TIP]
> Updates then appear under **Settings > Updates**, next to the Home Assistant updates.

If the search does not find the card yet, add it once as a custom repository: ⋮ → *Custom repositories* → `https://github.com/matthiasnattke/lawn-mower-scene-card`, type *Dashboard*.

### 2. Manual installation

1. Download [`lawn-mower-scene-card.js`](https://github.com/matthiasnattke/lawn-mower-scene-card/raw/main/lawn-mower-scene-card.js) and, for languages other than English and German, [`lawn-mower-scene-card-lang.js`](https://github.com/matthiasnattke/lawn-mower-scene-card/raw/main/lawn-mower-scene-card-lang.js).
2. Copy both to the same folder, `<config>/www/`. Only the first one is added as a resource.
3. **Settings > Dashboards** → ⋮ → **Resources** → add `/local/lawn-mower-scene-card.js` as *JavaScript module*.
4. Reload the browser.

## Options

All common options can be set in the **visual editor**.

| Option | Description |
|---|---|
| `entity` | The robot mower (required) |
| `title` | Card title (`''` hides it) |
| `track` | `false` hides the track |
| `hours` | Hours shown in the track, 12 by default |
| `stats` | `false` hides the statistics |
| `battery`, `tracker`, `next`, `distance`, `cutting`, `collisions`, `cycles` | Entities, only if the card does not find them by itself |

```yaml
type: custom:lawn-mower-scene-card
entity: lawn_mower.garden
```

> [!NOTE]
> The track shows where your mower drives, and so where you live. The positions stay in Home Assistant, but everyone who can open the dashboard sees them. Use `track: false` on dashboards for guests and before you share a screenshot.

## Deutsch

Der Mähroboter als Bild im Garten: bei Tag, nachts mit Scheinwerfern und im Winter unter Schnee. Dazu die Fahrspur der letzten Stunden als Karte, der nächste Start, Störungen und eine Statistik mit Mähstunden je Monat. Es genügt, den Mäher auszuwählen. Die Fahrspur zeigt, wo der Mäher fährt, also auch, wo du wohnst: Für Gäste-Dashboards gibt es `track: false`.

## Accessibility and languages

- Everything that can be tapped also works with the keyboard (Tab, Enter, Space) and shows a visible focus.
- Drawings and fields have names for screen readers.
- Animations stop when the system asks for reduced motion.
- Text contrast is checked in the light and dark default theme (WCAG AA).
- Scene, track and monthly chart have texts for screen readers.
- Texts are available in all 65 languages and variants Home Assistant offers. English and German are maintained by the author; the others were translated by an AI (Claude) and still need a native speaker's eye. **Something sounds odd? [Improving a translation](TRANSLATING.md) takes two minutes and no programming.**

![The card in Polish, Japanese, Hebrew and Greek](images/languages.png)

## ☕ Support this project

I build these cards in my free time. If one of them makes your dashboard nicer, you are welcome to buy me a coffee – completely voluntary, and thank you!

<a href="https://buymeacoffee.com/couch"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>

## License

MIT – see [LICENSE](LICENSE).
