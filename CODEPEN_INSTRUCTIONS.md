# Instructions to Create a CodePen (JS) from the project

Follow these steps to create a CodePen that runs the textured cube project:

1. Open https://codepen.io and create a new Pen.
2. Add the HTML content from `codepen/html_for_pen.html` into the HTML pane.
3. Add the CSS content from `codepen/css_for_pen.css` into the CSS pane.
4. Add the JS content from `codepen/js_for_pen.js` into the JS pane.

Note: The JS snippet dynamically loads Three.js and OrbitControls from a CDN, so you do *not* have to add external scripts manually. However, if you prefer or if your network blocks dynamic loads, add the following external JS resources in CodePen settings (Settings -> JavaScript):
- https://cdn.jsdelivr.net/npm/three@0.152.0/build/three.min.js
- https://cdn.jsdelivr.net/npm/three@0.152.0/examples/js/controls/OrbitControls.min.js

Additional tips:
-- You may need to uncheck "Add Type=module" in JavaScript settings in CodePen. The code here expects to run without module imports. If you turn on module mode, change imports to use `import` from the `jsm` module paths and update the code accordingly.
- The textures are embedded as SVG data URIs and therefore should load without external hosting.
- If CodePen blocks the cross-origin use of data URIs, upload the SVGs as assets via CodePen's asset hosting and reference the URLs in `loader.load(url)`.

When finished, click "Save & Close" and use the Share button to copy the live preview URL and the Code URL for submission.
