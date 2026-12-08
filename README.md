# Elijah's Christmas List 2026

A 1980s-terminal-style Christmas list website (plain HTML/CSS/JavaScript, no build step), hosted on GitHub Pages.

**Live site:** https://elijahyoder.github.io/Elijah-s-Christmas-List-2026/

## Adding or removing items

Everything on the list lives in **`items.js`**. Open it on GitHub, click the pencil icon, and follow the
instructions at the top of the file. Each item is one line:

```js
{ category: "Tools", name: "Knipex Screwdriver Set", link: "https://..." },
```

Categories: `Tools`, `Home`, `Needs`, `Food`, `Fun`, `My Love`. You can also add an optional `price: "$25"`.

## Files

| File | What it does |
| --- | --- |
| `items.js` | **The list.** The only file you need to edit. |
| `index.html` | Page structure |
| `style.css` | Green terminal look, CRT scanlines, phone layout |
| `intro.js` | Intro: mainframe hack, welcome text, explosions, Teddy Roosevelt on a moose |
| `pixel-art.js` | Draws Teddy, the moose and the duck in code (no images) |
| `app.js` | Categories, item lists, Christmas countdown, joke tabs |

The intro plays once per browser visit, can be skipped (SKIP button or Esc), and is skipped
automatically for visitors whose device is set to reduce motion.
