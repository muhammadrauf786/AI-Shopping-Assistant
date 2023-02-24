# Product Requirements Document (PRD)

**Project Title:** AI Shopping Assistant
**Category:** Chrome Extensions - AI Productivity
**Target Audience:** Online Shoppers, Bargain Hunters.

## 1. Executive Summary & Objective
Amazon reviews are often fake. The "AI Shopping Assistant" extension runs when a user visits a product page on Amazon. It scrapes the first 20 written reviews, sends them to the LLM for sentiment analysis, and injects a "True Verdict" summary box at the top of the screen (e.g., "Most users complain the battery dies after 3 months, despite the 4.5 star rating").

## 2. Core Features & Capabilities
- **Review Scraping:** Content script targets specific review divs on e-commerce sites.
- **Sentiment Aggregation:** The AI ignores generic "Great product!" reviews and highlights specific, recurring pros and cons.
- **In-Page Injection:** Modifies the DOM to insert a highly visible AI Summary panel right below the product title.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, JavaScript (ES6+).
- **Paradigm:** Chrome Extension V3.
- **Dependencies:** None (Pure Vanilla JS, Chrome Extension API).

### 3.1 Required Directory Structure
```text
AI_Shopping_Assistant/
├── AI_Shopping_Assistant_PRD.md
├── README.md
├── manifest.json
├── background.js
├── popup.html
├── popup.js
├── .gitignore
├── LICENSE
├── assets/
│   └── icon.png
└── scripts/
    └── content.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Consumer Tech" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup AI Shopping Assistant`.
  - **Commit 2:** Message: `Add DOM scraper for e-commerce reviews`.
  - **Commit 3:** Message: `Integrate LLM sentiment analysis and UI injection`.

## 5. Security & Edge Cases
- **Dynamic Content:** Amazon loads reviews lazily via AJAX. The content script must wait for the review container to fully render using a `MutationObserver` before attempting to scrape.
