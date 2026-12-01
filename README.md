# petargadjev.github.io

Personal site of **Petar Gadzhev**, software architect: projects, expertise, experience, a blog on software architecture, photography and music.

Live at **https://petargadjev.github.io**. Built with [Astro](https://astro.build) on the [AstroWind](https://github.com/arthelokyo/astrowind) template and deployed to GitHub Pages by GitHub Actions.

## Run locally

Requires Node.js 22.

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # static site in ./dist
npm run check     # astro check + ESLint + Prettier
```

## Where to edit content

| What                                     | File                                                       |
| ---------------------------------------- | ---------------------------------------------------------- |
| Profile, projects, expertise, experience | `src/data/profile.ts`                                      |
| Photos and their captions or seasons     | `src/data/photos.ts` (image files in `src/assets/photos/`) |
| Music videos                             | `src/data/music.ts`                                        |
| Blog posts                               | `src/data/post/*.md` (set `draft: false` to publish)       |
| Menu and footer                          | `src/navigation.ts`                                        |
| Site name, SEO defaults                  | `src/config.yaml`                                          |
| Seasonal colour palettes                 | `src/components/CustomStyles.astro`                        |
| CV download                              | `public/petar-gadzhev-cv.pdf`                              |

### Adding photos

Resize to about 2400 px on the long edge before committing (originals from the camera are 6000 px and 5–10 MB each). Astro generates WebP thumbnails and the full-screen version at build time.

```bash
# example with ImageMagick: resize, fix rotation and strip metadata (including GPS)
magick input.JPG -auto-orient -resize 2400x2400\> -strip -quality 82 src/assets/photos/my-photo.jpg
```

Then add an entry to `src/data/photos.ts` with its season and a short description (used as alt text).

### Writing a blog post

Create `src/data/post/my-post.md` with a `title`, `publishDate` and `excerpt`. Code blocks marked `mermaid` render as diagrams.

## Seasonal themes

The site has four colour themes, one per season, each taken from one of the photos. The season follows the calendar (meteorological seasons) unless a visitor picks one with the leaf/flower/sun/snowflake button in the header. Light and dark mode work with every season.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. Pull requests run checks only (`.github/workflows/actions.yaml`).

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## License

Code is MIT-licensed (based on AstroWind). Photos, the CV and the written content are © Petar Gadzhev, all rights reserved. See [LICENSE.md](LICENSE.md).
