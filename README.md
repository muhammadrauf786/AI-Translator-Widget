# AI Translator Widget: Textarea Demo, Honest Limits

An Express sketch toward a drop-in website translator widget for multilingual teams and webmasters. The plan promises one script tag on any existing website, a language dropdown, walking the page text nodes while ignoring scripts, styles, and hidden inputs, one batch model call, and translated strings written back into their exact original places without a refresh. The committed code is a standalone demo page: type text, pick Spanish, French, or Japanese, press Translate, read the reply underneath.

Write-up with honest limits: https://muhammadrauf.com/ai-translator-widget-website-translation/

## Honest scope first

This is an educational sketch. Read this before promising a client a multilingual site.

- No widget. The planned widget script and stylesheet files do not exist, there is no embed tag, configuration, or CDN story, and the planned cross-origin package is not installed, so no host page can call the route.
- No page translation. Nothing walks text nodes or attributes, nothing writes translated strings back, and there is no restore, language memory, direction handling, or watching for later content.
- No batch. The route takes one text string and one target language, with no array handling, count validation, deduplication, cache, glossary, or placeholder and number protection.
- Three languages only in the page: Spanish, French, and Japanese. Source language is never detected, and context is only the typed text itself.
- Route unauthenticated with no rate limit, quota, length cap, timeout, or cost ceiling. Text and target language are interpolated unfenced into the prompt. Older hardcoded model, first returned choice trusted.
- Good habits worth keeping: presence validation, server error logging, plain error replies, and result written as safe text, not raw markup.
- Empty licence and ignore files were replaced in this cleanup. Test asserts one equals one and checks nothing else.

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Translator-Widget.git
cd AI-Translator-Widget
npm install
# Create a .env file with your OPENAI_API_KEY, then:
npm start
```

## Usage

Start the server, open the local page, type or paste a paragraph, choose Spanish, French, or Japanese, and press Translate. Use it to sanity check model handling of copy. Do not expose the route publicly on your own key until origin allowlists, rate limits, caching, and budgets exist.

## Testing

Syntax checks were run on both JavaScript files on 27 December 2026 and passed. The existing test was run and passed, but it only asserts one equals one. No server, browser, host website, or model call was run. This README is based on a static trace of the committed source.

## Build order

1. Widget script and stylesheet a stranger can embed, with configuration.
2. Cross-origin allowlist with per-site keys.
3. Text node and attribute extraction with exclusions for scripts, styles, hidden inputs, prices, and code.
4. Batch array in and out, count validated, duplicates sent once.
5. Write-back mapping with original restore and language memory.
6. Cache per page and language, glossary, placeholder and number protection.
7. Configurable languages, right-to-left direction support, layout expansion care.
8. Mutation watching, rate limits, budgets, and real tests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every translation claim needs a messy real page behind it.

## License

MIT, see [LICENSE](LICENSE).
