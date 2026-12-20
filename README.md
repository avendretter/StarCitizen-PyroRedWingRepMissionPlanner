# Star Citizen – Pyro RedWing Rep Mission Planner

An unofficial browser-based tool for Star Citizen players planning cargo runs to build RedWing reputation in the Pyro system.

![Cargo Tracker showing a seven-stop route through Pyro and a peak load of 478 SCU](preview.png)

## Planning a run

The goal is to help haulers answer three questions before accepting a group of contracts:

- Which pickups and deliveries share a stop?
- How much cargo space will each leg require?
- In what order should I visit the stops to avoid backtracking?

## Getting started

Download [Pyro.html](Pyro.html) using GitHub’s **Download raw file** button and open it in a modern browser. The page includes the tracker code. No installation or web server is required. Screenshot text recognition needs an internet connection to load Tesseract.js.

## Embedding the tracker

To use the tracker on your own page, save [cargo-tracker.js](cargo-tracker.js) alongside your HTML file and add the following to the page body:

```html
<cargo-tracker></cargo-tracker>
<script src="./cargo-tracker.js"></script>
```

The standalone page already includes this script, so you only need the separate file for embedding.

## Credits

All credit goes to **LoudGuns** and [**Frontier Consolidated**](https://frontierconsolidated.com/resources). Their resources formed the basis for this mission planner.

## Disclaimer

The project makes no claim of ownership over the source materials, data, names, or trademarks used or referenced here. All rights remain with their respective owners.

This tool is provided as is, without warranty. Use it at your own risk. To the fullest extent permitted by law, the authors and contributors accept no liability for any loss or damage arising from its use.

## License

See [LICENSE](LICENSE) for the terms covering the original project code.

This community project is independent of Cloud Imperium Games and is not endorsed by it. Star Citizen and related game assets belong to their respective owners.
