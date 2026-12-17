# Agent log

Agent: Claude Code on the web (claude.ai), model Claude Sonnet 5.5.

## 2026-12-13: Plan and first version

- **Asked:** Build a professional portfolio for jobs and internships that meets the course requirements (an About page, at least eight work items, desktop and phone layouts, design improved over rounds). I attached my resume and my BADM 554 project folder, and pointed the agent to a classmate-style portfolio only as a design reference.
- **Agent produced:** A static multi-page site: About, a work grid, eight project pages, experience and contact. Charts are HTML and CSS bars.
- **Checked or changed:** The agent could only use facts from my resume, my course files and my Home Sales site, and it left out my phone number. It ran a headless browser check of every page at desktop and phone width (no sideways scrolling, no broken links) and arithmetic checks on the numbers it copied (for example 15.59% and 6.67% on the agent-revenue page, and the 74% BigQuery reduction).
- [Write here, in your own words, what you checked yourself on the live site, and anything you asked to change or remove.]

## 2026-12-13: Design round 1 (typography, color palette, spacing)

- **Asked:** Make the site look finished: free fonts, a small color palette, consistent spacing.
- **Agent produced:** A new `css/style.css` with Space Grotesk, Inter and JetBrains Mono, a blue and orange palette, and styled charts, tables and buttons.
- **Checked or changed:** [One sentence: what you looked at and anything you asked to change.]

## 2026-12-13: Design round 2 (layout, navigation, cards, hover and focus)

- **Asked:** Improve the layout and navigation.
- **Agent produced:** A sticky header, project cards with hover states, a three-card featured row, keyboard focus outlines, and a phone layout for the charts.
- **Checked or changed:** [One sentence: for example, tabbing through the page or checking it on your phone.]

## 2026-12-13: Design round 3 (dark mode, chart finish, polish)

- **Asked:** Add dark mode and finish the details.
- **Agent produced:** A light and dark theme with a toggle that remembers the choice, chart hover colors, table styling, reduced-motion support and print styles.
- **Checked or changed:** [One sentence: what you checked in light and dark mode and on a phone.]
