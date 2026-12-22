# HintForge

[Open the practice app](https://khojo666.github.io/hintforge-web/)

24 exercises and 72 curated hints. Search, filter or shuffle problems, then reveal a nudge, strategy or edge case. Bookmarks stay in your browser. No server or model download is required for the hints.

GitHub Pages serves the root of main. This is a standalone frontend release. Changes to the original catalog require a new export and publication here.

## Optional local AI

**Check my idea** in a problem sends your text to [Ollama](https://ollama.com) on your own computer and asks for one short question back. It is experimental and replies can be wrong. The curated hints do not use it.

1. Install a model: `ollama pull qwen2.5:1.5b`
2. To run the site locally, use `python3 -m http.server 8000` and open http://localhost:8000. Ollama accepts localhost by default.
3. To use the published site with the Ollama Mac app, run `launchctl setenv OLLAMA_ORIGINS "https://khojo666.github.io"` (no path), then quit and reopen Ollama. Use Chrome and allow local access when asked.
