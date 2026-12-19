# AidGap
A browser-only planner for international first-year applicants to Stanford, Regular Decision, 2027 entry. It shows why a reminder for aid paperwork may arrive too late to declare aid intent.

## Run
Download and extract the source. Open index.html in a modern browser with planner.js alongside it. No build, API key, account, or package install is required. No tracking or personal information collection. Source links require internet access.

## Reproduce the demo
1. Keep the 30-day reminder. January 16 is 11 days after the standard January 5 application deadline.
2. Choose Arts portfolio. January 16 is 42 days after December 5, the Common Application deadline for that route.
3. Set 79 days. November 28 is seven days before December 5.
4. Export an ICS file and import it in a calendar. It contains three all-day events for the selected route. The suggested review is fixed at seven days before the application deadline. The slider is a simulation and does not schedule alerts.

## Evidence and limits
Checked December 19, 2026. Review current official pages before relying on this example.

- [First-year deadlines](https://admission.stanford.edu/apply/first-year/) distinguish the application and arts upload.
- [International aid checklist](https://financialaid.stanford.edu/undergrad/apply/requirements/rd_international.html) lists February 15 as the priority date. Indicate aid intent when submitting the application.
- [Policy and exceptions](https://admission.stanford.edu/apply/international/) explain how aid requests affect admission review and future eligibility.

Dates are fixed for this cycle. This independent project does not determine eligibility, submit forms or monitor policy changes. Earlier submission brings the decision forward.

## Engineering and contributions
planner.js subtracts UTC calendar dates to avoid daylight-saving shifts. index.html handles rendering and downloads. Run `node --test test.js` with Node 22 or newer. CI runs the same tests on pushes and pull requests. For changes, include a primary source, a boundary test and a short description. Before updating cycles, check the UI labels, calendar and tests together.

## Hosting
Serve the repository root on any static host. For GitHub Pages select the main branch and root directory.

## License
MIT. Built with ChatGPT assistance. No IRYS API or runtime AI dependency.
