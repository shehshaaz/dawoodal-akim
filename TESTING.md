# Verification report

## Completed in the editing environment

- Inspected all original source files, configuration and all 27 JPEG dimensions; no 2:1 panorama was found. The original eight project objects, images, site content and navigation are retained.
- Parsed/transpiled all 10 JavaScript/JSX source files with the installed TypeScript compiler: no syntax diagnostics.
- Tested the asset resolver with a controlled glob map: absent, blank, unknown and traversal-like filenames resolve to no image; a matching filename resolves to its asset URL. This is a resolver unit check, not a Vite integration test.
- Rendered a static HTML fixture using the updated CSS, real project text and original JPEGs in headless Chromium. Verified no document horizontal overflow, contained project images and non-overlapping gallery/details on tablet/mobile, mobile lightbox width, modal bounds, minimum 44px controls and usable stage height at the following viewports:

| Viewport | Layout result |
|---|---|
| 320 × 568 | Pass |
| 375 × 667 | Pass |
| 480 × 850 | Pass |
| 600 × 900 | Pass |
| 768 × 1024 | Pass |
| 1024 × 768 | Pass |
| 844 × 390 (landscape) | Pass |
| 1280 × 800 | Pass |
| 1440 × 900 | Pass |
| 1920 × 1080 | Pass |

These checks were of CSS/HTML layout, not the compiled React app or the WebGL rendering engine. npm registry DNS was unavailable (`EAI_AGAIN`), and the offline npm cache did not contain the existing dependencies. Consequently, `npm install` and a full Vite production build could not be completed here. The lockfile was updated to declare Pannellum 2.5.7; npm install on a connected machine can populate its registry integrity metadata. There is no bundled node_modules or fake panorama.

## Live verification checklist (after installing and adding genuine panorama JPEGs)

- Run `npm install`, `npm run build`, then `npm run preview`. Check the browser console for errors.
- Assign a bedroom and kitchen panorama via the instructions in README. Verify only projects with matching filenames show Explore in 360°.
- Open the bedroom tour. Verify the preparation overlay, then the panorama; check mouse dragging horizontally/vertically and wheel zoom. Check + and − buttons.
- Test touch swipe and pinch, orientation changes and zoom on a real iPhone/iPad and Android phone. The underlying page should remain fixed.
- Check native fullscreen and its exit on browsers supporting element fullscreen; check the viewport expansion fallback on browsers without native fullscreen. Exit Tour should remain visible in either mode.
- Close the tour; confirm scroll position and focus return. Open the kitchen tour; verify the correct room, and repeat open/close several times to check for duplicate viewers and console errors.
- Remove a filename or point to a missing one: the button should disappear. Try a corrupt/non-2:1 test file, or simulate an HTTP failure: loading should give way to the error overlay; retry after correcting the failure. Do not deploy test files.
- Check existing image thumbnails, arrow navigation, image lightbox, site navigation and project text at the listed viewports.

The live React/WebGL, actual touch gestures, fullscreen and real-device checks above are pending and are not represented as passed.

## Dark project theme revision

All eight project layouts were checked using a Chromium HTML/CSS fixture with the original project data and images at 320×568, 375×667, 480×850, 600×900, 768×1024, 1024×768, 844×390, 1280×800, 1440×900 and 1920×1080. All ten passed the dark stage color, ivory detail text, uppercase 600-weight headings, no horizontal overflow, mobile image containment, stacked layout and tour control geometry checks. This is a CSS layout test, not a live React or Pannellum runtime test. Original image pixels were not modified.
