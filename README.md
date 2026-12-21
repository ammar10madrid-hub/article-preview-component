# Article Preview Component

A responsive article card with a share popover, built for the
[Frontend Mentor challenge](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT).


## Links

- Solution: https://github.com/ammar10madrid-hub/article-preview-component
- Live site: https://ammar10madrid-hub.github.io/article-preview-component/

## Features

- Show or hide the share links with a button (mouse or keyboard)
- Popover on desktop, full-width bar on mobile
- Hover and focus states on all interactive elements

## Built with

HTML5, CSS (Grid, Flexbox, custom properties, media queries) and vanilla JavaScript.

## What I learned

- Icon-only buttons need an `aria-label`, and `aria-expanded` must stay in sync with the visible state.
- `hidden` loses to `display: flex`, so I added `.share-panel[hidden] { display: none; }`.
- Changing which ancestor has `position: relative` lets one panel act as a popover on desktop and a bar on mobile.

## Author

[@ammar10madrid-hub](https://github.com/ammar10madrid-hub)
