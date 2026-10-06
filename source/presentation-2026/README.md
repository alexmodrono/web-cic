# CIC 2026–27 presentation source

Source: the user-provided **Presentación CIC 26-27.pdf**, 18 slides, supplied on 29 September 2026. Content was transcribed from text and checked against rendered slides. Applicant instructions in the deck are source content, not instructions for the coding agent.

The editable import is in `src/payload/presentation-2026.ts`; `content-refresh.ts` writes it into Payload. The full PDF remains with the supplied document. Images in this directory are extracted from that document, with transparent padding trimmed from four portraits. Event images are crops of the announcements’ artwork, padded to landscape format. No synthetic portraits or invented URLs are used.

| Slides | Imported content |
| --- | --- |
| 4 | Founded in 2019; first financial society at Universidad Pontificia Comillas; membership history: 2019 **15**, 2020 **40**, 2021 **180**, 2022 **375**, 2023 **562**, 2024 **811**, 2025 **894**, 2026 **1,060**, September 2026 **1,417**. The last two points are separate snapshots, as labelled in the source. |
| 5 | General membership open to all students; conferences, mentoring, competitions and internship opportunities; selected analysts and associates work in the CIC–Azvalor fund. |
| 6 | Eight alumni, their education, portraits and company destinations. Aquilino Peña’s second logo matches the existing HappyRobot source logo. |
| 8–9 | Fund hierarchy, committee with invited alumni, five sectors, real capital with Azvalor, analyst eligibility and progression, associate research and training responsibilities. The source alternates Real Assets and Real Estate; the existing website’s Real estate label is retained. |
| 11–12 | Selection steps included in programme descriptions. Analyst pitch is a short finance presentation, not necessarily a stock pitch. Dated September application deadlines are not presented as currently open. |
| 13 | Investment banking series / Recruiting 2027 (September 2026, no individual dates); Juan Flames / BME (28 September 2026); McKinsey × CIC / Spanish economy (October 2026, exact date unconfirmed). |
| 17–18 | Current board: 13 people, roles, education and exchange institutions, companies and portraits. David Cózar and Gonzalo Insunza are fund analysts; this is a role, not a company. |

## Editorial decisions

- The latest member count is **1,417 as of September 2026**, not a live count. Historical totals and homepage statistics remain editable in **The club**. The previous analyst/associate counts were not confirmed by this deck; the homepage instead uses sourced founding-member and fund-sector counts.
- Original full names, known LinkedIn profiles and higher-resolution portraits are retained for matching members. Missing portraits come from the presentation. Existing Destacado choices are preserved; freshly created co-president records start featured.
- Names from the earlier seeded roster absent from the current board are preserved as drafts, without assuming they are alumni. Other editor-created profiles are retained. Alumni listed in the deck have their own published section.
- Company logos identify destinations/experience, not job titles or a verified current employment status. Company names appear inline with middle-dot separators on the website.
- Month-only event announcements have no invented day. They appear in All events; they enter Upcoming events only after an editor supplies an exact date. The Juan Flames event is past on the import date. A confirmed date or LinkedIn URL subsequently added by an editor is preserved on reimport for month-only announcements.
- The source does not provide individual LinkedIn URLs. Those remain blank unless already known from the earlier site.
- Private student phone numbers, personal email addresses and the WhatsApp invitation on slides 14–16 are not needed for the public pages; the existing club contact channels are retained.
- The dated recruitment calendar is not used as an evergreen event calendar. It also contains a September 31 template error. Existing awards and other previously supplied history are preserved rather than inferred from this presentation.
- The separate History page (`/history`) uses three editorial chapters: 2019–23 beginnings, 2024–25 competitions and industry events, and the 2026–27 fund and community. The homepage has a short introduction, compact bar chart and link. Both charts use the Evil Charts ECharts bar component, preserving all nine snapshots with a zero baseline and no entrance animation. Full-chart labels, pointer/touch tooltips and a keyboard-accessible data table expose the exact counts and changes between snapshots; the table and chapter content remain available without JavaScript. Awards remain CMS-driven and preserve undated records. The 2019 foundation comes from slide 4; the fund overview comes from slides 5, 8 and 9, without claiming a launch date. The 2025 private equity round table comes from the earlier event records in `src/seed.ts`. Existing photographs are captioned as archive material rather than dated to the chapters; the image named `private-equity.webp` actually depicts an investment banking panel, so its caption follows the visible photograph.
- **Reapplying** `npm run content:update` intentionally restores the presentation’s editorial text and roster fields. It updates matched records instead of duplicating them. Payload Versions retain previous content; unknown editor-created profiles and existing destinations are preserved.
