# APSDataTechWebsite

A single-page redesign of the APS Data Technologies homepage: a light, navy-and-blue layout in Schibsted Grotesk, led by real client work (K12 ERP, Campus USA, Destination Aurora) and a plain company fact sheet.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 5178
```

Then visit http://localhost:5178.

## Before going live

- The contact form validates input but isn't connected to a backend yet. Hook the submit handler at the bottom of `index.html` up to your form endpoint.
- The logo loads from https://www.apsdatatechnologies.com/logo.png. Swap in a local copy if you host this elsewhere.
- `images/` holds screenshots of k12erp.com and campususaedu.com. Replace them with in-app product screenshots when you have them.
