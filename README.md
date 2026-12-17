# DSA Daily — LeetCode Coach (Chrome extension)

An early, local-first extension prototype. It shows a small coach widget on LeetCode problem pages, offers progressive hints for seven starter problems, tracks completed days, and can send a daily browser notification.

## Install locally

1. Download or unzip this folder to a stable location.
2. In Chrome, open `chrome://extensions`.
3. Turn on **Developer mode**.
4. Choose **Load unpacked** and select this folder.
5. Open a supported LeetCode problem. The coach appears in the lower-right corner. Click the toolbar icon for the daily plan and reminder settings.

## Current prototype limits

- The starter plan rotates through seven curated problems; it is not yet adaptive to skill or goals.
- The on-page coach has problem-specific hints for those seven slugs. Other problems get a general getting-started prompt.
- This version does not read LeetCode submissions, run code, sync across devices, or use an AI service. Progress is stored in this browser.
- Chrome alarms are best-effort, and browser notification permission may need to be enabled.

## Next build steps

Add onboarding and topic/difficulty selection, a larger reviewed and properly attributed problem catalog, spaced review rules, a weekly plan, and reminder day selection. If adding AI help or code execution, keep credentials off the extension and use a secure backend; isolate any code runner from the app server.
