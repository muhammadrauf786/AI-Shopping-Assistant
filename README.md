# AI Shopping Assistant

A Consumer Tech Chrome Extension that acts as your brutally honest shopping companion. It scrapes through Amazon product reviews, ignores the fake 5-star fluff, and gives you a summarized "True Verdict" directly under the product title.

## Features
- **Review Scraping:** Content script targets specific review divs on e-commerce sites (Amazon).
- **Sentiment Aggregation:** The AI ignores generic "Great product!" reviews and highlights specific, recurring pros and cons.
- **In-Page Injection:** Modifies the DOM to insert a highly visible AI Summary panel right below the product title, completely styled to blend with the site but stand out with its orange border.
- **MutationObserver:** Uses `MutationObserver` to wait for lazy-loaded review containers to fully render before attempting to scrape.

## Setup & Installation
1. Clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" in the top right.
4. Click "Load unpacked" and select this project directory.
5. Enter your OpenAI API Key in the extension popup.

## Usage
- Go to any Amazon product page with reviews.
- Wait a second for the page to load.
- Boom! An "AI True Verdict" box appears right below the title, giving you the real scoop on the product.

> **White-Hat Educational Disclaimer:** This extension is for educational and productivity purposes only. All code is ethical and complies with GitHub's TOS.
