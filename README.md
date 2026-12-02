# APSDataTechWebsite

The APS Data Technologies homepage: a dark, square-edged single page in the logo's colors (cobalt #1B75BB, sky #26A9E0), set in Geist. The page's behavior and all of its motion are written in TypeScript using the Web Animations API, with no runtime dependencies.

## Layout

```
index.html        markup and styles
src/              TypeScript source
  main.ts         entry point; wires up the modules below
  motion.ts       shared helpers: easing, prepared (held) animations, word splitting
  hero.ts         intro sequence (headline word by word, copy, product frame, typed URL) and scroll tilt
  reveal.ts       scroll reveals, staggered groups, process timeline, scroll-filled headlines
  count.ts        number count-up
  pointer.ts      card spotlight and magnetic buttons
  header.ts       header surface and animated mobile menu
  form.ts         contact form validation and feedback
assets/js/        compiled output of src/ (committed, so GitHub Pages serves it with no build step)
images/           product screenshots
```

## Develop

```
npm install
npm run watch     # recompiles src/ into assets/js/ on save
npm run serve     # http://localhost:5178
```

`npm run build` compiles once, and `npm run check` type-checks without writing files. Commit `assets/js/` along with `src/` changes. The page loads `assets/js/main.js` as an ES module, so open it through a local server rather than straight from disk.

Visitors who set their system to reduce motion get no animation. If the script fails to load, the page shows everything after three seconds.

## Before going live

- The contact form validates input but isn't connected to a backend yet. Hook the submit handler in `src/form.ts` up to your form endpoint.
- The logo loads from https://www.apsdatatechnologies.com/logo.png. Swap in a local copy if you host this elsewhere.
- `images/` holds screenshots of k12erp.com and campususaedu.com. Replace them with in-app product screenshots when you have them.
