# Star Citizen – Pyro RedWing Rep Mission Planner

An unofficial browser-based tool for Star Citizen players planning cargo runs to build RedWing reputation in the Pyro system.

![Cargo Tracker showing a seven-stop route through Pyro and a peak load of 478 SCU](preview.png)

## Planning a run

The goal is to help haulers answer three questions before accepting a group of contracts:

- Which pickups and deliveries share a stop?
- How much cargo space will each leg require?
- In what order should I visit the stops to avoid backtracking?

## Download and run

[**Download the latest release (ZIP)**](https://github.com/avendretter/StarCitizen-PyroRedWingRepMissionPlanner/releases/latest/download/Pyro-RedWing-Rep-Mission-Planner.zip)

1. Extract the ZIP and keep `Pyro.html` and `cargo-tracker.js` in the same folder.
2. Double-click `Pyro.html` to open the planner in your browser.

No installation or web server is required.

## Import a contract from a screenshot (OCR)

1. In mobiGlas, open the contract and capture a screenshot showing **Primary Objectives**. Make sure the station names and SCU amounts are visible.
2. In the planner, click **+ Add contract** and expand **Import screenshot or text · Beta**.
3. Press **Ctrl + V** to paste the screenshot or click **Choose screenshot** to select an image file. The planner reads the image automatically.
4. Check the pickup and drop-off stations and SCU amounts. Correct any errors before clicking **Save contract**.

If the planner misses a stop, crop the screenshot to **Primary Objectives** and try again. You can also paste or edit the objective text in the text box and click **Read objectives**.

Image recognition requires an internet connection to load Tesseract.js. Your screenshot stays on your device.

## Credits

All credit goes to **LoudGuns** and [**Frontier Consolidated**](https://frontierconsolidated.com/resources). Their resources formed the basis for this mission planner.

## Disclaimer

The project makes no claim of ownership over the source materials, data, names, or trademarks used or referenced here. All rights remain with their respective owners.

This tool is provided as is, without warranty. Use it at your own risk. To the fullest extent permitted by law, the authors and contributors accept no liability for any loss or damage arising from its use.

## License

See [LICENSE](LICENSE) for the terms covering the original project code.

This community project is independent of Cloud Imperium Games and is not endorsed by it. Star Citizen and related game assets belong to their respective owners.
