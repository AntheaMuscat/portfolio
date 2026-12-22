# Debugging log

This log records how browser developer tools, React Developer Tools and Redux DevTools were used to find and fix problems in the portfolio (Task 6.3). Screenshots are in `docs/debugging/`.

Tools used: Chrome DevTools (Elements panel), React Developer Tools (Components tab) and Redux DevTools, running against the Vite development server (`npm run dev`).

---

## 1. Extra empty space below every page

### Symptom
On the Contact page (and on project detail pages), a large empty area appeared below the footer, and the page became scrollable well past the end of the content. Nothing visible was taking up that space. The screenshot in Step 1 shows the empty area under the footer.

### Step 1: Finding the element with the Elements panel
Because the empty area contained nothing visible, hovering with the element picker was not enough. Instead, the "See my code on GitHub" link was inspected (right-click, Inspect) and expanded. Inside it was a visually hidden `<span>` containing "(opens in a new tab)", which is there for screen reader users.

The Styles panel showed that this span had `width: 100%` and `height: 100%`. A visually hidden element should be 1px by 1px, so this span was as large as its container. The Computed tab confirmed its real size was about 1009 × 1172 px.

![The span's styles showing width and height of 100%](debugging/elements-styles.png)

### Step 2: Testing the guess live
To confirm the cause before changing any code, `width` and `height` were switched off directly in the Styles panel. The empty space disappeared immediately and the page ended at the footer. This change only lives in the browser and is lost on reload, so it is a safe way to test a theory.

![Unticking width and height removes the extra space](debugging/live-fix.png)

### Step 3: Tracing it back to the code with React DevTools
The Elements panel only shows the final CSS, not where it came from. With the span selected, the React DevTools Components tab jumped to the MUI `Box` that rendered it, inside `Link` and `ContactPage`. Its `sx` prop showed `width: 1` and `height: 1`. These values come from the shared `visuallyHidden` style object in `src/styles/visuallyHidden.ts`.

![React DevTools showing the sx prop with width: 1 and height: 1](debugging/react-devtools.png)

### Cause
In MUI's `sx` prop, a number between 0 and 1 for `width` or `height` is treated as a fraction of the parent, so `1` means `100%`, not 1 pixel. The style was written using the usual CSS "visually hidden" values but as plain numbers.

### Fix
The sizes were changed to strings, so MUI passes them through as real pixel values:

```ts
width: '1px',
height: '1px',
```

The style was also moved into one shared file (`src/styles/visuallyHidden.ts`) so that every page uses the corrected version.

### Lesson
A library's styling shortcuts can change what a value means. When something takes up space but cannot be seen, the Elements panel finds the element, the Styles and Computed tabs show what is wrong, and React DevTools shows which prop and which file caused it.
