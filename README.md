# CTRLgraph — marketing site

React 18 + Vite port of the single-file mockup.

## Run it

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  main.jsx              entry point
  App.jsx               page assembly (section order lives here)
  styles.css            full stylesheet (design tokens in :root)
  components/
    Nav.jsx             sticky nav + mobile menu (useState)
    Hero.jsx            headline, lead, CTAs
    GraphCard.jsx       animated dependency graph (edges/nodes/diff pulses as data arrays)
    Problem.jsx         problem statement + pull quote
    HowItWorks.jsx      3-step process (STEPS array)
    Layers.jsx          product layers (LAYERS array)
    AskCtrlgraph.jsx    green band + mock UI, code-annotations toggle (useState)
    Comparison.jsx      auditor-questions table (ROWS array)
    Cost.jsx            compliance vs noncompliance cost cards
    About.jsx           founder cards (FOUNDERS array)
    Contact.jsx         controlled form — wire handleSubmit to a backend when ready
    Footer.jsx
    LogoMark.jsx        shared logo, replaces the SVG <symbol>
```

## Notes

- All content that repeats (steps, layers, table rows, founders, graph nodes/edges/diff
  pulses) is defined as data arrays at the top of each component — edit there.
- The contact form is controlled but only logs to console; replace `handleSubmit`
  in `Contact.jsx` with a real endpoint or form service.
- Animations respect `prefers-reduced-motion` via CSS.
# www-ctrlgraph
