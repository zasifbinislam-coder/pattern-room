# The Pattern Room

A jersey visual book. Twenty-four match kits across eight sports, filed sideways
as construction plates. Every shirt is drawn in SVG from a data record — there
is not a single image file in this repository.

## Running it

It is a static site with no build step and no dependencies. Open `index.html`
directly, or serve the folder:

```sh
python -m http.server 8080
# http://localhost:8080
```

## Layout

| Path | Purpose |
| --- | --- |
| `index.html` | The Pattern Room — horizontal plate archive |
| `classic.html` | Earlier vertical gallery layout, same data |
| `assets/js/data.js` | The 24 kit records — the only thing to edit to add a kit |
| `assets/js/jersey.js` | SVG renderers: `renderJersey()` cloth, `renderTechnical()` drawing |
| `assets/js/atelier.js` | Plate deck, navigation, lazy hydration |
| `assets/js/app.js` | Logic for the classic gallery |
| `assets/css/atelier.css` | Pattern Room styles, paper + blueprint surfaces |
| `assets/css/styles.css` | Classic gallery styles |

## Adding a kit

Append one object to `KITS` in `assets/js/data.js`. Plate count, sport tabs,
ruler ticks and cover statistics all derive from that array.

`pattern` must be one of: `solid`, `stripes`, `hoops`, `halves`, `sash`,
`chevron`, `pinstripe`, `gradient`, `yoke`, `grid`, `splash`.

## Controls

- Scroll, drag, `←` `→`, or click a ruler tick to move between plates
- `f` flips front / back, `t` toggles the technical drawing
- Deep links: `?view=tech-back&surface=blueprint#p08`
