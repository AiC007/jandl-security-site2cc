# December content: phone line switch-off guide, Martyn's Law update, locations page

**Date:** 2026-12-28
**Session:** Claude Code (Opus 5.6), build session. Brief pasted by the operator.
**Branch:** `feat/december-switch-off-martyns-law-locations`, cut from `main` at `caaf828` (up to date with `origin/main`).
**Status: SHIPPED and verified live on 2026-12-28.** Approved by the review session subject to two edits, both applied (`e354f29`, `a6cfdf6`). [PR #30](https://github.com/AiC007/jandl-security-site2cc/pull/30) was squash-merged as **`e0f640f`**. Preview `dpl_2ULiH1sL9dz7AuGpg87AHuiacN66` was checked at the branch tip `550c7e7`; production deployment `dpl_CDyDNQ6NEMCQPxyYBvvdwjdCNwTA` is READY with `jandlsecurity.co.uk` aliased. No email was sent and the enquiry form was not submitted.

The commit hashes below are the pre-squash branch commits, preserved in PR #30.
**Maturity:** Pilot.

## Live verification on https://jandlsecurity.co.uk (2026-12-28, after `e0f640f` went live)

| Check | Result |
|---|---|
| Sitemap | 115 URLs, including the new guide. All return 200 with both phone numbers. |
| New guide | London Fire Brigade text and link present, old 999 wording gone, 2,568 words, 11 minutes, six FAQs in the structured data. |
| Martyn's Law guide | Expected spring 2027 with no exact date, both sets of guidance, free tools and dated disclaimer. Published 2026-07-31, modified 2026-12-28, 2,637 words. |
| `/locations` | "Find Your Area" shown. No map placeholder and no 30-mile text. |
| `/faqs` | New area answer. No 30-mile text. |
| `/blog` | Order: switch-off guide, HMO guide, burglar alarm cost guide. |
| Service pages | The burglar and fire alarm pages both link to the new guide. |
| "More Articles" | The HMO guide appears on all 20 other posts. |
| `llms.txt`, `llms-full.txt` | Both guides listed, dated 28 December 2026. |

The same checks passed on the preview before the merge.

## Commits, in order

| Commit | Item | What it does |
|---|---|---|
| `9c4d651` | 1 | New guide on the phone line switch-off, links to it from five pages, and both llms files. |
| `357f7dd` | 2 | Martyn's Law guide brought up to date and added to both llms files. |
| `18d30bc` | 3 | Fake map removed from `/locations`; 30-mile claim removed there and from `/faqs`. |
| `36fdc07` | docs | This record and the `memory.md` entry. |
| `e354f29` | review | 999 advice corrected in the switch-off guide, with London Fire Brigade's policy. |
| `a6cfdf6` | review | HMO guide moved to second place in `lib/blog.ts`. |

Items 1 and 2 both edit `lib/blog.ts` and the llms files, in different places. Dropping one may need a small merge in the llms files.

---

## Item 1: the switch-off guide

New first post in `lib/blog.ts`: `/blog/phone-line-switch-off-burglar-fire-alarms`, "Will Your Alarm Still Work After the Phone Line Switch-Off?". 2,568 words (11 minutes), six FAQs that are visible on the page and match the structured data, no image. The PRICING NOTE comment is still directly above the burglar alarm cost guide.

Links added to the guide:

| Page | Change |
|---|---|
| Burglar alarm cost guide | PSTN sentence rewritten and linked. Word count 3,177 to 3,218. |
| Insurance-approved alarms guide | New short paragraph. Word count 1,475 to 1,521, so the reading time shown goes from 6 to 7 minutes. |
| Commercial fire alarm cost guide | One sentence on the remote monitoring bullet. Word count 1,762 to 1,812. |
| Burglar alarm service page | New FAQ. |
| Fire alarm service page | New FAQ. |

`dateModified` was left alone on the three guides that only gained a link, because it has been reserved for substantive edits.

### Sources

| Claim | Source |
|---|---|
| Closing date 31 January 2027 | https://www.openreach.com/big-switch-off |
| Lines not moved may go onto EVAc, voice-only and temporary, or lose service | Same page, and Openreach's business page |
| EVAc places limited and dearer; about one million copper lines, 300,000 in business premises; fire alarm panels named | https://www.datacenterdynamics.com/en/news/openreach-issues-warning-over-januarys-pstn-switch-off/ (read in the browser) |
| ISDN and multiline services cannot move to EVAc | https://www.openreach.com/news/critical-services-at-risk-as-openreach-sounds-final-warning-on-legacy-business-lines |
| Virgin Media O2 has set no date; tell the provider before the change; free back-up of at least one hour for people who depend on a landline | https://www.ofcom.org.uk/phones-and-broadband/landline-phones/future-of-landline-calls |
| Providers do not know what is connected; digital lines carry no power; landline-only stopgap until 2030 or sooner | https://www.gov.uk/guidance/uk-transition-from-analogue-to-digital-landlines |
| Some systems unaffected, others need minor changes; ask for a detailed quote | https://www.nsi.org.uk/your-home/uk-transition-from-analogue-to-digital-landlines/ |
| A failure may first show after a break-in; extension wiring can be disconnected | NSI bulletin TB-0061, https://members.nsi.org.uk/document/tb-0061-preparations-for-pstn-to-all-ip-communications-network-migration/ |
| Standby power of at least 12 hours, 8 on older systems | https://www.nsi.org.uk/question/what-happens-if-there-is-a-power-cut/ |
| Insurance could be invalidated | BSIA leaflet, https://nsi.org.uk/wp-content/uploads/2012/06/all-ip-switch-off.pdf |
| Alarm messages over digital phone lines cannot be guaranteed | FIA guidance, February 2022 (linked in the guide) |
| Two routes through one local network can fail together; some faults take up to 25 hours to be known | FIA guidance on connection to an ARC, July 2023 (linked in the guide) |
| 2G closes between 2029 and 2030 | https://www.fia.uk.com/news/blogs/government-urges-fire-industry-to-prepare-for-2g-switch-off.html |
| Responsible Persons should seek assurance; measures in efficient working order | https://www.hwfire.org.uk/advice/business-fire-safety/pstn-switch-off-is-your-business-ready/ |
| London Fire Brigade does not attend automatic fire alarms between 7am and 8.30pm unless someone calls to confirm a fire; some building types are exempt | https://www.london-fire.gov.uk/safety/the-workplace/automatic-fire-alarms/afa-policy/ (added at review) |
| Router phone port for unmonitored alarms | BT help page (linked in the guide) |
| BT closed all Redcare services as of 15 December 2025 | BT administrator post, 23 January 2026, https://business.forums.bt.com/t5/What-s-new/Our-Redcare-service-has-now-closed/td-p/96047 (read in the browser) |
| Newer Redcare units still work, Secure, Classic and GSM do not | https://www.addsecure.com/alarm-signalling/bt-redcare-closure/ |

The Openreach address in the brief (`/help/switching-off-isdn-pstn`) returns 404, so the current page above was used.

**Statements that rest on how the equipment works, not on a quoted source:** a bell-only alarm is unaffected; an app-based alarm may need reconnecting after a router change; do not open the panel (mains wiring, tamper); the ways to tell which type you have. An engineer at J&L could confirm these.

The guide does not say that J&L offers switch-off checks or upgrades, and names no J&L signalling product, price or timescale.

---

## Item 2: the Martyn's Law guide

Same slug, title and `datePublished` (2026-07-31). `dateModified` is now 2026-12-28. 2,113 to 2,637 words, so the reading time shown goes from 9 to 11 minutes.

- **Meta title** no longer carries "2026". **Description** now mentions the expected start and the free tools.
- **"Where the Law Stands Right Now"** rewritten: expected in spring 2027, no confirmed date, and the two sets of guidance kept apart (section 27, Home Office, what the Act requires; section 12, SIA, how it will regulate and enforce).
- **New sections:** "What Happens When the Law Starts" (notification, no certificates, enforcement) and "Free Official Tools".
- **Also changed:** principal-use guidance linked; enhanced tier document goes in through GOV.UK only once the duty starts; last practical step; closing disclaimer; the two FAQs named in the brief.
- **Correction:** the old text credited "the statutory guidance" with saying standard tier duties are simple and low cost, with the cost mainly being time. The "simple and low cost" wording is in the Home Office factsheet, and no source was found for the "time" part, which has gone.
- **Position kept:** no requirement at standard tier to install security equipment, and J&L does not offer compliance advice.

### The start date

No official date was found on 28 December 2026. The SIA says "expected to come into force in Spring 2027" and that it "will confirm the exact date". Some law firms name a day, which appears to be worked out from Royal Assent plus 24 months. The guide does not repeat it.

### Sources

| Claim | Source |
|---|---|
| Expected in spring 2027; section 12 guidance published 15 December 2026 | https://www.gov.uk/government/news/sia-encourages-premises-and-events-to-get-ready-for-martyns-law |
| Exact date to be confirmed | https://www.gov.uk/guidance/understanding-martyns-law-and-the-sias-role-as-regulator |
| Implementation period of at least 24 months; no requirement for specific equipment or physical alterations, with the door-lock example; section 27 penalties | Section 27 guidance, https://www.gov.uk/government/publications/the-terrorism-protection-of-premises-act-2025 |
| Compliance, restriction and penalty notices, prosecution, daily penalties, £10,000 and £18 million or 5%; minor cases pointed to guidance | Section 12 guidance, https://www.gov.uk/government/publications/terrorism-protection-of-premises-act-2025-section-12-guidance |
| Simple and low cost | Home Office overarching factsheet (linked in the guide) |
| Three months to notify | https://www.gov.uk/government/publications/terrorism-protection-of-premises-act-2025-notification-requirement |
| Receipt sent; no need to wait; no ratings or certificates | "Martyn's Law: your next steps", https://www.protectuk.police.uk/sites/default/files/2026-12/sia-martyns-law-your-next-steps.pdf |
| Standard tier sends no documents unless asked; tools are first drafts, final versions before commencement | https://www.gov.uk/government/news/martyns-law-now-is-the-time-to-prepare |
| Planning tool is not sent in; template is submitted once the law starts, and nothing before then | https://www.gov.uk/government/publications/martyns-law-standard-tier-planning-tool and https://www.gov.uk/government/publications/martyns-law-enhanced-tier-template |

---

## Item 3: the locations page and the FAQ

- The "Coverage Map" card is replaced by "Find Your Area": one sentence, both phone numbers, and two buttons that jump to the Essex and Greater London lists already on the page.
- "30-mile radius" is gone from `/locations` and from "What areas do you cover?" on `/faqs`. Both now say Essex and Greater London.
- No other placeholder text was found on the page. "[YOUR AREA]" in the WhatsApp link is a deliberate prompt for the visitor to fill in.

---

## Verification

| Check | Result |
|---|---|
| `npm run build` | Exit 0. Two Node deprecation and module-type notices, both also on `main`. |
| `npm run lint` | Exit 0, "No ESLint warnings or errors". Same on `main`. |
| Browser, built site with `next start` | New guide, Martyn's Law, `/locations`, `/faqs` and `/blog` at 1440px and 375px: no sideways page scroll. No console errors on the pages where the console was read (`/blog` and Martyn's Law). The Greater London button lands on its list below the sticky header. |
| Sitemap | 115 URLs (114 on `main`), including the new guide. |
| Structured data | Parses on all ten pages checked. BlogPosting has headline, dates, author and publisher. The new guide's six FAQ answers match the visible text. Google's Rich Results Test was not run, because the page is not public. |
| Internal links | 101 links across the ten pages. All 200 except `/apple-touch-icon.png`, already missing on the live site. |
| External links | 27 in the two guides: 26 return 200. The BT forum page refuses scripts (403) and was opened in the browser. |
| Word counts | 2,568 and 2,637, the real counts of the rendered text. |
| Em and en dashes, emojis in added lines | 0. |
| Phone numbers | Both on every built page. |
| Compared with `main` | One new page. Changed: the two guides, the three linked guides, two service pages, `/locations`, `/faqs`, `/blog`, the sitemap, and the "More Articles" block on the other blog posts. |

