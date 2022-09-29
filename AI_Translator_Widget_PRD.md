# Product Requirements Document (PRD)

**Project Title:** AI Translator Widget
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Multilingual Teams, Webmasters.

## 1. Executive Summary & Objective
A drop-in `<script>` that adds a language switcher dropdown to any existing website. When a language is selected, the "AI Translator Widget" dynamically scrapes the text nodes of the current DOM, sends them to the Node.js backend for bulk LLM translation, and injects the translated text back into the DOM without refreshing the page.

## 2. Core Features & Capabilities
- **DOM Traversal:** The frontend Vanilla JS walks the DOM tree, identifying pure text nodes (ignoring scripts, styles, and hidden inputs).
- **Batch Translation:** Groups the extracted text into a single JSON array to minimize API calls, translating them in one go.
- **Dynamic Re-Injection:** Maps the translated strings back to their exact original DOM locations.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** Embeddable DOM Manipulator.
- **Dependencies (Backend):** `express`, `openai`, `cors`.

### 3.1 Required Directory Structure
```text
AI_Translator_Widget/
├── AI_Translator_Widget_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── translate_widget.js
│   │   └── translate_widget.css
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Web Component" style. Explains how to integrate via CDN/script tag.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Translator Widget API`.
  - **Commit 2:** Message: `Implement recursive DOM text node extraction`.
  - **Commit 3:** Message: `Add batch LLM translation and DOM re-injection`.

## 5. Security & Edge Cases
- **Layout Shifts:** Translating English to German often expands text length by 30%. The injected text might break the layout of the host website. The widget must preserve CSS classes and not alter DOM structure, only `innerText`.
