VORTEX TechText correction

Replace these two files in your project:
  src/App.jsx
  src/App.css

Keep these existing files unchanged:
  src/components/TechText.jsx
  src/components/TechText.css
  src/components/ColorBends.jsx
  src/components/ColorBends.css

The TechText settings are aligned with the official React Bits component API:
- intro="assemble" for particle assembly on entry
- reveal="letter" for the active letter to switch to its dashed outline
- selection/labels/draggable/clickKick/sweep enabled to match the component's default interactive behaviour

Note: The official TechText component intentionally skips animated intro/sweep when the browser reports prefers-reduced-motion: reduce.