---

## Decisions

The review session approved the branch with two edits. It raised nothing on points 2 to 4.

1. **Post order.** "More Articles" shows the first three other posts in the array, so putting the new guide first pushed the HMO guide, the most visited page, out of that block. **Decided at review:** the HMO guide now sits second, directly after the new guide. It was moved unchanged, and all 20 other posts link to it from "More Articles". The burglar alarm cost guide moves to third and the CCTV guide drops out of the block on most posts.
2. **Penalty figures are included** in the Martyn's Law guide. They are sourced.
3. **BT Redcare is named**, on the strength of BT's own statement.
4. **`dateModified` is unchanged** on the three guides that only gained a link.

## Noticed, not changed

- `/about` shows "30 Mile Coverage, Service radius" (`app/about/page.tsx`, line 63): the same unsourced claim, outside the brief.
- The header makes every page 35px too wide at 1024px. The live site does the same.
- `/apple-touch-icon.png` is linked in `app/layout.tsx` but does not exist.
- FAQs in the Martyn's Law and commercial fire alarm cost guides are in the structured data but not visible on the page (known issue).
- Some older posts state a word count slightly different from the real one, for example the BS 5839 explainer (3,155 against 3,240) and the panel fault guide (2,561 against 2,593).

## Questions for the client

1. Which signalling equipment does J&L fit, and does any of it still use a phone line?
2. Does J&L offer switch-off checks or signalling upgrades, and on what terms? The guide could then say so.
3. Are any current monitored customers still on a phone line?
4. Where does the 30-mile figure on the About page come from, and should it stay?
