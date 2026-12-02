# APSDataTechWebsite

A refined single-page redesign of the APS Data Technologies homepage. It keeps the original dark palette, electric blue accent and Instrument Serif / Manrope type, with a calmer, proof-first layout.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 5178
```

Then visit http://localhost:5178.

## Before going live

- The contact form validates input but isn't connected to a backend yet. Hook the submit handler at the bottom of `index.html` up to your form endpoint.
- The logo loads from https://www.apsdatatechnologies.com/logo.png. Swap in a local copy if you host this elsewhere.
