VORTEX — React Bits Orb update

WHAT CHANGED
- Replaced the old CSS sphere and letter V in the About section.
- Integrated the official React Bits Orb in that same location.
- Applied VORTEX's violet palette: #8B32FF, #C084FC, and deep violet #24104F.
- Kept the existing About section layout and responsive sizing.
- Enabled cursor-follow, hover response, orbit rotation, intro, and click pulse.

INSTALL THE OFFICIAL COMPONENT
1. Open a terminal in your VORTEX project folder.
2. Run:

   npx jsrepo@latest add https://reactbits.dev/r/Orb-JS-CSS

   This installs the Orb component and its CSS under src/components.
3. Replace your existing src/App.jsx with the App.jsx in this package.
4. Replace your existing src/App.css with the App.css in this package.
5. Save the files. Vite should refresh automatically.

IMPORTANT
- The updated App.jsx imports: ./components/Orb
- The jsrepo install command must create src/components/Orb.jsx and src/components/Orb.css.
- The current React Bits Orb implementation uses WebGL2. If the browser/device does not support WebGL2, the effect may not render.
- No OGL package is required for the current React Bits Orb version.
- The uploaded source files were edited, but this package was not compiled inside your local Vite project.
