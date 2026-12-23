# TAIR Website

Source for the TAIR (Toolkit for Autonomous Interventions and Robotics) project site, [tair.kitware.com](https://tair.kitware.com).

Built with Jekyll, Tailwind CSS 4, daisyUI 5, and Remix Icon.

## Requirements

- Ruby 3.2+ and Bundler
- Node.js 20+

## Development

```bash
bundle install
npm install
npm run dev
```

This watches the Tailwind source and serves the site with live reload at http://127.0.0.1:4000.

To build for production:

```bash
npm run build
```

Output is written to `_site/`.

## Editing content

Most content lives in page frontmatter, so text changes don't require touching the layouts.

| File | Contents |
| --- | --- |
| `_data/datasets.yml` | Descriptions and details for each dataset (CTA/MRA, Fluoroscopy, Derivative). Shared by the homepage and the dataset page, so edit them here once. |
| `index.md` | Homepage: hero, clinical datasets, simulator, documentation, team, and contact sections |
| `dataset.md` | Clinical dataset page (`/clinical-data/`): description, download instructions, metadata, citation |
| `data-dictionary.md` | Data organization and data dictionary page (`/clinical-data/data-dictionary/`) |
| `_data/clinical/*.csv` | The tables on the data dictionary page, exported from the clinical data organization spreadsheet |
| `_data/site.yml` | Logo, header button, navigation, contact link, and footer |
| `_config.yml` | Site title, description, and URL |

Layouts are in `_layouts/`: `home.html` for the homepage, `dataset.html` for the dataset page, `page.html` for text pages such as the data dictionary, and `default.html` as the shared base. Dataset cards (`_includes/dataset-card.html`) are shared between the homepage and the dataset page.

`_notebooks/` holds the tutorial notebook, which the dataset page offers as a download.

### Adding a homepage section

1. Add the section markup, with an `id`, to `_layouts/home.html`.
2. Add its content to `index.md`.
3. Add a navigation entry to `_data/site.yml`. Quote anchor URLs in YAML (`url: "#team"`).

The navigation grid sizes itself to the number of entries.

## Styling

`assets/css/tailwind.css` is the Tailwind source: theme colors, fonts (Space Grotesk and Space Mono), the daisyUI theme, and custom utilities. `assets/css/site.css` is generated from it, so don't edit `site.css` directly, or commit it to the repository. Running `npm run dev` will build the file for you locally. CI/CD handles building it for the deployed site.

Prefer the daisyUI theme classes (`bg-primary`, `text-base-content`, `bg-base-200`, etc.) and the project utilities defined in `tailwind.css` (`text-heading`, `shadow-card`, `tracking-section`, etc.) over one-off arbitrary values.

Tailwind only generates classes it finds as complete strings in the scanned files, so don't build class names from Liquid variables (e.g. `md:grid-cols-{{ count }}`). Pass the value through a CSS custom property instead, as the navigation grid in `_layouts/home.html` does.

## Deployment

`.github/workflows/pages.yml` builds the CSS and Jekyll site and deploys to GitHub Pages on every push to `main`. In the repository's **Settings → Pages**, the source must be set to **GitHub Actions**.
