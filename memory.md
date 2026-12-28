# J&L Security: Project Memory

**Last updated:** 2026-12-28
**Maintained by:** The AI Consultancy (London) Ltd
**Purpose:** Living reference for all AI sessions working on this project. Update after every substantive session.

---

## 1. Client & Business Context

| Field | Detail |
|---|---|
| Client | J&L Security / J&L Alarms |
| Established | 2011 |
| Address | Jubilee House No3, The Drive, Great Warley, Brentwood CM13 3FR |
| Phone (primary) | 0204 538 5925 |
| Phone (secondary) | 0208 220 4770 |
| Email | info@jandlsecurity.co.uk |
| WhatsApp | 442082204770 (0208 220 4770; changed from 442045385925 at Jag's request, 2026-09-11) |
| Services | Burglar alarms, CCTV, fire alarms, access control, security lighting |
| Service area | Essex and Greater London |
| Accreditations | SSAIB, CHAS, FIA, BAFE |

Both phone numbers must appear on every page and in all contact sections. No exceptions.

---

## 2. Technical Stack

| Field | Detail |
|---|---|
| Framework | Next.js 15 |
| Styling | Tailwind CSS |
| Hosting | Vercel |
| GitHub repo | AiC007/jandl-security-site2cc |
| Vercel team | team_afVMAZNN9jXKLV3BIuRVTky6 |
| Vercel project ID | prj_kjQddN8ApAxbOT3e6zr7zKYiRKJ3 |
| Production domain | jandlsecurity.co.uk (apex canonical, www 308-redirects to apex) |
| Redirect domain | jandlalarms.co.uk (both apex and www 308-redirect to jandlsecurity.co.uk) |
| Email (redirect domain) | Microsoft 365 |

---

## 3. Maturity & Status

**Current maturity:** Pilot (post-launch, active SEO phase)

**Migration:** Replit to GitHub + Vercel. Cutover went live 2026-04-12.

### Phase completion as of 2026-05-06

| Phase | Status | Notes |
|---|---|---|
| Phase 1: Pre-launch fixes | Complete | Titles, robots.txt, llms.txt, FAQs H1, canonical URLs |
| Phase 2: Post-launch SEO | Largely complete | Schema, breadcrumbs, GSC submitted, Maps embed done |
| Phase 3: Content expansion | Active. 19 blog posts live. | Earlier: hmo-fire-alarm-requirements-bs5839 (strengthened 2026-05-03), burglar-alarm-cost-uk-2026 (rebuilt 2026-05-06), bs5839-1-and-bs5839-6-explained-2026, business-cctv-ico-compliance-uk-2026, plus the May FRA cluster (landlord, selling-flat, business, after-fra). FRA cluster completed 2026-06-27 (PR #12): added ews1-form-vs-fire-risk-assessment, fire-risk-assessment-cost-essex-2026 (quote-after-survey), fire-safety-regulations-blocks-of-flats-2026, with inbound internal links wired across the cluster. Matrix pages: 5 priority locations enriched 2026-05-03; remainder now indexing at weak positions. |
| Phase 3a: London location expansion | Complete (29 location pages live as of 2026-05-06) | 14 new London boroughs added 2026-05-06: Islington, Hackney, Clapton, Dalston, Camden, Southwark, Woolwich, Westminster, Hammersmith, Battersea, Fulham, Streatham, Finchley, Barnet. Greenwich whyLocal copy lightly enriched. Total location pages: 29 (was 15). |
| Phase 3b: Fire alarm keyword integration | Complete 2026-05-06 | Fire alarms service page rewritten around BAFE-certified maintainer + BS 5839-1/-6 dual-standard coverage, four new service-page FAQs, three new main-FAQs items, two new generic location FAQs (fire alarms + smoke alarms) on every location page, BAFE description updated on about page, homepage Fire Alarms card description updated. Per-slug metaOverrides added to surface BAFE/BS 5839/fire risk assessment keywords on /services/fire-alarms route. |
| Phase 4: Ongoing optimisation | In progress | GSC now monitored; backlinks not started |

---

## 4. GSC Performance Snapshot (as of 2026-05-03)

### Post-migration (last 28 days: 2026-04-05 to 2026-05-03)

| Metric | Value | vs Prior 28 days |
|---|---|---|
| Impressions | 993 | +244% (was 289) |
| Clicks | 7 | -50% (was 14 - see note) |
| CTR | 0.70% | |
| Avg position | ~13 | Was ~36.8 (4-month avg) |

**Note on click drop:** The apparent decline in clicks is caused by the host-variant migration. Branded "j&l security" traffic that formerly hit www.jandlsecurity.co.uk is now on the apex domain and Google's brand SERP has not yet rebuilt around the apex variant. This is expected behaviour for 4-8 weeks post-migration.

### Key pages with impressions (last 28 days)

| Page | Impressions | Avg Position | Notes |
|---|---|---|---|
| /blog/hmo-fire-alarm-requirements-bs5839 | 669 | 12.3 | Dominant SEO asset |
| / (apex homepage) | 212 | 21.1 | Workhorse |
| /blog/business-cctv-ico-compliance-uk-2026 | 45 | 9.4 | Ranking well |
| /about | 33 | 8.9 | Growing |
| /security-lighting-installation/woodford | 19 | 19.8 | First matrix page with traction |

### Top opportunity queries (page 1 within reach)

| Query | Position | Page |
|---|---|---|
| fire alarm requirements for hmo uk | 6.3 | HMO blog |
| hmo fire alarm requirements uk | 7.8 | HMO blog |
| hmo fire alarm regulations | 11.7 | HMO blog |
| hmo fire alarm testing requirements | 11.2 | HMO blog |
| hmo fire alarm requirements | 12.6 | HMO blog |
| hmo smoke alarm requirements | 12.6 | HMO blog |

### High-impression, weak-position local queries (backlog)

Apex homepage is absorbing all of these with no dedicated page:
- fire alarm installer brentwood (82 imp, pos 72)
- fire and security company romford (71 imp, pos 58)
- fire alarm installer upminster (71 imp, pos 76)
- fire alarm systems greater london (50 imp, pos 35)
- fire alarm testing brentwood (49 imp, pos 64)
- fire alarm installer romford (46 imp, pos 64)
- burglar alarms chelmsford (45 imp, pos 87)
- intruder alarm romford (38 imp, pos 61)
- burglar alarm installation greenwich (33 imp, pos 77)
- intruder alarm ilford (26 imp, pos 30)

These require dedicated, query-matched location landing pages to convert impressions into clicks.

---

## 5. Open Issues (as of 2026-05-06)

### Immediate actions required

1. **Diagnose branded SERP CTR drop.** Branded queries ("j&l security", "j&l alarms") have 0 clicks in the post-migration window. Manually check the SERP in a clean browser to see what is ranking and whether the sitelinks/knowledge panel have rebuilt around the apex domain. (Carried from 2026-05-03 - still pending.)

2. **50-page service-location matrix still not generating impressions.** Only 7 pages have any impressions in the last 28 days out of 85 submitted URLs. Either thin content or internal linking is too weak. PARTIAL PROGRESS 2026-05-03: 5 priority locations (Brentwood, Romford, Ilford, Chelmsford, Upminster) enriched with localSecurityContext, propertyTypes, keyIndustries, and 4 location-specific FAQs each; SSAIB/BAFE/FIA/CHAS accreditation strip added to all 50 matrix pages. Remaining 45 locations still thin and pending. (Carried from 2026-05-03 - separate from the 14 new location-hub pages added 2026-05-06.)

3. **Lint warning in app/about/page.tsx.** Pre-existing `@typescript-eslint/no-unused-vars` warning on `CheckCircle` import. Not blocking the build but should be cleaned up in a future session. (Still pending after 2026-05-06 round.)

4. **`serviceLocationMatrix` extension for 14 new London boroughs (NEW).** The 14 new London location pages added 2026-05-06 do not yet have matching entries in the `serviceLocationMatrix` for high-intent service-location combos (e.g. burglar-alarm-installation-islington, cctv-installation-hammersmith, fire-alarm-installation-barnet). Flagged in the original content pack as a deferred follow-up. Should be a focused next round.

5. **Lighthouse SEO audit on a new location page.** DONE 2026-05-06. Mobile-profile audit run via Lighthouse CLI against `https://jandlsecurity.co.uk/locations/islington`. Score 100/100, all weighted SEO audits passed. Only `image-alt` and `structured-data` flagged as informational manual-check items (weight=0). No remediation required. Pass note at `/docs/2026-05-06-lighthouse-islington.md`.

### Medium-term content priorities

6. **Lift HMO blog post from positions 11-13 to page 1.** DONE 2026-05-03. Comparison table, pricing transparency section, 6-question FAQ block, internal links to Brentwood/Romford and fire alarm service page added; dateModified bumped to 2026-05-03; ranking impact to be reviewed at 8-week GSC checkpoint.

7. **Confirmed J&L pricing across burglar alarm article and llms files.** DONE 2026-05-06. Pyronix Enforcer V11 standard wireless package (from £485 + VAT), 11 accessory line items, Homecontrol 2.0 app (£48/£30 + VAT), 24-hour monitoring (from £105 + VAT/year), maintenance (from £120/£180 + VAT/year for residential/commercial). Replaced previous indicative residential maintenance range (£80-£150/year). Sourced verbatim from Jag's email of 5 May 2026. All prices appear as "from £X + VAT" with the standing free-survey caveat.

8. **BS 5839 explainer article.** DONE 2026-05-06. New post `bs5839-1-and-bs5839-6-explained-2026` (~2,150 words, 5 FAQs) covering scope of each part, categories M/L1-L5/P1/P2, grades A through F, comparison table, BAFE rationale, maintenance obligations. Sits as the broader companion to the existing HMO post. Internal links to /services/fire-alarms, /blog/hmo-fire-alarm-requirements-bs5839, /contact all verified.

9. **14 new London location pages.** DONE 2026-05-06. Total location pages now 29 (15 original + 14 new). Sitemap rose from 86 to 100 URLs after `app/sitemap.ts` was fixed to source the location list from `lib/data.ts`.

10. **Fire alarm keyword set integration.** DONE 2026-05-06. Eight target keywords (Fire Alarm Installations, BAFE fire alarm maintainers, fire risk assessments, smoke alarm installs, smoke alarm repair, fire alarm servicing, BS 5839-1, BS 5839-6) now integrated across services page, homepage card, about page, every location page (via locationFaqs template), main FAQs page, and metadata.

11. **Martyn's Law content cluster.** Terrorism Protection of Premises Act 2025, in force Spring 2027. 12-22 month window for content positioning. Every commercial premises over 200 capacity is running compliance reviews now. Content target: "Martyn's Law commercial security checklist Essex", "standard tier compliance requirements", "venue security audit". (Carried from 2026-05-03 - still pending.)

12. **Backlinks not started.** Register on: Checkatrade, Trustpilot, Yell, Thomson Local, FreeIndex, BSIA member directory, NSI search results, supplier partner pages (Pyronix, Uniview, Advanced, Paxton, Comelit). (Carried from 2026-05-03 - still pending.)

### Scheduled reviews

- **8-week GSC review:** 2026-06-07
- **12-week GSC review:** 2026-07-05
- **Post-amendment ranking review:** 2026-06-06 (4 weeks after the amendment landed; check whether the new locations and BS 5839 article are picking up impressions)

---

## 6. Sector & Competitive Intelligence

### Market tailwinds

- UK fire alarm and detection market forecast to reach £5.6bn by 2030
- UK security market growing at 7.30% CAGR to 2033
- 94% of buyers prioritise proof of competence over price (NSI 2026)
- 79% rate independent certification as the strongest trust signal
- 82% of UK SMB video surveillance users considering system replacement (Security World Market)

### Regulatory drivers

- **HMO fire safety (BS 5839-6):** Already ranked. Grade D1/A is the standard reference for landlords.
- **Martyn's Law (Terrorism Protection of Premises Act 2025):** Royal Assent April 2025, in force Spring 2027. Standard tier: 200-799 capacity. Enhanced tier: 800+ capacity. All commercial clients in hospitality, retail, education, healthcare are affected.
- **ICO CCTV Code of Practice:** Second blog post already ranked at position 9.4.

### Direct competitors (from SERP data)

- Jackson Fire & Security (Romford/Ilford): direct local competitor; J&L appearing in searches for Jackson brand
- idealelectricalsolutions.co.uk: competes on HMO fire content
- firecareandsecurity.co.uk: direct competitor in fire/security installation
- letavo.co.uk: HMO management software; content-led competitor
- powerpillar.co.uk: electrical safety; competes on HMO content

---

## 7. Content in Production

| URL | Status | Topic |
|---|---|---|
| /blog/hmo-fire-alarm-requirements-bs5839 | Live, ranking | HMO fire alarm regulations, BS 5839-6 |
| /blog/business-cctv-ico-compliance-uk-2026 | Live, ranking | ICO CCTV compliance for UK businesses |
| /blog/burglar-alarm-cost-uk-2026 | Live, J&L confirmed pricing as of 2026-05-06 | Burglar alarm installation costs UK 2026 |
| /blog/bs5839-1-and-bs5839-6-explained-2026 | Live as of 2026-05-06 | Plain-English BS 5839-1 and BS 5839-6 explainer |
| /blog/cctv-installation-guide-essex | Live | Essex CCTV install guide |
| /blog/how-to-choose-security-company | Live | 7 questions before hiring a security installer |
| /blog/insurance-approved-burglar-alarms-uk-2026 | Live | What UK insurers actually require |
| /blog/wired-vs-wireless-burglar-alarms-essex | Live | Wired vs wireless decision guide |
| /blog/why-does-my-burglar-alarm-keep-going-off | Live | False alarm diagnostic guide |
| /locations/* | 29 pages live as of 2026-05-06 | Original 15 locations + 14 new London boroughs (Islington, Hackney, Clapton, Dalston, Camden, Southwark, Woolwich, Westminster, Hammersmith, Battersea, Fulham, Streatham, Finchley, Barnet) |
| /services/fire-alarms | Live with BAFE-certified hero + 4 new FAQs as of 2026-05-06 | Fire alarms service hub |
| /faqs | Live with 3 new fire-alarm FAQs as of 2026-05-06 | Main FAQs hub |
| /llms.txt, /llms-full.txt | Refreshed 2026-05-06 | LLM-readable business summary; 14 new boroughs grouped by direction; J&L confirmed pricing; BS 5839 article entry |
| /sitemap.xml | 100 URLs as of 2026-05-06 | Up from 86; sitemap.ts now sources location list from lib/data.ts |

---

## 8. Content Roadmap (Next 12 Weeks)

See `/docs/content-calendar-2026-05.md` for full content calendar with query targets and briefs.

Priority sequence:
1. Strengthen HMO blog post (quick win, positions 11-13)
2. Martyn's Law commercial security cluster (3 posts, Spring 2027 deadline)
3. CCTV ICO compliance follow-ups (Subject Access Request template, DPIA guide)
4. Location landing pages: Brentwood, Romford, Upminster, Ilford, Chelmsford rewrites (service-specific, not generic)
5. Alarm cost guide ("How much does a burglar alarm cost in 2026?")

---

## 9. Key Decisions & Conventions

- UK English throughout. No emojis. No em dashes.
- Both phone numbers on every page.
- Apex domain is canonical. www always 308-redirects.
- Sitemap: https://jandlsecurity.co.uk/sitemap.xml (85 URLs, healthy as of 2026-05-02)
- GSC property: sc-domain:jandlsecurity.co.uk (domain property, covers apex and www)
- Legacy Replit URLs (/tools, /city-security, /faqs on www host) allowed to 404 naturally. No redirects.
- Content maturity: Pilot. No demo shortcuts, no production-grade complexity unless instructed.
- Code standard: Vibe Coding Loop (Frame, Decompose, Start, Review, Test, Refine, Checkpoint)

---

## 10. File Index

| File | Purpose |
|---|---|
| /CLAUDE.md | Project identity, technical stack, standards |
| /memory.md | This file: living project memory |
| /docs/site-audit-2026-04-07.md | Full site audit from pre-launch phase |
| /docs/improvement-roadmap-2026-04.md | Phase 1-4 task roadmap from April 2026 (historical) |
| /docs/gsc-report-2026-05-03.md | First post-migration GSC + sector analysis |
| /docs/content-calendar-2026-05.md | Content calendar (created May 2026) |
| /docs/2026-05-06-client-amendments-content-pack.md | Source-of-truth content pack for the 5 May client amendments |
| /docs/2026-05-06-pr-body.md | PR body for #2 (Client amendments: J&L Security, 5 May 2026) |
| /docs/2026-05-06-implementation-summary.md | Internal record of what was implemented and shipped on 2026-05-06 |
| /docs/2026-05-06-jag-confirmation-email.md | Draft email to Jag confirming the amendments are live (operator sends; do NOT auto-send) |
| /docs/2026-05-06-lighthouse-islington.md | Lighthouse SEO audit pass note for /locations/islington (100/100 mobile, 2026-05-06) |
| /docs/2026-08-17-fire-alarm-makes-implementation.md | Fire alarm makes and terminology round: decisions, assumptions live on production, and the five open client questions |
| /docs/2026-08-17-fire-alarm-makes-client-email.md | Wendy email to Jag confirming the makes are live (canonical copy, operator sends) |
| /docs/2026-08-17-fire-alarm-makes-client-email.html | Branded HTML body of the same email, as placed in Gmail drafts |
| /docs/2026-06-22-agent-readiness-client-email.md | Agent-readiness client email (salvaged from the abandoned PR #11) |
| /docs/2026-08-24-gent-and-fault-guide-handoff-prompt.md | Standalone handoff prompt for the session acting on Jag's answers of 23 August |
| /docs/2026-08-24-gent-and-fault-guide-implementation.md | Gent servicing-only, the approved BAFE headline and the fault guide: decisions, the nine corrected install claims, verification, and four flagged issues |
| /docs/2026-08-24-gent-and-fault-guide-client-email.md | Wendy email to Jag confirming all three are live and re-asking for model names (canonical copy; SENT 2026-08-24) |
| /docs/2026-08-24-gent-and-fault-guide-client-email.html | Branded HTML body of the same email, as sent |
| /docs/2026-09-11-enquiry-form-fix-client-email.md | Wendy email to Jag disclosing the broken enquiry form, the fix and three other repairs (canonical copy; SENT 2026-09-11) |
| /docs/2026-09-11-enquiry-form-fix-client-email.html | Branded HTML body of the same email, as sent |
| /docs/2026-09-28-domestic-makes-research.md | Domestic fire alarm makes (Aico, Kidde, FireAngel, Hispec): GSC and keyword evidence, SERPs, the eight-page getServiceType() defect, Aico Expert Installer facts, proposed decomposition |
| /docs/2026-09-28-domestic-makes-client-email.md | Wendy email to Jag proposing the work, disclosing the eight pages and asking two questions (canonical copy; SENT 2026-09-28 08:45 UTC) |
| /docs/2026-09-28-domestic-makes-client-email.html | Branded HTML body of the same email, as sent |
| /docs/2026-09-28-domestic-makes-handoff-prompt.md | Build brief for the Fable 5.1 session that produced branch feat/domestic-makes-and-page-fixes |
| /docs/2026-09-28-beeping-guide-codex-image-prompt.md | Codex prompt for the beeping guide hero image (public/images/2026-09/smoke-alarm-beeping-guide.webp) |
| /docs/2026-09-28-domestic-makes-implementation.md | What shipped per unit, every default relied on, review findings, merge and deployment record, live verification, GSC actions, what waits on Jag, follow-ups |
| /docs/2026-09-28-domestic-makes-live-client-email.md | Wendy email to Jag saying the makes, page fixes, FAQ search and beeping guide are live, asking the five open questions (canonical copy; NOT yet drafted or sent) |
| /docs/2026-09-28-domestic-makes-live-client-email.html | Branded HTML body of the same email |
| /docs/2026-09-28-maintenance-round-handoff-prompt.md | Build brief for the maintenance round (Next.js upgrade, BS 5839-6 definitions, fire "Service Includes") |
| /docs/2026-09-28-maintenance-round-implementation.md | Maintenance round record: audit before and after, built-output and runtime comparisons, BS 5839-6 sources, eight practice claims flagged not changed, follow-ups |
| /docs/2026-09-28-jag-answers-reply-client-email.md | Wendy reply to Jag's answers of 28 September, with the London areas targeted (canonical copy; SENT 2026-09-28 11:52 UTC, message `1a0e7dc108df097e`) |
| /docs/2026-09-28-jag-answers-reply-client-email.html | Branded HTML body of the same email |
| /docs/2026-09-28-jag-answers-implementation.md | Jag's answers built on branch `content/jag-answers-0928`: CO alarms, Stratford rename, locks and safes; pages changed per commit, what was flagged, the SW London areas request |
| /docs/2026-09-28-sw-london-areas-research.md | Review session's research on Jag's ten SW London postcodes: demand, competitors, the eight unindexed area pages, the recommendation Wendy sent |
| /docs/2026-09-28-sw-london-ack-client-email.md | Wendy acknowledgement of Jag's ten SW postcodes (canonical copy; SENT 2026-09-28 12:06 UTC, message `1a0e7e88935f1528`) |
| /docs/2026-09-28-sw-london-recommendation-client-email.md | Wendy recommendation: extend Fulham, Battersea, Streatham, add Clapham and Chelsea and Kensington, fix the eight unindexed pages first (canonical copy; SENT 2026-09-28 12:15 UTC, message `1a0e7f0dffacd627`) |
| /docs/2026-09-28-sw-london-and-indexing-implementation.md | Why eight area pages are not in Google (diagnosis, evidence, confidence), the rewrite of those eight, Fulham/Battersea/Streatham extended, Clapham and Chelsea and Kensington added, the noTimePromises switch, verification, sources, the manual indexing URL list, follow-ups |

| /docs/2026-09-28-all-live-client-email.md | Wendy email to Jag confirming all three 28 September rounds are live, disclosing the BS 5839-6 and Service Includes corrections, and asking whether same-day and 2 to 4 hour promises hold across London (canonical copy; SENT 2026-09-28 14:56 UTC, message `1a0e8840bbd010cb`) |
| /docs/2026-09-28-all-live-client-email.html | Branded HTML body of the same email, as sent |
| /docs/2026-09-30-september-performance-report-client-email.md | September 2026 performance report: figures, the 16 September impressions fall, delivery against the August plan, October plan (canonical copy; reviewed; SENT 2026-09-30 06:35 UTC, message `1a0f106371e357ea`) |
| /docs/2026-09-30-september-performance-report-client-email.html | Branded HTML body of the same email |
| /docs/2026-10-10-callout-attendance-ack-client-email.md | Wendy acknowledgement of Jag's callout attendance answer of 9 October (canonical copy; SENT 2026-10-10 07:00 UTC, message `1a1249c84d28ebe9`, unedited) |
| /docs/2026-10-10-callout-attendance-ack-client-email.html | Branded HTML body of the same email |
| /docs/2026-10-11-survey-callout-fire-reply-client-email.md | Wendy reply to Jag's three further changes of 11 October: surveys, 24/7 callouts, fire alarm 4 hours (canonical copy; SENT 2026-10-11 15:33 UTC, message `1a12b994d41c881e`) |
| /docs/2026-10-11-survey-callout-fire-reply-client-email.html | Branded HTML body of the same email |
| /docs/2026-10-11-survey-callout-fire-live-client-email.md | Wendy email to Jag confirming the survey, 24/7 and fire alarm changes are live, with two things for him to check (canonical copy; Gmail draft `r-6385204077536785627`, NOT yet sent) |
| /docs/2026-10-11-survey-callout-fire-live-client-email.html | Branded HTML body of the same email |
| /docs/2026-10-31-october-performance-report-client-email.md | October 2026 performance report: clicks down 28%, the HMO guide CTR fall from 8 October, indexing results, delivery against the October plan, November plan, two questions (canonical copy; reviewed; SENT 2026-11-01 14:59 UTC, message `1a1979f4293c94ba`) |
| /docs/2026-10-31-october-performance-report-client-email.html | Branded HTML body of the same email |
| /docs/2026-11-30-november-performance-report-client-email.md | November 2026 performance report: canonical copy, evidence, review fixes, draft ID |
| /docs/2026-11-30-november-performance-report-client-email.html | Branded HTML body of the same email |
| /docs/2026-12-28-december-content-implementation.md | December content record: switch-off guide, Martyn's Law update, locations page; source for each claim, checks, decisions for review, client questions |
| /docs/2026-12-31-december-performance-report-client-email.md | December 2026 performance report: canonical copy, evidence, draft and schedule IDs |
| /docs/2026-12-31-december-performance-report-client-email.html | Branded HTML body of the same email |
---

## 11. Last Session Summary

### 2026-12-28: December content. SHIPPED and verified live (PR #30, `e0f640f`).

[PR #30](https://github.com/AiC007/jandl-security-site2cc/pull/30), squash-merged as `e0f640f` after review. All 115 sitemap URLs return 200 with both phone numbers. Full record: `docs/2026-12-28-december-content-implementation.md`.
1. **New guide** `/blog/phone-line-switch-off-burglar-fire-alarms` (PSTN closes 31 January 2027), first in the blog, linked from three guides and the burglar and fire alarm service pages.
2. **Martyn's Law guide updated:** expected spring 2027, no confirmed date; section 27 (Home Office) and section 12 (SIA) guidance kept apart; free official tools added. **Recheck when the SIA confirms the date.**
3. **`/locations`:** fake map replaced by "Find Your Area"; 30-mile claim removed there and from `/faqs`. This closes item 7 of the 28 September list.

**Decided at review:** the HMO guide sits second in `blogPosts`, after the switch-off guide, so it stays in "More Articles" (first three other posts in the array). **Keep it in the first three when adding posts.** The 999 advice follows London Fire Brigade's policy: no attendance to automatic fire alarms between 7am and 8.30pm unless a fire is confirmed, with some buildings exempt.

**Still open:** the About page also says "30 Mile Coverage". Client questions: signalling equipment fitted, whether switch-off checks or upgrades are offered, monitored customers still on phone lines, source of the 30-mile figure.

**December report: SCHEDULED to send 2026-12-30 at 09:00** (message `1a2c62d7eb3311fe`, thread `1a2bccf28bc9e4eb`). Canonical copy `docs/2026-12-31-december-performance-report-client-email.md` and `.html`. It covers 1 to 26 December against 1 to 26 November and the December content work.

**Asked in the report, awaiting Jag:** monitored customers still on phone lines, whether checks or upgrades are offered and equipment fitted (urgent, before 31 January 2027); one or two servicing visits a year; burglar alarm brands; the 30-mile figure; enquiries since 11 September; whether 4 hours means a response or on site.

**January plan promised to Jag:** (1) request indexing for the new guide and the six pages still waiting (commercial fire alarm cost guide, Ilford, Dagenham, Redbridge, Harlow, Epping) and report which are picked up; (2) review the selling-a-flat guide's falling clicks; (3) build a fire alarm servicing page once the visits question is answered.

**Indexing requested 2026-12-28:** the operator confirmed all seven were submitted in Search Console: `/blog/phone-line-switch-off-burglar-fire-alarms`, `/blog/commercial-fire-alarm-cost-uk-2026`, `/locations/ilford`, `/locations/dagenham`, `/locations/redbridge`, `/locations/harlow`, `/locations/epping`. All seven returned 200, were in the sitemap and had no noindex that day.

**Next:** re-inspect the seven in one to two weeks and report which are picked up in the January report; check Gmail for Jag's reply after 30 December.

### 2026-11-30: November plan built and merged (PR #29, `3b65b1d`); November report SENT 2026-11-30 (message `1a22be5fda432b72`, thread `1a22bc9c8ed16083`).

**Why:** the operator asked for the three November plan items to be done before the November summary goes to Jag, so the report can say they were delivered. No J&L website work had happened since 11 October before this session.

**Shipped on branch `content/november-plan-1130`, [PR #29](https://github.com/AiC007/jandl-security-site2cc/pull/29):**
1. **HMO guide:** live SERPs (OpenSEO, 30 November, UK desktop) for "hmo fire alarm requirements" and "hmo fire alarm" show an AI Overview and People Also Ask on every read, with jandlsecurity.co.uk absent from the organic top 15, while GSC averages position 1.3 at about 1% CTR. **Working assumption: the guide is cited inside the AI Overview, not listed as a blue link.** Title kept; meta description rewritten around storeys; "at a glance" summary added (drawn only from claims already in the guide); area links; dateModified 2026-11-30.
2. **Fire risk assessment page rebuilt:** Brentwood in title, H1, description (its top GSC queries are Brentwood ones, positions 23 and 26; absent from the Brentwood SERP top 15). Answer-first opening, "What the Assessment Covers", areas section linking eleven area pages, eight related guides, Brentwood and cost FAQs (no published price, as agreed in May).
3. **Links to the eleven unindexed pages:** pages linking to each, live then branch: commercial cost guide 5 to 6, panel fault 5 to 6, beeping 4 to 5, Dagenham 3 to 7, Redbridge 3 to 5, Harlow 1 to 5, Epping 2 to 5, Clapham 3 to 4, Chelsea and Kensington 3 to 6. Brentwood and Ilford were already linked from all 113 other pages via the footer, so **internal links are not why those two are unindexed**.
- Also: service page FAQ heading em dash replaced (all six service pages); llms.txt FRA line; homepage area grid slug bug fixed for multi-word names.
- **Decisions this session introduced:** optional `whoForHeading`, `ctaHeading`, `covers`, `areas`, `guides` fields on `servicePageData` (FRA only). OpenSEO has no J&L project; the SERP check ran under the "Default" project with locationCode 2826.

**November Search Console (pulled 2026-11-30), 1 to 27 November against 1 to 27 October** (28 and 29 November excluded as possibly incomplete): clicks 143 against 134 (+7%), impressions 18,700 against 19,517 (-4%), blended position 18.7 against 17.9, CTR 0.76% against 0.69%. October's full month settled at 148 clicks, 21,990 impressions. HMO guide 78 clicks against 57, CTR 1.11% against 0.82%, position 6.5 against 6.2 (recovered with no change from us). Selling-a-flat guide 23 against 33 (position 5.5 against 4.3). Area pages 4,071 impressions against 4,218; Romford 589 against 46 and Canary Wharf 225 against 1, the rest 3,256 against 4,171. FRA page 192 impressions, 2 clicks (its first), position 28.6. URL Inspection 30 November: all eleven still not indexed; Romford and Canary Wharf crawled 21 November. Sitemap 114 URLs, valid, downloaded 28 November.

**Jag, November:** on 9 November he asked what was outstanding; Wendy replied the same morning (thread `1a1bf528fd6830dc`) listing his to-dos and the three website questions (enquiry count, 4 hours response or on site, directories list). No answers since.

**Merged and verified:** PR #29 merged 2026-11-30 09:20 UTC as `3b65b1d`. Live check: all 114 sitemap URLs return 200 with both phone numbers; FRA title, headings and CTA, HMO description and "at a Glance" block, and the llms.txt line are live; no "Frequently Asked Questions —" remains.

**November report:** canonical copy `docs/2026-11-30-november-performance-report-client-email.md` and `.html`; independent review found no material defects, eight minor fixes applied before drafting. One Gmail draft, `r8367712539473978380`, to info@jandlsecurity.co.uk, new thread; sent by the operator on 2026-11-30 as message `1a22be5fda432b72` (thread `1a22bc9c8ed16083`). The FRA page had 3 clicks April to October, so November's 2 are not its first (the client copy says "against none in October" only). December plan told to Jag: measure the 30 November changes; ask Google again to index the eleven pages (operator action in Search Console) and report which are picked up.

**Next:** operator sends the draft and re-requests indexing for the eleven pages in Search Console. Still open with Jag: enquiry count since 11 September, the 4 hours (response or on site), the directories list, the Aico Expert Installer level.

### 2026-11-01: October performance report SENT (14:59 UTC, message `1a1979f4293c94ba`).

**Search Console, 1 to 29 October against 1 to 29 September,** summed from daily rows: clicks 195 to 140 (-28%), impressions 27,213 to 20,903 (-23%), blended position 19.7 to 17.9, CTR 0.72% to 0.67%. September's full month settled at 205 clicks and 27,826 impressions. 30 and 31 October excluded as possibly incomplete.

- **Clicks fell from 8 October,** before PRs #27 and #28 went live: 6.6 a day for 1 to 7 October, 4.3 from 8 October. **The HMO guide is 37 of the 55 lost clicks:** same position (6.2), impressions down 4%, CTR 1.23% to 0.79% (1.53% for 1 to 7 October, 0.56% after). Cause not visible; most of its clicks are anonymised queries. November plan item 1 is to look at the HMO guide's SERP and its title and description.
- **Impressions levelled off:** about 721 a day in October against 685 for 16 to 30 September. Area pages ran about 154 a day in October against about 109 for 23 to 29 September, so their month-on-month fall (9,895 to 4,456) is the mid-September step carried over.
- **South-west pages:** Fulham 133 to 3 impressions, Streatham 140 to 35; Clapham and Chelsea and Kensington none. Unrewritten London pages fell as sharply.
- **Indexing:** the operator confirmed on 2026-11-01 that all October indexing requests were submitted. In Google by 1 November: Martyn's Law guide, Romford (72 impressions), Canary Wharf (18). Eleven still not indexed: commercial cost, panel fault and beeping guides; Brentwood, Ilford, Dagenham, Redbridge, Harlow, Epping, Clapham, Chelsea and Kensington. Their inspection labels flipped between two inspections on the same day.
- **Delivery against the October plan:** indexing requests done; extra links from the HMO guide not added; fire risk assessment page not rebuilt (fourth month); Chelmsford and Enfield held; directories not started.
- **Jag has not replied** to the September report (enquiry count, directories list) or to the 11 October question (4 hours: response or engineer on site). Both questions are re-asked in this report.

**Review lesson:** the second pass caught three material problems before any draft existed: a false "not touched since May" claim (PR #28 changed the area template), a miscount (ten pages waiting, actually eleven), and an area page fall presented as new when it was the mid-September step. **Before saying a page was "not touched", check template commits, not just content commits; count named lists rather than estimating.**

### 2026-10-11 (evening): Surveys, 24/7 callouts and fire alarm 4 hours. SHIPPED and verified live.

**Shipped.** [PR #28](https://github.com/AiC007/jandl-security-site2cc/pull/28) squash-merged as **`d56bf31`** on the operator's instruction; branch deleted, no open PRs; Vercel production status success. **Verified live with curl, all 114 sitemap URLs:** every one 200; none carries "free survey", same-day or next-day survey wording, "visit made within 8 hours" or an unqualified 24/7 emergency line; survey terms on 111 (not the three lock and safe pages), qualified 24/7 on 114, "response within 4 hours" on 38, "Book a Survey" on 114, both phones on 114. The Westminster markdown page, `llms.txt`, `llms-full.txt` and the agent-skill files carry the new wording.

**The rules the site now follows (all from Jag, 9 and 11 October).**
- **Surveys.** No same-day promise. "Surveys are free depending on location and the type of service required. If a fee is charged, it is a nominal fee which is deducted from the final invoice." That sentence is `SURVEY_TERMS` in `lib/utils.ts`; use the constant, never retype it. Buttons say "Book a Survey". Never write an unqualified "free survey".
- **Emergency callouts.** 24/7, "depending on location and the system fault". Every 24/7 callout claim carries the condition. 24/7 monitoring through the ARC is a separate claim.
- **Attendance.** Maintenance contract customers: same-day attendance. Fire alarm maintenance customers: a response within 4 hours. Everyone else: depends on the type of job and how urgent it is.
- **Quotations** are still free; Jag has not said otherwise.

**Review lesson.** The fresh-context review caught a whole file the build session's greps had missed: `lib/agent-content.ts`, which feeds the MCP server and every `Accept: text/markdown` page. When a claim changes, check that file and `public/.well-known/` as well as the pages. It also caught "rapid response times" in the service-and-area template, Hornchurch "next-day surveys", FAQ questions that said "attend" over answers that said "response", and stale digests in `public/.well-known/agent-skills/index.json` (recompute with `shasum -a 256` whenever a SKILL.md changes; one was already wrong on main and was fixed too).

**Email.** Wendy "now live" confirmation drafted once on the thread: draft `r-6385204077536785627`, not yet sent. It asks Jag one thing: whether the 4 hours means a response or an engineer on site.

**Left as they are, logged not done.**
- Survey timings in working days on the Romford, Brentwood and Upminster service-and-area FAQs ("within 1 to 3 working days", "24 to 48 hours of an enquiry").
- "Quick emergency response" in the burglar alarm benefits list (`lib/data.ts`, `app/services/page.tsx`).
- The homepage testimonial "Engineer arrived within 2 hours" (a customer quote, also in the Review schema).
- The quote form's "we will call you within 2 hours during business hours".
- `dateModified` was not bumped on the edited blog posts.
- South-west pages still make no time promise.

**Still open with Jag:** response or visit for the 4 hours; the Aico Expert Installer level.

### 2026-10-11 (afternoon): the request and the first reply.

**Superseded by the evening entry above: the reply below was sent at 15:33 UTC and the three changes were then built and shipped.**

**Trigger.** Jag's reply of 2026-10-11 15:14 UTC (thread `1a0e714b643af248`, message `1a12b87c00a6afba`), answering the three items the 10 October acknowledgement left open:
1. **Surveys.** Change "free same day surveys" to "free surveys depending on location and type of service required. If a fee is charged it will be a nominal fee which will be deducted from the final invoice".
2. **24/7.** "Yes 24/7 emergency call outs available depending location and system fault."
3. **Fire.** "Maintained fire alarm customer response time = 4 hours."

**Email.** Wendy reply drafted once on the thread: draft `r7922601539220793888`, not yet sent. It confirms the callout change is live, restates the three changes, and tells Jag that "Free Survey" buttons will become "Book a Survey". The 10 October acknowledgement went out unedited at 07:00 UTC (`1a1249c84d28ebe9`), so this reply also discharges its "we will confirm when it is live".

**To build (source counts, 2026-10-11, `app`, `components`, `lib`, `public`).**
- **Surveys, the large one.** About 31 same-day survey, appointment or service claims in 13 files, and about 111 "free survey" mentions in 22 files (32 in `lib/blog.ts`, 22 in the service-and-area template, 13 on Contact, 11 each in the service and area templates), plus the "Free Survey" header button on every page, "Book Free Survey" on the homepage, meta descriptions, `llms.txt`, `llms-full.txt` and the agent-skill files. Unqualified "free" has to go wherever Jag's condition cannot sit beside it. Jag did not mention quotes; "Get Free Quote" stays unless he says otherwise.
- **24/7.** About 32 emergency, support or callout claims in 16 files, including the header banner, Contact, About ("Always available"), Terms section 7, the area-page "24/7 Emergency Cover" card and the social-share description. Each needs "depending on location and the system fault". 24/7 monitoring through the ARC is a different claim and stays.
- **Fire, the small one.** "visit made within 8 hours" appears three times (`app/services/[service]/page.tsx` line 177, and twice in the panel fault guide in `lib/blog.ts`). Two lines changed on 10 October now also need it: the fire-fault answer on the FAQs page and the Chelmsford fire servicing FAQ, both of which say same-day. Use Jag's word "response", not "visit".

**Assumptions in the draft, for the operator to confirm or edit before sending.**
- Non-fire maintained customers stay at same-day attendance.
- "Book a Survey" as the button label.
- The south-west pages still make no time promise.

**Still open with Jag:** the Aico Expert Installer level.

### 2026-10-10: Jag's callout attendance answer. SHIPPED and verified live.

**Shipped.** [PR #27](https://github.com/AiC007/jandl-security-site2cc/pull/27) squash-merged as **`98c81ca`** on the operator's instruction; branch deleted, no open PRs. Vercel production status on the merge commit: success. **Verified live with curl, all 114 sitemap URLs:** every one returns 200; none carries the old hours-based wording; 36 carry the new wording, including Westminster, Romford, Chelmsford, Brentwood, Contact, FAQs, Terms, About, Services and `llms-full.txt`; the south-west pages and the lock and safe pages carry neither, as intended; both phones on every page sampled.

**Trigger.** Jag's reply of 2026-10-09 21:07 UTC (thread `1a0e714b643af248`, message `1a1227e170ed42e3`): "Let's keep same day attendance for maintained customers for London and surrounding areas. Any other call outs are dependant on the job type and urgency." This closes "Waiting on Jag" item 2 below.

**Decision (the rule the site now follows).** Customers on a maintenance contract get same-day attendance. For all other callouts, how soon J&L attends depends on the type of job and how urgent it is. No hours-based callout promise appears anywhere.

**Built.** Every "2 to 4 hours", "within 4 hours" and "1 to 2 hours" callout promise replaced with that rule: the generic area-page FAQ, the Romford, Chelmsford, Brentwood (two) and Upminster service-and-area FAQs, Contact, Terms section 7, About, the FAQs page (two), Services, `lib/data.ts` and `llms-full.txt`. "Priority response zone" and "fastest in our coverage area" went with them. Lint clean, build 0; no old wording in any built page; both phones present on the pages sampled.

**Assumptions this session introduced.**
- "London and surrounding areas" is read as the whole coverage area, so the rule is applied to the Essex pages too. It is a weaker promise than the 2 to 4 hours it replaces, so it cannot overstate.
- The south-west pages (`noTimePromises`) are unchanged and still make no time promise, although Jag's wording would allow the maintained-customer line there. Operator's call.
- Left unchanged because Jag did not address them, and named in the acknowledgement: same-day surveys; the 24/7 availability claims (header banner, Contact, About, Terms, social description); the fire alarms page's "visit made within 8 hours" for fire maintenance customers (Jag's own wording, March 2026; it also appears in the panel fault guide). The 8 hours and "same-day" do not quite agree for a late-evening call.

**Email.** Wendy acknowledgement drafted once as a reply on the thread: draft `r164876399552225821`, not yet sent. It was written before the merge, so it says "we are updating" and "we will confirm when it is live". Not a material defect, so no second draft was created; the operator can change those two phrases in Gmail before sending, which saves a separate "live" email.

**Next.** Operator: send the draft. Still open with Jag: the Aico Expert Installer level, and whether same-day surveys, the 24/7 claims and the fire alarm 8-hour line stand.

### 2026-09-30: September performance report SENT (06:35 UTC, message `1a0f106371e357ea`).

**Search Console, 1 to 28 September against 1 to 28 August,** summed from daily rows:

| | August | September |
|---|---|---|
| Clicks | 179 | 187 (+4%) |
| Impressions | 38,706 | 26,631 (-31%) |
| Blended position | 24.5 | 19.9 |
| CTR | 0.46% | 0.70% |

August's full month settled at 186 clicks and 42,020 impressions.

**The impressions fall began on 16 September.** Daily impressions went from about 1,170 (1 to 15 September) to about 700 (16 to 28 September), and daily clicks from about 7.5 to 5.8. About 80% of the loss was on pages ranking beyond position 20 in August: the area pages and the burglar alarm, fire alarm, fire risk assessment and CCTV service pages. The cause is not visible. The only change before the fall was the 11 September release (enquiry form, WhatsApp, 50 pages of internal links, 10 sitemap fixes). **Watch in October whether it continues.**

**Top pages:**
- HMO guide: 93 clicks at position 6.2. The query "hmo fire alarm requirements" averages position 1.2.
- Selling-a-flat guide: 43 clicks at position 4.2.
- Homepage: 23 clicks.
- BS 5839 explainer: 16 clicks.

**July's four rewritten area pages** have mixed results. Positions improved for Barking, Basildon and Greenwich; Hornchurch got worse. Clicks went from 3 to 6, and impressions fell 45%.

**Delivery against the August plan was disclosed plainly in the report.**
- **Not done:**
  - internal links to the three unindexed guides;
  - indexing requests (the operator confirmed on 2026-09-30 that none were made for the guides or the 14 area pages);
  - the fire risk assessment page rebuild (third month running);
  - the directories (fourth month).
- **Done:** the platform update.

**The October plan in the report:**
1. Indexing requests for Martyn's Law, the commercial fire alarm cost guide, the panel fault guide, the beeping guide and the 14 area URLs, plus links to the guides from the HMO guide.
2. The fire risk assessment page rebuild.
3. Hold Chelmsford and Enfield.

**Two questions asked of Jag:** the number of website enquiries since 11 September, and whether he wants a list of what each directory needs from him.

**Review lesson:** the second-pass review caught five material problems before any draft existed:
1. an overclaiming first line ("the traffic that matters held");
2. an implied timeline that ignored the 11 September link repairs;
3. a click statistic that rested on a hand-picked set of pages;
4. the July pages' 45% impressions fall left out;
5. an undisclosed missed promise (the indexing requests).

**For performance reports, recompute any group statistic from its stated rule, not from a chosen list, and check every promise in last month's plan against git and the operator.**

**Also noted:**
- **AI-generated URLs:** Search Console shows single impressions at position 1 on many invented URLs that are variants of real posts (for example `/blog/hmo-fire-alarm-requirements-bs5839-guide`). They look like AI-answer citations of URLs that do not exist and return 404. Consider redirects to the real posts if they persist.
- **URL Inspection is unreliable for this site:** Brentwood read "Discovered" on 28 September and "unknown" on 30 September.

### 2026-09-28 (close): OUTSTANDING, pick up here next session

Everything built on 28 September is merged, deployed and verified live:
- **PR #23:** domestic makes, the eight matrix-page fix, FAQ search and the beeping guide.
- **PR #24:** the maintenance round.
- **PR #25:** Jag's answers.
- **PR #26:** south-west London and the unindexed area pages.

There are no open PRs and no stale branches. The last Wendy email is `1a0e8840bbd010cb` (14:56 UTC), and Jag has not yet replied to it. The operator splits work between a build session and a review session: the build session implements, and the review session reviews, drafts every Wendy email and writes the prompts.

**Waiting on the operator**
1. **Request indexing by hand** in Search Console URL Inspection, one URL at a time. There is a daily quota, so carry on the next day if it stops. Order:
   - `/locations`;
   - `/locations/romford`, `/brentwood`, `/ilford`, `/dagenham`, `/redbridge`, `/canary-wharf`, `/harlow`, `/epping`;
   - `/locations/clapham`, `/chelsea-and-kensington`;
   - `/locations/fulham`, `/battersea`, `/streatham`.
   The operator planned to do this on the evening of 28 September. Next session: confirm it was done, then re-inspect the eight after about a week.

**Waiting on Jag**
2. **Response-time promises across London.** He was asked in the 14:56 email whether same-day surveys and 2 to 4 hour emergency callouts (for maintenance customers) hold across London. Westminster and the other May London pages still carry them; the south-west pages carry none. If he says no, remove them from the other London pages as well, using the `noTimePromises` flag the south-west pages use.
3. **Aico Expert Installer level.** He is checking, and asked for no change until then. The site currently says "Aico Expert Installer" as a training scheme, with no level, badge or directory link.

**Measure**
4. **Indexing.** About one to two weeks after the indexing requests, re-inspect the eight rewritten pages and check their impressions. URL Inspection has proved unreliable for this site: it reported `/locations` as unknown while it had impressions. Confidence in the thin-content diagnosis is low, so judge by impressions as well.
5. **South-west pages.** One month after launch (around 28 October), measure Clapham, Chelsea and Kensington, Fulham, Battersea and Streatham. Only then consider further south-west pages; Jag was told there would be no more for now.
6. **Search Console generally.** The 28 September sitemap (114 URLs) was resubmitted at 14:09 and was still pending at the time.

**Small fixes, logged but not done**
7. **DONE 2026-12-28 (PR #30).** **`/locations` page leftovers:** the Coverage Map box shows developer placeholder text to visitors, and the "30-mile radius from our Brentwood base" claim has no source.
8. **Area pages with unsourced facts:** the Chelmsford, Basildon and Hornchurch pages still give populations and journey times with no source, and Hornchurch still lists "Queen Elizabeth II Country Park", which could not be sourced.
9. **Sitewide 24/7 and same-day wording:** the header banner "24/7 Emergency Callouts Available", the site's social-share description ("same-day service, 24/7 emergency support"), the quote form's "within 2 hours" and the 24/7 line in the markdown contact block. These are J&L's own claims; revisit after Jag answers item 2.
10. **Development-only npm audit findings:** nine remain in build tooling, outside the production audit, which is clean. Low priority.
11. **Carried from earlier:** trade and certification directory listings (Checkatrade, Trustpilot, SSAIB, BAFE) are still not done. Resend housekeeping is still open: delete the two unused keys, delete the disabled Zapier workflow `01a08fe2-2984-70e1-96a7-9282b5bfa1c2`, and consider rotating the live "J&L Website" key. `llms.txt` and `llms-full.txt` may still list only some of the blog posts; check.

**Next routine milestone:** the September end-of-month performance report, due around 30 September. It should cover the indexing and south-west work, stated plainly, with no promise that indexing will follow.

### 2026-09-28 (evening): South-west London and the unindexed area pages. SHIPPED and verified live.

**Shipped.** Review session approved; one more fix (`/locations` own copy: populations, "TfL Rail", journey times, same-day and 2 to 4 hour promises, "based across Essex and Greater London") added. [PR #26](https://github.com/AiC007/jandl-security-site2cc/pull/26) squash-merged as **`ac4be54`**; preview `dpl_JCbTNQQKZbM8ft5ctC4inFwUB3N7` and production `dpl_8CS8inLesFcNnWf6fcunUQJ1i8kw` READY; branch deleted, no open PRs. **Verified live:** all 13 area pages and `/locations` 200 with new content; sitemap 114; breadcrumbs on 8 sampled matrix pages resolve; no time promises in the SW pages' own content; both phones on all 22 pages checked. Sitemap resubmitted in Search Console 14:09. No email; the review session drafts the note to Jag. Record: `docs/2026-09-28-sw-london-and-indexing-implementation.md` (branch hashes below are pre-squash).

**Operator action:** request indexing by hand for `/locations`, the eight, `/locations/clapham`, `/locations/chelsea-and-kensington`, then Fulham, Battersea, Streatham (record, section 5).

**Still open (record, section 8):** the `/locations` Coverage Map box shows developer placeholder text; the "30-mile radius" claim is unsourced; the July pages for Chelmsford, Basildon and Hornchurch still carry unsourced populations and journey times, and Hornchurch lists an unconfirmed "Queen Elizabeth II Country Park".

**Basis.** Wendy's recommendation of 12:15 UTC (`1a0e7f0dffacd627`): fix the eight unindexed pages first, extend Fulham, Battersea and Streatham, add Clapham and Chelsea and Kensington, not ten pages. No reply from Jag in the mailbox at the time of writing; the operator's brief says he agreed.

**Diagnosis of the eight unindexed pages** (Romford, Brentwood, Dagenham, Ilford, Redbridge, Canary Wharf, Harlow, Epping). All "Last crawled: Never", zero impressions in 2026, all from the original 15 towns. Not technical: 200 to Googlebot, self-canonical, `index, follow`, in the sitemap since before April. Not internal linking (Ilford, Romford and Brentwood are in the footer on every page). **Best hypothesis, low confidence: crawl deprioritisation of near-template pages** (729 to 789 words, 19 to 21% unique six-word phrases; the four July pages are 60 to 64%). Against it: 21 equally thin siblings are indexed. Before the 12 April migration Google knew no area pages at all (only 9 URLs site-wide). **URL Inspection is unreliable for this site:** `/locations` has 10 post-migration impressions on the exact URL yet reports "unknown to Google"; coverage labels also flip between inspections. Check the performance report alongside it.

**Built (six commits).**
- `cd3a5c1`: breadcrumb JSON-LD on all 50 matrix pages used hyphenated 404 URLs; now real paths. `/locations` linked 19 slugs with no page and omitted 11 May pages; now generated from `lib/data.ts`.
- `a76836f`: `noTimePromises` on `Location` (not in the page file, so the agent markdown can read it). SW pages lose same-day, 2 to 4 hour and 24/7 promises.
- `2d707fa`, `a96ad79`: the July `locationExtended` treatment for the eight, and for Fulham, Battersea and Streatham. Many base facts were wrong (populations, "TfL Rail", "Crossrail", journey times, boroughs, postcodes).
- `53f36fd`: Clapham and Chelsea and Kensington. Sitemap 112 to 114.
- `eeea837`: fresh-context review fixes: 11 must-fix items (unsourced frequency and market claims, template lines claiming daily cover and a track record on SW pages, several place facts overstated against their sources) and most should-consider items.

**Verified:** build 0; only the 13 intended pages, `/locations` and the sitemap change; all 114 breadcrumb URLs return 200; JSON-LD parses; both phones; no em dash added.

**After deploy, request indexing by hand** for `/locations`, the eight, the two new pages, then Fulham, Battersea and Streatham (list in the record, section 5). Watch the eight weekly for four weeks.

**Lessons.** (a) Scanning the SW pages for "same-day" and "24/7" missed "daily", "usually asked", "most often" and "priority emergency response" in the template; when a brief bans a kind of claim, list its synonyms before scanning. (b) Writing from fact sheets still overstated sources in places ("make up" the Opportunity Area, "with 1,800 homes" for a planned total); a review against the sheets is worth its cost. (c) Research sub-agents with a shared brief and a "flagged / unconfirmed" section per fact sheet caught many existing errors in the site's own place data; treat old base fields as unverified. (d) Firecrawl credits ran to 70% in one day; use web search and fetch first. (e) Uniqueness by six-word shingles on the built `<main>` is a quick, repeatable thinness measure (method in the record, section 1).

### 2026-09-28 (afternoon): Jag's answers. SHIPPED and verified live.

**Shipped.** Approved by the review session and opened as [PR #25](https://github.com/AiC007/jandl-security-site2cc/pull/25). The preview `dpl_6Z8R558a82a7ppna4BnYxicf9gm1` reached READY. It was squash-merged as **`1cd2134`** and the branch deleted. Production `dpl_6U9RSZ78SgUUXaeFXrwF8FA8C8Xa` is READY. **Verified live with curl:**
- the lock pages and Stratford show the new content;
- the lock pages' markdown has no accreditation or 24/7 claim;
- the CO wording is on the fire alarms and About pages;
- the sitemap has 112 URLs;
- both phone numbers are on every page checked.

The review session drafts the "now live" note to Jag; none was sent from this session. Record: `docs/2026-09-28-jag-answers-implementation.md`. Branch commit hashes below are pre-squash.

**Trigger.** Jag's reply of 11:47 UTC (thread `1a0e714b643af248`, message `1a0e7d7f1c7c37b2`): "Yes we work on CO alarms"; Stratford "should be a HMO fire alarm packages"; "keep the locks and safes too, but they can be more generic". Wendy's reply promising the three changes was sent at 11:52 UTC (`1a0e7dc108df097e`).

**Built, one commit per change.**
- **`22879dd` (CO alarms).** Named alongside smoke and heat alarms in the matrix domestic block, its FAQ and Service Includes, the fire alarms page, the About page and both llms files. The copy uses Jag's verb, "work on", and never ties a make to CO. 6 pages change.
- **`2f95305` (Stratford).** Renamed "HMO Fire Alarm Packages", URL unchanged (the slug drives it). `getServiceType()` keeps HMO *package* pages on the domestic BS 5839-6 block. 5 pages change: Stratford plus 4 whose link text shows the name.
- **`7ef6f09` (locks and safes).** The three pages say plainly that J&L offers locksmith work, BS3621 lock fitting and safe fitting, using only services `/services` already lists, with no prices, response times, brands or procedures. Lock pages now also skip the location FAQs, because Romford's and Brentwood's quote 2 to 4 and 1 to 2 hour callout times that would read as locksmith times. They drop "rapid response times", the SSAIB lines and the 24/7 Why Choose item. 3 pages change.

Whole branch: 12 pages, both phone numbers on each, no em dash added, build exits 0.

**Flagged, not changed.**
- The site-wide header banner "24/7 Emergency Callouts Available" still shows on the Emergency Locksmith page.
- The burglar alarms service page lists fire, smoke and lock pages in its area list (its filter matches "alarm", "smoke", "detector" and "lock").
- The lower-cased service names in generic matrix copy.

**Owed to Jag:** a "now live" note once this ships. He also asked at 12:02 UTC (`1a0e7e52f0d16fb0`) for ten south-west London areas; Wendy replied at 12:06 UTC (`1a0e7e88935f1528`) that SW2, SW6, SW8, SW10 and SW11 are covered by existing pages and **promised a recommendation on the rest after checking search demand**. That needs its own research round.

**Adversarial review.** A fresh-context sub-agent confirmed the routing and the 12-page footprint, and found one real miss. **The agent markdown for the lock pages still claimed the four accreditations and 24/7 emergency support**, because only the HTML had been checked. It also found:
- "same-day" wording on the lock pages;
- an attendance promise;
- insurer-outcome and quotation wording;
- a shared CO sentence on the About page.

All are fixed in `356984c` (only the 3 lock pages and About change); the rest are flagged. **Lesson: when a brief says a page must not make a claim, check the page's markdown (`Accept: text/markdown`) and the site-wide layout too, not just the page template.** Also found: the breadcrumb JSON-LD on all 50 matrix pages points at hyphenated 404 URLs (a follow-up).

### 2026-09-28 (maintenance round): Next.js security upgrade, BS 5839-6 definitions, fire "Service Includes". SHIPPED and verified live.

**Shipped.** The review session approved the branch, subject to two decisions, applied in their own commit. First, the unsourced "most fire risk assessors will recommend LD2 Grade A" is removed. Second, testing and Grade D servicing are no longer credited to BS 5839-6: test-button testing is the manufacturers' advice, and annual inspection is good practice often required by HMO licences. The branch was rebased onto `origin/main`, opened as [PR #24](https://github.com/AiC007/jandl-security-site2cc/pull/24), and the preview `dpl_7irhcEK8XjBunfgJcgjt9BdZTDjw` reached READY. It was squash-merged as **`005fb37`** and the branch deleted. Production `dpl_CeW7hv2U7513X36YREBsknxvTzBV` is READY. **Verified live with curl:**
- markdown negotiation works;
- the discovery files, and the security and `Link` headers, are present;
- the sitemap has 112 URLs, and all 112 return 200 with both numbers;
- the 9 fire pages show the new lists, with no intruder list;
- the HMO guide shows the corrected LD2 and BS 5839-6 wording;
- `/api/quote` returns 400 for invalid payloads (only invalid ones were sent).

The evidence table is in the record. No email was sent. Commit hashes below are the pre-squash branch commits. Full record: `docs/2026-09-28-maintenance-round-implementation.md`. Brief: `docs/2026-09-28-maintenance-round-handoff-prompt.md`.

**Item 1, security upgrade (`6190c1c`, `ae09cb2`).** `next` 15.4.10 to 15.5.26 (latest 15.x), `eslint-config-next` ^15.5.26, `sharp` 0.35.5 and `nanoid` 3.3.19 within range. **15.5.26 alone did not clear the audit:** it pins `postcss` to exactly 8.4.31. A scoped npm override moves it to 8.5.23, the version Next 16.3.x pins, in its own commit so it can be dropped. Production audit 4 findings (1 critical, 3 high) to **0**. Proof of no regression: all 115 prerendered pages identical to 15.4.10 once framework hashes are stripped; CSS byte-identical (hash `4ec827107fcab58c`); sitemap 112 URLs; 49 `next start` and `curl` probes (markdown negotiation, the four API routes with `/api/quote` validation only and no key, headers, `/_next/image`, discovery files) identical apart from lower-case `Vary` names, the 404 now served prerendered with identical content, and a smaller AVIF from the newer libvips. The compiled middleware matcher now also covers `.rsc` segment-prefetch paths, which is the advisory fix. **Corrected here:** `middleware.ts` is markdown content negotiation only; the apex/www and jandlalarms.co.uk redirects are Vercel domain settings.

**Item 2, BS 5839-6 (`d657a4b`).** Every grade and category statement checked against Aico's and FireAngel's BS 5839-6:2019 guides (with Safelincs, the Scottish technical handbook and Building Control NI in support). Main fixes: LD2 is escape routes plus high-risk rooms including any kitchen (heat) and the principal habitable room, not "rooms opening onto escape routes" or bedrooms; LD1 wording; grades are A, C, D1, D2, F1 and F2, with B and E removed in 2019; Grade D is about power, not interlinking ("interlinked by definition" removed); the HMO guide's two "BS 5839-1" H2 headings, intro and scope FAQ now say BS 5839-6 (larger HMOs are Grade A in the communal areas, designed to BS 5839-1); LD3 is a minimum only in existing owner-occupied homes of up to two storeys; "BS 5839-1 Grade A" in the Romford FAQ and `llms-full.txt` is now BS 5839-6; the fire pages' compliance notice no longer puts HMOs under BS 5839-1. 38 pages change, including 18 where the HMO guide's card moves from 14 to 15 min read because its `wordCount` rose. **Eight licensing-practice and servicing claims are left as written and flagged. Two need an operator decision before shipping:** the HMO guide's "most fire risk assessors will recommend LD2 Grade A as the minimum", which contradicts the same page, and the servicing and testing claims attributed to BS 5839-6. A third-party repost of BSI's Table 3 shows Grade D needs monthly user tests and no competent-person servicing outside sheltered and telecare housing. That repost is used as corroboration only, never as the sole basis for site copy.

**Item 3, Service Includes (`7f709ff`, `63dd99e`).** Fire pages are routed by `serviceType`, and the list follows each page's subject. Installation and commissioning pages keep the old fire list. The five servicing, maintenance, testing and fault-finding pages get a service-visit list, with 6-monthly limited to panel systems and monitoring to commercial properties. Monitoring gets its own list, and the audit page gets an inspection list (flagged: nothing on the site defines an audit). There are no makes (Gent) and no BAFE claim. Exactly those 9 pages change. The second commit routes the other lists by type too, which moves Video Intercom, Keypad/Fob and Maglock to the access list and Police Response Eligibility to the intruder list (exactly 4 pages); it can be dropped on its own.

**Adversarial review.** A fresh-context sub-agent re-fetched the sources, rendered all 50 matrix pages, and checked `npm ci` from the committed lockfile under npm 10 and 11 (the override holds). It found no upgrade regression and no misrouted page. It confirmed four medium and seven low findings. Everything except the two operator decisions was fixed and folded into the item 2 and 3 commits, then rebuilt and re-diffed. Whole branch: 42 pages change against 15.4.10, both numbers on all 115 pages, no em dash added, production audit 0. **Lesson: when correcting one sentence, grep the same page for its siblings.** The compliance note was fixed while the compliance notice directly beneath it still said the opposite, and `/faqs` was fixed while the service page answered the same question the old way.

**Follow-ups:** the dev-dependency audit (9 toolchain findings, fixable in range, including Tailwind's build-time `postcss`); `next lint` deprecated before Next 16; remove the `postcss` override once Next pins a fixed version; the Romford HMO FAQ's unsourced BAFE and servicing claims; the BAFE badge on the Monitoring and Audit pages; Canary Wharf's empty location data; an em dash in the site's default title and tagline; the eight flagged BS 5839-6 claims.

### 2026-09-28 (build session): domestic makes, eight matrix pages fixed, FAQ search, beeping guide. SHIPPED and verified live.

**Shipped.** After the review session approved the branch (including the beeping guide), local `main` was pushed, the branch pushed, [PR #23](https://github.com/AiC007/jandl-security-site2cc/pull/23) opened and squash-merged as **`bbccb59`**, branch deleted, no open PRs. Production deployment `dpl_8iKrr2QMpW17P9UeGhxB4i86rAuM` READY 10:45 UTC. **Verified live with curl:** all eight pages 200 with the right block (0 Pyronix on the five fire pages, Romford lighting mentions down from 77 to the 2 in nav and footer, lock block on the three lock pages); /faqs has the labelled search input and all 28 questions in HTML and JSON-LD; the guide is 200 with its hero image serving (image/webp, 41,530 bytes); sitemap 112 URLs; fire-alarms and about carry the four makes and the Expert Installer line; llms.txt updated; both numbers on every page checked. Sitemap resubmitted in GSC (pending processing; was 111 URLs, last downloaded 23 Sep). Guide URL inspection: "URL is unknown to Google"; **indexing must be requested by hand in the GSC UI.** Client "it is live" email written as canonical copy (`docs/2026-09-28-domestic-makes-live-client-email.md` and `.html`), asks only the five open questions; **no draft created**, the review session reviews and drafts once.

**Trigger.** Jag's email of 28 September 08:13 UTC asking for Aico, Kidde, FireAngel and Hispec on the site and stating J&L is an Aico Expert Installer. Wendy's reply (SENT 08:45 UTC, message `1a0e730f2babd2c8`) promised the makes, an Expert Installer line, correction of eight mis-routed pages, a working FAQ search, and offered a beeping guide. Research and email: `docs/2026-09-28-domestic-makes-research.md`, `docs/2026-09-28-domestic-makes-client-email.md`. Build brief: `docs/2026-09-28-domestic-makes-handoff-prompt.md`. Full record of this session: `docs/2026-09-28-domestic-makes-implementation.md`.

**Built, on branch `feat/domestic-makes-and-page-fixes` (six commits, one per unit, in order so the review session can drop any unit without unpicking the others).** (1) Codex image prompt written and handed over; Codex produced `public/images/2026-09/smoke-alarm-beeping-guide.webp` (1600 x 900, checked visually) during the session and it is wired into the post. (2) `getServiceType()` fixed: three domestic smoke alarm pages get a new BS 5839-6 block (grades and categories per the HMO guide, domestic makes, the existing GBP 120 servicing price only); Docklands routes to the commercial fire block; Stratford (HMO Alarm Packages) routes to the domestic block after the adversarial review found the commercial block asserted BS 5839-1 for an HMO page (the one departure from the brief's literal wording, in its own commit); the three lock and safe pages get a conservative block restating only what the services page already says, with neutral headings and hero. Built HTML of all 114 pages diffed before and after with build noise stripped: exactly the eight pages changed. (3) FAQ search is a 118-line client component that filters the server-rendered list; all 28 questions stay in the HTML and JSON-LD; no-results state carries both numbers. (4) Domestic makes group added everywhere the makes list appears, Gent wording untouched, meta description 152 characters. (5) Aico Expert Installer stated as a training scheme on the fire-alarms and about pages and in the llms files; no level, badge or link. (6) Beeping guide, 3,186 words, by make, every safety statement sourced from manufacturer pages, the NHS, London Fire Brigade or Essex Fire, each linked (the review caught four unlinked attributions, all re-fetched and confirmed verbatim, then linked); no model procedures; CO alarm sounding treated as an emergency (0800 111 999). Inbound links from three sibling posts. Sitemap 111 to 112.

**Jag has not replied** (checked at start and close). Defaults live on the branch: "work with" for Kidde, FireAngel and Hispec; Aico "fitted"; smoke and heat only, no CO; Stratford is fire-domain (domestic block); Expert Installer with no tier. All listed in the implementation doc with what changes on each answer. **New question for Jag, not in the email:** does J&L offer locksmith, BS3621 lock and safe work at all? If not, removal with redirects is the operator's call.

**Lessons.** (a) The auto-mode classifier was unavailable for a stretch mid-session and refused every write; waiting and retrying worked, but a `git commit --amend -o <file>` issued during the recovery pulled a later edit into the wrong commit and had to be undone with `git reset --soft`. Do not amend with `-o` while other edits to the same file are in the working tree. (b) A browser check of the FAQ filter on a local `next start` was refused by the classifier, so the interactive behaviour is unverified until the Vercel preview. (c) The brand grep must be word-bounded: "theaiconsultancy" contains "aico".

**Follow-ups (not changed, in the implementation doc):** fire pages' "Service Includes" list is the intruder list because `generateServiceIncludes()` tests "alarm" before "fire"; Romford location FAQs mention Pyronix on the locksmith page; generic template text on every matrix page; `llms-full.txt` "Last updated" date. Still outstanding from earlier: Next.js 15.5.23 upgrade (own session); llms files listing not all posts; blog FAQs schema-only; Resend and Zapier housekeeping.

### 2026-09-11: Enquiry form found broken since launch, fixed, live and verified. Three further defects fixed. Client email SENT.

**Client report (call of 10 September, Jag to Dee's mobile, no recording):** the enquiry form was not working. The WhatsApp point from the call is unverified; the number (442045385925) is unchanged and the client email invites Jag to reply with a different one.

**Root cause, confirmed:** `app/api/quote/route.ts` wrote each submission to `data/forms/` on the local filesystem and never sent an email. Vercel's function filesystem is read-only, so every submission since the 2026-04-12 cutover returned HTTP 500 (`ENOENT: mkdir '/var/task/data'`; Vercel runtime errors: 5 occurrences, 3 users, first 2026-06-23, last 2026-09-11 which was this session's own test). The form component swallowed the 500 and showed nothing. **No website enquiry reached the client between 12 April and 11 September 2026.**

**Fix, live (PR #22, squash-merged as `98887be`, redeployed 2026-09-11):** the route validates the payload and emails it via the Resend HTTP API. Sender `J&L Security Website <ai@theaiconsultancy.ai>` (theaiconsultancy.ai is a verified domain on the AIC Resend account); recipient info@jandlsecurity.co.uk on production, ai@theaiconsultancy.ai with `[TEST]` in the subject on preview and development. Env: `RESEND_API_KEY` (production and preview, sensitive), key "J&L Website" in Resend with sending access restricted to theaiconsultancy.ai. Optional overrides `ENQUIRY_FROM` and `ENQUIRY_TO`. Missing key returns a clear 503, Resend failure a 502, and the form shows the error with both phone numbers. **Live tests: 12:21 BST (`quote_1789125715497_x26khtnhn`, sent from the wrong address, see below) and 12:34 BST (`quote_1789126480956_vj6sgyi97`, from ai@theaiconsultancy.ai), both Delivered in the Resend log.**

**Two further defects fixed in the same PR:** (a) 10 of 111 sitemap URLs were 404 because `app/sitemap.ts` built the matrix path from `generateSlug(item.service)` instead of the entry slug; (b) the "Related Services" and "Nearby Areas" links on all 50 matrix pages were `/${item.slug}` (single segment, always 404). A single `serviceLocationPath()` in `lib/data.ts` now drives sitemap, `generateStaticParams` and every internal link, so each matrix page has exactly one canonical URL. Verified live after deploy: all 111 sitemap URLs 200. WhatsApp links now go through `whatsappLink()` in `lib/utils.ts` with the message URL-encoded. The unused `CheckCircle` import on the about page is removed.

**Detours, so nobody repeats them:** a Zapier durable workflow (`jandl-website-enquiry-notify`, ID `01a08fe2-2984-70e1-96a7-9282b5bfa1c2`) was built first and abandoned when the operator asked for Resend; it has no trigger and should be deleted from the Zapier account. The Vercel marketplace Resend integration was tried and rejected (free plan disabled there; terms were accepted on the team but nothing was provisioned). Two unused keys sit in Resend ("J&L", a year old, and the first "J&L Website") and can be deleted. The auto-mode classifier blocks any command that carries a secret, so key handling needs the operator.

**Client email, and a lesson:** the first draft (`r-7634859591922967276`) and the first live test named enquiries@theaiconsultancy.ai as the sender. Resend accepts any local part on a verified domain, so the mail went out, but no mailbox exists there and the operator caught it: **the only AIC address is ai@theaiconsultancy.ai, never invent another.** Sender corrected in code (`5c65014`), redeployed, second test sent, replacement draft `r-1711275914861988734` created, **sent by the operator 2026-09-11 12:37 BST (message `1a09042528333485`, thread `1a0904194e9e0cf4`)**, and the first draft deleted. Canonical copy in `docs/2026-09-11-enquiry-form-fix-client-email.md` and `.html`.

**Jag's reply (2026-09-11 11:46 UTC, message `1a0904a9fe2c8a6b`):** both test enquiries arrived; he asked for the WhatsApp number to change to 0208 220 4770. **Done:** `COMPANY_INFO.whatsapp` in `lib/utils.ts` is now `442082204770` (commit `572f415`), with `public/llms.txt`, `public/llms-full.txt`, the two agent skill files, CLAUDE.md and this file updated to match; verified live 12:49 BST. All 11 WhatsApp links flow from that single value, so nothing else needed touching. Reply sent by the operator 2026-09-11 12:49 BST (message `1a0904d717d0e4d0`; canonical copy `docs/2026-09-11-whatsapp-number-reply.md`). Nothing is outstanding with Jag.

**Housekeeping still open:** delete the two unused Resend keys ("J&L", a year old, and the first "J&L Website"); delete the disabled Zapier workflow `01a08fe2-2984-70e1-96a7-9282b5bfa1c2`; consider rotating the live "J&L Website" key, which passed through a chat transcript (sending-only, restricted to theaiconsultancy.ai, so low risk).

**Still outstanding from earlier sessions:** the Next.js 15.4.10 to 15.5.23 security upgrade (needs its own session).

### 2026-08-31: August end-of-month review, performance report drafted and SENT.

End-of-month GSC review run via the mcp-search-console MCP. All figures recomputed from daily rows, like-for-like 1 to 29 August against 1 to 29 July (GSC confirmed to 29 Aug; 30 Aug partial with 351 impressions, excluded).

**August performance.** 181 clicks (from 140, +29%), 39,950 impressions (from 27,505, +45%), blended position 24.6 (from 23.2), CTR 0.45% (from 0.51%). Fifth consecutive record month for impressions. July full month settled upward to 147 clicks / 29,922 impressions (last month's report said 144 / 28,672 to 30 July). Top pages: HMO guide 79 clicks / 8,834 imps / pos 8.4 (best month yet); FRA selling-flat 54 clicks / pos 4.7 (CTR 3.0%, best converter; "do I need a fire risk assessment to sell my flat" at 3.4); homepage 27 clicks; BS 5839 explainer clicks 4 to 8, impressions 555 to 2,574, blended position diluted to 28.7 by the new visibility.

**The four rewritten location pages: impressions responded, rankings have not yet.** Combined 7,362 to 11,802 impressions (+60%); positions still 26.7 to 34.1 (Barking 3,351 / 34.1, Hornchurch 3,569 / 27.3, Basildon 2,654 / 32.3, Greenwich 2,228 / 26.7); clicks near zero (Hornchurch 3). Recommendation given to the client: one more month before extending the treatment to Chelmsford (2,363 / 36.0) and Enfield (1,755 / 33.6).

**Key finding: the three newest posts are NOT INDEXED.** URL Inspection 2026-08-31: martyns-law-premises-requirements-2026 "Discovered - currently not indexed"; commercial-fire-alarm-cost-uk-2026 and fire-alarm-panel-fault-guide-by-make "URL is unknown to Google". All three return HTTP 200 and are in the live sitemap (111 URLs, GSC last downloaded it 2026-08-23, status "Has warnings", 1 warning, 0 errors). Crawl lag, not a site defect. September action: request indexing manually in the GSC UI (the API cannot) and add internal links from the HMO guide and other high-traffic pages.

**Client email.** Canonical copy written and reviewed BEFORE any draft, per the standing rule: `docs/2026-08-31-august-performance-report-client-email.md` and `.html` (AIC branded format, "Automated Website Performance Report" series structure). Review fixed three wordings before any draft existed (position range 26 to 35 not 27 to 34; "not yet reached" rather than "not yet crawled" for the two unknown URLs; FRA service page position stated as 42.5). Figures cross-checked against the raw pulls. September plan in the email: indexing push, FRA service page rebuild, directories (carried a third time, named candidly), location page watch, and the platform update described to the client as routine housekeeping (it is the Next.js 15.5.23 security upgrade, still the largest open internal item).

**Client email SENT 2026-08-31 08:43 UTC** by the operator, message `1a056fd332dcea8f`, thread `1a056facb3ee42ce`, to info@jandlsecurity.co.uk, subject "J&L Security Website: August 2026 Performance Report". The standing rule held again: canonical copy written and reviewed first, one draft created only after operator approval (the first create_draft attempt was blocked by the session's permission classifier; the operator returned and instructed "Create the draft", draft ID `r-143907601801069081`), operator sent. Drafts folder was confirmed empty beforehand, so no orphan draft remains.

### 2026-08-24: Jag's answers implemented and live. Gent corrected, headline applied, fault guide shipped.

Jag replied on **23 August 2026 at 20:07** to the fire alarm makes email. Everything he settled has been built, verified on production and reported to him. Full record: `docs/2026-08-24-gent-and-fault-guide-implementation.md`.

**Shipped ([PR #21](https://github.com/AiC007/jandl-security-site2cc/pull/21), squash-merged as `cbadbd9`).**

1. **Gent is service-only, in nine places.** The brief named seven. **There were nine**, and the two extra were found by grepping rather than working from the brief: the `about` equipment prose paragraph ("equipment we trust and have tested over thousands of installations" plus "we do not install cheap or unbranded equipment", over the same list) and the fire-alarms `metaOverrides` description. Every one was **split rather than weakened**, because the install claim is true and commercially valuable for the other eleven makes. The makes FAQ was retitled to "Which makes of fire alarm panel do you work with?", since the overclaim was in the question.
2. **The equipment H2 is now conditional.** `What We Install in {location}` was shared by all 50 matrix pages. Fire pages now read `Equipment and Makes in {location}`, driven by an `isFireService` flag returned on the content object. Verified in built HTML and on production: 42 keep the old heading, 8 fire pages carry the new one.
3. **Jag's approved BAFE headline is live**, verbatim: "BAFE-Certified Fire Alarm Installation and Servicing, plus Fire Risk Assessments". It is both the `<h1>` and the `<title>`.
4. **PR #8 is now fully reconciled.** Its last outstanding change, dropping the fire risk assessment delivery sentence from overview paragraph 1, was applied. Three others relanded in PR #20. Its heroTagline rename was superseded by the client's own wording. **Nothing from PR #8 remains outstanding.**
5. **The fault guide is live:** `/blog/fire-alarm-panel-fault-guide-by-make`, 2,561 words measured from the rendered body. Twelve H3 sections headed on the query pattern ("Kentec panel fault" and so on), plus generic fault intent. Inbound links from three sibling fire posts.

**The hard constraint held, and it is worth restating for anyone who extends the guide. No panel or model names, no fault codes, no reset sequences, no panel-specific diagnostics appear anywhere in it**, verified by word-boundary grep of the live page. Question 4 was never answered, so there were none to publish. The article states the policy openly rather than leaving an unexplained gap, and reframes the reader's role from fixing to reporting. **Do not add model detail to this post without Jag's confirmation, and if it is ever added, keep the "we will confirm on the phone" routing rather than publishing procedures.**

**Two traps respected in the guide.** Apollo is described as making detection devices rather than panels, which is correct. Hochiki is described **without the word "only"**, because Hochiki does make control panels. Manufacturer head offices, founding dates and product ranges were left out rather than asserted from memory.

**One self-caught defect worth recording.** The first draft of the C-TEC paragraph offered "C-Tec" and "CTEK" as aliases, which would have reintroduced the exact misspellings PR #19 spent a session purging and produced a false positive for any future audit of that cleanup. Cut. **Lesson: a helpful-looking alias line can undo a completed cleanup, so check new copy against past corrections, not just against the facts.**

**Assumptions still outstanding with the client.**
- **Panel and model names (question 4) remain unanswered.** Asked again in this round's email. This is the one input that would materially improve the fault guide.
- The three-way equipment grouping is confirmed by Jag, so it is no longer an assumption.
- "CTEK" read as C-TEC is now effectively settled by Jag using the site copy without objection across two rounds, but he has never confirmed it in writing.

**Client email: SENT 2026-08-24 08:53 UTC**, message `1a032f91ad2b9c64`, in thread `1a010c0d1be48d99` as a reply to Jag's answers. Operator sent it; the agent only drafted.

The standing rule worked exactly as designed and is worth keeping as the template. Canonical copy was written to `docs/2026-08-24-gent-and-fault-guide-client-email.md` and `.html` **before any draft existed**, reconciled word for word between the two, every claim checked against the code and against live production, and reviewed. **Review caught two real defects, both fixed while the copy was still a file and freely editable:** a "five of the eight" count that was not strictly true (the handoff prompt's five included Greenwich monitoring, which is not servicing, maintenance or fault finding), and "the title Google shows in the search result", which over-claimed because Google rewrites titles at its own discretion. Only then was the draft created, **once**: `r-4613757720223942802`. Drafts folder confirmed empty after sending, so **no orphan or duplicate draft was left behind**. Two rounds running, the review pass has caught a real defect that would have reached the client. Do not shortcut it.

**Newly recorded site defect.** The `getServiceType()` fall-through affects **four** pages, not one. Alongside the known `/bs5839-compliance/docklands`, these are `smoke-heat-detectors-south-woodford`, `domestic-smoke-alarm-install-basildon` and `interlinked-detectors-chelmsford`: all fire-domain subjects served Pyronix burglar alarm equipment. Left alone deliberately, because `getServiceType()` was not needed for the H2 work and touching it would have been silent scope expansion. A one-line fix that changes what four live pages say, so it wants its own checkpoint.

**Also newly recorded.** `public/llms.txt` and `public/llms-full.txt` list **10 of 19** blog posts; the new post was added, the nine older gaps were not closed. And blog FAQs are **schema-only**: `app/blog/[slug]/page.tsx` emits `FAQPage` markup but never renders the questions, which is against Google's structured data guidance. Pre-existing across all 19 posts, so a template change.

**Session closed 2026-08-24.** Everything in this round is shipped, live, reported and sent. `main` at `8ac5a09`, no open PRs, no stale branches, working tree clean. **Next session picks up from the four flagged items**, in rough priority order: (1) the Next.js 15.5.23 security upgrade, still the largest open item and needing its own session; (2) the `getServiceType()` fall-through, now known to affect **four** live pages; (3) `llms.txt` / `llms-full.txt` listing 10 of 19 posts; (4) blog FAQs emitting `FAQPage` schema without rendering the questions. **The one thing waiting on the client is Jag's answer on panel and model names (question 4).** Until that arrives, do not add model detail to the fault guide.

---

### 2026-08-17: Fire alarm makes and terminology (client request of 17 August)

**Trigger.** Jag emailed asking that the site name the fire alarm makes J&L supports, because customers report faults by make and model. Ten makes plus three terms (conventional, addressable, bi-wire). Wendy replied the same day agreeing, reading "CTEK" as C-TEC. Full record: `docs/2026-08-17-fire-alarm-makes-implementation.md`.

**The finding that changed the job: the site was already carrying two of these makes, spelled wrong, in three spellings.** `C-Tech` and `C-Tek` both meant **C-TEC**; `Kentech` meant **Kentec**; `Smartcell` should be **SmartCell**. Jag's own email spells it "Kentec", which settles it. None of the wrong spellings matched anything a customer would type. The `C-Tek` variant was missed by the first sweep and caught only by the adversarial review. **Lesson: when correcting a brand name, grep phonetically and case-insensitively for the brand, not for the one wrong spelling you already know about.**

**GSC evidence for why this matters.** Top 500 queries, 19 May to 17 Aug: 498 parsed, 354 contain "alarm", 36 contain "fire alarm", **zero** contain any manufacturer name, "panel", "fault", "addressable", "conventional" or "bi-wire". Top 500 by clicks, so not proof of zero, but proof that none is material today.

**Shipped (PR [#19](https://github.com/AiC007/jandl-security-site2cc/pull/19)).** Corrected all brand spellings repo-wide; added Gent, Hochiki and Apollo; grouped the list three ways (control panels / wireless and hybrid / detection devices) because Apollo does not make panels; added bi-wire throughout; extended the fire-alarms `metaOverrides` keywords from 12 to 26 and cut the meta description from 275 to 151 characters; new "which makes do you install and service" FAQ; rewrote the stale `llms-full.txt` Supplier Partners fire row; updated `llms.txt` and `humans.txt`; renamed the about page brand section to "Makes and Systems We Support" so the framing is accurate for product ranges (SmartCell, EDA Zerio Plus) as well as manufacturers.

**Assumptions now live on production, all unconfirmed by the client.** "CTEK" read as C-TEC. Fike and Zeta retained despite not being on Jag's list. "Support" used as the umbrella verb rather than "install", because Gent is a closed-protocol approved-installer range and an unqualified install claim would overclaim. The three-way equipment grouping is our trade reading, not Jag's. **No panel or model names published**, deliberately: do not add Syncro, Taktis, XFP, ZFP, MxPro, FireCell, Elan, Excel, XP95, Discovery or ESP without his confirmation.

**Flagged, not actioned.** The fire alarms hero tagline reads "BAFE-Certified Fire Alarm Installation, Servicing & Risk Assessments", which on a natural reading extends BAFE to risk assessments. J&L is BAFE certified for fire alarm installation and maintenance only. Pre-existing, and an accreditation claim, so left for an operator decision. Also ten pre-existing em dashes remain in `app/services/[service]/page.tsx`.

**Held.** Phase 3, a fire alarm fault guide organised by make, is the page that would actually capture "Kentec panel fault". Deferred to a second round pending Jag's answers.

**Shipped and verified live.** PR #19 squash-merged to main as `eb3db12` and deployed. Production checked directly: `/services/fire-alarms`, `/about` and `/llms.txt` return zero `C-Tech`, `C-Tek` and `Kentech`, and all carry C-TEC, Gent, Hochiki and Apollo. Client email placed in Gmail drafts, ID `r4367634541881298916`, one draft only. **Subsequently sent by the operator on 2026-08-17 at 17:25 UTC** (message `1a010c175e92d926`); Jag replied to it on 23 August. Corrected here on 2026-08-24, because the entry previously read "not sent", which was true when written and misleading afterwards.

**The email review earned its keep, and the lesson is about self-report.** The first draft told Jag we had used "support" rather than "install" so as not to overclaim on Gent. The site said "install, service and take over" across the whole make list in seven places, including an H2 reading "What We Install in {location}" over the make list on five pages whose subject is maintenance. The email would have reassured the client about an overclaim we had in fact published, to the one reader qualified to catch it. **When an email describes a decision recorded in the implementation notes, verify the code carries that decision through, not just that the notes state it.** Also caught: Hochiki does make control panels (L@titude), so the Apollo "detectors not panels" rationale must not be extended to it; and "the list you sent on Monday" described an email that had arrived three hours earlier the same Monday.

**Two site issues found and deliberately not fixed this round.**
1. `/bs5839-compliance/docklands` routes through `getServiceType()` on `s.includes('fire')`, falls through to the burglar default, and shows Pyronix PIR equipment under a BS 5839-1 heading. BS 5839-1 is the fire alarm standard. Small routing fix; the `isFireService` flag already exists in that file. Note the shared H2 "What We Install in {location}" must be made conditional if changed, or burglar, CCTV, access and lighting pages get wrongly relabelled.
2. **[PR #8](https://github.com/AiC007/jandl-security-site2cc/pull/8) from May 2026 was never merged.** Commit `b05fafe` is not an ancestor of main. Vercel built the preview and it was abandoned. **Relanded the same evening as [PR #20](https://github.com/AiC007/jandl-security-site2cc/pull/20), merged as `00da5e7`.** See below.

### 2026-08-17 (later): PR #8 relanded, and a PR backlog cleared

**PR #8 could not be cherry-picked cleanly**, because it conflicts with the makes work that landed hours earlier in #19. Three of its five changes were relanded by hand in [PR #20](https://github.com/AiC007/jandl-security-site2cc/pull/20) (`00da5e7`) and verified live: the `fire risk assessments` keyword removed from the fire-alarms `metaOverrides`, the fire-alarms FRA FAQ cut to a one-line pointer, and the FRA comparator block (presence-guarded `comparator` field, confirmed rendering on `/services/fire-risk-assessments` only and absent from the other five service pages).

**Two of PR #8's changes were deliberately NOT relanded**, and this is the thing the next session must not undo by accident. PR #8 renamed the fire-alarms `heroTagline` from "BAFE-Certified Fire Alarm Installation, Servicing & Risk Assessments" to "... Servicing & Maintenance", and dropped the FRA delivery sentence from the overview. **Question 5 of the client email drafted this evening asks Jag about that exact headline and proposes different wording** ("BAFE-Certified Fire Alarm Installation and Servicing, plus Fire Risk Assessments"). Changing the headline before he replies would make the email wrong on arrival. **Apply both once he answers, and reconcile PR #8's wording with what the email offered.**

**PR backlog found and cleared.** Six PRs were open at session start, not one. #15, #16 and #17 were the July content PRs whose commits are all ancestors of main via #18, so their content shipped and only the PR records were stale. #11 was docs-only and its `memory.md` changes had been overtaken, but it carried two records worth keeping, which were salvaged onto main: `docs/2026-06-22-agent-readiness-client-email.md` and the live re-scan result in `docs/agent-readiness-2026-06-22.md` (Level 1 at 21/100 to Level 5). #1 was a Vercel security PR bumping Next from 15.4.6 to 15.4.8; main is already on 15.4.10, so it was superseded. **Audit open PRs at the start of every session: content can be merged while the PR record stays open, and a whole PR can be abandoned after its preview builds.**

### SECURITY ACTION: Next.js upgrade. RESOLVED AND DEPLOYED 2026-09-28

**Status 2026-09-28:** shipped in `005fb37` ([PR #24](https://github.com/AiC007/jandl-security-site2cc/pull/24)), live on production (`dpl_CeW7hv2U7513X36YREBsknxvTzBV`): `next` 15.5.26, `sharp` 0.35.5, `nanoid` 3.3.19, and an npm override moving Next's pinned `postcss` to 8.5.23. `npm audit --omit=dev` reports 0 vulnerabilities. Record: `docs/2026-09-28-maintenance-round-implementation.md`. The text below is the original 2026-08-17 entry, kept for history; its middleware sentence has been corrected.

**This was the largest open item on the project and it is not a content task.** `npm audit --omit=dev` against main on 2026-08-17 reports four vulnerable packages at high severity: `next`, `postcss` (Next's bundled copy), `sharp` (below 0.35.0, inheriting libvips CVE-2026-33327, CVE-2026-33328, CVE-2026-35590, CVE-2026-35591) and `nanoid`. **Every one of them resolves at `next@15.5.23`.** The site is on 15.4.10.

The advisory list against `next` at 15.4.10 runs to roughly 25 entries. The ones that actually touch this codebase, which has `middleware.ts` and four API routes (`/api/quote`, `/api/mcp`, `/api/markdown`, `/api/wellknown/api-catalog`):
- Middleware / proxy bypass in App Router via segment-prefetch routes (high, plus an incomplete-fix follow-up)
- Middleware / proxy bypass through dynamic route parameter injection (high)
- Server-side request forgery in rewrites via attacker-controlled destination hostname (high)
- SSRF in Server Actions on custom servers (high)
- Several DoS paths in Server Components and the Image Optimization API

**Mitigating context, which lowers urgency without removing it:** this is a public marketing site with no authentication, no user accounts, no payment handling and no PII beyond the quote form. Most of the bypass advisories are severe on apps with protected routes, which this is not.

**Do not tack this onto a content release.** 15.4.10 to 15.5.23 is a minor bump outside the stated range and needs its own session: upgrade, full build, then re-verify `middleware.ts`, the four API routes, and the agent-readiness surfaces.

**Correction (2026-09-28): `middleware.ts` does not handle any redirects.** It does markdown content negotiation only: a `GET` with `Accept: text/markdown` (and not `text/html`) is rewritten to `/api/markdown`, and browsers are untouched. The apex/www canonical redirect and the jandlalarms.co.uk redirects are Vercel domain settings, so a framework upgrade cannot affect them. The earlier wording of this entry said both redirects ran through `middleware.ts`; that was wrong.

**[PR #1](https://github.com/AiC007/jandl-security-site2cc/pull/1) was closed as superseded, not resolved.** It proposed 15.4.6 to 15.4.8; main was already past it at 15.4.10, so merging would have been a downgrade.

### 2026-07-31: July end-of-month report and delivery of the deferred July content programme

**The July gap, and the process lesson.** The June report promised a July programme (location rewrites, Martyn's Law, commercial cost guides, directories). None of it was done. This session opened by drafting a July client report that said so plainly; the operator then chose to build the content first rather than send that report, and the drafts were deleted. Two standalone prompts were written and run in separate sessions: `docs/2026-07-31-july-content-claude-code-prompt.md` (Claude Code, Opus 5 xhigh) and `docs/2026-07-31-july-images-codex-prompt.md` (Codex, GPT-5.6). Both delivered. **Verify repo state before believing work is complete:** twice this session, work reported as finished was not (the content session had produced only a diagnosis and was awaiting a go-ahead). `git log --all --since` plus a live-versus-repo diff settles it in seconds.

**GSC July performance.** 1 to 30 July against 1 to 30 June, like-for-like: **144 clicks (from 94, +53%), 28,672 impressions (from 13,939, +106%)**, CTR 0.50% (from 0.67%), blended position 23.2 (from 21.7). Four-month arc: ~900/10 April, ~3,700/29 May, 13,939/94 June, 28,672/144 July. Position eased for the same reason as May and June: location pages tripled visibility while still ranking at 18 to 34, dragging the blend. Top pages: HMO guide 62 clicks / 7,216 impressions / pos 8.8; FRA selling-a-flat 37 clicks / pos 5.1; homepage 25 clicks; BS 5839 explainer pos 11.1 (from 35.4); insurance-approved burglar alarms pos 9.8 (from 56). **Note June figures settled upward from the ~10,800/87 reported last month to 13,939/94; and 30 July impressions settled from 785 to 1,167 between two pulls hours apart. Always recompute, never quote a prior document.**

**Content shipped (PR [#18](https://github.com/AiC007/jandl-security-site2cc/pull/18), merged to main as `17e61d4`).** Seven commits across four stacked branches:
1. Location depth for Barking, Hornchurch, Basildon, Greenwich. New `locationExtended` fields (`propertyStock`, `neighbourhoods`, `commercial`, `securityContext`, `localFaqs`) are **optional and presence-guarded**, so the other 24 towns render unchanged. Unique-to-template ratio was measured at 8 to 12% before the work.
2. Per-town `generateMetadata` differentiation. The strongest finding of the session: Hornchurch ranked 3.7 for "fire detection system ardleigh green" on 90 impressions with **zero clicks**, because the result was titled "Security Systems Hornchurch". Titles now carry area and postcode.
3. Martyn's Law guide (`martyns-law-premises-requirements-2026`).
4. Commercial fire alarm cost guide (`commercial-fire-alarm-cost-uk-2026`), reusing the client-confirmed £180 + VAT servicing figure; no new price claims.
5. BS 5839 cannibalisation fix: the HMO post was outranking the dedicated explainer for bare standard terms at positions 20 to 45, and the explainer linked to the HMO post five times while the HMO post linked out to nothing.
6. Five Codex images wired into the two new posts and the three June FRA guides that had shipped without them.
7. Em dashes removed from the location template.

**Accuracy fixes (were live defects, not new work).** `lib/blog.ts:21` meta description said "an NSI-approved installer", which on J&L's own site reads as a claim about J&L, who are SSAIB: changed to "inspectorate-approved". The BS 5839 explainer listed "Fire risk assessments for commercial premises and HMOs" as a plain bullet under a BAFE-certified framing, blurring the BAFE line: now carries the assessor AIFSM/TMIFPO/NEBOSH wording. Also corrected inaccurate `wordCount` on 13 posts.

**Martyn's Law: June's report was wrong and the July report corrects it.** June told the client "Spring 2027 deadline" and "capacity over 200". In fact **no commencement date has been announced** for the duties on premises (commitment is to at least 24 months from Royal Assent, 3 April 2025; statutory guidance published April 2026, updated May 2026; some provisions commenced including SIA as regulator). It is also a **two-tier regime: standard 200 to 799 (procedures), enhanced 800+ (physical measures)**, so only the enhanced tier makes J&L's kit directly relevant. Do not repeat "Spring 2027" as fact.

**Production verification.** Build green (18 blog routes, 29 location routes, no TS errors). Post-deploy: sitemap 108 to 110 URLs, both new posts HTTP 200, four rewritten location pages HTTP 200 with differentiated titles confirmed live, images serving. Canary Wharf has no `locationExtended` entry: pre-existing on main, renders fine via the guards.

**Client comms.** July 2026 Performance Report placed in Gmail drafts (`ai@theaiconsultancy.ai`) to info@jandlsecurity.co.uk, draft ID `r-1448885905194251875`, not sent; operator scheduling. Repo copy: `docs/2026-07-31-july-performance-report-client-email.md`. The email states plainly that the content went live on 31 July and so is not reflected in the July figures.

**Next actions.** August: measure the four rewritten location pages (were ~7,500 impressions at positions 18 to 34) and decide whether to extend the treatment to Chelmsford and Enfield; `/services/fire-risk-assessments` (440 impressions, position 47) needs the same treatment as the guides; **trade and certification directories still outstanding from the July plan** (Checkatrade, Trustpilot, SSAIB, BAFE listings, all off-repo); keep lifting the BS 5839 explainer now the competing pages are separated.

### 2026-06-27: June end-of-month GSC report and FRA cluster completion

**GSC June performance (sc-domain:jandlsecurity.co.uk).** ~10,800 impressions and 87 clicks for June (to 26 June), up from ~3,700 / 29 in May and ~900 / 10 in April: roughly tripling month on month for a third month. Blended average position improved from ~24 (May) to ~21. Mobile CTR (~1.3%) about double desktop. Top pages: HMO fire alarm guide (37 clicks, ~4,700 impressions, position 9), homepage (20 clicks), FRA selling-a-flat guide (16 clicks, position 6), BS 5839 explainer (~1,300 impressions, climbing). Branded ("j&l alarms") healthy at position ~2. Location matrix now indexing (Basildon, Barking, Stratford, Hornchurch, Greenwich showing hundreds of impressions at weak positions). Figures pulled via the mcp-search-console MCP.

**Content shipped (PR [#12](https://github.com/AiC007/jandl-security-site2cc/pull/12)).** Completed the research-backed FRA cluster by adding three posts to `lib/blog.ts`: ews1-form-vs-fire-risk-assessment, fire-risk-assessment-cost-essex-2026 (quote-after-survey, no published prices per Jag's decision), and fire-safety-regulations-blocks-of-flats-2026 (cites the Residential Evacuation Plans Regulations 2025, in force 6 April 2026). All use the client-approved accreditation wording (assessor AIFSM/TMIFPO/NEBOSH; J&L BAFE for fire alarm installation and maintenance only). Wired inbound internal links so each new post has at least two links from sibling FRA posts. Build verified 120/120; live and HTTP 200 on production.

**Client comms.** June 2026 Performance Report drafted in Wendy house style and placed in Gmail drafts (ai@theaiconsultancy.ai) to info@jandlsecurity.co.uk, not sent. Repo copy: `docs/2026-06-27-june-performance-report-client-email.md`.

**Earlier in June.** AI agent-readiness surfaces added 2026-06-22 (PR #9/#10), reported to the client separately; see `docs/agent-readiness-2026-06-22.md`.

**Next actions.** July: rewrite the now-indexed high-impression location pages (Basildon, Barking, Stratford, Hornchurch, Greenwich); strengthen the BS 5839 explainer (position ~38) and the HMO guide; first Martyn's Law article; commercial cost guides; trade and certification directories (Checkatrade, Trustpilot, SSAIB, BAFE). Send the June report email once the new content is confirmed live.

### 2026-05-06: Client amendments from Jag's email of 5 May 2026

**Scope.** Five-phase content and SEO amendments delivered end-to-end: feature branch, PR, Vercel preview verification, operator approval, squash-merge to main, production deployment, live verification, deliverables.

**Phases shipped.**
1. Burglar alarm cost article rebuilt around confirmed J&L 2026 pricing (Pyronix Enforcer V11 from £485 + VAT, full accessory pricing, app/monitoring/maintenance starting prices, two-table summary, two new FAQs).
2. 14 new London location pages (Islington, Hackney, Clapton, Dalston, Camden, Southwark, Woolwich, Westminster, Hammersmith, Battersea, Fulham, Streatham, Finchley, Barnet) plus light Greenwich enrichment. Total location pages: 29 (was 15).
3. Fire alarm keyword set integrated across services page, homepage card, about page accreditations block, every location FAQ block, main FAQs page, and metadata.
4. New BS 5839-1 and BS 5839-6 explainer article (~2,150 words, 5 FAQs, JSON-LD complete).
5. /llms.txt and /llms-full.txt updates: regional London groupings, BAFE-certified phrasing, J&L confirmed pricing, BS 5839 article entry, plus per-location summaries for the 14 new boroughs in /llms-full.txt.

**One verification follow-up.** `app/sitemap.ts` had the location list hardcoded. Fixed to source from `lib/data.ts`. Sitemap URL count rose from 86 to 100.

**Decisions worth remembering.**
- FAQ architecture: kept inline in `app/faqs/page.tsx`. Reason: the page uses a richer category-with-icon structure (Lucide React component icons keyed per category) that does not fit the simple `{id, question, answer, category}` shape exported (and currently unused) from `lib/data.ts`. Migrating would either drop the icons or require an extra grouping layer for marginal benefit. The unused `faqs` export in `lib/data.ts` is left in place; cleanup is out of scope.
- About page BAFE rendering: kept the `name: 'BAFE'` badge label short (the rendering uses it inside a small h-16 logo placeholder that breaks visually if the long phrase is forced into it). Updated the `description` field to lead with "BAFE-certified fire alarm maintainer (SP203-1 scheme). Independent third-party certification covering... BS 5839-1 commercial and BS 5839-6 domestic and HMO fire alarm systems." Same SEO/communication outcome, no layout breakage.
- Per-location summaries in /llms-full.txt: the file did not previously have per-location summaries. Added a new "London Location Summaries (14 new boroughs added May 2026)" section anyway because the pack provided a format and richer LLM context for the new boroughs is the spirit of the request.

**Pre-existing items intentionally left alone (per pack guidance):**
- ESLint `CheckCircle` unused import warning on `app/about/page.tsx:3:32`.
- Five em dashes in `app/locations/[location]/page.tsx` including one inside the `locationFaqs` template ("J&L Security is based in Brentwood, Essex —"). Pack explicitly said not to refactor existing copy.

**Production verification (post-merge live on https://jandlsecurity.co.uk):** all 24 spot-checked URLs return HTTP 200; new content present on all expected pages; sitemap shows 100 URLs with all 14 new locations and the BS 5839 article; both phone numbers visible everywhere expected; JSON-LD types (LocalBusiness/ProfessionalService, FAQPage, BreadcrumbList for locations; BlogPosting + FAQPage + BreadcrumbList for the new article) all parse and emit cleanly.

**Merge:** PR [#2](https://github.com/AiC007/jandl-security-site2cc/pull/2) squash-merged to main as commit `0d6ae32d74cabb7a87992cdbb1796ef52b8bc799` after explicit operator approval.

**Deliverables saved to /docs:**
- `2026-05-06-implementation-summary.md`: full internal record (this work).
- `2026-05-06-jag-confirmation-email.md`: draft confirmation email to Jag, NOT sent. Operator sends from Wendy AI / The AI Consultancy.

**Next actions for whoever opens the next session.**
1. Send the Jag confirmation email (operator action).
2. Lighthouse SEO audit on `https://jandlsecurity.co.uk/locations/islington`: DONE 2026-05-06, 100/100 mobile profile, no remediation required. See `/docs/2026-05-06-lighthouse-islington.md`.
3. When ready: do the deferred `serviceLocationMatrix` extension for high-intent service-location combos for the 14 new London boroughs (e.g. burglar-alarm-installation-islington, cctv-installation-hammersmith, fire-alarm-installation-barnet).
4. Watch GSC at the 4-week post-amendment review (2026-06-06) for impressions on new locations and the BS 5839 article.
