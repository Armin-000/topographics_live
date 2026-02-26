# Topographic Flow Field (Canvas)

This project renders a fluid, topographic-like flow on an HTML5 canvas using particles driven by 2D Simplex Noise. The result is an organic contour/terrain-map style animation with mouse interaction.

## Project Structure

```
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

VS Code Live Server  
Open the folder in VS Code, right click `index.html`, then choose "Open with Live Server".


## Files

index.html  
Contains the canvas element and loads SimplexNoise and `script.js`.

style.css  
Basic fullscreen canvas styling and background.

script.js  
Creates particles, updates their movement using Simplex Noise, draws trails, and applies mouse interaction.

## Controls

Move the pointer to influence the flow.  
Particles are pushed away from the pointer within a fixed radius.


## License

Free to use and modify.