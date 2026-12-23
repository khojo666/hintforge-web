# HintForge

[Open the practice app](https://khojo666.github.io/hintforge-web/)

24 exercises and 72 curated hints. Search, filter or shuffle problems, then reveal a nudge, strategy and edge case in order. Each exercise also lists two common mistakes with a small example where the idea fails. Bookmarks stay in your browser. No server or model download is required.

Visitors can also paste their own question, or add a screenshot, and get live AI hints. The question text goes to a model on Cloudflare. Screenshots are read in the browser with tesseract.js, which loads from jsDelivr when needed. Live hints stop for the day when the free allowance runs out. Empty `HINT_API` in ask.js to turn them off.

GitHub Pages serves the root of main. This is a standalone frontend release. Changes to the original catalog require a new export and publication here.
