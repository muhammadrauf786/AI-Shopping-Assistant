# AI Shopping Assistant: Amazon Review Verdict, Honest Limits

A Manifest V3 Chrome extension sketch: open an Amazon product page and the first twenty written reviews are summarised into an orange True Verdict box under the title, with one summary sentence, two pros, and two cons. Right gesture. Evidence, counts, and markup not yet guarded.

Write-up with honest limits: https://muhammadrauf.com/ai-shopping-assistant-amazon-review-summary/

## Honest scope first

This is an educational sketch. Read this before trusting a verdict.

- The manifest declares no host permission for the model API, so the background fetch is set up to be blocked in a clean Manifest V3 install. Test a clean install before trusting the box.
- Only review body text is read, first twenty rendered on the page, longer than twenty characters. Star rating, verified purchase, review date, helpful votes, variant, reviewer history, and total review count are never captured, so fake review detection has none of its signals.
- Amazon order decides the sample. No pagination, no rating band balance, no deduplication, no sample size or date range shown. Twelve thousand reviews and twenty three reviews get the same confident box.
- Exactly two pros and two cons are demanded whether the evidence supports them or not. Theme counts are never shown, so a flaw mentioned nine times sits equal to one mentioned once. No quotes or links back to supporting reviews.
- Review text is interpolated into the prompt unfenced, so a crafted review can steer the verdict. The reply format is trusted, not validated.
- The verdict is rendered as raw markup inside a store styled box. Markup in the model answer becomes markup in the Amazon page. Error text takes the same path.
- Every product page load triggers a paid call. No cache by product, no daily cap, no notice that review text is sent to a third party. Revisits bill again.
- Only amazon.com, amazon.co.uk, and amazon.ca are matched. Other marketplaces get silence.
- The observer fires on the first review match, analysed flag set before success, error or success it disconnects. In page navigation can leave an absent or stale verdict.
- The key sits in plain local storage and is shown back in the popup. Active tab and scripting permissions are unused. The icon is eleven bytes of dummy text.
- No tests. Scraping, sampling, prompt building, reply parsing, injection, and error states are unverified by automation.

## What is genuinely good

- A short verdict under the title is the right shopping gesture.
- Prompt instinct to ignore generic praise and hunt recurring specifics.
- Low temperature for consistency.
- Observer waits for lazy loaded reviews instead of scraping blind.

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Shopping-Assistant.git
cd AI-Shopping-Assistant
# Open the extensions page in Chrome, enable Developer mode,
# choose Load unpacked, and select this folder.
```

## Usage

Enter your API key in the popup, open an Amazon product page on a supported marketplace, and wait for the True Verdict box under the title.

## Testing

No tests exist in this repository. No browser, extension, Amazon page, or model was run in the 27 December 2026 check. This README is based on a static trace of the committed source.

## Build order

1. Declare API host permission, test clean install.
2. Capture rating, verified purchase, date, variant, votes.
3. Sample across rating bands, show sample size and total.
4. Count recurring themes, flexible pros and cons.
5. Quote or link supporting reviews.
6. Fence review text as data, validate reply structure.
7. Render verdict as safe text, never raw markup.
8. Cache by product, daily cap, third party notice.
9. Handle navigation and retry, real icon, tests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Evidence comes before verdict confidence.

## License

MIT, see [LICENSE](LICENSE).
