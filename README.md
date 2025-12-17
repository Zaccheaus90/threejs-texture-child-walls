# Child-friendly Textured Cube - Three.js

A small Three.js scene that demonstrates texturing a 3D object (cube) with four child-friendly textures (sun, balloons, star, plane). The cube auto-rotates in a clockwise direction, and includes mouse and keyboard controls.

## Features
- Cube with 4 different textures mapped to 4 faces
- Auto-rotation (clockwise)
- Toggle rotation with the button or spacebar
- Use mouse (drag) to rotate the cube via OrbitControls
- Arrow keys for manual rotation (left/right/up/down)
- Ambient and directional lights for shading

## Files
- `index.html` - main HTML file referencing the CSS and JS
- `style.css` - minimal styling
- `main.js` - Three.js scene, textures, controls and animation logic
- `textures/*.svg` - four SVG textures included

## How to run locally
> Some browsers block local files for WebGL. It's recommended to serve via a simple local server.

1. Open a terminal and change to the project directory:

```powershell
cd "c:\Users\HP\Documents\CAD WORK\threejs-texture-child-walls"
```

2. Start a simple Python HTTP server (Python 3):

```powershell
python -m http.server 8000
```

3. Visit http://localhost:8000 in your browser. Click `index.html` or navigate to http://localhost:8000/index.html

## Notes for Instructor
- This sample uses simple SVGs included in `textures/`—these can be replaced with any PNG/JPG images appropriate for children.
- Auto-rotation is implemented as `cube.rotation.y -= rotationSpeed;` to create a clockwise appearance from the initial camera.
 - The JS snippet includes a dynamic loader that will fetch `three.min.js` and `OrbitControls.min.js` automatically if they are not already included, which helps avoid runtime errors like `THREE is not defined` in some editors (e.g., CodePen).

## How to create your Code View / Graphics View links
- To submit the assignment as requested, you can copy this project into CodePen, JSFiddle, or Glitch and then share the Code and Graphics view URLs.
- Ensure textures are publicly accessible if using hosted editors (upload them to the editor or external hosting).

## Keyboard / Mouse Controls
- Arrow keys: left/right/up/down to rotate cube manually (pressing ArrowLeft/ArrowRight will pause auto-rotation)
- Spacebar: toggle auto-rotation
- Mouse drag: rotate camera around object using orbit controls
- Toggle button: Pause/Resume rotation

## Screenshot
- Use your OS screenshot tool or the browser's developer tools to capture the canvas.

## License
Files are provided as example for educational use and can be customized for the assignment submission.
