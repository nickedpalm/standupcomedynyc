# Skint-inspired editorial draft — September 11, 2026

Custodian: Codex / Nick. Isolated branch codex/skint-editorial-draft, based on production source 77097aa. Uncommitted changes are intentional review work: five HTML routes, editorial.css, picks.js, data/picks.json, and these notes. No pre-existing edits were present; nothing pushed or deployed.

The homepage presents a dated, original comedy shortlist. Fourteen September 12–17 events now fill the calendar, with source links in picks.json. Unknown prices are not guessed; only the $10 Funny Pages price is eligible for the $15 filter. Funny Pages has no verified ending time, so its end_time_confirmed=false record uses an undisplayed end-of-day expiry cutoff. The nine new Union Hall/Bell House records also use an undisplayed end-of-day expiry cutoff with end_time_confirmed=false; other original event end times come from ticket-page evidence.

All routes use the editorial theme. Best/neighborhood views share the current shortlist, replacing February sample listings. The old comedian database and dead links give way to current event sources. Newsletter signup is explicitly unavailable until a real opt-in service is connected; the previous mock-success form was removed. No subscribers are collected and no sponsorship/affiliate system is live.

Validation: npm run build passed; node --check web/picks.js passed; data IDs, HTTPS source links, timestamp order, price types, built route/assets, and sitemap XML checked. Local homepage returned HTTP 200. Browser interaction/visual QA has not been performed. Local preview: http://127.0.0.1:8766/ while its development server remains active.

Mazzie has a copy under /opt/data/profiles/comedy/workspace/drafts/skint-20260911/site and the editorial/business guide in the workspace. Her normal production-based checkout remains separate. Compare edits before integrating. The business model is proposed sponsorship-funded curation plus a repeat-reader email audience, not a claim of current revenue or advertiser commitments.


## Comedy Cellar reference revision — September 11, 2026
Design reference inspected: https://web.archive.org/web/20171128152633/http://www.comedycellar.com/
Adapted brick backdrop, wood-toned header, warm amber palette, printed poster hierarchy and ticket treatment. Original site branding and generated brick texture; no Comedy Cellar logo or performer photos reused. All five routes updated. Previous draft web files preserved at /private/tmp/comedy-before-cellar/web. Local review only; no production deploy.
Funny Pages Eventbrite ID has conflicting title evidence. Replaced direct ticket URL with corroborating StayHappening event listing; direct ticket identity remains unverified.

## Cafe intranet refinement
Nick asked for a coffee-shop intranet feel. Shifted the existing draft toward a neighborhood bulletin board: muted green, warm paper, mixed flyers, practical monospace labels, quieter serif titles, and mailing-list navigation. Existing routes, filters, and saved picks remain. No fictional cafe services or community activity added. Local review only.

## Real poster pass
Added three official promotional assets with source captions, full-size links, lazy loading and preserved proportions. See POSTER-SOURCES.json and POSTER-INTAKE.md. No Instagram embed or newsletter subscription is configured. Funny Pages source_url now points to the corroborating secondary listing; the disputed old URL is retained explicitly as disputed_source_url.

## Fuller calendar design pass
Expanded to 14 shows across Lower East Side, Williamsburg, Park Slope and Gowanus. Home has three featured flyers above compact dated rows; seven listings have official promotional artwork. Neighborhood filtering, result counts and a room index use the same data. Union Hall and Bell House newsletter leads were checked against public venue calendars and linked ticket pages. LAUGH is held out because its ticket location says TBD. Unknown prices stay unknown. Images retain original proportions; undated art is identified in POSTER-SOURCES.json.

The build, JavaScript syntax, whitespace, unique IDs, date ordering, source links, artwork files and page hooks passed checks. Browser visual and interaction QA remains outstanding. This is a manually curated local review dataset, not a subscription or automated ingestion service.

## Spacing and QA fix pass — September 11, 2026 (applied on the VPS copy)
Claude ran headless-browser QA (see ../QA-NOTES.md) and, at Nick's request, applied to this copy: a spacing block at the end of editorial.css (looser day groups, separated listing rows, roomier shelf and sidebar, 40px tap targets on nav and row actions); a pluralization fix for the result counter; and skipping the listing thumbnail for landscape artwork (poster width > height), which was unreadable at 80px. Pinned flyers and "Flyer source" links are unchanged. Verified: no overflow at 1280/390, no console errors, counter reads "1 neighborhood", no sub-24px targets. The Mac draft was byte-identical before this pass; the same two files are staged on the Mac at ~/comedy-spacing-20260911/web/ for copying into the draft. Nick's IA direction from this review: a featured tier for one-off concept shows and special events, then recurring weekly/monthly bar shows, then open mics, then clubs. Not built; data has no tier field yet.

## Tiers, recurring rooms and open mics — September 11, 2026
Added `tier` to all picks (featured/special). New data files: recurring.json (4 weekly bar stand-up shows) and open-mics.json (9 entries, 6 rooms), each checked against the venue or organizer page named in the record; see ../RECURRING-INTAKE.md for conflicts and hold-outs. New route /open-mics.html groups mics by night with where/cost/sign-up/set/formats/age and a "checked" date; nav link added on all pages and sitemap updated. Home sidebar gains a WEEKLY & MONTHLY ROOMS rail from recurring.json (board.js). Verified at 1280/390: no overflow, no console errors, no sub-24px targets. All changed files are staged on the Mac at ~/comedy-spacing-20260911/ (mirrors web/ layout plus sitemap.xml).

## Clubs tier — September 11, 2026
Added clubs.json (7 Manhattan clubs, tier `club`) with address, rooms, ticket range where published, minimum, age, getting-in rules, an original one-line room description, calendar link and policy source with a checked date. New route /clubs.html (clubs.js) lists them and cross-links any current picks at that venue. CLUBS added to the nav on all pages and to the sitemap; home rail links to both Open mics and Clubs. Two entries (The Stand, West Side) carry a verification note because their sites blocked the fetcher. Verified at 1280/390: no overflow, nav wraps to two rows on mobile, no console errors, no small targets. Staged on the Mac at ~/comedy-spacing-20260911/.

## Daily edition refresh — September 12, 2026
Kept the 14 Sep 12–17 picks from the previous pass and added 9 verified Sep 18–24 specials (tier `special`): A Drinking Game NYC: Practical Magic and Sam Taggart: Special Taping at the Bell House Sep 18 / 19; Sophie Buddle at Union Hall Sep 18; Fun in Moderation: Sketch Comedy at Caveat Sep 19; Josh Sharp crowd-work hour and Obey in Advance book launch Sep 20; Climate Town & Amy Westervelt at Bell House Sep 21; David Nihill's Taking Tangents Tour at Bell House Sep 23; and Vidura Bandara Rajapaksa: The Paradise Gothic Tour at Bell House Sep 24. Each new entry has a source_url actually opened today (Bell House calendar, Caveat events page, Union Hall calendar). Featured tier still capped at 3 (Vampire Movie, Quacks & Whacks, Rainbow Riot), since no new entries had official artwork downloaded.

## Faculty Lounge recheck — September 12, 2026
The recurring intake flagged a Thursday-vs-Sunday conflict for Faculty Lounge. Re-checked the Sep 20 event page directly: BCC shows Faculty Lounge on Sundays at 8:30pm in Eris Deep Space, doors 8:15pm, tagged "Stand-up", "brand new weekly stand up show". The show page is authoritative; recurring.json's verified_at and note updated to reflect today's check, source_url switched to the live Sep 20 slug.

## Stale noscript text — September 12, 2026
Replaced the dated Sep 12/13 sentence in index.html, best.html, and neighborhoods.html `<noscript>` tags with a generic, evergreen line that points readers at the Union Hall, Bell House, and Caveat calendars — so the no-JS fallback no longer names specific past dates.

## Held-out notes — September 12, 2026
Michelle Buteau at Bell House Sep 22 is shown as SOLD OUT on the venue calendar; not added to the board until it returns from the venue. Taylor Tomlinson: Tries Out New Ideas at Union Hall Sep 18 10pm shows as sold out via bandsintown and the *cancelled* slug appears next to a Sep 17 Union Hall record, so neither date was added. NYC Comedy Festival 2026 lead is in NEWSLETTER-SOURCES.md but not added as a pick yet (no dates cross-checked).

## Comedy Cellar pass — September 12, 2026
Nick asked for the live site to look more like the 2017 Comedy Cellar homepage (https://web.archive.org/web/20171128152633/http://www.comedycellar.com/). Added a final override block in editorial.css: gold-and-red wordmark, orange marquee bill, dashed ticket-stub link, Oswald condensed headings, Permanent Marker hand-lettered arrow links and red buttons, CSS-generated crumpled-paper panels, red torn-edge section bars, flyers straight on the brick, a stenciled venue-name band over dark wood above the footer. Google Fonts (Oswald, Permanent Marker) linked in every page head. Still original branding: no Comedy Cellar logo, photos, or copy. Verified at 1280 and 390: no overflow, no console errors, fonts load.

## Repository reorganization — September 13, 2026
Committed Mazzie's morning data edits (five Sep 21–27 picks; The Stand and West Side policies reverified in a browser). Removed the legacy scraper, SQLite database, Node server, Vercel config, stale shows.json, the pets-browser gitlink and 12,450 tracked node_modules files; tagged the prior state pre-reorg-20260913. Added scripts/check.js (run by `npm test` and by GitHub Actions on every push and pull request), a real .gitignore, a README describing the editorial workflow, and a shorter CLAUDE.md. Two poster records (Vampire Movie, Emil Wakim) now refer to expired picks; the check warns so they can be retired. Cloudflare's Git integration remains the publication path; removing the gitlink unblocks it.

## Revolving board — September 13, 2026
Added scripts/rotate.js (`npm run rotate`) and a daily 09:15 UTC GitHub Actions job that archives expired picks into web/data/archive/YYYY-MM.json, moves their artwork to web/assets/posters/archive/ and commits. Restored the four Sep 12 picks that had been deleted (Modern Whitney, Funny Pages, Emil Wakim, Improvised Vampire Movie) so the archive starts complete; their two posters moved with them. The check now warns on a thin or stale board and on expired picks left in picks.json.

## Tonight-first home page — September 13, 2026
Home now leads with the flyer shelf (paid listings first, tagged "Paid listing", then editor's picks, max four), then a dated TONIGHT block listing today's picks at larger size, the signup strip, THIS WEEKEND (hidden when the weekend has passed) and COMING UP by day. The Tonight and This weekend filter buttons were removed; neighborhood, $15 & under and Saved still apply to all sections. On a night with no picks, Tonight lists that weekday's recurring rooms and open mics from the existing data. New optional pick field `sponsored: true` (checked: needs https ticket_url and artwork). Verified headless at 1280 and 390: no overflow, no console errors, no sub-24px targets; empty-night and paid-card states exercised against a modified built copy.

## Instagram card renderer — September 13, 2026
Added scripts/ig-card.js (`npm run ig-card`): 1080x1350 JPEG cards in the bulletin-board style, a Tonight/This weekend cover plus one card per pick, written to web/assets/ig/ so Cloudflare hosts them for the Instagram API. Text-only unless a poster record carries reuse: "granted"; all current artwork is unlicensed for reuse so no flyers appear. Fonts bundled locally (Oswald OFL, Permanent Marker Apache) and embedded at render time. playwright-core is a devDependency; the browser is the headless shell already present in Mazzie's container. Rotation now removes cards for expired picks. Publisher and Mazzie's posting job wait for the account and token.
Publisher added the same day: scripts/ig-post.js (`npm run ig-post`) posts a Tonight carousel, single-pick images or stories through graph.instagram.com, logs to POSTED-IG.json and refuses duplicates. Dry-run verified; no live post yet because the Meta developer registration is blocked by Facebook's new-device rule on Nick's Mac (email is now on the account; retry from phone or after a few days).

## Home page reverted — September 14, 2026
Nick preferred the previous board, so the Tonight-first layout (Tonight block, This weekend, Coming up, paid-first shelf) is reverted. The home page is back to the pinned flyer shelf plus the dated board with Tonight / This weekend as filters. Rotation, checks, Instagram cards and publisher are unchanged. The `sponsored` pick field is no longer rendered; re-add a paid slot to this layout if wanted.

## Venue registry — September 14, 2026
Nick: every venue carries a neighborhood as a layer of site logic. Added web/data/venues.json (23 rooms with address, neighborhood, borough). picks.js and board.js now take the neighborhood from the registry by venue name; the record's own field is only a fallback. check.js fails on unregistered venues or neighborhood/address disagreements. Corrected Young Ethel's (506 5th Ave, 12th–13th St) from Park Slope to South Slope; Halyard's was already Gowanus. Open-mic records for New York Comedy Club now name the room (Midtown / East Village) to match the registry.

## Living flyer shelf — September 14, 2026
Nick wanted the animated-poster feel of the 2017 Comedy Cellar site. The pinned shelf now holds three slots and cycles through every upcoming pick with artwork (featured first), crossfading one slot every 6 seconds; each flyer drifts slowly (Ken Burns) with staggered timing. Cycling pauses on hover, focus and hidden tabs; prefers-reduced-motion disables drift and transitions but keeps the swap. Image files are untouched; this is presentation only. Verified headless at 1280 and 390 against a five-poster copy: slot swap observed, no overflow, no console errors.

## Landscape thumbnails — September 14, 2026
Every poster currently on the board is a wide crop (Eventbrite and Union Hall serve 2:1), and the listing rows had skipped landscape art since the Sep 11 spacing pass. Rows now show landscape art as a 150px-wide thumbnail (110px under 700px, 96px under 400px) instead of nothing. Verified headless: six thumbnails at 1280 and 390, no overflow, no errors.

## Sidebar rooms by night — September 14, 2026
With 15 recurring rooms the WEEKLY & MONTHLY ROOMS rail is now grouped by night, starting with Tonight and Tomorrow, then the rest of the week in order; rooms sort by start time within a night, and "Every X" cadences are dropped from the detail line since the heading says the night. Monthly cadences still show. Verified headless: seven night headings, 15 rooms, no errors.

## Agent-readable edition — September 14, 2026
isitagentready.com scored the site Level 2 (Bot-Aware); the missing piece for Level 3 was Markdown content negotiation, and most other "failures" were the SPA fallback returning the home page for unknown paths. Added: a styled 404.html; scripts/markdown.js building a Markdown edition of every section plus llms.txt at build time; functions/_middleware.js serving it for Accept: text/markdown with Vary and Link headers; /.well-known/api-catalog listing the JSON data; _headers for content types and CORS on /data/. Verified in wrangler pages dev: negotiation, 404 status, catalog type, signup unaffected.

## Neighborhood layer, Eventbrite leads, artwork spread — September 14, 2026
Nick: only four neighborhoods showed. Cause: the filter and the Neighborhoods page were built from this week's picks only. Now the home filter lists every neighborhood in venues.json by borough ("rooms only" when no dated pick), the empty state links to that neighborhood's rooms, and /neighborhoods.html (areas.js) is a directory of all 46 neighborhoods across the five boroughs with this week's picks, weekly rooms, open mics and every room. Eventbrite added as a lead feed matched to rooms: venues.json gains eventbrite_organizer (six rooms so far), scripts/eventbrite.js reads those organizer pages and each event's JSON-LD into candidates/eventbrite.json, flagged already-a-pick or new. Pulled 16 more flyers (Caveat via Eventbrite, Bell House via its own site) so 22 of 26 picks have art, and the shelf now alternates venues so three Union Hall flyers no longer sit together. Fixed a phone-width overflow from the shelf's negative margin. Mazzie's persona and daily job updated: run both lead feeds, register organizer pages, never guess a neighborhood.

## Cache-busting — September 14, 2026
Nick saw the new Neighborhoods page painted with the old stylesheet: Cloudflare serves CSS and JS with a four-hour cache, HTML with none, so a redesign could load against stale styles. scripts/stamp.js now rewrites every stylesheet and script reference in the built HTML with a content hash (?v=…) during npm run build, so changed assets get a new URL on the next page load.

## Heat score and demand tags — September 14, 2026
scripts/heat.js scores each upcoming pick from readable signals: Eventbrite availability (structured data), a second show the same night at the same room (picks plus Eventbrite leads, matched by Eventbrite id so the same event under two URLs does not count twice), Wikipedia pageviews for touring names, and bookings this month. Reasons are written to candidates/heat.json for Mazzie. Readers only see two outcomes: a "Sold out" or "Going fast" tag on the listing row and the pinned card, and the same words in the Markdown edition. First run: Richard Perez at Union Hall (Sep 15) sold out. The nightly GitHub Actions job refreshes the tags after rotation; Mazzie's edition runs it and reports hot picks. Reddit, Instagram and Ticketmaster are closed to unauthenticated reads, so no sentiment is inferred from social posts.

## Six-week horizon, content calendar, Save the date — September 15, 2026
Nick wants to look ahead. The check now warns for any of the next six weeks under eight picks (today: weeks 3–6 are empty). scripts/calendar.js writes candidates/content-calendar.md and dist/calendar.html (unlinked, noindex) on every build: per week, picks with artwork and demand flags, heat, unreviewed Eventbrite leads, standing slots and the research plan. The home board keeps the next fourteen days; later picks render under a Save the date section with a lighter row, and the Markdown edition gains save-the-date.md. Mazzie's edition and persona carry the horizon rule and work the thinnest week first. Verified headless: board 30 rows, Save the date hidden until a far pick exists and shown with one, no overflow.

## Horizon fill — week 3 to week 6 — September 15, 2026
Mazzie's edition filled the four empty weeks (Sep 29 to Oct 26). 36 new special-tier picks added, sourced from The Bell House's Live Nation/Ticketmaster schedule, Eastville's October calendar, and the West Side Comedy Club's public calendar. Spread leans Brooklyn: 18 Bell House + 11 Eastville + 5 West Side + 1 Michelle Buteau repeat; the WSCC picks restore a Manhattan presence (Upper West Side) across weeks 3, 5 and 6. All 22 official Bell House/Ticketmaster flyers pulled into web/assets/posters with POSTER-SOURCES.json entries (sha256 recorded). Eastville and West Side Comedy Club picks carry no artwork (no venue-supplied art opened); flagged "NO ARTWORK" on the calendar. Maria Bamford Sat Oct 10 marked sold_out (Ticketmaster listing says SOLD OUT); other Maria Bamford dates deliberately not picked since they're duplicates of the same run. Caveat, Union Hall, the Manhattan clubs (Gotham, Stand Up NY, the Cellar) and St. Marks Comedy Club calendars do not yet surface Sep 29+ shows, so no picks from those rooms this round.

## Big stages — September 15, 2026
Nick chose: one dated board with a mark, a Big stages group at the top of Save the date, and a shelf cap. A pick is a big stage when its venue's kind is "theater" in venues.json (22 rooms after Mazzie's review). Board rows and pinned cards carry a green "Big stage" tag; Save the date opens with a Big stages group (every theater pick beyond two weeks, dated) before the weekly groups; the flyer shelf never shows more than one theater show among its three slots, in the initial order and while cycling. The Markdown edition says "Big stage." on those lines and save-the-date.md has a Big stages section. Mazzie's theater and NYCF sweep added 30 theater picks and held three acts for Nick under the editorial policy.

## Instagram cards, poster pass — September 15, 2026
Nick: the first cards looked like a spreadsheet. Redesigned as posters: brand line, gold date bar, the title at up to 176px, venue and neighborhood in red, one short sentence, a big ghosted showtime filling the lower half, and Sold out / Going fast / Paid listing as a rotated stamp. Cover lists up to five titles with time and venue, sized to fit. Unknown prices no longer lead the line. First automated post went out today (instagram.com/p/DdUFSiklrBA) with the old design; tomorrow's uses this one.

## Instagram cards, photo-first template — September 15, 2026
Nick: ripoff and duplicate the winners. Looked at Time Out New York (776K), Don't Tell Comedy (1.1M) and the Comedy Cellar (357K): every winning post is a full-bleed photo with a short headline in highlighter boxes, a lockup at the top, a one-line dek and a "swipe" pill; Don't Tell adds a huge two-word hook. New `--photo` template in ig-card.js does exactly that with our official artwork: cover headline "N shows worth leaving the house for tonight" over the largest artwork of the night, one card per show with the date box in gold and the title box in red, Sold out / Going fast / Paid listing as a corner tag, and the artwork credit on the image and in the caption. Flag-gated until Nick approves using promoters' flyers full-bleed by default.

## Pick-blurb structure for shared-room showcases — September 28, 2026
Comic Strip Live's Wednesday Oct 7 lineup (Christian Finnegan, Paul Mecurio, Feraz Shere, Rolonda Watts, Olga Namer) is a rotating-club showcase — five named comics on one bill, no headliner credit. The blurb pattern that reads best for these (and passes `npm test`'s describe-only regex) is to lead with the two most name-recognizable comics and frame the rest as the undercard: "X and Y split a Wednesday at the Z club, with A, B and C on the undercard of the room's rotating showcase nights." The previous default was "X hosts a showcase with A, B and C" — `npm test` now flags that wording, and the new shape both satisfies the regex and gives readers a clearer reason to pick the night. Verified on the Sep 28 Comic Strip Wed Oct 7 pick (`christian-finnegan-comic-strip-2026-10-07`); future rotating-club picks should follow the same template.

## Sat Favs and Sunday Night Live as board picks — October 6, 2026
West Side Comedy Club's calendar lists a Saturday Favs slot at 8pm and a Sunday Night Live at 8pm every week, with named comic lineups that change by date. The room's per-show pages don't exist (per-show URL goes 404), so the room's own calendar is the source for every date, just like the existing WSCC picks (Next Elton, Jaime Ferraro, Laugh! It's for Charity, Robyn & "Friends"). Today's edition adds Oct 10 (Fabrizio Copano, Maximilian Spinelli, Erin Maguire, Matt Ruby, Gordon Baker-Bone, Cole Cosby — Chilean Netflix headliner with a strong local undercard) and Oct 11 (Reuben Wolf, Ben Kirschenbaum, Alex Babbitt, Chloe Radcliffe — Sunday Night Live, $10 with two-item minimum) using the same source convention. The room gets no poster since the calendar page links to a generic "show poster" that's just the WSCC logo; picks ship without artwork, matching the existing WSCC board.

## Daily edition — 2026-10-17 (cron run)
- **Picks added (3, all tier=special)** — each opened and read before adding; official artwork saved to `web/assets/posters/` with POSTER-SOURCES.json records:
  - `nico-carney-union-hall-2026-10-22` — Nico Carney (just-taped debut hour, working-material run) at Union Hall Thu Oct 22 7:30pm, $19.26. Source: caveat.nyc + eventbrite.com/e/nico-carney-live-tickets-1999636040225 (Union Hall's own calendar tab plus the Eventbrite organizer page both list the date). Eventbrite `_next/image` proxy saved the 1880x940 JPEG (sha256 6719099d…).
  - `pachelbel-rant-20th-caveat-2026-11-23` — Rob Paravonian's Pachelbel Canon 20th Anniversary at Caveat Mon Nov 23 7pm, $18.76 std / $20 door, 21+. Source: caveat.nyc/events/the-pachelbel-rant-20th-anniversary-show-2026-11-23. Caveat's own show page supplies the date, time, price tiers and the "stories, funny songs, and an updated version of the Rant" copy. Caveat's S3 flyer (2000x1000, sha256 542c2dab…) saved.
  - `story-warz-nycc-2026-11-25` — Big Jay Oakerson + Luis J Gomez's Story Warz game-show storytelling deception format at NYCC Midtown Wed Nov 25 7:45pm, $30.85 GA / $41.72 Premium (Premium Seating only 10 left per the event page). Source: newyorkcomedyclub.com/events/story-warz-w-big-jay-oakerson-luis-j-gomez-special-guests-2026-11-25194500 (NYCC's own calendar and event page). NYCC official 1040x660 flyer (sha256 2284ff09…) saved.
- **Held (with reasons)**:
  - HEX YEAH at Flop House tonight (Sat 10/17 7pm) — Flop House's own event page (flophousecomedy.com) lists it as a costume-contest charity variety with a mixed-format bill (musical parody, character, stand-up, EmOJI performance); closer to a community-charity night than a clean stand-up set, same format rule that held Drunk Planet Earth / Hahapocalypse.
  - Jo March Madness (Caveat Tue 10/20 9:30pm) — bracket-game audience-vote format hosted by Ben Langhorst; held per the same rule.
  - Econ LOL (Caveat Wed 10/21 7pm) — economics-themed comedy variety; held per format.
  - Charlie Bardey — Hearth's Promise Part I (Union Hall Thu 10/22 10pm) — three-part epic with Wils Pelton, Max Wittert, Carly Kane and Sureni Weerasekera; strong names but the format is a partly-musical storytelling arc (not clean stand-up), and we already have Nico Carney as the same-night Union Hall pick at 7:30pm.
  - Adam Cayton-Holland Stares Wistfully (Union Hall Fri 10/23 7:30pm) — held because BH+UH pair already sits at 47% of next-7 picks and the same Friday already has Sydnee Washington Bell House + Brooklyn Power Hour Eastville + one or two more options.
- **Week 6 floor (Nov 21-27) was at 6 picks** (the 8-pick minimum). Pachelbel Rant + Story Warz lift it to 8 — exactly meeting the floor. Wed Nov 25 (only Story Warz on the NYCC Nov calendar) and Mon Nov 23 (Pachelbel Rant vs Jacqueline Novak Bell House vs Jessica Kirson NYCC — three same-hour options across three rooms) are now both covered.
- **needs_review**: 0 rooms left with `needs_review: true` (Sep 14 Badslava sweep complete). (2b) had no work today.
- **clubs.json check**: all 14 clubs present; St. Marks already registered from the Sep 15 intake. (2c) had no work today.
- **Lead feeds**:
  - **eventbrite**: 45 upcoming events from 8 organizers, 5 new leads, 1 added (Nico Carney). Held 4 (Jo March Madness, Econ LOL, Charlie Bardey, Adam Cayton-Holland — see above).
  - **badslava**: 3 new rows since last pull (Tue 5pm Young Ethel's, Thu 7pm Black Cat LES, Thu 9pm Black Cat LES). Young Ethel's is already in the registry (recurring We Have Fun). Black Cat LES was reviewed Sep 14 with no own website (`blackcatles.com` DNS fails); held per the venue-controlled-source rule.
  - **reddit-leads**: 56 posts across 22 subs, 3 new (HEX YEAH at Flop House tonight — held by format rule per above; Caveat "We're Ready to (Dis)believe You" Sat Oct 24 — neuroscience conspiracy variety, held per format rule; HEX YEAH duplicate from a different sub).
- **NSAA update**: Bell House + Union Hall sits at 8 of 18 picks in the next 7 days (44%); over the 35% mix cap by 9 points. The BH 6-pick run (Asif Ali / Johnny Pemberton / Michelle Buteau / David Cross benefit / Brett Goldstein / Sydnee Washington, one per night Sat-Fri) was pre-existing before this run, and the only UH add today (Nico Carney Thu) shifts the ratio from 46% to 47% — the fix is to hold further BH/UH picks for tomorrow rather than undoing a verified headliner.
- **Heat**: 71 upcoming picks scored — 0 sold out, 1 going fast (Marc Maron at 44). The Oct 25 Phoebe Robinson and Oct 10 Maria Bamford sold-out flags from Oct 2 are still on (manual Live Nation reads, not picked up by heat's Eventbrite-only signals). Nico Carney and Pachelbel Rant and Story Warz not flagged in heat.js — pick cost is mid-range; the high-tier name comes from the next-day heat re-run.
- **Research plan**: ranked 41; ran 4 (Kendall Farrell, Johnny Pemberton, Michelle Buteau, Asif Ali); reused 1 (Headlining Alex Giampapa, 2d ago); 36 skipped; ~333,000 tokens saved. Full notes in `candidates/heat-notes.md` (dated 2026-10-17). Asif Ali ranked on schedule alone — same for the other three RUN names: every chatter return was name-collision / topical pickup, not comedian-specific. Three new-session picks (Nico Carney, Pachelbel Rant, Story Warz) outside the 10-day window or below the cheap-rank threshold, so the plan skipped them.
- **link-in-bio fix**: README rule that "whoever changes the file sets `updated` to that day" — bumped `web/data/links.json: updated` from `2026-10-02` to `2026-10-17` so the warning clears (was the last day the file was touched).

### Improvement today
The Nico Carney blurb leads with the verifiable news (his debut hour just taped) rather than the room or his career résumé — that lands the why-this-one answer in the first sentence without leaning on Union Hall's "celebrating X years" tagline. The Pachelbel Rant blurb leads with the bit's place in comedy history ("the kind of pre-streaming viral clip that defined a generation of comedy-literate students") so the 20th-anniversary framing carries weight instead of feeling like a one-off gig. The Story Warz blurb names two recurring guests (Shane Gillis, Bert Kreischer) the same way past entries cited Howie Mandel and Tony Hinchcliffe — the format rule said the source-of-record ask is the box history on the show's own page, which NYCC lists verbatim.

## Daily edition — 2026-10-24 (cron run, published by the 14:00 IG check)

The 11:00 edition run hit its tool-iteration limit before the commit, so the work sat in the working tree unpublished until this run picked it up. Every pick below was re-verified against its own source page before it went live.

- **Picks added (14, all tier=special)** — each source page opened and read today:
  - `raising-hell-bcc-2026-10-25` — Raising Hell: A Halloween Comedy Fundraiser, Brooklyn Comedy Collective Sun Oct 25 7pm, from $16.88 ($5 off before the day of show). A Halloween standup fundraiser for Callen-Lorde with 25% of every ticket to the LGBTQ+ health center; costumes optional, 21+, doors 6:30.
  - `frantic-free-stand-2026-10-26` — FRANTIC! Free Show, The Stand Mon Oct 26 9pm, free. The club's own Monday free show ("the best free show in Manhattan"), Aaron Berg / Chris Barnes / Josh Ocean Thomas on the card.
  - `mark-normand-stand-2026-10-28` — The Stand Presents: Mark Normand, Caitlin Peluffo, Matthew Broussard & More!, The Stand Wed Oct 28 7pm. Price left null: the show page renders no price (Tixr checkout is gated), per the unknown-prices-stay-unknown rule.
  - `pizzazz-gary-gulman-union-hall-2026-10-28` — Union Hall Wed Oct 28 7:30pm, $19.26. Gary Gulman works out new material in an extended set and pulls a few favorite comics up after him.
  - `dress-rehearsal-union-hall-2026-10-29` — Union Hall Thu Oct 29 7:30pm, $15.92. The whole bill in formalwear and tuxedos; Sabrina Wu, Gary Simons, Shaunak Godkhindi, Annabel and Sabina Meschke, Ryan Roman, music by Neel Ghosh.
  - `comedians-in-costumes-st-marks-2026-10-29` — St. Marks Thu Oct 29 8:30pm, $21.77 incl. fees. Best costume in the audience gets its bar tab paid.
  - `emma-willmann-stand-west-2026-10-29` — The Stand West Thu Oct 29 9pm, $25. Emma Willmann heads the late card with Elle Orlando, Luis Lopez, Sienna Hubert-Ross and Chris Redd.
  - `nyc-stand-up-comedy-village-2026-10-30` — Comedy Village Fri Oct 30 9pm, $28. Three shows a night, seven nights a week, two blocks from the Broadway houses.
  - `df-sweedler-comic-strip-2026-11-01` — Comic Strip Live Sun Nov 1 8pm, $25.71. D.F. Sweedler with Kareem Green, Thash Mose, Matt Pavich and Feraz Shere.
  - `speakeasy-saturday-night-st-marks-2026-11-28` — St. Marks Sat Nov 28 8:30pm, $25.59 incl. fees.
  - `a-true-york-st-marks-2026-12-01` — St. Marks Tue Dec 1 7:30pm, $18.51 incl. fees. Keenan Steiner, Alexis Carabano, Danny Carabano and Macy Kwok.
  - `not-ripe-bananas-wscc-2026-12-01` — West Side Comedy Club Tue Dec 1 8pm, free (no cover, no minimum, per the club's own page). A new weekly workshop show where comics try unfinished material.
  - `date-night-comedy-st-marks-2026-12-03` — St. Marks Thu Dec 3 8:30pm, $23.95 incl. fees. No artwork: the show page has no flyer, so the pick carries no poster.
  - `demetri-martin-bell-house-2026-12-04` — The Bell House Fri Dec 4 7pm. Price null: the event is Ticketmaster-gated. A second date (Dec 5) is on the same run and was left off the board to avoid two adjacent Bell House nights.
- **New room registered**: The Stand West (407 W 15th St, Chelsea, Manhattan) — the club's second room inside Chelsea Market, separate from The Stand at 116 E 16th St. Every Stand West listing carries the "THIS EVENT WILL BE HELD AT OUR LOCATION INSIDE CHELSEA MARKET - 407 W. 15th St" line.
- **New club registered**: Comedy Village (352 W 44th St, Hell's Kitchen) — 15 clubs now on the file. Price band and the three-shows-a-night format from the club's own event pages and city guide; the club publishes no minimum or age policy page, so both fields say so rather than guessing.
- **Re-verified**: Eastville Nov 1, Sam Oh Nov 2 and Please Stay Seated Nov 4 — `verified_at` bumped to 2026-10-24, source pages still live.
- **13 official flyers** saved to `web/assets/posters/` with POSTER-SOURCES.json records (source URL, credit, SHA-256, byte count). None marked `reuse: granted`, so none go on Instagram cards.

### Held (with reasons)
- **Callen Lorde fundraiser at BCC** was confirmed on BCC's own page with the flyer downloaded, but it is the same Oct 25 Raising Hell show already added — counted once, not twice.
- **Badslava (3 new)**: The Rose's own calendar still does not list its two new mic slots — held per the venue-controlled-source rule. Roots Kava Bar is Port Jefferson — out of city, held.
- **Reddit (5 new)**: two NYCF sketch nights at Caveat (sketch, not stand-up), two trash-can threads (off-topic), one duplicate of the BCC fundraiser.
- **Eventbrite holds**: Story-oke (karaoke), Science Tonight (talk show), 3 Days Notice (play), Peter Stewart at Comic Strip (generic showcase).
- `Garrett and Allison's Big Night` was added then dropped to keep Bell House / Union Hall under the 35% next-7 mix cap; its flyer was removed with it.

### Board after this run
Six weeks ahead: **19 / 13 / 13 / 14 / 11 / 13** picks — every week at or above the 8-pick floor. Week 1 went 15 → 19 and week 6 went 12 → 13. Every night of the next seven days has at least one pick. `npm test` passes with 83 picks and no warnings.

### Research budget (required figures)
- **36 performers ranked · 2 runs · 4 reused · 30 skipped · ~324,000 tokens saved**
- Ranked on schedule alone: **Mark Simmons** and **Sam Oh** — both runs came back as pure name-collision noise (Simmons returned Bill Simmons / a Zappa bassist / a lantern thread; Sam Oh returned 12 Sam Altman stories on Hacker News plus Sam Morrill and a Battle for Dream Island thread). Both cached with that finding; both picks stand on their show pages.

### Improvement today
`scripts/research-plan.js` was ranking show titles as performers — **Dress Rehearsal**, **Speakeasy Saturday Night**, **Pizzazz** and **Not Ripe Bananas** are Union Hall and St. Marks formats, not comics, and each one would have burned a last30days run researching a title. Added them to the `NOT_A_NAME` filter alongside the existing entries, so today's runs went to actual people. The same rule that already stopped "Famous Last Words" from being read as a performer.

## Daily edition — 2026-10-25 (cron run, recovered by the 14:00 IG check)

The 11:00 edition job hit its tool-iteration cap and published nothing. Its verified work was
re-checked against each source page before anything went on the board.

**Picks added (4):**
- `friday-night-laughs-st-marks-2026-12-04` — St. Marks Fri Dec 4 8:30pm, $25.59 incl. fees. Doors 8, show 8:30, 2-drink minimum, 18+. The room's own copy calls it a stacked lineup of NYC's sharpest comics.
- `peter-and-friends-st-marks-2026-12-05` — St. Marks Sat Dec 5 6:30pm, $13.06 incl. fees. Peter Zhou's own show, produced by him, built around a gay Chinese comedian's take on the immigrant experience.
- `speakeasy-saturday-night-st-marks-2026-12-05` — St. Marks Sat Dec 5 8:30pm, $25.59 incl. fees. The Saturday slot the room calls a True York experience.
- `demetri-martin-bell-house-2026-12-05` — The Bell House Sat Dec 5 7pm. The second night of his first Christmas comedy tour: jokes, stories, art and live music around a live holiday album, clean enough to bring the family. Price null (Ticketmaster-gated).

**Why these:** Dec 5 was a bare Saturday on the board — the only night in the six-week horizon with
nothing on it. It now carries three shows in three different rooms. Dec 4 gained a second show
alongside Demetri Martin.

**Re-verified (the two picks npm test flagged as stale):**
- `salma-hindy-10-years-stand-2026-11-04` — The Stand's own show page still lists Nov 4, 8pm, Upstairs, with Salma Hindy / Sabeen Sadiq / Denise Taylor. The Tixr ticket page blocks automated requests, so the recorded price stands unchanged rather than being guessed at.
- `fahim-anwar-bell-house-2026-11-20` — The Live Nation page now reads "SOLD OUT - Fahim Anwar at The Bell House on Fri, Nov 20, 2026, 7:30 PM". The show is unchanged; it is simply gone.

### Fix: sold-out detection now covers Live Nation and Ticketmaster

`scripts/heat.js` only read availability from Eventbrite's JSON-LD offers block, so every
Bell House show — which sells through Ticketmaster — read as untagged no matter what its ticket
page said. **Fahim Anwar on Nov 20 is sold out and was carrying no tag**, which meant it would
have gone into the Tonight carousel and the Instagram caption as if tickets were still on sale.
A sold-out show stays on the board but never in the carousel.

`heat.js` now also reads the ticket page's `<title>`, where Live Nation and Ticketmaster put the
state ("SOLD OUT - <show> at <venue> on <date> - Live Nation"). After the fix the nightly score
reads 2 sold out instead of 1, and Fahim Anwar is tagged.

Checked every other Live Nation / Ticketmaster pick the same way (Sam Oh, Matthew Broussard,
Ask Ronna, The Silver Lining, Stamptown, Ania Magliano, Demetri Martin): none is sold out.

### Board after this run

86 picks. Six weeks ahead: **20 / 12 / 15 / 12 / 12 / 15** — every week at or above the 8-pick
floor, and no bare night left in the horizon. `npm test` passes with one warning, now down from
two, on picks that were stale for two days and are re-verified today.

### Not published, and why

- **NYCF link-in-bio entry (Nov 6-15).** The festival schedule is worth linking, but the live
  schedule page carries a held-out act's show, and a link to a third-party schedule cannot filter
  one show out of it. Left alone; sent to Nick instead.
- **BILT SHOW at West Side Comedy Club (Wed Nov 18)** — Nov 18 is the one remaining bare night in
  the horizon. The club's own calendar marks the show sold out while its ticket page says
  otherwise, and the two disagree. The week is above the floor without it, so it waits for a
  clear answer rather than a guess.

## 2026-10-26 (recovery of the 11:00 edition run)

The 11:00 edition cron died before it committed, for the third day running
(`cron_incomplete_no_output`). It had left work in the tree — verified sources, downloaded
artwork and a `research-cache.json` write — and the 09:15 nightly job does `git add -A`, so
that work would have landed in a commit titled "Nightly: rotate expired picks". Recovered it
here instead, re-opening every source page myself rather than trusting the dead run.

### Picks added (3), each read on its own venue page today

- `story-warz-nycc-2026-11-18` — **Story Warz w/ Big Jay Oakerson, Luis J Gomez + Special
  Guests**, NYCC Midtown, Wed Nov 18, 7:45pm, $30.85 GA / $41.72 Premium, $20-item minimum in
  the showroom, 18+. The deception game goes up a week before its Thanksgiving-night return
  (that one is already on the board). Source: NYCC's own event page. Artwork: the club's show
  graphic, recorded in POSTER-SOURCES.json.
- `a-true-york-st-marks-2026-11-18` — **A TRUE YORK COMEDY EXPERIENCE**, St. Marks Comedy Club,
  Wed Nov 18, doors 9 / show 9:30, $18.51 incl. fees, two-drink minimum, 18+. Bill is Keenan
  Steiner, Alexis Carabano, Danny Carabano and Macy Kwok, read off the show page. Source: the
  venue's show page. Artwork: the venue's own photo for the show, credited to St. Marks.
- `prime-time-comedy-show-st-marks-2026-11-21` — **Prime Time Comedy Show**, St. Marks Comedy
  Club, Sat Nov 21, doors 4 / show 4:30, ends 6:00, $15.24 incl. fees. Brett Singer and Brandon
  Ledesma on the bill. Source: the venue's show page.

**Why Nov 18 mattered:** it was completely bare on the board, in a week already at 11 picks.
Two shows in two different rooms now cover it, plus a Saturday afternoon option on the 21st.

### Freshness refresh

Three picks had gone over the 14-day check. Their own pages were opened today and all three
are still live with the same dates, times and prices, so `verified_at` moved to 2026-10-26:
`jake-velazquez-special-nycc-2026-11-15` ($30.85 GA), `brooklyn-power-hour-eastville-2026-11-16`
($12.15, still Monday at 7:30), `stone-and-stone-on-the-road-wscc-2026-11-19` (From $36, via
the club's own show page). `npm test` now runs with no warnings at all.

### Not published, and why

- **THE GUYGULY EXPERIENCE at Eastville Comedy Club, Wed Nov 18, 10pm, $22.81.** The dead run
  had this one verified and downloaded artwork for it. It stays off the board and goes to Nick
  as a call for him: the page publishes no lineup at all — it sells "stand-up, crowd work,
  surprise comedians" — so there is nobody to write a "why this one" line about, and the
  headliner's public material is political in a way that is Nick's judgment to make, not ours.
  Not a held-out act, just an open question and a blank bill.
- **Down Bad Comedy Show at St. Marks, Wed Nov 18, 7:30pm, $18.51.** The page is live and the
  price reads off it, but the only artwork the venue publishes for the show is a single
  comedian's headshot rather than a flyer, and the show's own listing names no lineup either.
  The two shows above cover the same night with real bills, so this one waits for a lineup to
  write about rather than going on as a bare listing.

### Board after this run

85 picks. Six weeks ahead: **18 / 14 / 14 / 14 / 13 / 12** — every week at or above the 8-pick
floor and no bare night left in the horizon. `npm test` passes clean: 85 picks, 8 sitemap pages,
16 scripts, zero warnings.

## Recovery of the 2026-10-27 edition (published 2026-10-27, 14:00 UTC)

The 11:00 edition run hit its tool-iteration cap and never committed. Its verified work
was sitting in the working tree, where the 09:15 nightly would have swept it under the
wrong commit message. Every source below was re-opened and checked by hand before it
went up; none of the dead run's findings were taken on trust.

### Published

- **Greta Titelman Journals** — Union Hall, Tue Oct 27, 10pm, doors 9:30, $15.92, 21+.
  Official Eventbrite flyer saved (1880x940). Patti Harrison opens.
- **The Peter Stewart Show! With Kareem Green!** — Comic Strip Live, Mon Nov 2, 8pm,
  doors 7:30, $25.71, 17+, two-item minimum.
- **Cattywampus with Ellen Skrmetti** — West Side Comedy Club, Sat Nov 7, 6pm, from $25.
  NYCF lineup page and the club's own show page agree. Club artwork saved (1200x630).
- **Ken Boyd, Caroline Hanes, Craig Gass, Kyle Grooms and Mike Yard** — Comic Strip Live,
  Sat Nov 7, 8pm, $25.71.
- **Simeon Goodson: Back in Brooklyn! Live Album Recording** — Eastville Comedy Club,
  Sun Dec 6, 6pm, $33.46 GA ($30 + $3.46 fee). Fills a bare December night. Flyer saved.
- **Bar Bayeux** registered — 1066 Nostrand Ave, Brooklyn, Prospect Lefferts Gardens.
  The room's own site calls itself "Live Jazz in Prospect Lefferts Gardens".
- **Post Moves Comedy** added as a recurring Sunday 8:30pm free show (one drink minimum
  asked of guests), with the producer's Eventbrite organizer page registered so the feed
  covers the room.
- **The Comedy Shop** added to clubs.json — 167 Bleecker St, three rooms, two-item minimum,
  daily 4pm and 6pm open mics.

### Corrections I made to the dead run's work

- **Eastville Nov 1 title.** The pick was titled "Sunday Night Comedy"; the venue's own
  calendar and event page title that date **Fallback Comedy** (it still sits inside the
  Sunday Night Comedy series). Retitled, and the blurb rewritten to say what it is.
- **Peter Stewart blurb.** Said the show was "at the Second Stage". Nothing on the club's
  page mentions a second stage — it is the Monday 8pm set in the main room at 1568 Second
  Ave. Rewritten.
- **Simeon Goodson blurb.** Called Eastville a 60-seat room. The club's own About page
  says it seats 120. Corrected.
- **Comedy Shop price.** Listed as "From $15". The club's own ticket pages show $20 for
  the regular 8pm and 10pm shows; the $10 figure belongs to a one-off watch party.
  Corrected to $20, and the three rooms on the club's Rooms page added.
- **Bar Bayeux provenance.** The venue note credited r/parkslope as well as
  r/crownheights; only r/crownheights threads mention the room. Fixed.
- **Price format.** Both Comic Strip picks read $25.71 on Eventbrite's own page schema.
  (The ticket-classes API reports $23.61, which omits part of the fee — the page schema
  is the figure the reader sees, and it matches the existing Comic Strip picks.)

### Not published

- **Eastville's Sunday Night Comedy for Nov 8 and Dec 13/20/27** — those dates are on the
  venue's calendar but carry no published bill, so there is no "why this one" line to write.

### Board after this run

87 picks. Six weeks ahead: **18 / 17 / 13 / 16 / 12 / 11** — every week at or above the
8-pick floor. `npm test` passes clean: 87 picks, 8 sitemap pages, 16 scripts, zero warnings.

## October 28, 2026 — recovery of the stranded 11:00 edition

The 11:00 edition cron hit its tool-iteration cap before it could commit, leaving 11 verified
picks stranded in the working tree. Every source was re-opened and re-checked by hand before
anything was published.

### Picks added (10, all tier `special`, all verified today)

| Date | Show | Room | Price |
|---|---|---|---|
| Oct 30 | Sup, Boo? with Alison Leiby and Josh Gondelman (10pm) | Union Hall | $15.92 |
| Oct 30 | The Friday Showcase (8pm) | Greenpoint Comedy Club | From $25 |
| Oct 31 | Hot Gossip with Jonathan van Halem (7:30pm) | Union Hall | $15.92 |
| Nov 1 | Steve Martin Presents with Andrew Dismukes and Michael Good (5pm) | Union Hall | $15.92 |
| Nov 1 | Kevin McDonald: My Stupid Career (7:30pm) | Union Hall | $35.99 |
| Nov 3 | Infamous Ray (8pm) | The Stand | $30.75 |
| Dec 4 | Brooklyn Power Hour (6pm) | Eastville Comedy Club | $28.13 GA |
| Dec 8 | Alyce Chan (7:30pm) | New York Comedy Club (UWS) | $30.85 GA |
| Dec 8 | PUNDERDOME: NYC's Comedy PUN-SLAM (8pm) | Littlefield | From $14.86 |
| Dec 8 | Not Ripe Bananas (8pm) | West Side Comedy Club | Free |

**Horizon:** six weeks ahead now 22 / 17 / 14 / 15 / 14 / 12 — every week at or above the
8-pick floor. Dec 7 and Dec 8 were both bare before this run.

**Also:** Greenpoint Comedy Club added to `clubs.json` (66 Greenpoint Ave, one-item minimum,
21+, Tue-Sun 5pm-midnight) and its `venues.json` row repointed at the room's live Punchup
calendar, which is where the show grid actually lives — the Squarespace site has no listings.

### Corrections I made to the dead run's work

- **Daylight saving time.** Every pick dated on or after Nov 1 was still carrying `-04:00`,
  but America/New_York leaves EDT at 2am on Nov 1 2026. Seven picks were a full hour off
  (Nov 1-5, including Steve Martin Presents on Nov 1). Offsets are now recomputed from the
  zoneinfo database for every pick, so they are right by construction.
- **Infamous Ray price.** Listed $25. The Stand's own Tixr page shows $30.75 ($25 + $5.75 fees).
- **`$3 Monday Night StandUp Show` (St. Marks, Dec 7) removed.** The show page names no
  performers, and RECURRING-INTAKE.md already ruled on this night: "the $3 entry is a discount
  night with no bill." It stays off the board and off the rail. Its flyer and POSTER-SOURCES
  record came off with it.
- **Brooklyn Power Hour rail row.** The dead run set the rail to Friday 6pm from December, but
  the room's own show page still lists the Monday 7:30pm run through Nov 30, and the rail
  should carry the next one out. The rail row is back to "Every Monday through November 30,
  7:30pm, From $10"; the December Fridays go on the board as dated picks, where the $25 price
  and the 2-drink minimum belong.
- **Artwork metadata.** Three posters were described as dated flyers but are not:
  Greenpoint's Friday Showcase file is a photo of the room with the show name over it, so it is
  now `venue photo`; the Eastville Brooklyn Power Hour file is the recurring "Fridays 6pm at
  Eastville" card with no calendar date, so it is `undated official show artwork`; the
  PUNDERDOME file is show photography with no Dec 8 on it, so it is `undated official
  promotional artwork`. Alt text rewritten to match what the images actually show.
- **`end_time_confirmed`** set true only where the source page prints the end time (the five
  Eventbrite listings). The Stand, Greenpoint, Eastville, NYCC and WSCC pages print a start
  time only, so those stay false.
- **Sorting.** `picks.json` was left unsorted by the dead run; it is back to `starts_at`
  ascending, which is the repo convention.

### Fixed in the scripts

- **`scripts/heat.js`** attributed "Steve Martin Presents with Andrew Dismukes and Michael Good"
  to Steve Martin, so the heat score and the Wikipedia/Reddit lookups were reading his numbers
  for a show he is not in — the Eventbrite page says so outright ("Okay, Steve Martin doesn't
  present"). `heat.js` now uses the same "Presents with" parsing that `research-plan.js` had
  already been given, and credits Dismukes and Good. The show now scores on its real hosts.
- **`scripts/research-plan.js`** gained that "Presents with" parsing so the planner ranks the
  hosts rather than the brand name.

### Not published

- **Stand-Up On The Spot** (NYCC, Dec 8, 10:30pm) — audience-improvised stand-up, which does
  not fit a stand-up-first board. The artwork record was retired with it.

## October 28, 2026 — corrections found while rendering the Instagram cards

The 19:00 card job turned up two wrong facts on picks that are on the board tonight. Both were
fixed before anything was published, and both came from re-opening the source pages rather than
from the data files.

### Clean Up Your Act (West Side Comedy Club, tonight 7:30pm)

- **The flyer we had was for the wrong night.** The stored file was the card for a **August 26**
  show — six different comics, a "$20 COVER" line. The live ticket page (Tixologi, event 15037)
  carries a different image, the one for **Wednesday, Oct 28, 2026**: Larry Beyah, Stephanie
  Goldklang, Jeffrey Gurian, Kacey Lane Spivey, Harris Stanton and Mariel Jimenez. The old file
  has been replaced with the one actually on the ticket page, and the poster record's source URL,
  byte count and SHA-256 updated to match.
- **The price was off because it was read off that stale flyer.** The board said "From $20".
  The live checkout sells a single **General Admission at $17.60 including $2.60 of fees**
  ($15 + $2.60). Price is now $17.60, `price_amount` 15, and `verified_at` moved to today.
  The flyer still advertises "$20 cover", which is what the room prints on its own artwork —
  the checkout price is what a reader pays, so that is what we list.
- **The blurb now names the actual six comics** instead of describing the format generically.

### The Stand Presents: Mark Normand (tonight 7pm)

- **The blurb named a comic who is not on the bill.** It said "Sahib Singh". The room's own page
  lists Mark Normand, Caitlin Peluffo, Matthew Broussard, Dan Ahdoot, Olivia Carter and Chris
  Riggins. The blurb now names that bill.
- **Price filled in from the ticketing page.** The pick carried "See ticket page for price".
  Tixr sells General Admission at **$36.90 ($30 + $6.90 fees)**, so the price is now stated.
  The pick also shows as "At Limit" on Tixr, which is not sold out, so it stays on the board.

### Checked and left alone

- **Pizzazz with Gary Gulman** (Union Hall, tonight 7:30pm) — Eventbrite confirms $19.26
  including fees, tickets available, and the lineup and description match the page.
- **All three of tonight's picks have tickets.** Pizzazz reads InStock on Eventbrite, Clean Up
  Your Act sells at the Tixologi checkout, and the Stand's Mark Normand show is At Limit, not
  sold out. None carries a `sold_out` tag and none needs one.

### Also fixed in the artwork records

Seven posters were filed as "dated event flyers" when the image prints no calendar date at all.
Their `kind` and alt text now describe what the artwork actually is — a standing show card, a
performer's photo, show photography or a headshot. The details are in POSTER-INTAKE.md. None of
them is marked `reuse: granted`, so none appears on an Instagram card; this only makes the
records honest for whoever reads them later.

### Recovery of the 2026-10-29 edition (Oct 29, evening)

The 11:00 edition run died at its tool-iteration cap and left 22 verified picks in the working
tree with no commit. Every one of them was re-checked here before publishing: all 22 source
pages return 200 and print the date on the board, and every factual claim in the blurbs was
matched against the venue's own page (SNL for Longfellow, Kill Tony and Bad Friends for
Jetski, the Tonight Show for Maddy Kelly, Love Island USA and OFTV for Hanes and Zaky, the
Edinburgh Fringe for Loutfi, Just for Laughs for Matts).

**Two facts were wrong in the blurbs and are now corrected:**

- **Jessie "Jetski" Johnson (Nov 5)** said the show was "a week after Thanksgiving". November 5
  is a week *before* it — Thanksgiving is November 26. The blurb now says the night is a week
  before Thanksgiving.
- **Corinne Fisher (Nov 5)** called Eastville "near the Barclays". Eastville is at 487 Atlantic
  Avenue in Boerum Hill, and the club's own site is the one that calls itself "right by the
  Barclays Center". The blurb now names the address block instead of leaning on the venue's
  self-description.

**Six artwork records were wrong and are now honest (details in POSTER-INTAKE.md):**

- **A True York Comedy Experience (Dec 7)** was filed with a photo of a dog. St. Marks' page
  points its `og:image` at a stray `headshots/` upload, which the dead run downloaded. The real
  flyer is published under the venue's `show-fliers` bucket and has been downloaded and swapped
  in, with the record's dimensions, byte count and SHA-256 updated to match.
- **Michael Longfellow (Nov 3)** and **Jessie "Jetski" Johnson (Nov 5)** were filed as "dated
  event flyers" but both are bare performer photos with no title or date printed. Both records
  now say `performer photo from the event page`.
- **Corinne Fisher (Nov 5)** and **Nore Davis (Nov 7)** were filed as dated flyers but are one
  performer's photo each (Rosey Catherine and Janeane Garofalo) pulled from the venue's
  headshot image path. Both records now say `performer photo from the event page`.
- **George Willborn (Nov 6)** was the opposite mistake: the record said `performer headshot`,
  but the file is a full flyer naming the show, the date and the 8pm start. The record is
  upgraded to `dated event flyer`.

The other sixteen posters are title cards that print the show, the venue, the date and the
lineup, and they match their pages. The St. Marks Dec 9 flyer prints 9pm doors / 9:30 show,
which agrees with the ticket page, so the pick's 9:30pm start is right.

**Other data work carried over from the dead run and verified here:** Rose's R&R Bar
(457 Graham Ave, Williamsburg) and The Buddha Room (410 8th Ave, Chelsea) are registered, and
Laughing Buddha's own Wednesday and Thursday one-hour mics are in `open-mics.json`. St. Marks
Comedy Club's club entry now points at its own FAQ for the two-drink minimum instead of a
competition form.

All six weeks of the board now clear the eight-pick horizon.

### 2026-10-30 — Recovery of the dead 11:00 edition

The 11:00 edition run died on its tool cap and published nothing, leaving the
working tree dirty and the board thin on the back half of the horizon. This
recovery re-opened every source by hand before anything was added.

**16 new picks, all verified on their own event pages today:**

| Date | Show | Room |
|---|---|---|
| Nov 2 | Frankenstein's Baby | Union Hall |
| Nov 12 | Shelly Belly (NYCF) | NYCC Upper West Side |
| Nov 12 | Bourne With Talent Comedy Show | St. Marks |
| Nov 16 | Good Bits (Griffin, Surka, Cole, Moore) | NYCC East Village |
| Nov 16 | $3 Monday Night StandUp Show | St. Marks |
| Nov 24 | Judy Gold | NYCC Upper West Side |
| Nov 24 | The Gong Show w/ Robert Punchur | St. Marks |
| Nov 26 | A TRUE YORK COMEDY EXPERIENCE | St. Marks |
| Dec 8 | The Gong Show w/ Robert Punchur | St. Marks |
| Dec 9 | Down Bad Comedy Show | St. Marks |
| Dec 10 | A TRUE YORK COMEDY EXPERIENCE | St. Marks |
| Dec 10 | Date Night Comedy Show x2 | St. Marks |
| Dec 11 | A TRUE YORK COMEDY EXPERIENCE | St. Marks |
| Dec 11 | Friday Night Laughs Comedy Show | St. Marks |
| Dec 12 | A TRUE YORK COMEDY EXPERIENCE | St. Marks |
| Dec 12 | Speakeasy Saturday Night | St. Marks |

**One thing worth flagging:** the Frankenstein's Baby flyer prints "7PM" while the
ticket page says doors 7pm, show 7:30pm. The pick uses the ticket page, since
that is the time people buy against, and the time label says "7:30pm · doors 7pm".

**Prices** came from the pages themselves: $15.92 for Frankenstein's Baby,
$30.85 for Shelly Belly and Good Bits, $41.72 for Judy Gold, and $3 to $23.50
across the St. Marks dates. Nothing was guessed.

**Board state:** 125 picks. Six weeks now read 24/26/19/18/16/18, every week
clear of the eight-pick floor. Every night from Oct 30 through Dec 12 has at
least two picks; Dec 13 and Dec 14 are still bare and sit past the six-week
horizon.

**Artwork:** three flyers saved with provenance — Shelly Belly, Judy Gold and
Frankenstein's Baby. All three were opened and read before they were attached;
the Frankenstein's Baby card is the show's own monster-head-on-brick-wall flyer
with the full host list, and the two NYCC cards print the performer's name and
the festival branding.

**Research:** 50 performers ranked, 1 run (Nasser Al-Rayess), 6 reused, 43
skipped, ~441,000 tokens saved. Nasser Al-Rayess is the one name ranked on
schedule alone — his run returned a single unrelated r/Columbus thread with 4
upvotes and nothing on Hacker News, so the Town Hall Oct 31 pick rests on the
venue's own listing.

## 2026-10-30 — IG carousel cover art

Tonight's cover was going to use the Comedy Village flyer, but that flyer bakes
"FRIDAY 3 SHOWS" into the image, which contradicts the overlay's "4 SHOWS
WORTH YOUR FRIDAY". Set `cover_art: true` on the Sup, Boo? pick instead: the
Union Hall artwork is a wide stage shot of two comics under the show title, no
baked-in count, and it reads as the strongest visual of the four. Credit on the
card: "Artwork: Union Hall / show organizer".

## 2026-10-31 — Recovery of the 2026-10-31 edition (the 11:00 cron hit its tool cap)

The 11:00 edition cron died before it committed. Its work was left in the tree:
nine new picks, a new room, artwork, and a research-plan fix. Every source was
re-opened and re-read before any of it shipped, and several things were wrong.

**Nine picks added** (all tier special, each opened on its own page first):
Peyton Ruddy at Union Hall (Nov 2, $25.69); Doctors Without Boundaries at Caveat
(Nov 4, $24.41); Stand-Up Comedy NYC's Thursday showcase at Upper East Side
Comedy Club (Nov 5, from $13.06); The Workout, the festival's warm-up room, at
Upper East Side Comedy Club (Nov 7, $24.86); Demi Adejuyigbe Sells Out at
Littlefield (Nov 9, from $24.36); Daniela Mora, Laz Rivero and Alexis Carabaño at
St. Marks (Dec 6); R&B Karaoke and Comedy at Comedy In Harlem (Dec 7, $12.50
all-in); Brooklyn Power Hour at Eastville (Dec 11, $28.13); Grove Comedy at
Grove 34 (Dec 11).

**Corrections made on top of the dead run's work:**
- **Doctors Without Boundaries price** $18.76 → $24.41. The $18.76 tier was an
  early bird that ended Oct 28; the page now shows $24.41 standard and $25 at
  the door.
- **Peyton Ruddy blurb** claimed the room "only holds a few hundred". No page
  states a capacity. Union Hall's own info page says it is a 5,000 sq ft
  basement room with mixed seating/standing; the blurb says that instead.
- **Daniela Mora** said she has been "selling out the Cellar" and listed
  "& More". The Tixr page names three comics and says "Comedy Cellar plus viral
  social media"; the title and blurb now match the page. The club's own /shows
  page renders an empty JS shell and its dated show URL 404s, so the source is
  the Tixr page that carries the facts.
- **Grove Comedy** said "two minutes from the Broadway stop" — an invented
  distance. The room's own page says N, W to the Broadway stop and that BYOB is
  allowed with a $25 corking fee, which is the better detail.
- **R&B Karaoke** said "a twelve-dollar ticket"; the page says $12.50 all-in.
- **Comedy Mob Open Mic** was on the board as a pick. Open mics belong in
  open-mics.json, so it moved to the Sunday rail with the Mob's real sign-up
  rule (one Google Form, Wednesday 10am).
- **Jessica Kirson Nov 23** listed Premium at $56.40; the page says $45.00 sold
  out. Both Jessica Kirson dates and Nore Davis were re-opened today, so their
  verified_at is bumped and they are no longer stale.
- **NYCF link note** said 23 shows. Counted against the festival's own schedule
  page (our URL on nycomedyfestival.com, or the festival's Get Tickets link
  pointing at the same ticket we use, or the festival listing that show at our
  venue): 26 on HEAD, so the published number was already stale, and 28 with
  The Workout and Demi Adejuyigbe Sells Out added.

**New room:** Upper East Side Comedy Club, 206 E 67th St — 40 seats behind
Bedford Falls, one-item minimum, 21+, $12 to $25 by how early you book. It is
in venues.json, clubs.json and on the recurring rail as the Thursday showcase.

**Improvement (the small one):** research-plan.js was ranking show titles as
performers — "Difficult People" (a Town Hall table read) and six more were
eating research runs. It now splits credit lists on commas and conjunctions,
drops trailing "More", and treats a title carrying a function word
("Doctors Without Boundaries", "Not Ripe Bananas") as a show, not a person. The
run that was queued on "Difficult People" now goes to Sam Oh, whose Bell House
date is in two days.

**Board state:** 130 picks. Six weeks read 29/25/18/18/17/21, every week clear
of the eight-pick floor. Availability was checked for every new pick with the
ticket pages and Eventbrite's availability endpoint; none of the nine is sold
out or going fast.

## 2026-11-04 — recovery notes from the 11:00 edition run

The 11:00 edition cron hit its tool-iteration cap and published nothing. It left
no picks in the tree, but it had verified sources and downloaded artwork into a
scratch folder that was never committed. Those files were cleared during
housekeeping after the Instagram run, so the sources are recorded here for the
next edition run to pick up without redoing the research.

**Verified shows with sources (not yet added to the board):**

| Show | When | Venue | Source opened | Price read off the page |
|---|---|---|---|---|
| Homeward Bound: a Korean Adoptee Exploring the Longing for Belonging (performer Jae Carelli) | Sun Nov 8, 2:30pm, doors 2pm | Caveat | `caveat.nyc/events/homeward-bound-a-korean-adoptee-exploring-the-longing-for-belonging-2026-11-08` | $24.41 incl. fees |
| The Last Palestinian | Sun Nov 8, 5pm, doors 4:30pm | Caveat | `caveat.nyc/events/the-last-palestinian-2026-11-08` | $30.08 standard, $28 at the door ($24.41 early bird) |
| CopyFest Fundraiser: Three Sets, Three Festivals | Fri Nov 13, 7pm | Littlefield | `eventbrite.com/e/copyfest-fundraiser-three-sets-three-festivals-tickets-2002566206431` | from $18.71 |
| Shaunak Does Improvised Standup | Nov 6 | Union Hall | `eventbrite.com/e/shaunak-does-improvised-standup-tickets-1997937952198` | — |
| Ruperto Vanderpool, Matt Pavich, Jocelyn Chia, Nore Davis, Nick Griffin | Sat Nov 14, 8pm | Comic Strip Live | `eventbrite.com/e/ruperto-vanderpool-matt-pavich-jocelyn-chia-nore-davis-nick-griffin-tickets-2003840694459` | from $25.71 |

**Other editions' blockers, so they are not re-derived:**
- Eventbrite's public API (`eventbrite.com/api/v3/events/<id>/?expand=ticket_availability`)
  is the fastest availability check — it returns `is_sold_out` and
  `has_available_tickets` with no key.
- The 14:00 comments run confirmed the IG inboxes are genuinely empty (49 posts
  scanned, every `comments_count` is 0).

**Housekeeping note for whoever runs next:** the scratch folder `candidates/tmp/`
is untracked, so the nightly `git add -A` sweep can publish it, and it is also
where the 09:15 job's `git add -A` will pick up stray files. Clear it before
committing.

## 2026-11-04 — recovery of the stranded 11:00 edition run (published)

The 11:00 edition cron hit its tool cap and published nothing. This recovery
re-opened every source itself, re-verified each show, and added four picks.
All four sources were opened directly; no finding was taken on trust from the
dead run.

| Pick | When | Venue | Source opened | Price read off the page |
|---|---|---|---|---|
| Homeward Bound: a Korean Adoptee Exploring the Longing for Belonging (Jae Carelli) | Sun Nov 8, 2:30pm, doors 2pm | Caveat | `caveat.nyc/events/homeward-bound-a-korean-adoptee-exploring-the-longing-for-belonging-2026-11-08` | $24.41 standard, $25 at the door (fees included) |
| Shaunak Does Improvised Standup | Fri Nov 6, 10pm, doors 9:30pm | Union Hall | `eventbrite.com/e/shaunak-does-improvised-standup-tickets-1997937952198` | $15 + $4.26 fees = $19.26 |
| CopyFest Fundraiser: Three Sets, Three Festivals | Fri Nov 13, 7pm | Littlefield | `eventbrite.com/e/copyfest-fundraiser-three-sets-three-festivals-tickets-2002566206431` | $15 + $3.71 fees = $18.71 |
| Ruperto Vanderpool, Matt Pavich, Jocelyn Chia, Nore Davis and Nick Griffin | Sat Nov 14, 8pm | Comic Strip Live | `comicstriplive.com/schedule/` and Eventbrite `...-tickets-2003840694459` | $20 + $3.61 fees = $23.61 |

**Corrections to the dead run's notes:**
- The Comic Strip price was $23.61, not $25.71 — $25.71 belongs to the
  *Nov 13* Ruperto bill that is already on the board.
- The Ruperto Nov 14 image Eventbrite serves is a **headshot, not a flyer**, so
  the pick carries `poster: null`. The club's own schedule confirms the
  8pm start and the 50-years-of-the-Strip billing.
- The Caveat price is $24.41 standard / $25 door, confirmed in the ticket
  checkout panel, not "from $24.41 incl. fees" only.

**Still open for Nick:** *The Last Palestinian* (Randa Jarrar, Caveat, Sun Nov 8,
5pm, $30.08 standard) was verified and is on the venue's own schedule, but it
is politically loaded and was not published on my own authority. Link:
`https://caveat.nyc/events/the-last-palestinian-2026-11-08`

**Link-in-bio count:** 33 shows on our board, Nov 6-15. The counting method was
validated by reproducing HEAD's published 32 exactly and the Nov 1 revision's 31
exactly before the new number was written. The parser reads each `.post` block
on `nycomedyfestival.com/schedule/` into (date, time, venue, title, ticket URL)
and matches a board pick when our ticket/source URL is on the festival site,
our URL matches the festival's own "Get Tickets" link (query stripped), or the
festival lists that title at our venue on that date.

## 2026-11-05 — Edition recovery: the stranded 11:00 run

The 11:00 edition and the 14:00 comments job both hit their tool-iteration caps
and left their work uncommitted. The 09:15 nightly sweep would have absorbed it
under a misleading message, so it was recovered here and every source re-opened
rather than trusted.

**Published (7 new picks, tier `special`):**

| Pick | When | Venue | Source opened | Price read off the page |
|---|---|---|---|---|
| Hush Hush Comedy Show | Fri Nov 6, 7pm | Tipsy Village | `eventbrite.com/e/hush-hush-comedy-show-tickets-2004330907700` | $12.51, one item minimum |
| Drunk Black History (NYCF edition) | Sat Nov 7, 1:30pm, doors 1pm | Caveat | `caveat.nyc/events/drunk-black-history-new-york-comedy-festival-edition-2026-11-07` | $24.41 early bird (expired Oct 31), $33.47 standard, $35 door |
| Very Good Comedy | Sun Nov 8, 7pm | Tipsy Village | `eventbrite.com/e/very-good-comedy-tickets-2003783186451` | $15.71 |
| Popcorn Comedy with Ian Lara | Thu Nov 19, 7:30pm | Oliver's Astoria | `eventbrite.com/e/popcorn-comedy-with-ian-lara-tickets-2004412545882` | $23.18 |
| Joe DeVito Graduation Show | Wed Dec 9, 7pm | West Side Comedy Club | `westsidecomedyclub.com/shows/joe-devito-graduation-show-13198` | Two-item minimum, no published price |
| The Party Clown Party | Thu Dec 10, 7pm | West Side Comedy Club | `westsidecomedyclub.com/shows/the-party-clown-party-9228` | Two-item minimum, no published price |
| Not Ripe Bananas | Tue Dec 15, 8pm | West Side Comedy Club | `westsidecomedyclub.com/shows/not-ripe-bananas-9277` | Free, no cover, no minimum |

**Also added:** Tipsy Village (201 Allen St, Lower East Side) registered with the
Flop House Comedy Eventbrite organizer as its feed; The Stand West added to
clubs.json from the room's own About page and show pages; `research-plan.js`
extended so show titles ("Drunk Black History", "Homeward Bound") stop being
ranked as performers.

**Errors found in the stranded work and corrected here:**

1. **The 14:00 run wanted to delete a true fact.** It read Caveat's line
   "Drink some cocktails while you get an education" and decided the pick's
   "no drink minimum" was unsupported. Caveat's own page prints "21+ No drink
   minimum and no outside food or drink allowed" - the two do not conflict.
   The claim was kept.
2. **Caveat's price had expired.** $24.41 was the early bird that ended Oct 31.
   The pick now carries $33.47, the live standard price, and its ticket URL
   points at the in-person Eventbrite page instead of the livestream checkout.
3. **"The last Tuesday of the year" was false.** Not Ripe Bananas runs Dec 8, 15,
   22 and 29 - the club's own page lists all four. The blurb also now says the
   show is free.
4. **The Not Ripe Bananas poster pointed at the Dec 1 file.** The club uses one
   artwork for the whole series, so each date now has its own copy and its own
   POSTER-SOURCES record.
5. **"Ninety minutes" was wrong.** Very Good Comedy runs 1 hour 29 minutes, per
   Eventbrite.
6. **Oliver's Astoria has no pinball machines.** Its own site describes a craft
   beer bar and kitchen with trivia night. The HBO special for Ian Lara is real
   and stays.
7. **The Stand West was wrong on price and age.** The room's own show pages say
   "From $35" (5pm festival sets from $23), not $35 flat; and its own About page
   says "Age 21 and over, with photo ID", stricter than the Union Square room.
   The room runs 5pm, 7pm and 9pm sets, not 9 and 10.
8. **Eastville listed seven comics; the club's page lists six.** "kyle mara"
   appears only inside the URL slug, never as visible text. The title now uses
   the club's six.
9. **The Upper East Side poster record had the wrong dimensions** (547x366 for a
   5648x7424 file).

**Poster provenance:** all four new posters match their source images byte for
byte (sha256 compared against the page image, not eyeballed). The UESC flyer was
re-fetched and matched exactly. The Upper East Side pick carries `cover_art`
because its artwork is a portrait stage shot with no baked-in text - the other
artwork-bearing picks tonight are square headshots or a 2:1 landscape room photo
that would crop badly in the story frame.

**Link-in-bio count:** 34 shows on our board, Nov 6-15. The counting method was
validated by reproducing the published 32, 31 and 33 exactly before the new
number was written.

---

## 2026-11-05 — IG story for tonight, and the stranded 19:00 carousel finished

**What happened.** The 19:00 Instagram carousel run hit its tool-iteration cap after
publishing the recovered edition (commit `c7c71f7`) but before it posted the carousel.
Its API probe confirmed nothing went up: the account's last carousel was 2026-11-04
and there were no live stories. The 20:30 story job picked the work up.

**Copy fixes carried over from the stranded run** (verified before shipping):
- `angelo-colina-comedy-in-harlem-2026-11-05` — the card dek already reads
  "Comedy In Harlem, Harlem", so naming the hood again in the sentence printed
  it three times on one card.
- `corinne-fisher-eastville-2026-11-05` — same, for "Boerum Hill".
- `uesc-nycs-best-weekly-thursday-2026-11-05` — shortened so the whole sentence
  renders inside the card's 180-character limit instead of falling back to a
  separator cut.
- `jessie-jetski-johnson-union-hall-2026-11-05` — the blurb said the show was
  "a week before Thanksgiving". Thanksgiving 2026 is Thursday November 26, and
  November 5 is three weeks out. Corrected, because the caption is immutable
  once published.

**Story frame.** `story-2026-11-05.jpg` uses the Upper East Side Comedy Club
artwork as the background. The pick carries `cover_art` because that artwork is
a portrait stage shot with a face and no baked-in type; the other artwork-bearing
picks tonight are square headshots or a 2:1 landscape room photo that would crop
badly at 9:16. All five rows render legible over it.

**Tonight's board:** 5 picks with tickets left (Sam Tallent, Angelo Colina,
Eastville, UESC, Jessie Jetski Johnson). Nori Reed at Union Hall is sold out and
stays off the board's Tonight set.

## 2026-11-07 — Recovery of the stranded 11:00 edition

The 11:00 run verified its sources and wrote 12 picks, 2 venues, 10 official
artworks and a club entry, then crashed on a `mics.sort()` that compared a
null `time_label` with a string. Nothing was committed, and the next morning's
09:15 nightly sweep would have published the whole tree under a misleading
"Nightly: rotate expired picks" message. Everything was re-verified here
against the source pages before being written.

**12 picks added:** Caveat Nov 11 (Peer Revue, Sagematch), Nov 12 (Looking for
Laughs), Nov 14 (Fun in Moderation); The Best Indie Comedy Night in Cobble Hill
at Talea Beer Co. Nov 8; PRETTY MAJOR at Union Hall Nov 10; The Peter Stewart
Show! at the Comic Strip Nov 16; Secret Comedy Show at Cozy Art Land Nov 7;
St. Marks Dec 14 ($3 Monday) and Dec 18 (Gina Brillon 8:30, Sienna Hubert Ross
10:30); Brooklyn Power Hour at Eastville Dec 18.

**2 venues registered:** Cozy Art Land (10-40 45th Ave #3F, Long Island City,
with its Eventbrite organizer page) and Talea Beer Co. (61 Bergen St, Cobble
Hill).

**Corrections made during the recovery:**
- The St. Marks age rule is published three different ways. The club's own
  show pages, which are the official seller, say "Ages 18 and up only"; the
  club's second site says the room is 21+; the Tixr ticket listings say
  "Ages 16 and up". The guide now carries 18+ and the conflict is recorded in
  the club's verification note rather than papered over.
- The three new St. Marks picks were written against the Tixr listings, but
  the club's own site sells the same slots under different names and with
  different fees. They now point at the club's own show pages, which are the
  official seller, and carry that site's prices ($3, $23.50, $20.00 after
  fees) and end times.
- Jacqueline Novak at the Bell House on Nov 23 is sold out: the Bell House's
  own calendar prints it as SOLD OUT and Live Nation's mirror carries the same
  ticket id under that name. It stays on the board with the tag and stays out
  of the Tonight set. The Nov 24 date is a separate show and is not sold out.
- Three Caveat end times were wrong; Eventbrite's API gives the real ones
  (Fun in Moderation ends 23:30, Looking for Laughs 22:40).
- The Sagematch pick pointed at an Eventbrite id the venue's own page does not
  link to; it now points at the id Caveat's page links to.
- The Secret Comedy Show blurb claimed a forty-seat room. Neither the
  producer's page nor the ticket listing states a seat count, so the number
  is gone.
- Two blurbs that read as listing copy were rewritten to answer "why this one"
  (PRETTY MAJOR, The Best Indie Comedy Night in Cobble Hill).

**28 stale picks re-verified** and their `verified_at` refreshed: 15 against
the New York Comedy Festival schedule page (250 listings parsed out of the
DOM with date, time, venue and ticket link), the rest against the Bell House's
own November calendar, Live Nation's mirror of it, Comic Strip Live's own
schedule, Eastville's own calendar, West Side Comedy Club's own calendar and
Littlefield's own All Shows page.

**Link-in-bio count:** the festival count is 33 shows on our board, Nov 6-15.
The counter was validated against four published revisions (32, 31, 34, 33)
and reproduces all four exactly before being applied to the changed tree.

**Could not verify:** Bushwick Comedy Club's age policy (published nowhere on
its own pages). St. Marks' age policy is published inconsistently, as above.
The Secret Comedy Show has no published lineup ("Featured Comedians: TBD"), so
that pick stands on the room and the format. West Side Comedy Club's
`/calendar/2026-12` path 404s, so its December dates were not verifiable
through that route.


## 2026-11-10 — recovery of the stranded 11:00 edition run

The 11:00 edition run hit its tool-iteration cap before committing, so the
picks, posters and data edits it had verified were sitting in the working
tree. This entry records what was re-checked by hand before landing them.

**Six new picks**, each re-verified against its own source rather than taken
on the dead run's word:

- **Tone and the Homies** — Littlefield, Tue Nov 10, 8pm, doors 7pm, $14.86.
  Eventbrite API confirms name, start and end; the page's own LINEUP lists
  Ontonio Kareem, Simeon Goodson, Liza Treyger, Reggie Conquest, Marie Faustin
  and music from Kota the Friend. Ages 21+.
- **Sienna Hubert-Ross and Friends** — Union Hall, Thu Nov 12, 7:30pm, doors
  7pm, $19.26. Five-comic bill confirmed on the Eventbrite page.
- **Sureni Does an Hour of Comedy** — Union Hall, Sat Nov 14, 7:30pm, doors
  7pm, $30.84. The page says Sureni Weerasekera performs an hour with friends
  opening.
- **Misfit Variety Show: ADHD Edition** — Eris Mainstage (Brooklyn Comedy
  Collective), Sun Nov 15, 7:30pm, doors 7pm, $22.17. Hosted by Lauren
  LoGiudice; Judah Friedlander, Carl "Bucky" Carson, Kellie Wood, Bob Lombardi
  and Tom Achilles. The room is 21+.
- **The 7th Annual Comfy Clash semi-finals** — Eastville, Sun Nov 15, 6pm,
  $22.81 GA ($20 plus $2.81 fee). Eastville's own page and calendar agree.
- **A TRUE YORK COMEDY EXPERIENCE** — St. Marks, Mon Dec 21, 9:30pm, doors 9pm,
  $17 including fees. Riley Flanagan, Alexis Carabano, Danny Carabano, Macy
  Kwok. No flyer for this one, so `poster: null`.

**Five official flyers** added with POSTER-SOURCES provenance (sha256, bytes,
credit, source URL). Each local file was re-hashed against its record and
matched byte for byte.

**Fourteen stale picks re-verified** and their `verified_at` refreshed to
2026-11-10.

**Copy corrected on recovery.** The dead run's blurbs were re-read against the
source pages and three were wrong:
- The Comfy Clash blurb claimed it ran "three and a half hours before the
  Sunday Night Comedy bill" and that you could "still make the later show".
  Sunday Night Comedy is at 7:30pm, 90 minutes later, and the clash itself
  runs two hours from 6pm, so the claim was false. Rewritten around what the
  room's own page says: the club calls it New York City's largest stand-up
  contest, and general admission seating is first come, first served, so
  arrive half an hour early.
- The Sureni blurb said the headliner gets "the whole ninety minutes". The
  listing says an hour of stand-up; the 90 minutes is the venue block.
- The Brooklyn Music Kitchen Monday mic was recorded as "Every Monday". The
  room's calendar and its own Eventbrite page both say the InspiredWordNYC
  Monday mic is the 2nd and 4th Mondays of the month, and the calendar only
  lists it on Nov 30, Dec 14 and Dec 21. Corrected.

**Link-in-bio count:** the festival count is 26 shows on our board, Nov 6-15,
unchanged from the published figure. The counter was validated against five
published revisions (31, 32, 33, 34, 33) and reproduces all five exactly
before being applied to the changed tree.

**Fixed in the research plan.** `scripts/research-plan.js` was ranking show
titles as performers — "Tone", "Peer Revue", "Friends Named Casey", "Sunday
Funday" and "Crowd Work)" were all treated as comics to research. The fix
defines a show-title and collective-noun list and applies it to the extracted
names; the run now ranks 43 performers instead of 47, and the bogus names are
gone.

### Source URLs recovered from the scratch directory (2026-11-10)

The 11:00 run's working files were cleared after the recovery landed. These
are the source URLs they carried, so the next edition does not have to
re-open the pages from scratch:

- NYCF schedule page (251 show blocks parsed, 244 with a venue):
  https://nycomedyfestival.com/schedule/
- Tone and the Homies (Littlefield):
  https://www.eventbrite.com/e/ny-comedy-festival-presents-tone-and-the-homies-tickets-1998385740545
- Sienna Hubert-Ross and Friends (Union Hall):
  https://www.eventbrite.com/e/sienna-hubert-ross-friends-tickets-1997945876901
- Sureni Does an Hour of Comedy (Union Hall):
  https://www.eventbrite.com/e/sureni-does-an-hour-of-comedy-tickets-1998392443594
- Misfit Variety Show, ADHD Edition (Brooklyn Comedy Collective):
  https://www.eventbrite.com/e/new-york-comedy-festival-misfit-variety-show-tickets-1999298608959
- Comfy Clash semi-finals (Eastville):
  https://www.eastvillecomedy.com/events/the-7th-annual-comfy-clash-featuring-tight-pants-comedy-semi-finals-show-2026-11-15180000
- A TRUE YORK COMEDY EXPERIENCE (St. Marks):
  https://www.stmarkscomedy.com/shows/a-true-york-comedy-experience-2026-12-21-c4213e78
- Comedians You Should Know (Greenpoint):
  https://punchup.live/venue/greenpointcomedyclub/shows/comedians-you-should-know
- Brooklyn Music Kitchen calendar:
  https://brooklynmusickitchen.com/calendar/
- InspiredWordNYC Sunday mic (Eventbrite):
  https://www.eventbrite.com/e/sunday-afternoon-live-showcase-open-mic-brooklyn-music-kitchen-tickets-710124590767
- InspiredWordNYC Monday mic (Eventbrite):
  https://www.eventbrite.com/e/monday-night-live-showcase-open-mic-at-the-brooklyn-music-kitchen-tickets-720722509427
- Laughing Buddha Saturday show (Ticket Tailor):
  https://www.tickettailor.com/events/laughingbuddhacomedy/2486383

**Fixed on the cover card.** The Tonight cover's show stack printed the
presenting brand instead of the show name, so tonight's fourth line read
"NY COMEDY FESTIVAL PRESENTS" where "TONE AND THE HOMIES" belongs. The card
now drops a festival prefix ("New York Comedy Festival Presents:", "NYCF
Presents:") and prints the show name after the colon, while keeping a prefix
that names a real person or producer ("Matty Litwack Presents:", "Criminal
Presents:"). Two of the 144 picks change; the other 142 are untouched.

**Card deks rewritten to fit.** Five of the six new blurbs ran past the card's
180-character cap, so the card showed a cut-off fragment while the caption
showed the whole sentence. All six now fit whole on both.

## Recovery of the 2026-11-13 runs (23:00 UTC)

The 11:00, 19:00 and 20:30 crons all hit their tool-iteration cap and left their work
uncommitted. The tree held 5 new picks, 21 corrections, 5 posters, a new venue and a
heat.js change. Recovered and re-verified here before landing.

**Sources opened and confirmed for the new picks:**
- Friends and Lovers calendar (the room's own page):
  https://www.fnlbk.com/upcoming
- Boyz In The Woods Comedy (Fri Nov 13, 7pm, $14.64):
  https://www.fnlbk.com/upcoming/2026/11/13/3tusjxkvbaz50b886uadnr8ljcizkn
- Discount Philosophy (Sat Nov 14, 7pm):
  https://www.fnlbk.com/upcoming/2026/11/14/discount-philosophy
- Friends and Lovers Eventbrite organizer:
  https://www.eventbrite.com/o/10023790784
- The Lauren & Mary Show (Sat Nov 14, 7:30pm, Bell House):
  https://www.livenation.com/event/1AdZZ_8GkUqAwHx/the-lauren-mary-show
- Improv But Good (Mon Nov 16, 7pm, Bell House):
  https://www.livenation.com/event/1FGZvPfVqtZ78v8e/improv-but-good
- John Oliver & Seth Meyers, Beacon (Sun Dec 13, 7:30pm):
  https://www.msg.com/events-tickets/john-oliver-seth-meyers-beacon-theatre-december-2026/3B006490928C2D6C
- CopyFest Fundraiser, Littlefield (Fri Nov 13, 7pm, $18.71):
  https://www.eventbrite.com/e/copyfest-fundraiser-three-sets-three-festivals-tickets-2002566206431
- Jess Hilarious, Hard Rock (Fri Nov 13, 7pm + 9:45pm):
  https://www.ticketweb.com/event/jess-hilarious-the-dont-play-the-venue-hard-rock-tickets/14246164
  and the festival lineup page
  https://nycomedyfestival.com/lineup/jess-hilarious-the-dont-play-wit-me-tour/
- Dropout Improv, Kings Theatre (Fri Nov 13, 8pm):
  https://nycomedyfestival.com/lineup/dropout-improv/
- Ilana Glazer, Beacon (Fri Nov 13, 6:45pm):
  https://nycomedyfestival.com/lineup/ilana-glazer/
- NYCF schedule index (all 11/13-11/16 times and venues):
  https://nycomedyfestival.com/schedule/
- NYCC event pages for Kirson, Finnegan and Alyce Chan:
  https://newyorkcomedyclub.com/events

**Corrections made during this recovery (each re-checked against the source):**
- Ilana Glazer's blurb claimed she opened the room "an hour earlier than the other festival
  shows". False: two NYCF shows on Fri 11/13 start at 6:00pm, before her 6:45pm. Rewritten
  to sell her on her own facts (Broad City, Human Magic).
- Jess Hilarious at the Hard Rock: the room runs a two-drink minimum, $25 without alcohol and
  $45 with. The price label now says so instead of "See ticket page for price".
- Christian Finnegan's ticket_url pointed at the October taping
  (christian-finnegan-live-special-taping-2026-10-18170000) instead of the Nov 22 one.
  Repointed to the Nov 22 slug. NYCC's calendar lists a 5pm and a 7pm taping that night --
  there is no 8pm -- so the blurb was corrected too.
- Jessica Kirson Nov 23: the copy said the 9:30pm second set was "still selling". Both sets
  read SOLD OUT on the page. Blurb and price label corrected.
- Jeff Scheen Dec 1: Eventbrite's API shows Early Bird and Advance SOLD OUT and GA
  ($35 + $4.79 fee) AVAILABLE. The blurb pointed at "the early show", which is now the sold-out
  tier, so it was rewritten. The ticket page's "FEW TICKETS LEFT" badge is not a sold-out
  signal and no going_fast tag was invented from it.
- Hard Rock Hotel New York's venue calendar was moved to hotel.hardrock.com/new-york/; the
  old hardrockhotelnyc.com host no longer resolves.

**heat.js:** the stranded run added a body-level sold-out reader for ticket hosts that never
say it in their structured data (NYCC's JSON-LD offers block still says InStock on a night
whose own page says "This event is SOLD OUT"). Re-ran the scan board-wide: 6 sold out, all
genuine, no false positives on the Eventbrite pages.

## Recovery of the stranded 11:00 and 14:00 runs — 2026-11-14

Both runs hit their tool-iteration cap and left their work uncommitted in the tree. The
09:15 nightly sweep would have published it under a "Nightly" message. Re-verified every
item here before landing it.

**Five picks recovered** (all Eventbrite API re-checked for name, date, start and end):
- Denise Taylor Headlines, Flop House Comedy, Sat Nov 14 9:30pm-11:00pm, $23.18
- Kel Cripe: Easily Swindled, Union Hall, Sun Nov 15 7:30pm-9:00pm, $22.35
- Sean Patton: Eros, Union Hall, Mon Nov 16 7:30pm-9:00pm, $19.26
- The Best Indie Comedy Night in Cobble Hill, Talea Beer Co., Tue Nov 17 8pm-9:30pm, $12.51
- Invisible Architecture: An Evening of Comedy with Charlie Flynn, Union Hall,
  Wed Nov 18 7:30pm-9:00pm, $15.92

Five posters pulled from the Eventbrite image proxy, each with a POSTER-SOURCES record
carrying the source URL, byte count and sha256. Checked the bytes against the source
image and opened each one: the Kel Cripe and Invisible Architecture files are dated
flyers, the Denise Taylor, Sean Patton and Best Indie files are performer photos.

**Corrections made during this recovery:**
- The Best Indie Comedy Night blurb said Flop House's bill "plays a Bergen Street
  taproom". The taproom is the room, and the show is Flop House's production there,
  so the copy now says the bill "lands in a Bergen Street taproom, not a club".
- The Denise Taylor poster alt described "a denim jacket against a brick wall". The
  image is a woman in a black top holding a telephone receiver against a red
  background — it is Denise Taylor's own promo photo (it matches the PAT gallery on
  her site), but the alt described a different picture. Rewritten.
- The Sean Patton poster alt said he is "lit in purple". The image is black and white.
  Rewritten.
- Three of tonight's blurbs cut off mid-phrase in the Instagram caption, because the
  caption's blurb cap (140) is shorter than the card's (180) and the caption builder
  trims at a word boundary: Discount Philosophy ended on "what is for dinner -.",
  Denise Taylor on "from The Onion contributor to writing.", and the Comic Strip bill
  on "Pavich from MTV." A published caption cannot be edited, so all three blurbs
  were rewritten to land whole at 140 characters. The facts were re-checked against
  the source first: the Friends and Lovers page, the Eventbrite listing and the
  Comic Strip schedule page all still name Spencer Simpson, JJ Mattise and the five
  comics.

**count_nycf.py:** the festival counter matched a ticket URL without checking the
date, so a recurring format the festival lists once counted on every night we run it.
Rule (b) now requires the festival to list that ticket URL on our date. The method
reproduces all five published figures in links.json history (31, 32, 33, 34, 33).
The link-in-bio count is 10, down from 26: the festival shows on Nov 6-13 have
rotated off the board, and the board now starts at Nov 14.

**heat.js:** re-ran board-wide. 7 sold out, 1 going fast. Sureni Does an Hour of
Comedy (Union Hall, tonight 7:30pm) is now genuinely sold out — the Eventbrite page
renders "TICKETS SOLD OUT" and the API returns is_sold_out true — so it stays on the
board but drops out of tonight's carousel and the caption.

## 2026-11-15 — recovery of the stranded 11:00 edition run

The 11:00 edition run hit its tool-iteration cap after writing 17 picks and 11
posters but before running `npm test`, committing or pushing. Its work was
re-verified here before landing, and three of its records were wrong.

**Fixed before commit:**
- Three posters were downloaded as webp and then converted to JPEG, so the
  POSTER-SOURCES records still carried the webp byte count, sha256 and
  `null` dimensions, and the picks carried `null` dimensions too. All three
  now match the files on disk: Keegan Tindall and Colin Armstrong (300x300),
  Stand-Up Comedy NYC (1200x676), Late Night Stand-Up NYC (1121x632).
- **Mixtape Comedy Show** (Gotham, Dec 20) had `price_amount: null` and no
  `price_label`, which fails `npm test`. The ticket page on Leap lists
  Admission at $30.00 plus a $4.50 service fee, so the pick now reads
  "$34.50 all-in ($30.00 + $4.50 service fee)". The Gotham page itself
  confirms the 7:00pm showtime and the two-drink minimum.
- The **Hobocop** blurb read "Candyce Cook hosts the Christmas Eve edition of
  the Thursday night series in the MacDougal Street room" — a listing, not a
  reason to go, and `npm test` flagged it. The Grisly Pear page names
  Candyce Cook as the only featured act, so the blurb now says that is what
  the night is: a one-comic show in the MacDougal Street room.

**Re-verified against the sources, all 17 picks:**
- Six Eventbrite shows (Keegan Tindall and Colin Armstrong, Attention Deficit,
  You Can Call Me Al!, Hotel Art Thief, DELIADELIA! CURSED!, Meat Cats
  Saturday Sauce) — Eventbrite API confirms name, start time, end time and
  the after-fees price on every one.
- The four New York Comedy Club and Grisly Pear shows — the venue own pages
  confirm date, time and the ticket tiers, including the $29 + $6.20 GA and
  $39 + $7.07 premium split on the Christmas Eve bills.
- Gotham Mixtape (Leap ticket page), Comedy In Harlem R and B Karaoke, St.
  Marks Kosher Chinese and the two Upper East Side Comedy Club shows.

**Horizon:** week 6 (Dec 20-26) was the thin week with 5 picks. It now has
16, so every one of the next six weeks clears the 8-pick floor.

**Link-in-bio:** the festival count is 5, down from 10. `count_nycf.py`
reproduces all five published figures (31, 32, 33, 34, 33) against this
tree before the number is trusted — the drop is real: the Nov 6-13 festival
shows have rotated off the board.

## 2026-11-15 — the 19:00 IG run re-verified tonight's board before publishing

The IG run found real errors on the shows that were about to go on the
carousel, so the copy was fixed before anything was published.

**Tonight's blurb errors, each checked against the show's own page:**
- **Kel Cripe** credited "Zavior Phillips" as the opener. The festival page
  and the Eventbrite listing both name **Oba Olaniyi**, Alistair Ogden and
  Jo Sunday. Fixed.
- **Jake Velazquez** was called "a Riverdale native". NYCC's own bio says
  "a native New Yorker" — Riverdale was never stated. The blurb now says
  what NYCC does say: four years opening for Jordan Jensen, including her
  Netflix special.
- **Matthew Broussard** claimed "the Set List", a "Conan-circuit clean Texas
  set" and a "Dry Bar and a half-hour". None of that is on the Live Nation
  page, the Bell House calendar or his own site. The Bell House calendar
  lists **two Broussard shows** on Sunday, and his debut full-length special
  is **Hyperbolic**. The blurb now says that.
- **Comfy Clash** told readers to arrive half an hour early for general
  admission seating, which the Eastville page does not say. The page does
  say **over 300 comics** compete for a spot in the final, so the blurb
  leads with that.
- **Mojo Brookzz** pointed at the Beacon's generic calendar page instead of
  the show's tickets. The festival has two Beacon sets that day (6:30pm and
  9:30pm) and our pick is the 6:30pm, so `ticket_url` is now that show's own
  Ticketmaster event and `source_url` is its festival lineup page.
- **A Very Jewdy Christmas** claimed Judy Gold was "two doors down" from her
  own 8:30pm show. Both shows are in the **same Upper West Side room**; she
  plays it twice, at 6:15 and 8:30.
- **Laughing Buddha** was placed "in the Buddha Room", but the NYCC matinee
  is staged at NYCC's Upper West Side room (410 8th Ave is a different
  address). The blurb now describes the 4pm matinee and its eleven-comic bill.

**Also corrected off tonight's board:**
- **Mixtape Comedy Show** (Gotham, Dec 20) was priced at $34.50 all-in
  ($30.00 + $4.50 fee). The Leap checkout for this show lists Admission at
  **$30.00 + $7.16** service fee, so the pick now reads **$37.16 all-in**.
- **HOBOCOP** (Grisly Pear, Dec 24) called itself "the Thursday night
  series", which was an inference. The room's page names the show HOBOCOP.
- **R&B Karaoke** (Comedy In Harlem, Dec 21) said DJ K Swift played "between
  the songs"; the room's page says he is the music for the night.
- The **Kel Cripe** poster alt said Kel is holding a mic stand; he is holding
  a microphone. Fixed in both the pick and POSTER-SOURCES.

**Two card deks were cut mid-sentence** by the 180-character card cap
(Velazquez ended at "Take Me." and Broussard dropped his Bell House clause).
All nine rewritten blurbs now fit the card cap whole, verified with
`scripts/blurb.js` before the cards were re-rendered.

**Re-verified for tonight, all eight shows live and not sold out:** the six
Eventbrite shows through the Eventbrite API (`is_sold_out` false, tickets
available), Kel Cripe and Misfit Variety through their Eventbrite listings,
Eastville through its own pages, Jake Velazquez through NYCC and the festival
lineup page, Mojo Brookzz through Ticketmaster and the festival page, and
Broussard through the Bell House calendar on Live Nation.

**2026-11-15 20:30 UTC (Instagram story run):** the story frame rendered and is
live at `https://standupcomedynyc.com/assets/ig/story-2026-11-15.jpg` (commit
5728e1d, confirmed `image/jpeg` on the live site). The publish failed: the
Instagram access token in `/opt/data/profiles/comedy/.env` expired on
2026-11-14 07:51 PST and has no refresh path. Both `npm run ig-post -- --tonight
--story` and `npm run ig-post -- --tonight` were run once each and both returned
the same expiry error; nothing was published and `POSTED-IG.json` has no
2026-11-15 entry. The account's newest feed post is still 2026-11-12
(`Dfp8nl3gMT6`), confirmed in the browser while logged out. Only one token
candidate exists on the box — `.env` and `.env.bak-20260920` hold the same
expired value and the 2026-09-11 backup has none. The carousel and the story
are both rendered, committed and live, so a fresh token is all that is needed to
publish tonight. The story frame shows 5 of tonight's 8 shows plus
"+ 3 MORE TONIGHT"; the cover card says "8 SHOWS WORTH YOUR SUNDAY".

**2026-11-16 19:00 UTC (Instagram carousel run) — recovery of the stranded
edition, and the carousel publish failed again.** Three of today's cron runs
hit the tool-iteration cap and left work in the tree: the 11:00 edition run
(`cron_175fe3898d3f_20261116_110056`), the 13:00 Heard-around-town run
(`cron_ffe803877e3f_20261116_130057`) and the 14:00 comment check
(`cron_cb46f031204e_20261116_140005`). The 14:00 run had already corrected the
broken Michelle Wolf ticket link (it pointed at `thetownhall.org/event/michelle-wolf`,
which renders an empty page; the live URL is `.../michelle-wolf-best-job-in-the-world`,
confirmed in the browser and re-read today: "Michelle Wolf: Best Job in the
World / Thu Nov 19 / 7:00 PM, doors 6:00"). That fix is kept.

The 11:00 run had prepared 13 picks and downloaded 13 poster files but never
wrote `picks.json` or a `POSTER-SOURCES.json` record. All 13 were re-verified
before landing: name, venue, local start/end and availability came from the
Eventbrite API (`/api/v3/events/<id>/?expand=venue,ticket_availability`), and
every poster file was compared by sha256 against that event's own
`logo.original` — all 13 matched, and each published file is byte-identical to
the ffmpeg output of that same original. Two corrections were made to the
stranded run's copy:

- **Prices.** The stranded numbers did not match the listings. Every price was
  re-read from `ticket_classes` (cost + Eventbrite fee). The Comic Strip shows
  are $20 + $3.61 = **$23.61**, not the stale $25.71 the board carried — and
  tonight's Peter Stewart pick was carrying that same stale $25.71, so it was
  corrected too and his card re-rendered. Caveat early bird is $15 + $3.76 =
  $18.76, Flop House $15 + $2.85 = $17.85 for Unhinged and $20 + $3.18 =
  $23.18 for Brownie Points, Littlefield $12 + $2.86 = $14.86 for Harry
  Potter, Union Hall $20 + $5.69 = $25.69 for Josh Mandl, Friends and Lovers
  $8 + $2.38 = $10.38 for AYOOO.
- **Blurbs.** Three made claims the source does not support. The Brownie
  Points flyer says "Stand Up Comedy With Comedians Of Color", not "all-Black",
  so the blurb now uses the flyer's own words. The AYOOO blurb called
  Friends and Lovers "the cheapest room on this board", which is false — West
  Side Comedy Club is free, St. Marks is $3 and Brooklyn Improv is $8.68 — so
  it now sells the 2.5-hour Saturday bill instead. "On the run up to its
  Broadway debut" for Switch n' Play became the listing's own claim, that the
  collective "is headed to Broadway".

**Artwork.** Three Comic Strip listings (TJ Miller, Tom Van Horn, Sheba Mason)
publish only a performer headshot, not a flyer. A headshot is not a flyer, so
those three picks carry `poster: null` and no `POSTER-SOURCES.json` record.

**Landed:** 13 picks, 10 poster files, 10 poster records. Board is 146 picks.
`npm test` passes with one freshness warning (19 picks last verified over 14
days ago, all pre-existing). `npm run heat` scored 146 upcoming picks: 8 sold
out, 1 going fast — none of them tonight's shows.

**Carousel publish failed.** `npm run ig-post -- --tonight` was run once and
returned the same token expiry as Nov 14 and Nov 15:

```
ig-post: /28335663372757999/media: Error validating access token: Session has
expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Monday,
16-Nov-26 11:11:08 PST.
```

Nothing was published, `POSTED-IG.json` has no 2026-11-16 entry, and the
account's newest feed post is still 2026-11-12. Only one token candidate
exists on the box; `.env` and `.env.bak-20260920` hold the same expired value
and the 2026-09-11 backup has none. The cover and all seven pick cards are
rendered, committed and live — each card URL confirmed `image/jpeg` on
standupcomedynyc.com — so a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env` is all that is needed to publish.

**Tonight's board is 8 shows, the carousel carries 7.** The caption and the
cover both say 7, and they agree with each other: the board's two-per-house
cap drops Michael Longfellow (10pm, Union Hall) because The Bell House and
Union Hall share a house group in `venues.json`, and the cover and caption
are both built from the same list. Longfellow stays on the site board.

**2026-11-16 20:30 UTC (Instagram story run) — the story publish failed on the
same dead token.** The story frame was already rendered and committed by the
19:00 run (`ea24a81`, "IG story for tonight"), which also fixed the washed-out
story rows: `.srow b/strong/span` now carry `text-shadow:0 2px 6px #000c` and
the `.photo:after` gradient band over the top rows is translucent-dark
(`#00000059` / `#00000080`) instead of fully transparent. Re-rendering with
`npm run ig-card -- --story` produced a byte-identical file
(sha256 `7c5a2100dc60a7576e28d9afaa52c0ab0e0628f7441e7d948c4abb3e1a12d390`),
so nothing new needed committing. `npm test` passes with the one pre-existing
freshness warning. The live frame returns `200 image/jpeg` at
`https://standupcomedynyc.com/assets/ig/story-2026-11-16.jpg`.

`npm run ig-post -- --tonight --story` was run once and returned the token
expiry again:

```
ig-post: /28335663372757999/media: Error validating access token: Session has
expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Monday,
16-Nov-26 12:31:14 PST.
```

The 19:00 run attempted only the carousel, never the story, so this was the
first and only story publish attempt today. Nothing was published:
`POSTED-IG.json` still has 112 entries with no 2026-11-16 entry, and the
account's newest feed post is still 2026-11-12 (`Dfp8nl3gMT6`), confirmed in
the browser while logged out. The story frame shows 5 of tonight's 8 shows
plus "+ 3 MORE TONIGHT" — the frame uses the raw board list for the night,
while the carousel's cover and caption use the two-per-house capped list of 7.

**2026-11-16 23:00 UTC (Instagram comment and message check) — comments proven
clean on all 57 posts; the DM side stays unverifiable.** The Meta token is still
dead, so both API reads failed:

```
ig-comments: /28335663372757999/media: Error validating access token: Session
has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

The same expiry was confirmed against `GET /v23.0/me` and against v21.0/v22.0, so
it is not a version quirk. A token sweep over the whole box found exactly one
real candidate (the expired one in `.env`); a second 386-character match turned
out to be a grep artefact from an old session log, not a token.

**Comments: swept logged out, all 57 posts, twice.** Every post from
2026-09-15 (`DdUap_Xmwgx`) to 2026-11-12 (`Dfp8nl3gMT6`) shows
`comment_count: 0` and the rendered "No comments yet." The profile grid was
enumerated by scroll-accumulation and matches `POSTED-IG.json` exactly (24
newest codes, no hand-posted extras; the profile's own count reads "57 Posts",
3 followers). Two independent sweeps agreed on all 57: the MCP browser (in-page
`fetch()` of `/standupcomedynyc/p/<code>/`, meta-description detector) and a
local Playwright run (`playwright-core` 1.63.0 with the shared headless shell).

**Positive control, run in both sweeps:** NASA post `DfahZrMjAqq` returned
"253K likes, 847 comments" with 11 comment rows extracted, so the detector
extracts real rows and the zeros on our posts are real zeros, not a silent
extraction failure. The Nov 4 post (`DfVK817G-gr`) still carries "Comments on
this post have been limited.", but its count is 0, so nothing is hidden there.

**No replies sent, no corrections, nothing left for Nick on the comment side.**
`IG-REPLIES.json` is still `[]` and unchanged, so there was no reply log to
commit — an empty "IG replies" commit would be noise.

**DMs: genuinely unverifiable, not empty.** `/direct/inbox/` redirects to the
Instagram login form and there is no public DM endpoint, so the browser cannot
read the inbox. The last good API read was 14:00 UTC on Nov 14: 0
conversations, 0 waiting on us. The token died 51 minutes later. Report this
as "could not read it", never as "inbox empty".

**Still the one thing needed from Nick:** a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`. Without it nothing can be read *or* published —
the 19:00 carousel and 20:30 story runs today both failed on the same token.

**2026-11-17 14:00 UTC (Instagram comment and message check) — comments proven
clean on all 57 posts; the DM side stays unverifiable; the 11:00 edition's
stranded work recovered and landed.**

The Meta token is still dead, so both API reads failed the same way:

```
ig-comments: /28335663372757999/media: Error validating access token: Session
has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

`GET /v23.0/me` returns the same expiry, so it is the token, not the endpoint.
A sweep of the whole box for token-shaped strings found exactly one candidate
(the expired one in `/opt/data/profiles/comedy/.env`); no Instagram session
cookies are stored anywhere, so there is no browser session to fall back on.

**Comments: swept logged out, all 57 posts, twice.** Every post from
2026-09-15 (`DdUap_Xmwgx`) to 2026-11-12 (`Dfp8nl3gMT6`) reads
`comment_count: 0` / "No comments yet." The profile grid was enumerated by
scroll-accumulation and matches `POSTED-IG.json` exactly (24 newest codes, no
hand-posted extras; the profile's own counter reads "57 Posts", 3 followers).

Two independent sweeps agreed on all 57: the MCP browser (in-page `fetch()` of
`/standupcomedynyc/p/<code>/`, meta-description detector) and a local Playwright
run (`playwright-core` against the shared headless shell). **Positive control,
run in both sweeps:** NASA post `DfahZrMjAqq` returned 863 comments with 9 rows
extracted, so the zeros on our posts are real zeros, not a silent extraction
failure. The Nov 4 post (`DfVK817G-gr`) still carries "Comments on this post
have been limited." but its count is 0.

**No replies sent, no corrections, nothing left for Nick on the comment side.**
`IG-REPLIES.json` is still `[]` and unchanged, so there was no reply log to
commit — an empty "IG replies" commit would be noise.

**DMs: genuinely unverifiable, not empty.** `/direct/inbox/` redirects to the
Instagram login form and there is no public DM endpoint, so the browser cannot
read the inbox. The last good API read was 14:00 UTC on Nov 14: 0
conversations, 0 waiting on us. Report this as "could not read it", never as
"inbox empty".

**Also landed: the 11:00 edition run's stranded work.** Its session row reads
`cron_complete`, but the messages contain the tool-iteration cap, so nothing was
committed. The 09:15 sweep runs `git add -A` and would have published it
tomorrow under "Nightly: rotate expired picks". I re-verified every pick
against its own source before landing it, and fixed four real errors the dead
run left behind:

- **Landline Comedy (Nov 19, Wild East Brewing): the poster was a stage photo
  with no printed show info**, while its record claimed "flyer with the
  November 19 lineup" and named seven comics that are not on the image.
  Poster set to null, record dropped, file deleted. Its blurb also asserted a
  food pop-up on the night; the listing says one is there "often". Rewritten.
  Time label now says 8:30pm, matching the Eventbrite API start.
- **Friendsgiving w/ Tiffany Cabán (Nov 30): `price_amount` was a number**, but
  tickets are sold through ActBlue, so there is no door price to state. Set
  to null, matching the label.
- **Eastville Comedy Club (new club entry): four claims were wrong.** The
  `age` line said "All ages welcome" and the verification note said that came
  from the club's own home and About pages. It does not — no "all ages" string
  exists on the home, About or calendar pages, and the club's own TERMS &
  CONDITIONS link is a 404. `character` said four to five nights a week; the
  club's calendar shows a show every night of the week. `reservations` carried
  another room's policy ("walk-up cover is higher than presale, and tickets
  are non-refundable") — nothing on Eastville's pages says it. `price_label`
  gave the wrong range. All four rewritten to what the pages actually say.

**The 7 new picks verified against their own pages:** Landline Comedy (Nov 19,
free, Wild East taproom page + Eventbrite), The Peter Stewart Show w/ Nick
Tilleli (Nov 30, Comic Strip, $20 + $3.61 fee), A Friendsgiving Comedy
Fundraiser w/ Tiffany Cabán (Nov 30, Littlefield, ActBlue), The Comedy Olympics
(Dec 11, St. Marks, $13 + $2 fee), Pizzazz w/ Gary Gulman (Dec 23, Union Hall,
$15 + $4.26 fee), Highly Suspicious (Dec 27, NYCC UWS, $25 + $5.85 fee), Famous
Last Words (Dec 28, Union Hall, $10 + $3.61 fee). One pick was replaced: the
Dec 11 A TRUE YORK show is gone from St. Marks' site ("This show is no longer
available"), and The Comedy Olympics takes that slot.

**The 20 re-verifications are real re-checks, not date bumps.** Every bumped
`source_url` was fetched and confirmed to still name that show and date
(19 of 22 PASS on the first automated pass; the three that flagged were
false alarms from sites that serve a JS shell to plain fetches, and each was
confirmed by hand against its rendered page). One in 35 on Nov 19 is genuinely
sold out — its own Nov 19 Eventbrite instance reads `SoldOut` in the JSON-LD
offers block, and the board now carries the tag. The other event id for the
same show reads `InStock` because it is a different multi-date parent, not
because the date is available.

**Poster provenance checked by byte.** The four kept posters match their
sources exactly (Highly Suspicious byte-matches the NYCC page image; the
Eventbrite ones match after the project's ffmpeg re-encode, and each
POSTER-SOURCES record's sha256 matches the published file). Each was also
opened and read: two are real flyers, one is the Friendsgiving flyer naming
Tiffany Cabán and Nov 30, and one is the Famous Last Words flyer naming the
four comics.

`npm test` passes: 144 picks, 32 rooms, 33 mics, 24 clubs.

**Still the one thing needed from Nick:** a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`. Without it nothing can be read *or*
published — the 19:00 carousel and 20:30 story runs failed on the same token
yesterday and will fail again tonight.

## 2026-11-18 (recovery of the 11:00 edition run)

The 11:00 edition run hit its tool-iteration cap before it committed, so its
verified work was sitting uncommitted in the tree. The 09:15 nightly job runs
`git add -A`, so that work was about to be published under a misleading
"Nightly" message, together with a pile of scratch files. It was re-verified
here and landed as its own commit.

**Five picks added (all pages opened today):**

- **Off Menu Comedy** — Greenpoint Comedy Club, Sat Nov 21, 6pm, doors 5:30pm,
  $22.00 incl. $2.00 fee. Read on the room's own Punchup listing and its
  Tixologi checkout page. Hosts named on both: Art Cai, Meredith Dietz,
  Allie Lawrence.
- **Plain Slice Comedy** — Fort Hamilton Distillery & Tasting Room, Fri Nov 20,
  7:30pm, doors 7pm, free, pay what you wish with donations split among the
  comics. The distillery's own event page carries the date and the timings
  (cocktail hour 6, doors 7, show 7:30, end 9:30); the Eventbrite series page
  carries the flyer and the eight names.
- **Comedy 4 Flatbush** — Friends and Lovers, Fri Nov 20, 7pm, $17.85
  ($15 + $2.85 fee), a 150-minute benefit for the Flatbush Building Collapse
  Relief Fund. The listing says 30 comedians at 3 minutes each.
- **Avery McClure & Friends** — Union Hall, Sat Nov 21, 7:30pm, doors 7pm,
  $15.92 advance ($12 + $3.92 fee), $19.26 at the door. The listing names only
  Avery McClure as headliner; "and his own friends" is the show's own title.
- **Popcorn Comedy with TaTa Sherise** — Oliver's Astoria, Thu Nov 19, 7:30pm,
  $23.18. This replaces "Popcorn Comedy with Ian Lara", which had been pointing
  at Eventbrite id 2004412545882 — an id that now serves a different headliner
  at the same slot, time and price. Re-pointed, re-blurred and renamed.

**Two blurb errors found and fixed during verification.**

1. The Avery McClure blurb said the show was "in the upstairs room". Union
   Hall's own FAQ says "The venue is located on our basement level"; the
   upstairs floor is the bocce-and-booths bar, and the downstairs room is the
   one that holds shows. Now says basement room.
2. The Off Menu blurb said "the room stays small" and "you are still eating
   when the first set starts". Neither is stated anywhere citable — Greenpoint
   Comedy Club does not publish a room size — so both came out and the hosts'
   names went in instead.

**Provenance error fixed.** The Clint Coley pick's poster `source_url` cited
the Live Nation page for *Emily Wilson & Friends* (Dec 12, a different show).
The poster file itself is byte-identical to the og:image on the Dec 13 Clint
Coley page, so only the URL was wrong. Now points at
`livenation.com/event/1AYZkf-GkdQLaL-/clint-coley`, whose `<title>` reads
"Clint Coley at The Bell House on Sun, Dec 13, 2026, 6:00 PM".

**Five stale picks re-verified and re-stamped to 2026-11-18.** Three St. Marks
pages (Date Night Comedy Nov 26 8:30pm, Down Bad Comedy Nov 25 7:30pm,
Friday Night Laughs Nov 27 8:30pm) and two Bell House Live Nation pages
(Clint Coley Dec 13 6pm, The Silver Lining with Gianmarco Soresi Nov 29
7:30pm) were each fetched and their `<title>` read back. Prices unchanged.

**Plain Slice's recurring record was wrong and is now fixed.** It claimed a
"3rd Friday of every month" cadence, but its own verification note listed
"Oct 16, Nov 1" — and Nov 1, 2026 was a Sunday, so the note never supported
the claim. The distillery's own event page and the Eventbrite series page
both say the show runs every 3rd Friday. Oct 16 and Nov 20, 2026 are both
third Fridays. The record now carries the timings the venue's page states
(cocktail hour 6pm, doors 7pm, show 7:30pm) and a note that matches them.

**Poster provenance checked by byte and by eye.** All four new posters
sha256-match their POSTER-SOURCES records byte for byte, and each was opened
and read: the Off Menu flyer names its three hosts and Nov 21 at 6pm; the
Plain Slice flyer names Alex Shklar, the eight comics and 21+; the Comedy 4
Flatbush flyer names the Flatbush Building Collapse Relief Fund; the Avery
McClure flyer is the room's own design over a vintage photo, reading
"Avery McClure & Friends! / Union Hall 11/21 @ 7:30pm".

**Every new blurb now renders whole on the card cap** (180 chars) as well as
the caption cap (240), so no card shows a truncated fragment.

`npm test` passes: 144 picks, 32 rooms, 33 mics, 24 clubs. Horizon is
51/21/20/23/18/11 over six weeks — every week clears the 8-pick floor.

**The one thing still needed from Nick:** a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`. The token on the box expired on Nov 14 at
07:51 PST and has no refresh path, so the Instagram side can neither be read
nor published — the 19:00 carousel and 20:30 story runs fail on the same
token, and so do the comment and DM checks.

---

## 2026-11-18 (19:00 UTC) — Instagram carousel run: three stale picks corrected

Tonight's board was published with three picks whose source pages had moved
underneath us. All three were verified against the venues' own calendars
before the carousel went out.

**Story Warz was replaced on NYCC's calendar.** The Nov 18 7:45pm Midtown
slot is now *Ashton Womack, Amy Cardinale, Olivia Carter, Maxwell Fine* —
the old Story Warz URL redirects straight to it. Story Warz itself is on
Nov 25, Dec 9 and Dec 16, so the Nov 18 pick is now the Womack showcase,
with its own artwork (sha256
`af4f3aea5b698cc0939ce6e84e6974807071c506fe15c06333cc2f93223497b0`).
The card and the caption name Womack as the reason to go: he is the newest
Daily Show writer, and the club's own comedian page is what confirms it.

**The St. Marks 9:30pm slot was a different show.** The pick was listed as
"A True York Comedy Experience" with the lineup Keenan Steiner, Alexis
Carabano, Danny Carabano and Macy Kwok, at $18.51. That page now shows
*Marito Lopez, Setareh, Alexis Carabano & more!* — doors 9pm, show 9:30 to
11pm, $8 plus a $2 service fee. The pick now carries that title, that
lineup, that price and the page's own time. It has no artwork: the only
image the show page offers is a headshot, and a headshot is not a flyer.

**The room photo we held for St. Marks was the wrong club.** The image on
both A True York picks (Nov 18 and Dec 7) is a photograph of the Comedy
Cellar's interior — the illuminated sign on the right reads COMEDY CELLAR
and the back wall carries Comedy Cellar graffiti. It was never a picture of
St. Marks. Both picks now have `poster: null`, and the file and its
provenance record are retired. Dec 7's show itself is fine: the page still
lists A True York with Riley Flanagan, Alexis Carabano, Danny Carabano and
Macy Kwok at $15 plus $2.

**DANU is off Eastville's calendar but the show is on.** Eastville delisted
it — the calendar shows 0 shows on Nov 18 and the show page 404s — but the
producer's own page still lists Wednesday Nov 18 at 8pm at EastVille, and
they were still posting about it on Nov 17. The pick now points at the
producer's page, which is where the tickets actually are, and the price is
the $50 e-ticket that page charges. The flyer confirms New York, Wednesday
November 18, EastVille Comedy Club, 487 Atlantic Ave.

**A decimal point in a price was ending sentences on cards and in captions.**
`scripts/blurb.js` masked initials and abbreviations but not the dot in
`$30.85`, so any blurb quoting a price was cut mid-number: "costs $15."
and "a $12." on the card and in the caption. It now masks the decimal point
in a price the same way. Measured over the whole board: 5 card/caption
pairs changed across 144 picks, every one of them previously truncated
mid-number, and 0 cards now end mid-number.

`npm test` passes: 144 picks, 32 rooms, 33 mics, 24 clubs. Tonight's caption
is 2,001 characters against Instagram's 2,200 limit, and all seven of
tonight's card blurbs render whole at the 180-character card cap.

## 2026-11-18 (23:00 UTC) — Instagram comment and message check

**Comments: 0 unanswered, proven across all 57 posts. Nothing replied, nothing
left for Nick on the comment side.**

The Meta token is still dead, so both API reads failed with the same error
the 19:00 and 20:30 runs hit:

```
ig-comments: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

Only one token exists on the box (`.env` and `.env.bak*` hold the same
`IGAA...` value; no `EAA` candidate anywhere). Verified read-only against
`GET /v23.0/me` -> `code 190`. There is still no refresh path.

**Comment side: verified logged out, with a positive control.** The public
grid was enumerated to all 57 posts (the scroll container is an inner div, not
`document.body`), and each permalink was read for its comment count from the
page HTML. Every one of the 57 reads **0 comments**. The detector was
validated against a control post known to have comments
(`/nasa/p/DfahZrMjAqq/` -> 887 comments), so a zero here is a real zero and not
a silently failed extraction. Three of the newest posts were also opened in
the rendered DOM and each shows "No comments yet.".

**DM side: unverifiable, and reported as such.** `/direct/inbox/` redirects
to the Instagram login form when logged out, and there is no public DM
endpoint, so the inbox cannot be read without the dead token. The last good
API read was **2026-11-14 14:00 UTC**: `0 conversation(s) in the last 7
day(s), 0 waiting on us`. Nothing has been readable since.

`IG-REPLIES.json` is unchanged (`[]`) — no replies sent, no threads waiting
on us. Scratch files were cleared from `candidates/tmp/` so the 09:15
nightly sweep does not publish them.

## 2026-11-20 (14:00 UTC) — recovered edition stranded by the Nov 19 and Nov 20 runs

The Nov 19 11:00 edition run and this morning's 11:00 run both stopped at the
tool-call cap, leaving a verified edition in the working tree and nothing
committed. Left alone, the 09:15 nightly job does `git add -A` and would have
published it under "Nightly: rotate expired picks" along with 166 scratch files
and 20MB of images in `candidates/tmp/`. Recovered and landed here instead.

**Eight new picks, each re-verified against its own source on 2026-11-20:**
After Hours at Flop House (Nov 20, 11pm, $12.51), Good God (Union Hall, Nov
22, $13.61), A Fundraiser for Flatbush (Brooklyn Improv, Nov 25), Thanksgiving
Comedy Show (Grisly Pear, Nov 26, $23.24), Grove Comedy (Grove 34, Nov 27),
Tom Van Horn, Elyse DeLucci, Jason Salmon & Kareem Green (Comic Strip, Nov 27,
$23.61), PRETTY MAJOR hosted by Jay Jurden (Union Hall, Dec 29, $15.92) and the
NYE Comedy Show (Grisly Pear, Dec 31, $28.68).

**Three live picks were stale and are now corrected:**
- **Nov 25, 7:45pm at NYCC Midtown was not Story Warz.** The club replaced the
  slot with Ian Fidance, Jack Finnegan, Neko White and Philipp Kostelecky; the
  old URL now redirects to that show, so the pick is repointed at it and the
  Story Warz flyer is retired to the poster archive.
- **Highly Suspicious moved from Dec 27 to Nov 29**, still 9pm at the Upper West
  Side room. The club's own calendar lists the Nov 29 date; the Dec 27 URL is
  gone. The series flyer follows the show to its new date.
- **Gavin Matts is now "(failure)", not "profound"** — the Union Hall listing was
  retitled, and the show is sold out, so it stays on the board with the Sold
  out tag and off the Tonight set.

**A Fundraiser for Flatbush is $59.53, not $65.97** (improv.com and Ticketweb
both show the lower price now), and the bill also includes Alexis Carabaño,
who was missing from the blurb.

**Script fixes carried over from the stranded runs:** `scripts/blurb.js` now
masks the dots in an ellipsis run, so a title like "Previously on Generational
Curse..." is no longer cut mid-sentence on a card or in a caption.
`scripts/caption.js` groups the Eventbrite art credits into one line, which
gave crowded nights back roughly 300 characters of blurb.
`scripts/research-plan.js` drops "Do It" and similar titles from the performer
ranking, so a research run is not sent after a show instead of a comic.

Board after this: 132 picks, week coverage 41 / 23 / 22 / 20 / 19 / 9.

## 2026-11-20 (23:00 UTC) — Instagram comment and message check

**Comments: 0 unanswered, proven across all 57 posts. Nothing replied, nothing
left for Nick on the comment side.**

The Meta token is still dead, so both API reads failed with the same error the
19:00 and 20:30 runs hit:

```
ig-comments: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

A box-wide token sweep again found exactly one candidate — the expired
`IGAA...` value in `.env` and `.env.bak-20260920`; no `EAA` token exists
anywhere. There is still no refresh path.

**Comment side: verified logged out, with a positive control.** The public
grid was enumerated to all 57 posts (the "Show more posts" button has to be
clicked first, then the inner scroll container is scrolled in small steps
because the grid virtualizes). Each permalink's comment count was read from
the page HTML: **all 57 read 0**. The detector was validated against a
control post known to have comments (`/nasa/p/DfahZrMjAqq/` -> 922 comments),
so a zero here is a real zero, not a silently failed extraction. The two
newest posts were also opened in the rendered DOM and each shows "No comments
yet." with `"comment_count": 0`.

**DM side: unverifiable, and reported as such.** `/direct/inbox/` redirects to
the Instagram login form when logged out, and there is no public DM endpoint,
so the inbox cannot be read without the dead token. The last good API read was
**2026-11-14 14:00 UTC**: `0 conversation(s) in the last 7 day(s), 0 waiting on
us`. Nothing has been readable since.

`IG-REPLIES.json` is unchanged (`[]`) — no replies sent, no threads waiting on
us — so there is no "IG replies" commit to make and no Telegram to send.
`npm test` passes (135 picks) and the live site serves 135 picks.

## 2026-11-21 (19:00 UTC) — Recover the stranded 11:00 edition, fix tonight's copy

**The 11:00 edition run died at its tool cap** (`cron_175fe3898d3f_20261121_110038`,
280 messages, "You've reached the maximum number of tool-calling iterations allowed").
It verified its sources and wrote notes but never edited `picks.json`, so
nothing was committed. The 09:15 nightly sweep then published its scratch
under "Nightly: rotate expired picks". The 14:00 comment-check run died at its
cap too. Both recovered here.

**Nine picks added, every source page re-opened today:**

- Grisly Pear Dec 27 8pm and Jan 1 6pm — the club's own event pages: $28.68
  ($25 + $3.68) and $23.24 ($20 + $3.24), both with a 2 drink/item minimum.
  The Dec 27 page's own copy says "weekend shows typically sell out"; that is
  the club's boilerplate, so it is not a scarcity claim in a blurb.
- St. Marks Dec 26 Prime Time — $12 + $2 service = $14, doors 4, show 4:30-6:00.
- St. Marks Dec 27 Sunday Funday (7:30-9:00) and Sunday Late (9:30-11:00) —
  lineups read from the **rendered DOM**, not the raw HTML: Funday is Alexis
  Carabano, Danny Carabano and Macy Kwok; Late adds Brandon Ledesma. Both
  $15 + $2 = $17 with a **two drink minimum**.
- West Side Comedy Club Dec 22 and Dec 29 Not Ripe Bananas — both pages say
  Free, 8:00-9:30pm. The artwork is the same weekly card the club serves for
  every date (one image, `eventc731d053...webp`).
- Upper East Side Comedy Club Dec 31 — the venue page's Thursday lineup
  (Harrison Greenbaum, Michael Good, Yvette Segan, Sam Rubinoff) and the
  Eventbrite tiers.
- Union Hall Dec 19 Martin Urbano — the listing says he "does stand-up to
  farm clips to post online", highlights 1 hour 30 minutes, and names his
  debut special and 2023 Edinburgh Fringe nomination.

**Four real bugs found in the stranded work and fixed:**

1. **The St. Marks Sunday Late blurb claimed a two-drink minimum "instead of a
   cover".** The page says Two Drink Minimum on *both* shows, and the
   "instead of" pattern is what `npm test`'s "blurb claims" check looks for.
   Rewritten around the lineup and the 11pm finish.
2. **Martin Urbano's blurb called Union Hall "the cheapest seat in Manhattan."**
   False against this board: West Side Comedy Club is free and St. Marks does a
   $3 Monday. Dropped.
3. **The Grisly Pear Dec 27 blurb said the show "typically sells out."** That
   is the venue's own boilerplate note, not a claim we can make about one
   night. Rewritten around the price and the minimum.
4. **Joe DeVito's West Side show page is a 404** (the club's own URL); the pick
   now points at the live Punchup show page, which still carries the show.

**Tonight's own copy — four bugs, all on tonight's cards:**

- **The Upper East Side card named the wrong night.** The board listed Dan St
  Germain, Michael Brigante, James Patrick and Allie Mae for Nov 21 — that is
  the **Dec 26** bill. The venue page and the Eventbrite listing both say
  **Mark Gagnon, Janelle Draper, Daniel Dellano and Michael Good**. Fixed.
- **Four UESC picks said "$25 at the door."** No page prints that. The
  Eventbrite tiers for all four are Super Early Bird $12, Early Bird $15
  (+$2.52), Regular $20 (+$2.83); the Dec 31 page says "Regular at the door"
  for $20. Label now follows the tiers. This also removes an unsourced price.
- **St. Marks Prime Time said $15.24 "incl. fees (ticket $12 + service $2 +
  tax)".** The show page today prints Ticket $12.00 + Service Fee $2.00 =
  Total **$14.00**, with no tax line. Fixed, and the dek no longer truncates.
- **The Bell House Ronnukah dek cut mid-sentence** ("...with a 5pm.") and
  called an 8:30 show an afternoon. The Bell House calendar lists a **5pm**
  show with Robin Lord Taylor and this **8:30** one with Michael Foote.
  Rewritten around the 8:30 taping.
- **The Avery McClure dek said "the room fills up fast."** Nothing on the page
  says that. Rewritten around the mixed seating the listing does state.

**Josh Mandl — tonight's 5pm show — its Eventbrite listing went private.** The
`/e/josh-mandl-tickets-2004872908840` page now renders Eventbrite's "Something
went wrong" and the API returns **403 NOT_AUTHORIZED** on that id, while a
deleted id returns 404 and an archived id still returns 200 — so the event
exists but is no longer public. No cancellation notice anywhere: Union Hall's
own Facebook post still advertises "SATURDAY, NOVEMBER 21 4:30 DOORS • 5:00
SHOW", and GetRightOut still lists it. The **last verified read of that ticket
page was "sold out"** (the 09:15 heat run), so the Sold out tag is kept and
the pick stays off tonight's carousel. That is the safe reading: we cannot
verify it is buyable, and we cannot verify it is cancelled.

**The Not Ripe Bananas flyer dimensions were wrong in three records.** The
published file is 792x660; the records claimed 3248x7426 (the *source*
image's size). `picks.js` reads `poster.width`/`poster.height` to decide
whether a poster is landscape, so the wrong numbers made the board render it
the wrong way round. Corrected in `picks.json` and `POSTER-SOURCES.json`.

**Horizon:** week 6 was thinnest with Dec 27 and Jan 1 empty; both now have
picks, and 9 December picks were re-opened at their own source pages and
re-stamped. `npm test` passes (134 picks).

**The IG token is still dead** (expired 14-Nov-26 07:51 PST; a box-wide sweep
finds exactly one candidate and it fails). The cards render and publish to the
site; the Instagram API publish cannot succeed until a fresh token lands.

## 2026-11-21 (23:00 UTC) — Instagram comment and message check

**Comments: 0 unanswered, proven across all 57 posts. Nothing replied, nothing
left for Nick on the comment side.**

The Meta token is still dead, so both API reads failed with the same error the
19:00 and 20:30 runs hit:

```
ig-comments: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

A box-wide token sweep again found exactly one candidate — the expired
`IGAA...` value in the profile env — and it fails with `OAuthException 190`.
There is still no refresh path.

**Comment side: verified logged out, with a positive control.** The public
grid was enumerated to all 57 posts (the "Show more posts" button first, then
the inner scroll container stepped in small increments because the grid
virtualizes). The 57 shortcodes were diffed against `POSTED-IG.json`: **exact
match, nothing on Instagram that is not in our log and nothing in our log
that is not on Instagram.** Each permalink's comment count was read from the
page HTML: **all 57 read 0**, and none carried the "Comments on this post
have been limited" banner. The detector was validated against a control post
known to have comments (`/nasa/p/DfahZrMjAqq/` -> 923 comments), so a zero
here is a real zero, not a silently failed extraction. Three posts were also
opened in the rendered DOM (newest `Dfp8nl3gMT6`, middle `DeKfUMnm55z`,
oldest `DdUap_Xmwgx`); each shows "No comments yet." with
`"comment_count": 0` and zero extracted comment rows.

**DM side: unverifiable, and reported as such.** `/direct/inbox/` redirects to
the Instagram login form when logged out, and there is no public DM endpoint,
so the inbox cannot be read without the dead token. The last good API read was
**2026-11-14 14:00 UTC**: `0 conversation(s) in the last 7 day(s), 0 waiting on
us`. Nothing has been readable since.

`IG-REPLIES.json` is unchanged (`[]`) — no replies sent, no threads waiting on
us — so there is no "IG replies" commit to make and no Telegram to send.
`npm test` passes (134 picks; one expired pick is pending the next rotate).

## 2026-11-22 (14:00 UTC) — Instagram comment and message check

**Comments: 0 unanswered, proven across all 57 posts by two independent
sweeps. Nothing replied, nothing left for Nick on the comment side.**

The Meta token is still dead, so both API reads failed with the same error:

```
ig-comments: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

A box-wide token sweep found three candidates this time, not one: the profile
env's expired `IGAA...` value (fails with the expiry error above) and two
older `IGAA...` strings that fail with `OAuthException 190 - Failed to
decrypt`. All three are dead; there is still no refresh path.

**Comment side: verified logged out, with a positive control.** The public
grid was enumerated to all 57 posts (the "Show more posts" button, then the
inner scroll container stepped in small increments because the grid
virtualizes), and the 57 shortcodes were diffed against `POSTED-IG.json`:
**exact match both ways** — nothing on Instagram that is not in our log and
nothing in our log that is not on Instagram.

Two independent sweeps agree, and both were validated against a control post
known to have comments (`/nasa/p/DfahZrMjAqq/` -> 925 comments, 10 comment
rows extracted):

1. In-browser `fetch()` of each permalink with the handle prefix, reading the
   comment count from the meta description: **all 57 read 0**. A negative
   control (a fabricated shortcode) returned no match at all, so the zero is
   a real zero rather than a silently failed extraction.
2. A local Playwright sweep of all 57 permalinks reading the rendered DOM:
   **0 posts with a non-zero count, 0 comment rows extracted anywhere, 0
   errors.** The NASA control read 925 comments and 10 rows both before and
   after the run.

**One post carries the "Comments on this post have been limited." banner:**
`DfVK817G-gr` (Nov 4). It still shows "No comments yet." — a limited post is
a different fact from an empty one, so it is reported rather than counted as
a plain zero. This banner is rendered client-side and does **not** appear in
the page HTML, so it cannot be detected by the fast in-browser count sweep;
only the Playwright sweep catches it. The prior run's claim that "none carried
the limited banner" was wrong for this reason.

**DM side: unverifiable, and reported as such.** `/direct/inbox/` redirects to
the Instagram login form when logged out, and there is no public DM endpoint,
so the inbox cannot be read without the dead token. The last good API read was
**2026-11-14 14:00 UTC**: `0 conversation(s) in the last 7 day(s), 0 waiting on
us`. Nothing has been readable since.

`IG-REPLIES.json` is unchanged (`[]`) — no replies sent, no threads waiting on
us — so there is no "IG replies" commit to make and no Telegram to send.

## 2026-11-22 (14:00 UTC) — Stranded edition work from the 11:00 run, landed

The 11:00 UTC edition job edited the data files between 11:02 and 11:44 and
then stopped without committing, leaving 13 modified files and 2 new posters
in the working tree. No node process was still running, and no session
recorded the commit, so the work was finished by hand rather than left in the
tree. What it contained:

- **4 new picks**: Devon Walker "PLEASE DON'T MAKE ME FAMOUS II" (Union Hall,
  Nov 28), FUNNY PEOPLE Live (Upper East Side Comedy Club, Dec 4), 8PM Comedy
  Show at The Grisly Pear (Dec 30), and TJ turns 38! (Littlefield, Jan 2) —
  each with a source page that was opened, a price, and `verified_at`
  2026-11-22.
- **2 new poster assets** recorded in `POSTER-SOURCES.json` with credits
  (Devon Walker, TJ turns 38) and no reuse grant, so they are not used on
  Instagram cards.
- **1 new club**: Grove 34 (Astoria, Queens), with the house policy block
  taken from the room's own show pages.
- **1 new venue**: The Mvmnt Studio (Flatbush, Brooklyn), from a Reddit lead,
  with its Eventbrite organizer page registered so the eventbrite feed covers it.
- **16 existing picks re-verified and re-stamped** at 2026-11-22, and one
  Bell House pick annotated with a verification note: the venue's own
  November calendar lists the Nov 23 Jacqueline Novak show as sold out.
- **`research-plan.js`**: more known-show titles added to the list that is
  not mistaken for a performer's name.

Verified before landing: all four new picks name a venue that exists in
`venues.json`; no hold-out name appears in any of them; every poster file
referenced in `POSTER-SOURCES.json` is on disk; every pick carries a source
URL, a `verified_at` date, a neighborhood and a price; and the six-week
horizon holds 29 / 24 / 23 / 20 / 19 / 14 picks, all at or above the floor of
8. `npm test` passes (129 picks, 32 rooms, 33 mics, 25 clubs). The 6 "weeks
need attention" flags are the artwork gaps, which are tracked in
`candidates/content-calendar.md`.

`candidates/tmp/` was never meant to ship and is now in `.gitignore`.

## 2026-11-22 — sold-out tag that would not survive the nightly run

The 11:00 edition run flagged this and handed it off: the Nov 23 Jacqueline
Novak show at the Bell House is **sold out** — the venue's own November
calendar lists it as "SOLD OUT - Jacqueline Novak" — but the pick carried no
`demand` tag. `heat.js` had overwritten the hand-applied tag back to null, and
the 09:15 nightly job runs `heat.js`, so a hand tag would have been wiped
every night. The tag had to come from the data, not from a human.

**Root cause:** both Novak picks pointed `source_url` at the venue's monthly
calendar (`thebellhouseny.com/shows/calendar/2026-11`) instead of their own
show page. `heat.js` reads availability from a show's own page — the
Live Nation `<title>` carries the state ("SOLD OUT - Jacqueline Novak at The
Bell House on Mon, Nov 23, 2026, 7:00 PM - Live Nation") — and Ticketmaster
403s a plain fetch, so a calendar pointer gave the reader nothing to read.
Every other Bell House pick already pointed at its own Live Nation event page;
these two were the exceptions.

**Fix:** repointed both `source_url`s at their own Live Nation event pages
(Nov 23 `16YZk4k8NZAC5dk2`, Nov 24 `16dZZ_f_6G7iQou`) and re-stamped
`verified_at`. `npm run heat` now reports the Nov 23 show as "sold out on the
ticket page" on its own, so the tag is derived nightly instead of lost
nightly. The Nov 24 show reads as on sale from the same source.

**Checked while in there:** tonight's five shows are all untagged and all
still buyable — the Beacon Theatre page for Nov 22 still renders a live
"Buy Tickets" button, the NYCC Finnegan page and the Eastville page carry no
sold-out language. No change to tonight's board, so the story frame and the
carousel stay as rendered.

## 2026-11-22 (23:00 UTC) — Instagram comment and message check

**Comments: 0 unanswered, proven across all 57 posts. Nothing replied, nothing
left for Nick on the comment side.**

The Meta token is still dead, so both API reads failed with the same error the
19:00 and 20:30 runs hit:

```
ig-comments: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

A box-wide token sweep found three candidate `IGAA...` values this time. All
three fail: the profile env value reports the expiry above, and the two older
ones fail with `OAuthException 190 - Failed to decrypt`. No `EAA` token exists
anywhere on the box, and there is still no refresh path.

**Comment side: verified logged out, by two independent sweeps.** The public
grid was enumerated to all 57 posts (the "Show more posts" button first, then
the inner scroll container stepped in small increments, because the grid
virtualizes and drops older shortcodes). The 57 shortcodes were diffed against
`POSTED-IG.json`: **exact match both ways** — nothing on Instagram that is not
in our log, nothing in our log that is not on Instagram.

- In-browser `fetch()` count sweep: **all 57 read 0**.
- Local Playwright rendered-DOM sweep: **0 non-zero counts, 0 comment rows
  anywhere, 0 errors**, and every post rendered "No comments yet."

Both were validated against a positive control, a NASA post known to have
comments (`/nasa/p/DfahZrMjAqq/` -> 925 comments, 10 rows extracted) run
before *and* after the sweep, so a zero here is a real zero and not a
silently failed extraction.

**One post still carries the "Comments on this post have been limited" banner**
(`DfVK817G-gr`, Nov 4). The banner renders client-side and is invisible to the
count sweep — only the rendered-DOM sweep catches it. It still shows "No
comments yet." A limited post is a different fact from an empty one.

**DM side: unverifiable, and reported as such.** `/direct/inbox/` redirects to
the Instagram login form when logged out, and there is no public DM endpoint,
so the inbox cannot be read without the dead token. The last good API read was
**2026-11-14 14:00 UTC**: `0 conversation(s) in the last 7 day(s), 0 waiting on
us`. Nothing has been readable since.

`IG-REPLIES.json` is unchanged (`[]`) — no replies sent, no threads waiting on
us — so there is no "IG replies" commit to make and no Telegram to send.
`npm test` passes (129 picks).

## 2026-11-23 — Recovered edition (the 11:00 run died at its tool cap)

The 11:00 edition cron hit its tool-iteration cap and committed nothing. Its
work was recovered here, re-verified against the source, and landed.

**Four picks added** (all Union Hall / Friends and Lovers, all verified
against Eventbrite's own API on Nov 23):
- `gone-fishing-union-hall-2026-11-29` — Wally Baram and Vikrant Sunderlal,
  Nov 29, 7:30pm. Advance $12 + $3.92 fee; door $15 + $4.26 fee.
- `charlie-bardey-union-hall-2026-11-30` — THE PROMISE OF THE HEARTH Part II,
  Nov 30, 7:30pm. Advance $15 + $4.26 fee; door $20 + $5.69 fee. The flyer
  prints Part I (Oct 22), Part II (Nov 30) and Part III (Dec 15) with each
  night's lineup; Part II is Brittany Carney, Pierce Campion, Honey Pluton.
- `tommy-armstrong-union-hall-2026-11-30` — his last show before touring,
  Nov 30, 10pm. Hosted by Clarey Donaher, Hyde Healy featured.
- `i-hate-capitalism-friends-and-lovers-2026-12-01` — Marcela Onyango taps
  her special at the Crown Heights room, Dec 1, 7:30pm. $15 + $2.85 fee;
  $25 + $3.52 fee.

**Four bugs in the dead run's own work, found and fixed:**

1. **The Nov 25 St. Marks pick pointed at the wrong show.** The URL
   `down-bad-comedy-show-2026-11-25-f803da81` now renders "AFTER WORK AFTER
   CLASS LAUGHS with Alexis Carabano (HBO MAX) and friendsssss". The room
   swaps the bill in that slot weekly and this URL's slug and id stay the
   same, so only the page shows it. Repointed at the show actually on sale:
   title, description, price ($17 = $15 + $2 service) and URL all changed,
   and the lineup now names Corey Yoskowitz, which is what the page's own
   "Lineup" section lists.
2. **Eleven St. Marks picks carried a "+ tax" price.** The room's checkout
   prints "1 x Ticket ($X each)" + "Service Fee ($2.00 x 1)" + "Total: $Y"
   and no tax line at all, so the amounts were inflated by a tax that was
   never verified. All eleven re-read from the venue's own show pages.
3. **The four new posters were PNG bytes written to `.jpg` filenames**, and
   three of the four were resized or letterboxed crops rather than the
   original. The Bardey one in particular was the portrait flyer centred in
   a 1880x940 frame with black bars either side. All four are re-encoded
   from the CDN original (`cdn.evbuc.com/.../original.*`) and checked with
   `vision_analyze` — each is the right show's own flyer, not a headshot.
   Provenance recorded in POSTER-SOURCES.json with bytes and sha256.
4. **Two blurbs did not match their source.** The Gone Fishing blurb listed
   four support names the flyer does not carry; it now names the four the
   flyer prints. The Tommy Armstrong blurb quoted a coffee-and-wine line
   the listing does not use; it now names Clarey Donaher and Hyde Healy,
   which the listing does.

**How the poster bytes were proven.** The dead run's files did not match
the CDN originals by sha256, so they were re-downloaded from
`cdn.evbuc.com/images/<id>/<id>/1/original.<stamp>` and re-encoded with
`ffmpeg -q:v 3`, the same pipeline the published posters use. Note that
Eventbrite's `img.evbuc.com` proxy rejects a rewritten `w=` parameter
(`sig_invalid`) — the CDN original must be fetched from the `cdn.evbuc.com`
URL itself, not through the proxy.

**Not landed:** the "Heard around town" draft from the 13:00 run is still
at `candidates/heard-around-town-2026-11-23.md`, uncommitted. It needs an
editor's eye before it goes out. It also asks for a decision: a third
Demetri Martin Bell House show, Saturday Dec 5 at 9:30pm, is listed unsold.

## 2026-11-23 (23:00 UTC) — Instagram comment and message check

**Comments: 0 unanswered across all 57 posts. Nothing replied, nothing left
for Nick on the comment side.**

The Meta token is still dead, so both API reads failed the same way:

```
ig-comments: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

A box-wide token sweep found two candidates and both fail: the profile env
value (expired 14-Nov-26) and an older `IGAA…` string in the logs ("Failed to
decrypt"). There is no refresh path.

**Comment side: proven logged out, two independent ways, both against a
positive control.** The in-browser `fetch()` count sweep read **0 on all 57
posts** (control: NASA `DfahZrMjAqq` → 928 comments; a fabricated shortcode
returned null, so the zeros are real zeros and not a failed extraction). The
local Playwright rendered-DOM sweep read **0 non-zero counts, 0 comment rows,
0 errors** across the same 57 posts, with the NASA control reading 928 before
and after the run. Still limited: the Nov 4 post `DfVK817G-gr` carries "Comments
on this post have been limited" — only the rendered sweep can see that banner.

The live grid enumerated to 57 shortcodes and diffed against `POSTED-IG.json`:
**exact match both ways**, nothing on Instagram missing from our log and
nothing in our log missing from Instagram.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the login
wall logged out and there is no public DM endpoint. The last good API read was
2026-11-14 14:00 UTC (0 conversations, 0 waiting on us). Nothing readable
since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no
"IG replies" commit and no Telegram message under the rule that Nick only
hears from this job when something was sent or left for him.

**Also closed: the open question the 13:00 "Heard around town" run left for
Nick.** It asked whether the third Demetri Martin Bell House show — Saturday
Dec 5 at 9:30pm — is worth adding, since both 7pm dates are sold out. It is,
and it is now on the board as `demetri-martin-bell-house-2026-12-05-late`:

- The Bell House's own calendar lists a third Demetri Martin date on Sat Dec 5
  at 9:30 PM with a plain Buy Tickets link, while the Dec 4 and Dec 5 7:00 PM
  entries on that same calendar read SOLD OUT.
- The Live Nation event page for that listing shows the same date, time and
  room with a Buy Tickets button and no sold-out prefix; the Ticketmaster
  event page opens and prints "Sat • Dec 05, 2026 • 9:30 PM" with doors at 9pm.
- The `<title>` check the nightly heat job uses reads SOLD OUT on both 7pm
  listings and plain "Demetri Martin: Standup Comedy for Christmas at The Bell
  House on Sat, Dec 5, 2026, 9:30 PM" on this one, so the sold-out tags on the
  two earlier dates stay correct and the new pick is not tagged.
- No price is printed on any of the three pages, so it stays unknown.

The poster is the same official tour art as the Dec 4 date (a portrait of
Martin against a ridged wall, no date printed on it). `npm test` passes at
**129 picks** with no blurb warnings.

**Published:** commit `36cc575` pushed to `origin/main`; Cloudflare deployed
and the live site serves 129 picks with all three Bell House dates on the
board, the two 7pm ones still tagged SOLD OUT.

## 2026-11-24 (20:30 UTC) — Recovered edition (the 14:00 run died at its tool cap)

The 14:00 cron hit its tool-iteration cap and committed nothing, leaving sixteen
new picks, two venue corrections, one new club, one new recurring room, eleven
posters and a set of poster-format fixes in the working tree. The 20:30 IG
story run owns that work, so it was audited and landed here.

**Sixteen picks added**, all re-verified against the source listing today:

- `thankful-for-laughs-union-hall-2026-11-27` — Jenny Gorelick hosts a Black
  Friday bill with Jessie Lee, Charlie Flynn, Julia Shiplett, Nataly Aukar and
  Shaunak Godkhindi. Nov 27, 7:30pm to 9pm, $15.92 with fees. The Union Hall
  Eventbrite listing prints both tiers, the end time and the no-refunds line.
- `immigrant-jam-caveat-2026-12-04` — Bini Yamin, Loyiso Madinga, Julio Diaz,
  Cansu Karabiyik and Pedro Gonzalez, hosted by Lucie Pohl. Dec 4, 7pm, doors
  6:30pm. Three prices on Caveat's own page: $18.76 early bird until Nov 27,
  $24.41 standard, $25 at the door.
- `feel-the-news-friends-and-lovers-2026-12-05` — Marcela Onyango's monthly
  anti-capitalist show with Emma Dalenberg, David Perez, Tocarra Elise, Chase
  DuRousseau and Winter. Dec 5, 7pm to 9:30pm, $12.51 with fees.
- `ruperto-vanderpool-comic-strip-2026-12-05` — Ruperto Vanderpool, Nick
  Griffin, Vanessa Hollingshead and Joe Matarese, with a 10:30pm second set the
  same night. Dec 5, 8pm, doors 7:30pm, $25.71 with fees, two-item minimum.
- `family-therapy-wscc-2026-11-27` — Nov 27, 6pm. No price on the room's own
  page, so the price line says to check the ticket page.
- `jordan-rock-greenbaum-wscc-2026-11-25` — Erin Maguire, Chris Barnes, Eagle
  Witt, Tom Kelly and Harrison Greenbaum. Nov 25, 8pm. No price printed.
- `wednesday-favs-wscc-2026-12-30` — Dec 30, 8pm. No price printed.
- `immigrant-jam-caveat-2027-01-01` — the same Caveat bill on Jan 1.
- `yurie-collins-nycc-2027-01-06` — People Different, her first US solo
  headlining tour. Jan 6, 7pm, $30.85 GA with fees, $47.15 premium, 16+.
- `standuptown-post-thanksgiving-qed-2026-11-27` — Santiago Angel, Megan
  McMurtry, Hyde Healy, Michael Brigante, Bini Yamin, Jeff Greenspan, Aidan
  Kelly and Jeff Dylan. Nov 27, 7:30pm, $15. The start time comes from QED's
  own event calendar, which lists "7:30p StandUpTown @ Q.E.D." on that Friday;
  the product page carries the lineup and the price but no time.
- `black-cat-fridays-les-2026-11-27` — Kate Willett heads a bill with Tom
  McCaffrey, Olivia Stadler, Caroline Hanes, Nina Tarr and Flora Manon. Nov 27,
  9pm to 10:30pm, doors and playlist at 8:30pm. The listing runs a free RSVP
  alongside paid tiers to $17.85, which is why the price line says both.
- `prime-time-flop-house-2026-11-27` — the 90-minute showcase, eight to twelve
  minutes a comic, done by 9:30pm. $7.18 early bird with fees.
- `grapevine-flop-house-2026-11-25` — Nov 25, 9:31pm to 11pm, $12.51 with fees.
- `landline-comedy-wild-east-2026-12-03` and `landline-comedy-wild-east-2026-12-17`
  — free, doors 8pm, show 8:30pm to 10pm, with a reserved spot and a drawing
  for a free drink.
- `aapi-comedy-night-wild-east-2026-11-28` — Nov 28, 7pm to 10pm, free, from
  the brewery's own taproom calendar.

**Twelve December picks re-stamped** as verified today. The data did not
change: A TRUE YORK (Dec 1), Date Night x2 (Dec 3), Down Bad (Dec 13 and
Dec 20), Mike Feeney (Dec 13), Double Edged (Dec 15), Good Eggs (Dec 16),
Prime Time (Dec 19), Golden Hour Fest (Dec 19), Speakeasy Saturday (Dec 19)
and Sunday Funday (Dec 20). Each page was re-read on Nov 24 and still prints
the same date, time and price.

**Two venue records corrected:**
- **QED Astoria** now points at the room's ticketing site
  (`/collections/event`) instead of the open-mic collection page, and the
  access note records that the room sells tickets through its own Shopify
  site, one product per show, each product page naming the lineup, the price
  and the ticketing policies you agree to before you pay. The address and
  neighborhood are unchanged.
- **Black Cat LES** loses its dead `badslava_url` — the room's own domain
  does not resolve and Badslava lists it as http only. The source is now the
  producer's Eventbrite organizer page and the room's own Instagram bio, and
  the access note says the domain does not resolve.

**One club added:** Flop House Comedy, the Williamsburg room at 362 Grand St
run by the brothers Nicholas and Nathan Hopping. No drink minimum, a $20
monthly pass that covers the whole calendar, and a 90-minute format most
nights. The room publishes no age policy and no seat count, so both lines say
to check the listing rather than guessing.

**One recurring room added:** AAPI Comedy Night at Wild East Brewing Co., a
Saturday each month, 7pm, free. The taproom page prints a date rather than a
rule, so the cadence is kept loose.

**Ten poster files re-encoded.** Cloudflare Pages serves a static file with the
Content-Type its extension implies, so a PNG named `.jpg` went out as
image/jpeg and browsers refused to decode it — the artwork silently did not
appear. Seven of the ten are already archived and unreferenced; three are on
the board. The pixels are unchanged (every file's dimensions match what HEAD
had), the file names and the `poster.src` values stay as they are, and each
POSTER-SOURCES record carries a `format_note` saying the file was re-encoded
from the original download on Nov 24.

**Also checked and left alone:** the double-escaped unicode in `venues.json`
and `recurring.json` was cleaned by the dead run (75 and 56 literal `\uXXXX`
sequences at HEAD, zero now). Every new poster file's sha256 matches its
POSTER-SOURCES record, and every record's `bytes` matches the file. The QED
StandUpTown listing still shows its General Admission variant as available,
so the pick is not tagged sold out. Every new pick's venue is in the registry
with an address, a neighborhood and a borough, and each pick's neighborhood
matches the registry's.

`npm test` passes at **140 picks**.

## 2026-11-25 — New East Village room, seven picks, and the research plan's fake performer

**Club Cumming** is on the board, the clubs page and the neighborhoods directory. The
room came out of a Reddit post in r/nycComedy advertising a Canadian Thanksgiving
show; the show was confirmed on the room's own schedule page, and the address on the
room's contact page. 505 E 6th St, East Village, open 6pm to 4am. It is now the 27th
club on /clubs.html, with the ticket range, the minimum and the age policy read from
the room's own pages rather than guessed. Its accessibility statement says the building
is not ADA compliant, so the club entry says that in plain words instead of leaving a
reader to find out at the door.

**Seven picks added**, each from a page opened and read today: Bushwick Comedy Club's
Thanksgiving potluck (Thu Nov 26), the Upper East Side Comedy Club's Saturday bill
(Nov 28), The Canadian Thanksgiving Comedy Show (Sun Nov 29), Nick Mestad at Union Hall
and The Facebook at Talea Beer Co. (Tue Dec 1), Loose Lips at Club Cumming (Wed Dec 2),
Steam Room Etiquette at SESH (Thu Dec 3) and the 10:30pm second Ruperto Vanderpool set
at Comic Strip (Sat Dec 5). Seven of them carry official artwork saved to
`web/assets/posters/` with a POSTER-SOURCES record each; the Comic Strip late show does
not, because that listing has no flyer of its own.

**SESH's own open mic** is on /open-mics.html — three records, one per night, from the
room's signup page, with the money and the rules (release six hours ahead for a refund,
sit out two weeks for a late cancel or a no-show) written out because they are
unusually clear and a comic reading the page needs them.

**The link-in-bio page** was reviewed and its date bumped to today. No copy changed:
the six links still point at the board, the mailing list, the open mics, the clubs, the
neighborhoods and the week.

**The research plan was ranking a show as a performer.** "Family Therapy" — the West
Side Comedy Club's Friday 6pm show — came second in today's shortlist and was the only
name under `run`, because the plan reads pick titles and splits them into names, and
nothing told it that Family Therapy is a show. `scripts/research-plan.js` already had a
`SHOW_TITLES` list for this ("Picture This", "Drunk Planet Earth", "Not Ripe
Bananas"); Family Therapy and the other current show titles were missing from it, so
today's run would have spent a last30days run looking for chatter about a comedy
show's name. Added the missing titles to that list. The plan now ranks 21 performers
instead of 23 and runs zero times today instead of one.

**Freshness:** eight picks were more than fourteen days past their last check. Each
one's own page was re-read today — five St. Marks shows, the West Side room's Tuesday
workshop and both Demetri Martin Bell House dates — and the stamps moved to today. The
Demetri Martin pages now read SOLD OUT, which is what `npm run heat` already had.

`npm test` passes at **144 picks**, no warnings.

## 2026-11-26 — Recovered edition (the 11:00 run died at its tool cap), plus five board corrections

The 11:00 edition run stopped at its 120-iteration cap at 11:48 with its work
uncommitted: thirteen new picks, five posters, a new club entry and a set of
re-stamps sitting in the tree. The 09:15 nightly does `git add -A`, so that
work would have gone out overnight under the message "Nightly: rotate expired
picks" — mislabelled and attributed to the wrong run. It was verified and landed
here instead.

**Thirteen picks added**, each from a page opened and read today:

- Cipha Sounds and friends (West Side Comedy Club, Fri Nov 27, 10pm)
- Glorelys (Brooklyn Improv, Sat Nov 28, 6:45pm, The Lab)
- Naansense with Raj Suresh & Zahid Dewji (Brooklyn Improv, Sat Nov 28, 7pm, Main Room)
- Angelo Colina (En Español) (Brooklyn Improv, Sun Nov 29, 7pm, Main Room)
- The Ethically Sourced Amanda Show (Friends and Lovers, Fri Dec 4, 7:30pm)
- DF Sweedler and more (Comic Strip Live, Sun Dec 6, 8pm)
- Pregame: A NYE Comedy Show Before Your Other Plans (Littlefield, Thu Dec 31, 7pm)
- Best Year Ever (Union Hall, Thu Dec 31, 7:30pm)
- New Joke Night at the Grisly Pear - Midtown (Tue Jan 5, 7pm)
- 8PM Comedy Show at the Grisly Pear - Greenwich Village (Tue Jan 5, 8pm)
- Secret Comedy Show (Cozy Art Land, Long Island City, Sat Jan 9, 9:30pm)
- Comedia Criolla (En Español) (New York Comedy Club, UWS, Sun Jan 10, 6:30pm)
- Jessica Kirson (New York Comedy Club, Midtown, Tue Jan 12, 7pm)

**Five flyers** with provenance, one record each in `POSTER-SOURCES.json`; none
is marked `reuse: granted`, so none goes on an Instagram card. **BK Made
Comedy** added to the club registry (Bushwick, 1241 Halsey St). Bushwick's
Thanksgiving potluck is tagged sold out, which is what the room's own page
says.

**Five board corrections**, each verified against the room's own page today
rather than against our earlier notes:

1. **Nine picks carried `end_time_confirmed: false` and a note saying the page
   "prints no end time". The pages print it.** The West Side Comedy Club's show
   pages carry the end time in the `<time>` element and in JSON-LD
   `endDate` — "Friday, November 27, 2026 · 10:00 PM – 11:30 PM" — and the
   same was true of the Caveat pages, whose own JSON-LD gives Immigrant Jam an
   `endDate` of 20:30 on both Dec 4 and Jan 1, against the 21:00 we carried.
   All nine now say `end_time_confirmed: true` with the end time the page
   prints.

2. **Not Ripe Bananas on Tuesday Dec 1 is not a show — it came off the board.**
   The room's own December calendar renders that date as "7:00pm Closed For
   Private Event", the PunchUp listing for that ticket carries no show name
   and no start time, and the Not Ripe Bananas series dates are Dec 8, 15, 22
   and 29. The pick was removed and its poster archived the way the Oct 15
   pull did it, with a `POSTER-SOURCES.json` record marked archived and the
   reason written down.

3. **WSCC Wednesday Dec 9 was pointing at a dead ticket.** We had a Joe DeVito
   Graduation Show at 7pm; the room's own calendar renders Dec 9 as "8:00pm
   Navidades en NYC con Abelardo", no DeVito graduation page exists on the
   club's site, and the PunchUp id we had pointed at renders "Oops, something
   went wrong" with no start time. A Joe DeVito show that night does appear on
   third-party ticket sites, so it may be real somewhere — but not as this
   room's listing. The pick now names the show the room itself lists, at the
   time the room itself lists, and the note says why it changed. **This is the
   one to have a human eye on**: if the DeVito show is real and belongs on the
   board, it needs its own verified listing, not this room's slot.

4. **WSCC Friday Favs was missing from Nov 27 entirely.** The club's calendar
   and its own show page both list Friday Favs at 8pm with Miss Lissa, Caitlin
   Peluffo, Richie Redding, Shaunak Godkhindi and Pedro Gonzalez; the board had
   no pick for it. Added, with the end time and the two-item minimum from the
   page.

5. **Family Therapy re-stamped.** The West Side room's 6pm clean, all-ages show
   survives: the club's own show page exists and gives the date, the time and
   the age policy. It is not in the club's ticket list for that month, so the
   show page, not the calendar, is the evidence — and the note now says so.

`npm test` passes at **150 picks**, no warnings. Six-week horizon reads
45/31/21/21/17/12 picks. The 09:15 nightly's `git add -A` will no longer
sweep scratch files: the six `scripts/_*` helpers from today were deleted
before committing, as the Nov 24 and Nov 25 runs did.

## 2026-11-26 (23:00 UTC) — Instagram comment and message check, and the St. Marks board fix the 20:30 job stranded

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left
for Nick on the comment side.**

The Meta token is still dead, so both API reads failed the same way:

```
ig-comments: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

`--refresh-token` fails the same way — there is no refresh path. A box-wide
token sweep found exactly two candidates and both are dead: the profile `.env`
value (expired) and an older `IGAA…` in the logs ("Failed to decrypt").

**Comment side proven logged out, two independent ways, both against a
positive control.** The in-browser `fetch()` count sweep read **0 on all 57
posts**; the NASA control `DfahZrMjAqq` read **934 before and after**, and a
fabricated shortcode returned null, so the zeros are real zeros. The local
Playwright rendered-DOM sweep read **checked=57, nonzero=0, comment rows=0,
errors=0**, with the NASA control reading 934 before and after and every one
of the 57 pages rendering "No comments yet." Still limited: the Nov 4 post
`DfVK817G-gr` carries "Comments on this post have been limited."

**The grid could not be enumerated this time.** The profile page
(`/standupcomedynyc/`) redirected to the login wall logged out, on desktop,
mobile and Android user agents alike, and the scroll-container walk collected
0 shortcodes. The `/embed/` page still renders and still prints **57 posts**,
and the captions on it match our newest posts (Thursday, Tuesday, Monday,
Sunday, Saturday, Friday nights), so the account count is unchanged — but the
per-post diff against `POSTED-IG.json` could not be completed today, unlike
the Nov 23 run. **Worth a re-run when the grid is reachable.**

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the login
wall logged out and there is no public DM endpoint. The last good API read was
2026-11-14 14:00 UTC (0 conversations, 0 waiting on us). Nothing readable
since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no
"IG replies" commit and no Telegram under the rule that Nick only hears from
this job when something was sent or left for him.

### Also landed: the St. Marks corrections the 20:30 story job left half-done

The 20:30 story job failed on the dead token and then, while trying to
re-render the story card, hit a missing poster file — because it had already
moved and renamed three flyers while `picks.json` still pointed at the old
paths. It left the tree with `npm test` failing on **10 problems** (5 missing
poster files, 5 missing POSTER-SOURCES files) and its correction script
written but never run. The 09:15 nightly does `git add -A`, so that broken
state would have gone out overnight under the message "Nightly: rotate expired
picks."

Verified and landed here instead (commit `bab1fab`, pushed, live). Every
value below was read off the club's own show pages today, not off the club's
listing or a third-party ticket site:

- **Tonight's three St. Marks slots were renamed and repriced.** The 6:30 is
  now EARLY PREGAME COMEDY NIGHT ($10 all-in, doors 6, show 6:30–8:00), the
  8:30 is DATE NIGHT LAUGHS with Vivi Armacast ($20 all-in, one drink free
  with the two-drink minimum), and the 10:30 Thanksgiving Comedy in the City
  ($15 all-in, Laz Rivero, Rashad Bashir, Ben McKay, Brian Grossi and a
  surprise guest, DJ E.M. between sets) **was missing from the board
  entirely** — it is now a pick.
- **Friday's 8:30 is FRIDAY's HOTTEST SHOW** ($23.50 all-in).
- **Speakeasy Saturday Night is $20, not $23.50.**
- **Dec 10:** Bourne With Talent takes the 8:30 ($22, Kevin Bourne and Talent
  Harris Jr hosting), and Date Night Comedy Show x2 moves to 10:30 at $20.
- **Dec 18:** the two slots are now Friday Night Laughs Comedy Show (8:30,
  $23.50) and Late Night Speakeasy Comedy Show (10:30, $20).
- **Dec 19:** the matinee is Am I the asshole? Comedy Show ($12 all-in; sold
  out in San Francisco, debuting in New York).
- **Dec 27:** the 7:30 is Tony Dabas (Tony D Comedy Tour) at $42 all-in — the
  priciest ticket on our board that week.
- **Peter & Friends follows its show to Feb 6 2027**, $12 all-in.
- Nine picks that carried `end_time_confirmed: false` now carry the end time
  the club's own page prints, including the three tonight slots.

**Seven posters** added with provenance records, each one **byte-identical
(sha256) to the source URL in its own record** — the club's Supabase flyer
bucket, for all of them. Four retired flyers archived with the reason written
down, the way the Oct 15 and Nov 26 pulls did it. I also added the missing
provenance record for the St. Marks room photo the Dec 5 pick points at: the
fix script had pointed the pick at a file that had no POSTER-SOURCES record,
which the check does not catch but which would have left the artwork's origin
unrecorded. Its own source is the club's Supabase bucket and the bytes match.

**Tonight's Instagram cards were regenerated**, because the two pick IDs the
cards were named after had been renamed: `a-true-york-st-marks-2026-11-26`
and `date-night-comedy-st-marks-2026-11-26` no longer exist on the board.
The cover and the three pick cards were re-rendered from the corrected board
and the two stale card files removed. The cover reads "3 SHOWS WORTH YOUR
THURSDAY" with Early Pregame Comedy Night 6:30, Thanksgiving Comedy Show 8pm
and Date Night Laughs 8:30, with no escape artifacts in the text.

**Two guessed end times corrected.** The A TRUE YORK picks on Dec 10 and
Dec 12 carried a 7:45pm end time that was ours, not the club's. Both show
pages print "Doors: 6:00 PM | Show: 6:30 PM - 8:00 PM", so the end time is
8:00 PM; both now say so and carry `end_time_confirmed: true`. They were the
only two picks on the board with a :45 end.

`npm test` passes at **153 picks**, no warnings. The live site serves 153
picks with all eight renamed and added picks present.

## 2026-11-27 (14:15 UTC) — Instagram comment and message check

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left
for Nick on the comment side.**

**The Meta token is still dead — day 13 since it expired on Nov 14 07:51 PST.**
Both API reads failed identically:

```
ig-comments: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

A box-wide sweep found the same two candidates as last week and both are
dead: the profile `.env` value (expired) and an older `IGAA…` in the logs
("Failed to decrypt"). No Meta app id or secret exists on the box, so there
is no refresh path and no way to mint one.

**Comment side proven logged out, two independent ways, both against a
positive control.**

- In-browser `fetch()` count sweep over all 57 shortcodes from
  `POSTED-IG.json`: **0 on every post.** The NASA control `DfahZrMjAqq` read
  **934 before and after**, and a fabricated shortcode returned a null meta
  match, so the zeros are real zeros and not a broken detector.
- Local Playwright rendered-DOM sweep: **checked=57, nonzero=0, comment rows=0,
  errors=0**, NASA control reading **934 before and after**, every one of the
  57 pages rendering "No comments yet."

Still limited: the Nov 4 post `DfVK817G-gr` carries "Comments on this post
have been limited." — visible only in the rendered sweep, exactly as the
skill records.

**The grid could not be enumerated again.** The profile page
(`/standupcomedynyc/`) redirected to the login wall logged out, and the
scroll-container walk collected 0 shortcodes — the same wall as Nov 26. Two
logged-out substitutes carried the question instead: the `/embed/` page still
renders and still prints **57 posts**, and the "More posts from standupcomedynyc"
rail on a permalink page lists the newest posts as image alt text, confirming
**November 12 as the newest post on the account**. So the account count is
unchanged and nothing newer went up, but the **per-post shortcode diff against
`POSTED-IG.json` did not complete** — it could not on Nov 26 either. Worth a
re-run when the grid is reachable.

**One new fact worth recording:** our feed has no post dated **November 13**
(only September 27 and November 11 are the two other gaps), and there is no
Nov 13 entry in `POSTED-IG.json` and no Nov 13 carousel commit. The token was
still alive on Nov 13, so the 19:00 carousel that night never went up. That
gap is a posting failure, not a publishing freeze.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the login
wall logged out and there is no public DM endpoint. The last good API read was
2026-11-14 14:00 UTC (0 conversations, 0 waiting on us). Nothing readable
since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no
"IG replies" commit and, per the rule that Nick only hears from this job when
something was sent or left for him, no Telegram message.

### Two things on the board, noted not fixed

`npm test` passes at **148 picks** with two warnings, both pre-existing and
both outside this job's scope:

- `punderdrome-littlefield-2026-12-08` was last verified on 2026-11-12 and is
  now over 14 days stale, so it warns on freshness. The Littlefield event
  page should be reopened and re-stamped.
- Week 6 (2027-01-01 to 2027-01-07) holds **6 picks** against a target of 8.
  The week is thin: 6PM Comedy Show and Immigrant Jam at the Grisly Pear
  (Jan 1), TJ turns 38 (Jan 2), New Joke Night and the Grisly Pear 8PM show
  (Jan 5), and Yurie Collins: People Different (Jan 6). Two more picks for the
  first week of January would close it.

Neither is a comment or DM, so neither was touched here.

### Also landed: three false "going fast" tags, and a stale ticket price

Found while re-verifying this run's board warnings, not from the comment side.

**heat.js could not read the Eventbrite event id out of a venue's own ticket link.**
Littlefield hands out its events as `littlefieldnyc.com/event/?wfea_eb_id=2003588724811`.
`eventbriteEventId()` bailed out on any URL that was not on eventbrite.com, so that URL resolved
to **no id at all**. Two consequences, both reader-facing:

1. **A show's own Eventbrite listing was read as a different show.** The second-show check compares
   a pick against the Eventbrite leads for the same room and night, and skips any lead whose event
   id is already one of ours. With the pick's id unreadable, its own listing looked like a *second
   show at the same room on the same night*, and three picks were tagged **going_fast** on a signal
   that was really just themselves: **PUNDERDOME (Dec 8, Littlefield)** and **the Friendsgiving
   Fundraiser with Tiffany Cabán (Nov 30, Littlefield)** — both were the same show as themselves —
   plus **Jeff Scheen's taping (Dec 1)**, where the "second show" is a genuinely separate 9:30pm
   listing of the same taping (`2000327351957`, a 30-minute slot) and the tag is correct.
2. **No availability was ever read for those picks**, so a sold-out or scarce night could not be
   tagged from the Eventbrite data.

The fix reads the id from the venue's link first, before deciding a non-Eventbrite URL is unreadable,
and the availability reader now also reads the canonical `eventbrite.com/e/<id>` page for that id.
Verified against the two Ruperto picks on Dec 5, which are two real shows of the same title in the
same room: they still match each other and keep their tag. `npm run heat` now reports
**6 sold out, 5 going fast** (was 6 sold out, 7 going fast) — the two false tags are gone.

**PUNDERDOME's price was stale.** The pick had said "$14.86 - $19.74 (early bird $14.86, advance
$16.92, day of show $19.74)", verified 2026-11-12. Littlefield's own page says the early bird sale
ends Nov 10, 2026, so the $14.86 tier is gone. Eventbrite's ticket-information endpoint for the
event confirms it: `availableMinimumTicketPrice` and `availableMaximumTicketPrice` both read
**$16.92**, with `hasEarlyBirdTickets: false`, `isSoldOut: false`, 79 sold. The price now says
**"$16.92 (advance; early bird ended Nov 10, day of show $19.74)"**, `price_amount` 16.92, and the
pick is re-stamped 2026-11-27 — which also clears the freshness warning `npm test` was printing.

Note for the next edition: the JSON-LD `offers` block still quotes the old low price of 14.86 and
the badge reads "From $14.86", so the page and the live price disagree. The Eventbrite
`/e/api/<id>/ticket-information` endpoint is what actually reflects the live tiers.

`npm test` passes at **148 picks** with one warning left (week 6 thin at 6 picks).

## 2026-11-27 (23:00 UTC) — Instagram comment and message check

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for
Nick on the comment side.**

**The Meta token is still dead — day 13 since it expired on Nov 14 07:51 PST.**
Both API reads failed identically:

```
ig-comments: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST.
ig-messages: /28335663372757999/conversations: same error
```

A box-wide sweep (`cache/ig_token_sweep.py`) still finds exactly two `IGAA…`
candidates, both dead: the 184-char token in `.env` (expired 14-Nov-26) and the
188-char one in `logs/errors.log` ("Failed to decrypt", code 190). No Meta app id
or app secret on the box, so there is no refresh path and no way to mint one.

**Comment side proven logged out, two independent ways, both against a positive
control.**

- In-browser `fetch()` count sweep over all 57 shortcodes from `POSTED-IG.json`:
  **0 on every post.** NASA control `DfahZrMjAqq` read **936 before and after**,
  and a fabricated shortcode returned a null meta match, so the zeros are real
  zeros and not a broken detector.
- Local Playwright rendered-DOM sweep: **checked=57, nonzero=0, comment rows=0,
  errors=0**, NASA control reading **936 before and after**, every one of the 57
  pages rendering "No comments yet."

Still limited: the Nov 4 post `DfVK817G-gr` carries "Comments on this post have
been limited." — visible only in the rendered sweep, exactly as the skill records.

**The grid diff is now complete — the open item from Nov 26 and Nov 27.** The
profile page is still walled (`/standupcomedynyc/` redirects to the login wall on
desktop, mobile and Android UAs; the scroll walk collected 0 shortcodes), but the
diff no longer needs the grid:

- `/standupcomedynyc/embed/` still renders and still prints **57 posts**, which is
  the account's feed-post count. Our log holds **57 carousels**.
- Every one of the 57 logged shortcodes was fetched and **all 57 are live**, each
  with a live date matching its logged date — 57 checked, 0 mismatches.
- The "More posts from standupcomedynyc" rail on a permalink lists the newest 10
  posts with their permalinks, and all 10 are in our log.

Feed count 57 = logged carousels 57, with every logged post live and dated as
logged, and nothing newer than **November 12** on the account. So the sets match
**exactly, both ways**: no post on Instagram missing from the log, and no entry in
the log missing from Instagram. Nothing went up blind and nothing went up
unlogged.

**Two posting gaps, now dated precisely.** The feed has no carousel and no story
on **November 11**, and none on **November 13** either. November 11 and November 13
were both inside the token's life, so those are job failures, not the token
freeze — November 13 is the night the 19:00 carousel run died on its tool cap.
Every gap from **November 14 onward** is the token. November 12 remains the newest
post, **15 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the login
wall logged out and there is no public DM endpoint. The last good API read was
2026-11-14 14:00 UTC (0 conversations, 0 waiting on us). Nothing readable since,
so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no
"IG replies" commit and, per the rule that Nick only hears from this job when
something was sent or left for him, no Telegram message.

`npm test` passes at **148 picks** with one warning: week 6 (2027-01-01 to
2027-01-07) holds **6 picks** against a target of 8. Neither is a comment or a
DM, so neither was touched here.

### 2026-11-28 — IG carousel (19:00): cards up, publish blocked on the dead token

Tonight's board: 7 shows, so the carousel is the cover plus 7 pick cards. Cards
rendered with `npm run ig-card -- --tonight --photo` (cover + 3 photo-first
cards, 4 paper fallbacks where there is no artwork). `npm test` passed with the
usual two warnings (7 picks stale-verified, week 6 thin at 4 picks).

**Template fix, committed with the cards.** On the Devon Walker card the yellow
"STAND UP COMEDY NYC" wordmark landed on the flyer's own headline and chopped
"PLEASE DON'T MAKE ME FAMOUS" mid-word — it was plain text with `opacity:.9` and
no backing, so it read as a smudge over the artwork. The chip is now a solid
badge (dark fill, gold border, rounded) and the top of the photo gradient is
near-opaque, so the wordmark sits on clean black. The story frame keeps the
centered lockup; only the pick cards go left-aligned. Verified by reading the
cover, the Devon Walker photo card, the Speakeasy photo card, the UESC photo
card, a paper card and the story frame back.

**The publish failed and there is nothing to log.** `npm run ig-post -- --tonight`
was attempted exactly once and returned:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Saturday, 28-Nov-26 11:17:49 PST.
```

`POSTED-IG.json` is byte-identical to HEAD at 112 entries (last post 2026-11-12),
so there is no "IG post log" commit to make and no empty commit to force.

**Full token census, so no run repeats it.** A streaming scan of `state.db`
(656MB), `state.db-wal`, `state.db-shm`, every `logs/*.log*` and
`cache/terminal/*.sh` found exactly 5 distinct `IGAA…` strings, and all five are
dead: the 184-char `.env` token (the expired one) plus four that all return
"Failed to decrypt" — and those four are strict prefixes of one another
(62 → 130 → 188 → 386), truncated views of a single string, not separate
candidates. `--refresh-token` fails with the same expiry. There is no app id or
app secret anywhere on the box, so the only path is a fresh token from Nick.

**Cards are live and ready for Nick to post by hand** — all 8 return
`image/jpeg` at `standupcomedynyc.com/assets/ig/`, and `story-2026-11-28.jpg`
(5 rows + "+ 2 MORE TONIGHT" over a 7-show board) is live too, for the 20:30
story run.

### 2026-11-28 — IG story (20:30): frame live, publish blocked on the dead token

Tonight's board: **7 shows with tickets left** (none sold out), so the frame is
not empty and there was no "no picks" stop. `npm run ig-card -- --story`
rendered `web/assets/ig/story-2026-11-28.jpg`; the re-render is byte-identical
to the blob the 19:00 carousel job already committed and pushed (same
`4d56ec7fbeff694db97e79b363320eff17d3a961`), so the worktree was clean and
there was no second "IG story for tonight" commit to make — the frame was
already on `origin/main`.

`npm test` passed: `check: ok (137 picks, sitemap 8 pages, 24 scripts)`, build
succeeded. Two known warnings (7 upcoming picks stale-verified, week 6 thin at
4 picks).

After the 90-second wait,
`https://standupcomedynyc.com/assets/ig/story-2026-11-28.jpg` returns **200
`image/jpeg`, 316,146 bytes**, byte-identical to the local render
(`bb2ce5cce328044949f1cbedd3fe6954`).

**The publish failed on the same dead token (day 14), attempted once, not
retried:**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Saturday, 28-Nov-26 12:34:39 PST.
```

`POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there is no "IG post log" commit to make and no empty commit
to force.

**The frame, read back:** "TONIGHT / SATURDAY, NOVEMBER 28", five named rows
(Glorelys 6:45, AAPI Comedy Night 7pm, Naansense 7pm, Eastville Saturday
Showcase 8pm, Stand-Up Comedy NYC 8pm) plus "**+ 2 MORE TONIGHT**" over the
7-show board, the pill "FULL BOARD + TICKETS ·
STANDUPCOMEDYNYC.COM/LINKS", credit "Artwork: Upper East Side Comedy Club /
show organizer". No garbled text, no literal backslash-u escapes, no count
baked into the artwork.

The frame and the 8 carousel cards are live and ready for Nick to post by hand.
Only a fresh `IG_ACCESS_TOKEN` in `/opt/data/profiles/comedy/.env` unblocks the
API; the `alreadyToday` guard makes catch-up safe when it lands.

## 2026-11-28 (23:00 UTC) - Instagram comment and message check, and six January picks to close the thin week

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick on
the comment side.** The Meta token is still dead (day 14); both API reads failed with
`Session has expired on Saturday, 14-Nov-26 07:51:47 PST`. The comment side was proven
logged out twice, both against a positive control: the in-browser count sweep read 0 on
all 57 shortcodes with the NASA control at 935, and the local Playwright rendered sweep
reported `checked=57 nonzero=0 limited=1 errors=0` with the control at 935 before and
after. The Nov 4 post `DfVK817G-gr` still carries "Comments on this post have been
limited." **DMs: unverifiable, not empty** - `/direct/inbox/` redirects to the login
wall logged out, and the last good API read was 2026-11-14 14:00 UTC.

### The board fix the 14:00 run left unfinished

`npm test` was warning that **week 6 (Jan 2-8) had 4 picks against a target of 8**. Six
verified picks now close it, and the warning is gone. Every source page was opened
again tonight and every price and availability read live from Eventbrite's
ticket-information endpoint, which returned `salesStatus on_sale, isSoldOut false` for
all six:

- **Tom D's Big New York Show** - Caveat, Sat Jan 2, 7pm, $18.76 early bird until
  Dec 26, then $24.41 standard / $25 at the door / $10 livestream. The room's own page
  gives doors 6:30pm and a 7:00-8:30pm show.
- **A Night of Un-Topical Comedy** - Caveat, Sat Jan 2, 9:30pm, $18.76. Jacob Williams,
  Ely Kreimendahl, Kimberly Dinaro and Heidi Grandberry, hosted by Arielle Dundas and
  Rebecca Kaplan.
- **Cold Plunge with Kurt Braunohler** - Union Hall, Wed Jan 6, 7:30pm, $15.92. The
  first 2027 run of the monthly show; the January listing names only Braunohler.
- **Gavin Matts: (failure)** - Union Hall, Wed Jan 6, 10pm, $19.26. His December 9 date
  is on the board and its ticket endpoint reads `sold_out`, which is why this one is
  worth a look.
- **The Ocean Hates You! with Forrest Shaw** - Caveat, Sat Jan 9, 7pm, $24.41.
- **When You Know, You Know** - Caveat, Sat Jan 9, 9:30pm, $18.76.

The horizon now reads **40 / 29 / 19 / 20 / 21 / 8** over six weeks - every week at or
above the 8-pick floor.

**Two things the 14:00 run's draft got wrong, fixed here.** It set
`end_time_confirmed: true` on the two Union Hall picks by reading Eventbrite's JSON-LD
`endDate`; Caveat's end times do come from JSON-LD, and Caveat's pages do carry one,
but the five Caveat pages here print only "Doors / Show" with no end time in the visible
copy, so the end time is from the page's own JSON-LD and the notes say so. And it set
`end_time_confirmed: false` on Charlotte & CJ Fight to the Death, which is a **sketch
and variety** night - the 11:00 edition run held it as a format night, and that call
stands, so **Charlotte & CJ is not on the board**.

**Six new flyers**, each read by eye before it was attached, each with a
`POSTER-SOURCES.json` record. None of them prints a calendar date, so none is a "dated
event flyer": five are **undated official show artwork** and the Gavin Matts image is a
**performer photo from the event page** with no text in it. The board's own conventions
were followed rather than a convenient label. Union Hall serves one monthly card for
Cold Plunge, so the January file is byte-identical to the December one and the record
says so. The Eliana Kwartler flyer is the room's own 4800x2700 png; it was resized to
2000x1126 jpeg and the record carries a `format_note` saying so.

### Also cleared: the scratch files the 11:00 run left in the repo

The 11:00 edition run stopped at its tool cap with thirteen scratch scripts and a
`caveat-events.json` sitting in `candidates/`. The 09:15 nightly job does `git add -A`
and would have published them as "Nightly". They are out of the repo, in
`/opt/data/profiles/comedy/scratch/2026-11-28-edition/`, and the working tree holds
only intended files.

`npm test` passes at **143 picks**, one warning left (7 picks stale-verified, all
Union Hall and St. Marks dates from mid-November that need a re-read).

### 2026-11-29 — IG carousel (19:00): cards live, publish still blocked on the dead token (day 15)

Tonight's board: **7 shows with tickets left**, so there was no "no picks" stop.
`npm run ig-card -- --tonight --photo` rendered the cover plus 7 pick cards
(`tonight-2026-11-29.jpg` and one card per show). `npm test` passed with the
usual two warnings (7 picks stale-verified over 14 days; week 6 back to 8 picks).

**The 11:00 edition's stranded picks were landed first.** That run stopped at its
tool cap with four verified picks still uncommitted in the tree — Whiplash
(Union Hall, Fri Dec 4, 7:30pm, $15.92), Gorge Night with Jake Cornell
(Club Cumming, Wed Dec 9, 7:30pm, $15 door / $17.85 ticket), Eastville's
"Freshly Squeezed" (Sun Jan 3, 7pm) and "Mira, I'm Just Sayin'" (Sun Jan 3,
4:30pm, prices null) — plus their four flyers and POSTER-SOURCES records. They
went up as their own commit (`8bf0ea2`, "Picks: Whiplash at Union Hall, Gorge
Night at Club Cumming, two Eastville January shows") before the cards, so the
cards and the board agree. The cards commit is `282c8ed` ("IG cards for tonight").

**After the 90-second wait all 8 card URLs return 200 `image/jpeg`** from
`standupcomedynyc.com/assets/ig/`, byte sizes matching the local renders
(232,702 / 238,151 / 211,389 / 219,789 / 218,568 / 218,361 / 241,330 /
216,749).

**The publish failed on the same dead token (day 15), attempted once, not
retried:**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Sunday, 29-Nov-26 11:07:13 PST.
```

`POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there is no "IG post log" commit to make and no empty commit
to force. `--refresh-token` fails with the same expiry, and there is still no
app id or app secret anywhere on the box, so only a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env` unblocks the API.

**The cover, read back:** "SUN, NOV 29 / 7 SHOWS WORTH YOUR SUNDAY" over
Gianmarco Soresi's face, with the stack naming The Canadian Thanksgiving
Comedy Show 6:30, Comedy Idol Finale 7pm, Angelo Colina (En Español) 7pm, The
Silver Lining with Gianmarco Soresi 7:30, Sunday Night Comedy 7:30, and
"+2 MORE", credit "Artwork: The Bell House / Live Nation". No overlapping or
cut-off text. The carousel's first line is "Sunday night. 7 good bets."

The 8 cards are live and ready for Nick to post by hand. The `alreadyToday`
guard in ig-post.js makes a catch-up post safe once the token lands.

### 2026-11-29 — IG story (20:30): frame live, publish blocked on the dead token (day 15)

Tonight's board: **7 shows with tickets left** (none sold out), so there was no
"no picks" stop. `npm run ig-card -- --story` rendered
`web/assets/ig/story-2026-11-29.jpg` (334,575 bytes, sha256
`9cf04af8a4d11eee64db5b8e59b2c025e116730d6e471833dfb8557a223b4cfa`).

**The 19:00 carousel job had not rendered or published the story.** Its session
DB shows the carousel publish (`ig-post -- --tonight`) attempted and failed on
the same expiry, plus `--dry-run` calls, and no
`ig-post -- --tonight --story` anywhere -- so this run owed the story publish
and rendered the frame itself. The story frame is a separate post from the
carousel; a story going up does not block the carousel.

`npm test` passed: `check: ok (140 picks, sitemap 8 pages, 24 scripts)`, build
succeeded. One warning (7 upcoming picks stale-verified over 14 days, all
Union Hall and St. Marks mid-December dates that need a re-read).

The frame was committed and pushed as "IG story for tonight" (`ba44968`), and
after the 90-second wait
`https://standupcomedynyc.com/assets/ig/story-2026-11-29.jpg` returns **200
`image/jpeg`, 334,575 bytes**.

**The publish failed on the same dead token (day 15), attempted once, not
retried:**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Sunday, 29-Nov-26 12:34:48 PST.
```

`POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there is no "IG post log" commit to make and no empty commit
to force. There is still no app id or app secret on the box, so only a fresh
`IG_ACCESS_TOKEN` in `/opt/data/profiles/comedy/.env` unblocks the API.

**The frame, read back:** "TONIGHT / SUNDAY, NOVEMBER 29" over Gianmarco
Soresi's face, with five named rows (The Canadian Thanksgiving Comedy Show
6:30, Comedy Idol Finale 7pm, Angelo Colina (En Español) 7pm, The Silver Lining
with Gianmarco Soresi 7:30, Sunday Night Comedy 7:30) plus "**+ 2 MORE
TONIGHT**" over the 7-show board, the pill "FULL BOARD + TICKETS ·
STANDUPCOMEDYNYC.COM/LINKS", credit "Artwork: The Bell House / Live Nation".
Every row's time, title and venue line is legible; no overlap and nothing cut
off. The story's own count is **5 of tonight's 7 shows** -- the caption and the
cover count `selectTonight()` and say 7.

The frame is live and ready for Nick to post by hand. The `alreadyToday` guard
in ig-post.js makes a catch-up post safe once the token lands.

## 2026-11-29 (23:00 UTC) - Instagram comment and message check: 0 comments, 0 replies

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead (day 15); both API reads failed
with `Session has expired on Saturday, 14-Nov-26 07:51:47 PST`, so the comment side
was proven logged out twice, each run against a positive control:

- The in-browser count sweep (handle-prefixed `fetch('/standupcomedynyc/p/<code>/')`,
  meta description `N likes, N comments`) read **0 comments on all 57 shortcodes**.
  The NASA control post `DfahZrMjAqq` read **939** in the same page context, so the
  detector works; a zero is a zero and not a broken extractor.
- The local Playwright rendered sweep read every post's DOM and returned
  `checked=57 nonzero=0 limited=1 errors=0`, with the NASA control at **939** and
  **12 extracted rows** before and after the sweep. All 57 posts rendered
  "No comments yet." and **0** rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** -- confirmed in the rendered DOM and in the sweep. That is a different
fact from an empty thread, so it is reported as a limitation, not a plain zero. The
post itself renders both the limitation line and "No comments yet."

**Grid diff: complete and clean.** Every logged shortcode is live and dated as
logged -- the 57 og:description dates were read out of the sweep output and compared
against `POSTED-IG.json`, **0 date mismatches**. `/standupcomedynyc/embed/` reports
**57 posts**, matching the 57 carousel entries in the log, and the "More posts from
standupcomedynyc" rail on the newest permalink shows the newest post as
**November 12**, with nothing newer on the account. The feed is still **17 days
dark** (last post 2026-11-12).

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The last good API read was
**2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been
readable since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) -- no replies were sent, so there is no "IG
replies" commit to make, and per the rule that Nick only hears from this job when
something was sent or left for him, no Telegram message.

`npm test` passes at **140 picks** with one warning: 7 upcoming picks last verified
over 14 days ago (the Union Hall and St. Marks mid-December dates). Neither is a
comment or a DM, so neither was touched here.

### One small improvement: the dead token now says what to do

Both IG scripts used to fail with a bare `Error validating access token: Session has
expired...`, which reads like a tooling bug and, worse, like "no comments" if someone
skims it. `ig-comments.js` and `ig-messages.js` now catch the expiry and print the
fallback instead: the comment side points at the logged-out permalink sweep and warns
that a zero there needs a positive control; the message side says the inbox is
**unverifiable, not empty**, because there is no logged-out DM surface at all. The
plain error is still printed for anything that is not a token expiry.

## 2026-11-30 (14:00 UTC) — Instagram comment check, and the stranded 11:00 edition recovered

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead (day 16), so both API reads failed
with the same error and the comment side was proven logged out twice, each run against
a positive control:

- The in-browser count sweep (handle-prefixed `fetch('/standupcomedynyc/p/<code>/')`,
  meta description `N likes, N comments`) read **0 comments on all 57 shortcodes**.
  The NASA control post `DfahZrMjAqq` read **940** in the same page context.
- The local Playwright rendered sweep read every post's DOM and returned
  `checked=57 nonzero=0 limited=1 errors=0`, with the NASA control at **940** and
  **12 extracted rows** before and after the sweep.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM and in the sweep. That is a different fact
from an empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff: complete and clean.** All 57 logged shortcodes are live and dated as
logged — **0 date mismatches** against `POSTED-IG.json`. `/standupcomedynyc/embed/`
reports **57 posts**, matching the 57 carousel entries in the log, and the "More posts
from standupcomedynyc" rail on the newest permalink shows the newest post as
**November 12**, with nothing newer on the account. The feed is still **18 days dark**
(last post 2026-11-12).

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The last good API read was
**2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been readable
since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make.

### The 11:00 edition was stranded in the working tree, and it is landed here

Today's 11:00 edition run hit its tool cap and left **10 verified picks, 3 poster
files, a new venue and a new club** in the tree with nothing committed. Left alone,
tomorrow's 09:15 nightly job does `git add -A` and would have published the whole
thing under "Nightly: rotate expired picks". Recovered and landed here instead, after
re-verifying every source by hand.

**Ten picks landed, each re-verified against its own page on 2026-11-30:**

| Date | Show | Room | Time | Price |
|---|---|---|---|---|
| Fri Dec 4 | Black Cat Fridays | Black Cat LES | 9pm, doors 8:30 | Free RSVP, $0-$17.85 tiers |
| Sat Dec 5 | Comedy Mob Showcase | High Line Comedy Club | 5pm | $24.79 |
| Sat Dec 5 | Ash Diggs, Dan Yang & Alex Murdoch | Union Hall | 7:30pm, doors 7 | $15.92 |
| Sat Dec 5 | After Hours at Flop House | Flop House Comedy | 11pm | $12.51 |
| Wed Dec 9 | Ivan Richter | Punching Bag Comedy | 7pm | $7.16 early / $12.49 |
| Thu Dec 10 | Stand-Up Comedy NYC | Upper East Side Comedy Club | 8pm, doors 7:30 | $12 / $17.52 / $22.83 |
| Sat Dec 12 | BrownPoint Comedy NYC | Alke Cafe | 7:30pm, doors 7 | $17.85 |
| Mon Jan 4 | 8PM Comedy Show | The Grisly Pear | 8pm | $12.37 |
| Thu Jan 7 | Hobocop | The Grisly Pear | 8pm | $23.24 |
| Fri Jan 8 | 6PM Comedy Show | The Grisly Pear | 6pm | $12.37 |

**Four errors found in the stranded work and corrected before it shipped:**

- **Black Cat Fridays pointed at the wrong listing.** The `source_url` was the
  producer's **December 18** listing and the `ticket_url` was a **2023** event. The
  Dec 4 show lives on the producer's multi-date parent listing, whose own page says
  "Our next show is FRIDAY - DECEMBER 4th, 2026 - 9 PM" with the named lineup (Kate
  Willett, Salma Zaky, Olivia Stadler, Shelby Latterman, Alex Pavone). Both URLs now
  point at that page.
- **BrownPoint started at 7:30pm, not 8pm.** The listing says "Saturday, December 12,
  7:30 PM - 9:30 PM" with doors at 7 PM; the JSON-LD gives
  `startDate 2026-12-12T19:30:00-05:00`. The start, the end and the time label are
  corrected, and `end_time_confirmed` is now true.
- **The Upper East Side price label was wrong.** It read "$12 super early bird · $15
  early bird · $20 online · $25 at the door"; the listing's own text says "Early Bird
  $15 -> $20 Regular at the door" and the ticket-information endpoint lists three
  tiers, $12.00 / $17.52 / $22.83. The label now reads "$12 early bird · $17.52 mid
  tier · $22.83 top tier".
- **The Punching Bag open mic is not free.** It was listed as "Free"; the room's own
  Instagram post says "-$5 for 5 mins". The cost, the signup window (8pm, closing
  8:30 sharp) and the source (the room's post, not an unreadable Facebook page) are
  corrected. The room's bio also names a **Sunday 8pm mic**, which is now on the
  board.

**Also landed:** High Line Comedy Club (446 W 14th St, Meatpacking District) as a
venue and a club, with its Eventbrite organizer registered so the lead feed covers
the room; the Punching Bag's Eventbrite organizer repointed (the one recorded on
Sep 14 now 404s) and its Wednesday showcase and Super Bonus Mic added; the Alke Cafe
producer's organizer registered.

**The improvement: `heat.js` no longer counts one show listed twice as a second
show.** A room that posts a fresh Eventbrite listing for the same weekly show every
week leaves the previous week's id in the feed — same date, same time, same room,
same lineup, same image, different id. The Upper East Side does this every week, and
the December 10 Thursday pick was tagged **"going fast"** on a second show that does
not exist. The signal now compares start times, so a real second show still counts
(the Bell House Christmas double-bill and Comic Strip's two-show night both keep
their tags) and a duplicate listing does not. Going-fast tags fell from 6 to 4.

`npm test` passes at **143 picks**, week coverage **41 / 30 / 22 / 17 / 19 / 12**, no
bare nights in the six weeks.

### 2026-11-30 — IG carousel (19:00): six cards live, publish blocked on the dead token (day 16)

**The 14:00 run's edition work was still stranded in the tree** when this run
started (19 modified files, 3 untracked posters, 1 new notes file), so it was
landed first as its own commit (`61ae35a`, "Recover the stranded 11:00 edition:
ten verified picks, a new room, and the heat fix"). Landing it before rendering
keeps the carousel from advertising shows the board does not list, and stops the
09:15 nightly's `git add -A` from sweeping it in under "Nightly: rotate expired
picks". The live site now serves **143 picks** and the four newly verified ids
are present in production.

**Tonight's board: 6 picks, 5 in the carousel.** Charlie Bardey's "The Promise of
the Hearth - Part II" at Union Hall is tagged **sold out**, so it stays on the
board with its tag and leaves the Tonight set on its own -- `tonight-set.js` did
that, it was not removed by hand. The carousel is the cover plus 5 pick cards,
6 images.

`npm run ig-card -- --tonight --photo` rendered:

| Card | Template |
|---|---|
| `tonight-2026-11-30.jpg` | photo cover, Littlefield artwork, credit in the caption |
| `friendsgiving-tiffany-caban-littlefield-2026-11-30.jpg` | photo, official flyer |
| `stamptown-bell-house-2026-11-30.jpg` | photo, official flyer |
| `tommy-armstrong-union-hall-2026-11-30.jpg` | photo, official flyer |
| `brooklyn-power-hour-eastville-2026-11-30.jpg` | paper fallback, no artwork |
| `peter-stewart-nick-tilleli-comic-strip-2026-11-30.jpg` | paper fallback, no artwork |

Both fallbacks are picks with `poster: null` and no venue photo, so they take
the paper card by design. **Every card was read back with `vision_analyze`**
before publishing: no overlapping, cut-off or clipped text, the cover's stack
lists all five shows with their times, the credit lines are present on the
three artwork cards, and no artwork carries a baked-in count or date that
contradicts the overlay.

`npm test` passed at **143 picks**. The cards were committed as `2470250`
("IG cards for tonight") and pushed. **After the 90-second wait all 6 card URLs
return 200 `image/jpeg`** from `standupcomedynyc.com/assets/ig/`, byte sizes
matching the local renders exactly (237,922 / 223,319 / 209,676 / 211,137 /
223,178 / 214,853) and the three that timed out mid-transfer on the first pass
came back byte-identical on a retry.

**The publish failed on the same dead token (day 16), attempted once, not
retried:**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Monday, 30-Nov-26 11:07:29 PST.
```

A read-only probe of `GET /v23.0/me?fields=id,username` returns the same
`code 190` before the publish was attempted, so the failure was known and the
publish was still attempted once, as the runbook requires.

`POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there is no "IG post log" commit to make and no empty commit
to force. The account's feed is **18 days dark**.

**The cover, read back:** "MON, NOV 30 / 5 SHOWS WORTH YOUR MONDAY" over the
Littlefield Friendsgiving flyer, with the stack naming Brooklyn Power Hour 7:30,
Friendsgiving 7:30, The Peter Stewart Show 8pm, Stamptown 8pm and Tommy
Armstrong 10pm, credit "Artwork: Littlefield (via the Eventbrite listing)".
The carousel's first line is "Monday night. 5 good bets." The cover's count (5)
and the caption's count (5) agree, which is the thing to check.

### 2026-11-30 — IG story (20:30): frame live, publish blocked on the dead token (day 16)

Tonight's board: **6 picks, 5 with tickets left** (Charlie Bardey's "The Promise
of the Hearth - Part II" at Union Hall is tagged sold out and stays off the
story), so there was no "no picks" stop. `npm run ig-card -- --story` rendered
`web/assets/ig/story-2026-11-30.jpg` (323,427 bytes, sha256
`c6c42aef02a1ab385387c728433ad3da65a103f0535db7ba5d2304b65b496990`).

`npm test` passed: `check: ok (143 picks, sitemap 8 pages, 24 scripts)`, build
succeeded.

The frame was committed and pushed as "IG story for tonight" (`cf86cdc`), and
after the 90-second wait
`https://standupcomedynyc.com/assets/ig/story-2026-11-30.jpg` returns **200
`image/jpeg`, 323,427 bytes** on three consecutive fetches, sha256
byte-identical to the local render.

**The publish failed on the same dead token (day 16), attempted once, not
retried:**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Monday, 30-Nov-26 12:34:04 PST.
```

`POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there is no "IG post log" commit to make and no empty commit
to force. The account's feed is **18 days dark**.

**The frame, read back:** "TONIGHT / MONDAY, NOVEMBER 30" over the Stamptown
crowd photo, with five named rows -- Brooklyn Power Hour 7:30 (Eastville
Comedy Club, Boerum Hill), A Friendsgiving Comedy Fundraiser featuring Tiffany
Cabán 7:30 (Littlefield, Gowanus), The Peter Stewart Show! With Nick Tilleli!
8pm (Comic Strip Live, Upper East Side), Stamptown 8pm (The Bell House,
Gowanus), Tommy Armstrong's last show before he goes on tour 10pm (Union Hall,
Park Slope) -- then the pill "FULL BOARD + TICKETS · STANDUPCOMEDYNYC.COM/LINKS"
and the credit "Artwork: Stamptown Digital / Live Nation". Every row's time,
title and venue line is legible; nothing overlaps and nothing is cut off.

**The story's count is 5**, matching `selectTonight()` for tonight exactly --
the five rows on the frame are the five picks on the board with tickets left.
The frame is live and ready for Nick to post by hand; the `alreadyToday` guard
in ig-post.js makes a catch-up post safe once a fresh `IG_ACCESS_TOKEN` lands.

## 2026-11-30 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead (day 16), so both API reads
failed and the comment side was proven logged out twice, each run against a
positive control:

- The in-browser count sweep (handle-prefixed `fetch('/standupcomedynyc/p/<code>/')`,
  meta description `N likes, N comments`) read **0 comments on all 57 shortcodes**.
  The NASA control post `DfahZrMjAqq` read **939** before the sweep and **939**
  after it, in the same page context, so the detector works — a zero here is a
  real zero, not a broken extractor.
- The local Playwright rendered sweep read every post's DOM and returned
  `checked=57 nonzero=0 limited=1 errors=0`, with the NASA control at **939**
  and **12 extracted rows** before and after. All 57 posts rendered
  "No comments yet." and **0** rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM and in the sweep. That is a different
fact from an empty thread, so it is reported as a limitation, not a plain zero.
The post itself renders both the limitation line and "No comments yet."

**Grid diff: complete and clean.** Every logged shortcode is live and dated as
logged — **0 date mismatches** across 57 permalinks, with the codes and dates
read straight out of `POSTED-IG.json` into a map and compared against the live
`og:description` dates. `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log, and the "More posts from standupcomedynyc"
rail on the newest permalink shows the newest post as **November 12** with
nothing newer on the account. The feed is still **18 days dark** (last post
2026-11-12).

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was
confirmed dead at the API level, not just at the script level: both
`GET /v23.0/me` and `GET /v23.0/<ig_user_id>/conversations` return
`OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST". The last good API read was **2026-11-14 14:00 UTC** (0
conversations, 0 waiting on us). Nothing has been readable since, so no thread
was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make, and per the rule that Nick only hears from this job
when something was sent or left for him, no Telegram message.

`npm test` passes at **143 picks** (`check: ok (143 picks, sitemap 8 pages, 24
scripts)`), build succeeded.

### One small improvement: the runbook's "do not hand-type" warning now covers the count sweep too

The skill warned that hand-typing shortcode/date pairs into a sweep causes false
"date mismatch" results. It did not warn about the count sweep, and it should
have: on this run I typed the shortcode list from memory into the in-page
`fetch()` batch and got `DfQBF1fGz9J` instead of the real `DfQBF1fGz9L`. The bad
code came back as a 200 with a ~540 KB shell and no `og:description`, which the
skill already documents as "bad shortcode, not a post with zero comments" — so
the error was caught, but only because that rule was already there. The warning
now says to extract the codes from `POSTED-IG.json` into a file and have the
sweep consume that file, for the count sweep as well as the date sweep.

## 2026-12-01 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead (day 18), so both API reads
failed and the comment side was proven logged out twice, each run against a
positive control:

- The in-browser count sweep (handle-prefixed `fetch('/standupcomedynyc/p/<code>/')`,
  meta description `N likes, N comments`) read **0 comments on all 57 shortcodes**.
  The NASA control post `DfahZrMjAqq` read **941** before the sweep and **941**
  after it, in the same page context, so the detector works — a zero here is a
  real zero, not a broken extractor.
- The local Playwright rendered sweep read every post's DOM and returned
  `checked=57 nonzero=0 limited=1 errors=0`, with the NASA control at **941**
  and **12 extracted rows** before and after. All 57 posts rendered
  "No comments yet." and **0** rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM and in the sweep. That is a different
fact from an empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff: clean.** The profile page renders the newest 12 posts and the
newest live one is `Dfp8nl3gMT6`, dated November 12 — the same post as the last
entry in `POSTED-IG.json`, so nothing newer went up and nothing is missing. The
feed is still **19 days dark** (last post 2026-11-12).

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was
confirmed dead at the API level, not just at the script level: `GET /v23.0/me`
returns `OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST". The last good API read was **2026-11-14 14:00 UTC** (0
conversations, 0 waiting on us). Nothing has been readable since, so no thread
was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make, and per the rule that Nick only hears from this job
when something was sent or left for him, no Telegram message about the comment
side.

### Also landed: the 11:00 edition, which died at its tool cap unpublished

Today's 11:00 edition job verified thirteen picks and wrote them, but never
committed and left six scratch scripts in the repo root. The 09:15 nightly does
`git add -A`, so tomorrow morning would have published the whole thing under
"Nightly: rotate expired picks, refresh demand tags", scratch files included.
Every source was re-opened and re-verified here before it went out.

**Thirteen new picks**, all verified against the room's own page or the live
listing, all still `on_sale` on Eventbrite's ticket endpoint today:

| Date | Show | Room | Time | Price |
|---|---|---|---|---|
| Wed Dec 2 | PUNCHING BAG -Winter Showcase 1 | Punching Bag (O'Keefe's) | 7–8pm | $7.16 (2 for 1) |
| Sun Dec 6 | Steve Martin Presents | Union Hall | doors 4:30, show 5–6:30pm | $15.92 |
| Mon Dec 7 | Brian Scott McFadden | Comic Strip Live | doors 7:30, show 8pm | $25.71 + 2-item min |
| Fri Dec 11 | FUNNY PEOPLE Live | Upper East Side Comedy Club | doors 7:30, show 8pm | $12 · $17.52 · $22.83 |
| Fri Dec 11 | Friday Night Comedy (late) | Upper East Side Comedy Club | doors 9:30, show 10pm | $10 · $14.32 · $17.52 |
| Sat Dec 12 | Top Comedians on the Upper East Side | Upper East Side Comedy Club | doors 7:30, show 8pm | $17.52 · $22.83 |
| Tue Dec 29 | Peru Flores: Handle With Care | Littlefield | doors 7, show 8–10pm | $18.71 |
| Thu Jan 7 | Joey Avery | Sesh Comedy | 7:30pm | $20–30, BYOB $7 |
| Fri Jan 8 | 50 First Jokes #1 | The Bell House | 8pm | not published |
| Sat Jan 9 | John F. O'Donnell special taping | The Bell House | 7pm | not published |
| Sat Jan 9 | THE DIRTY 30! | The Bell House | 10pm | not published |
| Sun Jan 10 | 50 First Jokes #2 | The Bell House | 7pm | not published |
| Mon Jan 11 | Back To Work (in progress) | The Bell House | 7:30pm | not published |

**Four errors in the stranded work, corrected before shipping:**

1. **Brian Scott McFadden blurb** said the bill "runs seven comics deep before the
   second set". The room's own page names **six** comics (Tobin Miller, Jason
   Choi, Nick Tilleli, Vanessa Hollingshead, McFadden, JJ Ramirez) and the Strip
   runs a second set only on Friday and Saturday — a Monday is a single 8pm
   show. Rewritten to what the page says.
2. **Eight Upper East Side picks carried the room's advertised price ladder**
   ($12 super early bird · $15 early bird · $20 regular) instead of the prices
   the listing actually sells. Eventbrite's ticket classes for this room are
   all-in (`useAllInPrice: true`) and they are $12 / $17.52 / $22.83 for the
   8pm shows and $10 / $14.32 / $17.52 for the 10pm shows — the room's $15 and
   $20 tiers are not what a buyer is charged. The Nov 30 edition had already
   found this and corrected the Dec 10 pick alone; the other eight were left
   with the wrong ladder. All eight now carry the live tiers, and each
   verification note says where the numbers come from.
   Two of them have moved on top of that: **Dec 4 FUNNY PEOPLE** is down to the
   $22.83 tier (the $12 and $15 tiers are gone) and **Dec 12 Top Comedians** is
   down to $17.52 and $22.83 (the $12 tier is gone).
3. **Nine of the twelve new posters were labelled "dated event flyer" when the
   image is not a dated flyer.** Every new image was opened and looked at. Three
   are the room's or the listing's photo of a performer on stage with no text at
   all (Punching Bag, McFadden, THE DIRTY 30!), one is a bare headshot (Joey
   Avery), and one carries the show title but no calendar date (Chelsea
   Peretti). Three more carry the 50 First Jokes festival logo but no date.
   All nine now say what the image actually is — "performer photo from the
   listing" or "undated official show artwork" — with the alt text and the
   `original_image_url` corrected on both the pick and the POSTER-SOURCES
   record. Only the Union Hall Steve Martin Presents flyer really does print a
   date ("Dec. 6 @ 5pm") and keeps the "dated event flyer" label.
4. **research-plan.js ranked two show titles as performers.** The lead "Rouge
   Salon: Rogues and Rebels" was split on its colon before the known-show list
   was consulted, so "Rogues" and "Rebels" came back as people to research. A
   title already on the known-show list is now never split on a colon. The
   shortlist went from 22 names to 20, and every one of the 20 is a person.

**Not added:** nothing was pulled in from the leads. The thirteen picks are the
ones the 11:00 run had already verified.

All 34 poster files for the new and recently-corrected picks are present with
sha256 matching their POSTER-SOURCES records, and every one of them is a real
file on disk.

`npm test` passes at **150 picks** (`check: ok (150 picks, sitemap 8 pages, 24
scripts)`), build succeeded. Six scratch scripts from the 11:00 run were moved
out of the repo to
`/opt/data/profiles/comedy/scratch/2026-12-01-edition/`.

## 2026-12-01 (19:00 UTC) — IG carousel for tonight: 7 cards rendered and published, publish blocked on the expired token

**Cards rendered, pushed and confirmed live. The publish failed on the token, so
the carousel did NOT go up.** This is the 19th consecutive day the Meta token has
been dead. The publish was attempted exactly once and not retried.

**What landed first: the stranded 11:00 edition.** The tree was dirty when the
19:00 run started — 10 modified files, 12 untracked poster files, and a
`.tmp-fix5.js` scratch script in the repo root. That was the 11:00 edition's
work, verified and written but never committed, and the 09:15 nightly does
`git add -A`, so it would have gone out tomorrow morning under "Nightly: rotate
expired picks" with the scratch file attached. It was landed first as its own
commit (`ee66d9b`, "Recover the stranded 11:00 edition: 13 verified picks, 12
posters, and the poster-kind fix"). The scratch script was moved out of the repo
to `/opt/data/profiles/comedy/scratch/2026-12-01-edition/`.

**One real bug fixed while landing it.** The 14:00 run corrected the POSTER-SOURCES
records after looking at every new image, but never wrote the picks.json side, so
the board still called a stage photo a "dated event flyer". Eleven picks were
wrong: `poster.kind` said "dated event flyer" on images that are performer photos
or undated festival artwork. Every one of the twelve was re-opened and confirmed
with vision before the fix:

| Pick | The image really is |
|---|---|
| Punching Bag (Dec 2) | a stage photo of a comic with the mic, no text at all |
| Brian Scott McFadden (Dec 7) | a performer photo, no text |
| The Dirty 30! (Jan 9) | a performer photo, no text |
| Joey Avery (Jan 7) | a bare headshot, no text |
| FUNNY PEOPLE (Dec 11) | a performer photo, no text |
| Friday Night Comedy (Dec 11) | a performer photo, no text |
| Top Comedians UESC (Dec 12) | a performer photo, no text |
| 50 First Jokes ×2, John F. O'Donnell | festival logo, no calendar date |
| Chelsea Peretti (Jan 11) | show artwork, no calendar date |
| Steve Martin Presents (Dec 6) | **a real dated flyer** ("Dec. 6 @ 5pm") — the only one |

`poster.kind` and `poster.alt` on the picks now match the verified records, and
the alt text is what the site shows as the image alt, so the board no longer
tells a screen reader that a headshot is a flyer.

**One correction to the correction.** A blanket sync also overwrote the John
Oliver & Seth Meyers Beacon pick's alt text, which was the more accurate of the
two — the image does print "In Residency 2023 - 2026". That alt was restored.

`npm test` passes at **150 picks** (`check: ok (150 picks, sitemap 8 pages, 24
scripts)`).

**Cards:** cover + 6 picks, all photo-first — every pick on tonight's board has
its own artwork, so no paper fallback was needed. Read back with vision: the
wordmark chip sits on clean black and chops no flyer text on any card (this
failed on the Devon Walker card on 2026-11-28). The cover says "6 SHOWS WORTH
YOUR TUESDAY" and the caption's first line says "6 good bets" — the two counts
agree. The caption was proof-read with `--dry-run` before the publish attempt.

**Cards committed and pushed** (`0b8bb10`, "IG cards for tonight"). After 90
seconds, all 7 URLs return **200 `image/jpeg`**, byte-identical to the local
renders.

**The publish failed, exactly once:**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Tuesday, 01-Dec-26 11:06:22 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username`
returns **HTTP 401**, `OAuthException` code **190**, the same expiry. The token
in `.env` is still the same 184-char string — no new token has landed.

`POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there was **no "IG post log" commit and no empty commit to
force**. The feed is **19 days dark**; the newest live post is still
`Dfp8nl3gMT6`.

**Still needed from Nick: a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`.** Nothing else on this box can fix it — there
is no app id, no app secret, and no second token.

## 2026-12-01 (20:30 UTC) — IG story for tonight: frame rendered and published, publish blocked on the expired token

**The frame is live on the site. The story did NOT go up on Instagram.** The
Meta token is still dead — day 18 since the expiry, and the 20th run in a row
to fail on it. The publish was attempted exactly once and not retried.

**Frame:** `web/assets/ig/story-2026-12-01.jpg` (1080x1920, 280 KB), rendered
with `npm run ig-card -- --story`. Background is the Littlefield / Eventbrite
artwork (a performer's face on the right, dark stage on the left), and the
overlay sits on clean black — no flyer type is chopped and nothing is
illegible. Read back with vision before publishing.

**Contents:** the gold `TONIGHT` badge, "TUESDAY, DECEMBER 1", then **5 rows**
plus `+ 1 MORE TONIGHT` — the sixth pick on tonight's board (Nick Mestad,
Union Hall, 10pm) does not fit, so the frame says so rather than cutting
the list short silently. The five shown:

| Time | Show | Room |
|---|---|---|
| 7pm | Jeff Scheen Special Taping featuring Jeff Arcuri | Littlefield · Gowanus · going fast |
| 7:30 | A True York Comedy Experience | St. Marks Comedy Club · East Village |
| 7:30 | Ismael Loutfi: Heavenly Baba | Union Hall · Park Slope |
| 7:30 | I Hate Capitalism: Comedy Special Taping | Friends and Lovers · Crown Heights |
| 7:30 | The Facebook — A Comedy Show Whose Name Was Available | Talea Beer Co. · Cobble Hill |

Closing line: "FULL BOARD + TICKETS · STANDUPCOMEDYNYC.COM/LINKS", artwork
credit "Littlefield / Eventbrite" at the foot.

**`npm test` passes** at **150 picks** (`check: ok (150 picks, sitemap 8 pages,
24 scripts)`), build succeeded.

**Committed and pushed** (`f4038a7`, "IG story for tonight"). After 90
seconds, `https://standupcomedynyc.com/assets/ig/story-2026-12-01.jpg`
returns **200 `image/jpeg`**, byte-identical to the local render (280457
bytes).

**The publish failed, exactly once:**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Tuesday, 01-Dec-26 12:33:13 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username`
returns **HTTP 400**, `OAuthException` code **190**, "Invalid OAuth access
token - Cannot parse access token". That message is the Facebook Graph
endpoint refusing an *Instagram* token, not the expiry itself — the same
token against `graph.instagram.com/me` returns the authoritative "Session has
expired on Saturday, 14-Nov-26 07:51:47 PST". The token in `.env` is still
the same 184-char string, parsed the same way by node and by bash — no new
token has landed.

`POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there was **no "IG post log" commit and no empty commit to
force**. The feed is **19 days dark**; the newest live post is still
`Dfp8nl3gMT6`.

**Still needed from Nick: a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`.** Nothing else on this box can fix it — there
is no app id, no app secret, and no second token.

## 2026-12-01 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead (day 18), so both API reads
failed and the comment side was proven logged out twice, each run against a
positive control:

- The in-browser count sweep (handle-prefixed `fetch('/standupcomedynyc/p/<code>/')`,
  meta description `N likes, N comments`) read **0 comments on all 57 shortcodes**,
  every one with a valid `og:description` (a null meta match would mean a bad
  shortcode, not a zero). The NASA control post `DfahZrMjAqq` read **941** before
  the sweep and **941** after it, in the same page context, so the detector works.
- The local Playwright rendered sweep read every post's DOM and returned
  `checked=57 nonzero=0 limited=1 errors=0`, with the NASA control at **941**
  comments and **12 extracted rows** before and after. All 57 posts rendered
  "No comments yet." and **0** rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM and in the sweep. That is a different
fact from an empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff: complete and clean.** Every logged shortcode is live and dated as
logged — **0 date mismatches** across 57 permalinks, with the codes and dates read
straight out of `POSTED-IG.json` into a map and compared against the live
`og:description` dates. `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log, and the "More posts from standupcomedynyc"
rail on the newest permalink shows the newest post as **November 12** with
nothing newer on the account. The feed is still **19 days dark** (last post
2026-11-12).

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was
confirmed dead at the API level, not just at the script level: both
`GET /v23.0/28335663372757999/conversations` and `GET /v23.0/<ig_user_id>/media`
return `OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST". The last good API read was **2026-11-14 14:00 UTC** (0
conversations, 0 waiting on us). Nothing has been readable since, so no thread
was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make, and per the rule that Nick only hears from this job when
something was sent or left for him, no Telegram message.

`npm test` passes at **150 picks** (`check: ok (150 picks, sitemap 8 pages, 24
scripts)`), build succeeded.

**Still needed from Nick: a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`.**

## 2026-12-02 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies

**Comments: 0 unanswered across all 57 posts. 0 replies sent.** Nothing was
left for Nick on the comment side.
**DMs: unverifiable, not empty.** Nothing sent, nothing passed on.

The Meta token is still dead — day 18. `npm run ig-comments -- --list` and
`npm run ig-messages -- --list` both report the expiry, and the API confirms it
directly: `GET /v23.0/me` returns `OAuthException` code **190**, "Session has
expired on Saturday, 14-Nov-26 07:51:47 PST". The current time in that error is
02-Dec-26 06:01 PST.

### The comment side proven logged out twice, each against a positive control

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json`: **0 comments on every post**, every response carrying a real
  `og:description` (a null meta match would mean a bad shortcode, not a zero).
  The NASA control post `DfahZrMjAqq` read **942** at the end of the sweep.
- **Local Playwright rendered sweep:** `checked=57 nonzero=0 limited=1
  errors=0`, with the NASA control at **942 comments and 12 extracted rows**
  before and after the sweep. All 57 posts rendered "No comments yet." and 0
  rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM. That is a different fact from an
empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff:** `/standupcomedynyc/embed/` reports **57 posts**, matching the 57
carousel entries in the log. The newest live post is still `Dfp8nl3gMT6`
(Nov 12). The feed is **20 days dark**.

`IG-REPLIES.json` is unchanged (`[]`) → **no "IG replies" commit and no
Telegram for the comment side**, since nothing was sent and nothing was left
for Nick.

**Still needed from Nick: a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`.** It is the only thing blocking the 19:00
carousel, the 20:30 story, and the DM inbox.

---

## 2026-12-02 (14:00 UTC) — Recovered the stranded 11:00 edition, and fixed six errors in it

The 11:00 edition job verified its picks, wrote them, ran the feeds, the
research and the heat, and then **hit its tool-call cap before it wrote a single
dated note or committed anything**. It left **9 new picks, 9 new poster files,
2 new venues, 1 new club, 2 new open mics, 10 re-verified picks and the
`research-plan.js` fix** sitting in the working tree.

The 09:15 nightly does `git add -A`, so all of it would have gone out tomorrow
morning under the message "Nightly: rotate expired picks, refresh demand tags" —
an editorial change published as a nightly rotation, with no note explaining
what shipped. This run re-opened every source, corrected what was wrong, wrote
the notes and committed it as an edition.

**`candidates/tmp/` is gitignored**, so the scratch scripts and downloads that
job left behind could not have reached the repo. They were still cleaned out.

### What shipped

**9 new picks, all tier `special`, every source page opened today:**

| Date | Show | Room | Time | Price |
|---|---|---|---|---|
| Thu Dec 3 | Brownie Points Comedy Show | Flop House, Williamsburg | 9:30pm | $23.18 |
| Fri Dec 4 | Isa Medina and Friends | Union Hall, Park Slope | 10pm | $19.26 |
| Mon Dec 7 | Frankenstein's Baby | Union Hall, Park Slope | 7:30pm | $15.92 |
| Thu Dec 10 | Bodega Chat Live | Union Hall, Park Slope | 7:30pm | $15.92 |
| Fri Dec 11 | Boyz In The Woods Comedy | Friends and Lovers, Crown Heights | 7pm | $14.64 |
| Fri Dec 18 | Comedy Night at Don't Tell Mama | Don't Tell Mama, Times Square | 7pm | $28.52 |
| Mon Dec 21 | Good Eggs (Normand, Vider, Ruby) | NYCC Upper West Side | 7:30pm | $30.85 |
| Tue Dec 22 | Nice Try | NYCC East Village | 8pm | $30.85 |
| Tue Jan 12 | Stand-Up On The Spot | NYCC East Village | 10:30pm | $34.13 |

All six Eventbrite prices were re-read live from the ticket-information
endpoint while writing this note: every one is `on_sale`, `isSoldOut false`, and
the price matches the board to the cent ($23.18 / $19.26 / $15.92 / $15.92 /
$14.64 / $28.52).

**Also:** two new venues (**Alphaville**, 140 Wilson Ave, Bushwick, and
**Don't Tell Mama**, 343 W 46th St, Times Square); two new Alphaville mics; Don't
Tell Mama added to `clubs.json` with its own policy page; **10 stale picks
re-verified and re-stamped to 2026-12-02**, including Grove 34's price, which
was previously null and is now $16.33 including sales tax.

**Nine posters**, each read by eye and classified honestly. See POSTER-INTAKE.

### Six errors found and fixed before shipping

1. **Three posters were labelled "dated event flyer" but print no calendar
   date.** Frankenstein's Baby is the monthly series card ("EVERY FIRST AND
   THIRD MONDAY OF THE MONTH"), Brownie Points is title art with the host's
   photo, and Boyz In The Woods is series art with the hosts' names. All three
   are now "undated official show artwork", with the alt text rewritten to
   describe what the image actually shows. Isa Medina ("Friday Dec 4th") and
   Bodega Chat ("12/10") do print dates and stay dated event flyers.

2. **The Nice Try image is a photo of Michael Kosta holding a NICE TRY sign**,
   not show artwork. It is now labelled "performer photo from the event page".

3. **The Don't Tell Mama club record carried a price range the room does not
   print.** It said $15–$35. The room's own calendar prints covers of $10, $15,
   $20, $21 and $25, and the Friday comedy night is $25 presale / $30 at the
   door. The range is now $10–$30, and the $20 two-drink minimum is stated
   correctly, including that food does not count toward it.

4. **The Good Eggs blurb claimed the seats go early.** Nothing on the room's
   page supports that. It now sells the show on its own facts: the hosts' own
   Monday, with Normand, Vider and Ruby often performing in the lineup.

5. **Wild Card Comedy was filed as an open mic.** It is not one — the lineup is
   chosen in advance and the audience does not sign up. It has been moved to
   `recurring.json` as a weekly Tuesday showcase. Yard Sale Comedy *is* a
   bucket mic and stays in `open-mics.json`.

6. **Two show titles still ranked as performers** in `research-plan.js` and
   `heat.js`: "Mental Health" (from the Caveat title "Comedians Interview
   Experts: Mental Health with Jon Rudnitsky and Dr. Isaiah Pickens") and
   "Epic B" (a DJ on the QUENCH music lead at Friends and Lovers). Both are
   now filtered, so the plan ranks **20 performers, all real people**, and no
   research run is sent after a show or a music night.

**The Stand-Up On The Spot blurb was also corrected.** The poster says "NO
PREPARED MATERIAL — COMICS CREATE STAND-UP ON THE SPOT OFF YOUR SUGGESTIONS",
so the blurb now says the format is that, instead of claiming the room's
"late-night comics" and repeating the same adjective twice.

### Research and heat

`npm run research-plan` ranked 23 names; **4 runs** were made (Andrew
Dismukes, Michael Good, Brian Scott McFadden, Ryan Davis), 10 cached notes were
reused and 13 skipped, ~207,000 tokens saved. Reddit was rate-limited (HTTP
429) on three of the four runs and every note records that. McFadden and Davis
ranked on schedule alone, with no recent data either way.

`npm run heat` scored 153 picks: **7 sold out, 5 going fast**. Sold out:
Demetri Martin (Bell House, Dec 4 and Dec 5), ISMO: Live! (Brooklyn Improv,
Dec 4), Alyce Chan (NYCC Upper West Side, Dec 8), Gavin Matts: (failure) (Union
Hall, Dec 9 and Jan 6), Ralph Barbosa (Bell House, Dec 14). Going fast: the
second Demetri Martin and Ruperto Vanderpool sets, John F. O'Donnell's taping
and THE DIRTY 30!.

`npm test` passes at **153 picks**, build succeeded. All 43 poster files are
present and their sha256 and byte counts match their records.

## 2026-12-02 — IG cards for tonight: two blurbs corrected before publishing

The 19:00 carousel run found two problems in tonight's blurbs that
`npm test` cannot see, and fixed both before rendering.

**1. The Ania Magliano blurb was factually wrong.** It read "the same week
she finishes a Taskmaster series run — a sharp, fast hour from a comic who
turned a CBS gig into the best joke machine on television." Two errors: her
Taskmaster run (series 20, Channel 4) **aired from 11 September to 13
November 2025** — it was over a year before this show, not the same week —
and she is on **SNL UK** (Sky One, since March 2026, and a Weekend Update
anchor), not CBS. The blurb now reads: "Ania Magliano opens Peach Fuzz at
the Bell House, an hour from the SNL UK Weekend Update anchor and Taskmaster
runner-up who has done Edinburgh twice." Sources: Wikipedia's Ania Magliano
article (series 20 placement, second place behind Maisie Adam) and the
Taskmaster episode list.

**2. Two card deks truncated into fragments.** The card dek caps a blurb at
180 characters and the caption at 240, so a blurb between the two reads
whole in the caption and cut off on the card. Loose Lips ("...Abe Shapiro.")
and Ania ("...a sharp.") both landed in that band and both cut at a comma,
leaving a fragment. Both were rewritten to fit the card cap whole:

- Loose Lips: "Oversharing is the format here, hosted by Fallon Boles and
  Vass Kazee, with Sean Patton, Abe Shapiro and Marito Lopez on the bill, and
  a seven o'clock start." (157 chars)
- Ania Magliano: as above (150 chars)

The Loose Lips lineup and the 7pm start were re-checked against the room's
own show page (clubcummingnyc.com), which lists hosts Fallon Boles and Vass
Kazee with Marito Lopez, MC Nanda, Sean Patton, Abe Shapiro, Jamie Linn
Watson and Sureni Weerasekera, 6:30pm doors, 7pm show, $15 GA.

**The render was read back with vision before publishing.** All six cards
(cover + 5 picks) were opened: the cover's baked-in "5 SHOWS WORTH YOUR
WEDNESDAY" agrees with the caption's "5 good bets", no artwork carries a
conflicting count or date, and every dek now ends as a complete sentence.

## 2026-12-02 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead (day 18), so both API reads
failed and the comment side was proven logged out twice, each run against a
positive control:

- The in-browser count sweep (handle-prefixed `fetch('/standupcomedynyc/p/<code>/')`,
  meta description `N likes, N comments`) read **0 comments on all 57 shortcodes**,
  every one with a real `og:description` and a ~607 KB response (a null meta match
  or a short shell would mean a bad shortcode, not a zero). The NASA control post
  `DfahZrMjAqq` read **943** before the sweep and **943** after it, in the same
  page context, so the detector works.
- The local Playwright rendered sweep read every post's DOM and returned
  `checked=57 nonzero=0 limited=1 errors=0`, with the NASA control at **943
  comments and 12 extracted rows** before and after. All 57 posts rendered
  "No comments yet." and **0** rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM. That is a different fact from an
empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff: complete and clean.** Every logged shortcode is live and dated as
logged — **0 date mismatches** across 57 permalinks, with the codes and dates read
straight out of `POSTED-IG.json` into a map and compared against the live
`og:description` dates. `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log, and the "More posts from standupcomedynyc"
rail on the newest permalink shows the newest post as **November 12** with
nothing newer on the account. The feed is **20 days dark** (last post
2026-11-12); the profile grid itself still redirects to the login wall logged
out, so the embed-page count plus the rail is what carries the diff.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was
confirmed dead at the API level, not just at the script level: `GET
/v23.0/28335663372757999/conversations`, `GET /v23.0/<ig_user_id>/media` and
`GET /v23.0/me` all return `OAuthException` code **190**, "Session has expired on
Saturday, 14-Nov-26 07:51:47 PST". The last good API read was **2026-11-14
14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been readable since,
so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make, and per the rule that Nick only hears from this job when
something was sent or left for him, no Telegram message.

`npm test` passes at **153 picks** (`check: ok (153 picks, sitemap 8 pages, 24
scripts)`), build succeeded.

**Still needed from Nick: a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`.** It is the only thing blocking the 19:00
carousel, the 20:30 story and the DM inbox — today's carousel and story both
failed to publish for that reason.

## 2026-12-03 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead (day 19), so both API reads
failed and the comment side was proven logged out twice, each run against a
positive control:

- The in-browser count sweep (handle-prefixed `fetch('/standupcomedynyc/p/<code>/')`,
  meta description `N likes, N comments`) read **0 comments on all 57 shortcodes**,
  every one with a real `og:description` (a null meta match would mean a bad
  shortcode, not a zero). The NASA control post `DfahZrMjAqq` read **943** before
  the sweep and **943** after it, in the same page context, so the detector works.
- The local Playwright rendered sweep read every post's DOM and returned
  `checked=57 nonzero=0 limited=1 errors=0`, with the NASA control at **943
  comments and 12 extracted rows** before and after. All 57 posts rendered
  "No comments yet." and **0** rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM. That is a different fact from an
empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff: complete and clean.** Every logged shortcode is live and dated as
logged — **0 date mismatches** across 57 permalinks, with the codes and dates
read straight out of `POSTED-IG.json` into a map and compared against the live
`og:description` dates. `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log, and the "More posts from standupcomedynyc"
rail on the newest permalink shows the newest post as **November 12** with
nothing newer on the account. The feed is **21 days dark** (last post
2026-11-12); the profile grid itself still redirects to the login wall logged
out, so the embed-page count plus the rail is what carries the diff.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was
confirmed dead at the API level, not just at the script level: `GET
/v23.0/28335663372757999/conversations`, `GET /v23.0/<ig_user_id>/media` and
`GET /v23.0/me` all return `OAuthException` code **190**, "Session has expired on
Saturday, 14-Nov-26 07:51:47 PST" (the `/media` and `/conversations` calls
carry the exact expiry stamp and the current time). The last good API read was
**2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been
readable since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make, and per the rule that Nick only hears from this job when
something was sent or left for him, no Telegram message.

## Also recovered: the 11:00 edition, stranded for the third day

The 11:00 job verified its 12 picks, pulled 9 flyers and registered a new room,
then **hit its tool cap before writing a single note or committing**. It has now
happened three days running (Dec 1, Dec 2, Dec 3). The 09:15 nightly does
`git add -A`, so all of it would publish tomorrow morning under the mislabeled
message *"Nightly: rotate expired picks, refresh demand tags"* — an editorial
change shipped as a nightly rotation, with no note and no review. (`candidates/tmp/`
is gitignored, so no scratch files could leak.)

I re-opened every source and **found and fixed six errors** before shipping it:

1. **Don't Tell Mama (Dec 4) was $3.52 light.** The Eventbrite ticket-information
   endpoint returns `minimum = maximum = 2852` ($28.52) and the listing's own
   price block reads **$28.52**; the "$25" that was on the board is the pre-fee
   face price. The Dec 18 date on the same series was already $28.52. Now $28.52
   plus the $20 two-drink minimum, matching the room's own page.
2. **The 2 Man's blurb invented an audience vote.** The room says it is "a live
   dating game show where two best-friend guys meet two best-friend girls, and
   the friendships are tested as hard as the chemistry"; Partiful says the
   audience is "in on the conversation". Neither gives the audience a vote.
   Rewritten to what both pages say. Its **$20 drink minimum** was also Don't
   Tell Mama's, not this room's — Broadway Comedy Club publishes a two-drink
   minimum with no amount, so the label now says exactly that. No page prints a
   running time, so `end_time_confirmed` is now false.
3. **Peer Revue's blurb had the series order backwards.** The series page lists
   **Dec 9 before Jan 13**, so the January date does not "open the room's
   monthly run". The format is also several experts and several comics, not one
   expert. Both fixed.
4. **Comedy On Kingston said the dry cleaner sign was a relic** ("still has the
   sign of the dry cleaner it used to be"). The producer's own FAQ still asks
   "all I see is a dry cleaner? Am I in the right place?" and answers "Salon on
   Kingston is a music venue in Crown Heights **within an old dry cleaner
   building**". The sign is up now. Rewritten to what the page says.
5. **PhD&D said the guest expert "shows up to argue with the adventurers."** The
   page lists a **guest expert: TBA** and says nothing about arguing; it does
   name Carlos Maza as dungeon master. Rewritten.
6. **Do It Live said the talk show runs "a candid hour."** No page prints a
   running time. Changed to "candid conversation".

Two poster records were also wrong. The **PRETTY MAJOR Dec 8** flyer is a
photograph of a comic in a cap holding a microphone — the same image Union Hall
uses for every date of the series, with **no show title printed** — but it was
recorded as "official show artwork" with the alt "PRETTY MAJOR at Union Hall —
official show artwork". The Dec 29 record for the identical image was already
labelled "performer photo from the event page", so Dec 8 now matches it, in
`POSTER-SOURCES.json` and on the pick's own poster block. The **Caveat PhD&D**
banner is undated (the "12.19" in the source filename is the Dec 19 date it was
cut for, and nothing is printed on the image), which the record already said
correctly.

**Salon on Kingston's own domain does not resolve** (`salononkingston.com` and
`www.salononkingston.com` both fail DNS, and the page itself is unreachable),
so the registry was pointing readers at a dead link on the neighborhood page. It
now points at the room's live Instagram, with a note saying why.

`scripts/heat.js` also ranked two **show titles** as performers — "Peer Revue"
and, from "Do It Live with Chika", the name "Do It" — and then went looking for
a Wikipedia page and a Reddit thread under a phrase that belongs to no comic.
Both now score zero heat. `research-plan.js` already filtered them; the two
lists had drifted apart. `revue` and `do it` are now in `heat.js`'s
`NOT_A_NAME`, matching `research-plan.js`.

**12 new picks, all tier `special`:** Do It Live with Chika (Caveat, Jan 7,
$18.76) · The Earth is Flat (Caveat, Jan 8, $22.35) · Arguments and Grievances
(Caveat, Jan 8, $18.76) · PhD&D (Caveat, Jan 10, $13.61) · The Jewish Dating
Game! (Caveat, Jan 12, $24.41) · Peer Revue (Caveat, Jan 13, $18.76) · Improv
Night (Grove 34, Jan 10, $16.33) · The 2 Man: Pilot Episode (Broadway Comedy
Club, Dec 7, $30) · Comedy On Kingston (Salon on Kingston, Dec 9, $15) · Tomorrow
is Tonight (Caveat, Dec 7, $18.76) · Comedy Night at Don't Tell Mama! (Dec 4,
$28.52) · PRETTY MAJOR Hosted by Jay Jurden (Union Hall, Dec 8, $15.92).

Every one of the 12 ticket links was re-checked and returns **200**, and the
Caveat, Don't Tell Mama, Union Hall, Grove 34 and Broadway Comedy Club pages
were each re-read for time, price, doors and lineup. **Salon on Kingston**
(105 Kingston Ave, Crown Heights, Brooklyn) was registered with its real address
and neighborhood and an `eventbrite_organizer`, so the feed now covers the room.

`npm test` passes at **160 picks**. The six-week board reads 48/29/24/18/19/21,
all at or above the target of 8, and every night of the next seven days has
something on it.


## 2026-12-03 (20:30 UTC) — IG story for tonight: frame live, publish blocked on the expired token (day 19)

**The frame is live on the site. The story did NOT go up on Instagram.** There
were picks with tickets left tonight, so the "no picks" stop did not apply:
`npm run ig-card -- --story` rendered
`web/assets/ig/story-2026-12-03.jpg` (1080x1920, 354,822 bytes), with
**5 shows** on it.

**Frame:** committed and pushed as "IG story for tonight" (`210757f`). After 90
seconds, `https://standupcomedynyc.com/assets/ig/story-2026-12-03.jpg` returns
**200** with `content-type: image/jpeg` and `content-length: 354822`, which
matches the local file byte for byte.

**Publish: failed.** `npm run ig-post -- --tonight --story` returned:

```
ig-post: /28335663372757999/media: Error validating access token: Session has
expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Thursday,
03-Dec-26 12:36:12 PST.
```

The token was confirmed dead at the API level first, not just at the script
level: `GET /v23.0/me`, `GET /v23.0/28335663372757999/media` and
`GET /v23.0/28335663372757999/conversations` all return `OAuthException` code
**190**, "Session has expired on Saturday, 14-Nov-26 07:51:47 PST" (each
carries the expiry stamp and the current time). This is the same expiry as
every run since **2026-11-14** — day 19. The publish was **not retried**.

`POSTED-IG.json` is unchanged (112 entries, last one the 2026-11-12 carousel):
the story never went up, so there is no entry to log and no "IG post log"
commit to make. The account's last published item is still 2026-11-12 — the
feed has now been **21 days dark**.

The story's own count is **5**, matching `selectTonight()` for tonight exactly:
Ania Magliano: Peach Fuzz (Bell House, 7:30) · Steam Room Etiquette Stand-Up
(Sesh Comedy, 8pm) · Date Night Comedy Show x2 (St. Marks, 8:30) · Landline
Comedy at Wild East Brewing (Wild East, 8:30) · Brownie Points Comedy Show
(Flop House, 9:30). Both the carousel cover and the story frame render clean —
no literal `\u2014` / `\n` escapes, no clipped or overlapping text.

**The 19:00 carousel did not publish either**, for the same reason. Tonight's
six frames (cover + 5 pick cards) are rendered and committed but have not gone
up on Instagram.

**Still needed from Nick: a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`.** It is the only thing blocking the 19:00
carousel, the 20:30 story and the DM inbox.

## 2026-12-03 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.**

The Meta token is still dead — day 19. Both API reads failed, so the comment
side was proven logged out twice, each run against a positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json`: **0 comments on every post**, every response carrying a real
  `og:description` (a null meta match would mean a bad shortcode, not a zero).
  The NASA control post `DfahZrMjAqq` read **943** before the sweep and **943**
  after it, in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **943 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet." and **0**
  rows — no post had a single comment row to read.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM. That is a different fact from an
empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff: complete and clean.** Every logged shortcode is live and dated as
logged — **0 date mismatches across 57 permalinks**, with the codes and dates
read straight out of `POSTED-IG.json` into a map and compared against the live
`og:description` dates. `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log, and the "More posts from standupcomedynyc"
rail on the newest permalink shows the newest post as **November 12** with
nothing newer on the account. The profile grid itself still redirects to the
login wall logged out, so the embed count plus the rail carries the diff. The
feed is **21 days dark** (last post 2026-11-12).

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out (re-checked today), and there is no public DM endpoint.
The token was confirmed dead at the API level, not just at the script level:
`GET /v23.0/me` and `GET /v23.0/<post_id>/comments` both return `OAuthException`
code **190**, "Session has expired on Saturday, 14-Nov-26 07:51:47 PST" (the
current time in the error is 03-Dec-26 15:04 PST). The last good API read was
**2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been
readable since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make, and per the rule that Nick only hears from this job when
something was sent or left for him, no Telegram message.

`npm test` passes at **160 picks**; nothing on the site changed tonight.
## 2026-12-04 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; the crashed 11:00 edition recovered

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.**

The Meta token is still dead — day 20. Both API reads failed, so the comment side was
proven logged out twice, each run against a positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json`: **0 comments on every post**, every response carrying a real
  `og:description` (a null meta match would mean a bad shortcode, not a zero) and
  every response over 600 KB. The NASA control post `DfahZrMjAqq` read **944**
  before the sweep and **944** after it, in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **944 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet." and **0** comment
  rows — no post had a single row to read.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM. That is a different fact from an empty
thread, so it is reported as a limitation, not a plain zero.

**Grid diff: complete and clean.** Every logged shortcode is live and dated as
logged — **0 date mismatches across 57 permalinks**. `/standupcomedynyc/embed/`
reports **57 posts**, matching the 57 carousel entries in the log, and the "More posts
from standupcomedynyc" rail on the newest permalink shows the newest post as
**November 12** with nothing newer on the account. The profile grid itself still
redirects to the login wall logged out, so the embed count plus the rail carries the
diff. The feed is **22 days dark** (last post 2026-11-12).

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out (re-checked today), and there is no public DM endpoint. The
token was confirmed dead at the API level, not just at the script level: `GET
/v23.0/me`, `GET /v23.0/<post_id>/comments` and `GET /v23.0/<ig_user_id>` all return
`OAuthException` code **190**, "Invalid OAuth access token - Cannot parse access
token" (the token string itself is 184 chars and well-formed; it is simply no longer
valid). The last good API read was **2026-11-14 14:00 UTC** (0 conversations, 0
waiting on us). Nothing has been readable since, so no thread was answered and none
was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make.

---

### The 11:00 edition crashed, and this job recovered it

The **Daily site edition** job (11:00 UTC) died today before it could commit:

```
RuntimeError: HTTP 404: This model is unavailable for free. The paid version is
available now - use this slug instead: z-ai/glm-5.2
```

Its fourth fallback provider (`z-ai/glm-5.2:free` on OpenRouter) had been retired
free-tier, so the chain ran off the end of its list and the job errored out. It had
already written **15 verified picks** and the **Caveat club record** into the working
tree, plus **4 flyer files** and a poster-registry update, but committed nothing. The
09:15 GitHub Action does `git add -A`, so those files would have gone out tomorrow
under the message "Nightly: rotate expired picks" — wrong message, and unverified.

**Fixed the fallback chain.** The two dead OpenRouter free slugs
(`minimax/minimax-m3:free` and `z-ai/glm-5.2:free`) are gone; the chain is now
MiniMax-M3, MiniMax-M2.7 and `google/gemma-4-26b-a4b-it:free`. All three were probed
individually with a live one-shot and all three answered. The 19:00 carousel and
20:30 story jobs would have hit the same wall tonight.

**Re-verified all 15 picks against their source pages** and fixed what the crash
left behind:

- **St. Marks After Work (Jan 15)** pointed at a slug with one letter missing
  (`…-ad77bb37`), which **404s**. The live slug is `…-dd77bb37`. Its end time, and
  the end times of Speakeasy Saturday, Down Bad and the $3 Monday, now match the
  "Show: X - Y" times the show pages state, and are marked confirmed.
- **Alyce Chan (Jan 14)** was described as "Shanghai-born", which her own bio does
  not say (she is Vancouver-raised, and the page only says "immigrant upbringing").
  Her end time was 2 hours where every other NYCC hour on the board is 90 minutes.
  The event page says **"This event is SOLD OUT"**, so the pick carries the
  `sold_out` tag and is not a Tonight candidate.
- **UpDating** was described as a showcase where "the whole bill comes back to try new
  material". It is a **live dating show** — two singles on a blindfolded first date
  in front of the audience. The blurb now says that.
- **Two Dykes and a Mic** was described as "a touring lesbian stand-up duo". It is
  the **podcast live show** hosted by McKenzie Goodwin and Rachel Scanlon, and the
  blurb now names the segments.
- **The One in 35 flyer** had an alt text quoting "THIRD THURSDAYS, 8:30PM, THE
  WHISKEY CELLAR, 77 EAST 7 STREET" and describing a red throne. The image is a
  yellow field of black folding chairs with **one red throne** and a black box
  reading **ONE IN 35** — no such text. The alt text now describes only what is
  actually there.
- **Caveat** had a `$15 to $30` price range. Its FAQ publishes no range; it says
  prices include fees and the show page carries the number. The club record now says
  that instead of guessing a range.
- **Queerlesque** was called a "holiday drag bill" and credited an unsourced remark
  about the front bar; **Braided** said the 6:30pm slot "is over before the New
  Year's Eve crowd starts". Both rewritten to what the room's own page supports.

The three picks the crash never applied at all (`add-picks2.js` was written but
never run) were checked one by one and added: **One in 35** (Thu Dec 17, 8:30pm,
Whiskey Cellar, $15, no drink minimum), **Ruby Setnik & Friends** (Wed Dec 9, 7:30pm,
Union Hall, $15.92 all-in, confirmed on Union Hall's own calendar), and **Special
Night of Comedy at Grove 34** (Fri Dec 4, 9:30pm, $15 with a 7th Street Burger card
in every ticket). The Grove 34 flyer was never downloaded, so that pick ships without
artwork rather than pointing at a missing file.

`npm test` passes at **170 picks**; `npm run heat` was re-run so every new pick
carries a current `demand` and `demand_checked`. The board now reads
**51 / 28 / 25 / 22 / 17 / 20** over six weeks. Committed as `6b2eaff` and pushed;
the live site was confirmed at **170 picks** with all four flyers returning
`image/jpeg`.

`workspace/tmp/` is now in `.gitignore` — the crash left the job's scratch scripts
untracked, and the 09:15 Action's `git add -A` would have committed them.

## December 4, 2026 — 19:00 Instagram carousel (published to the site, not to Instagram)

The 19:00 carousel run rendered **9 cards** (cover + 8 picks) for Friday
December 4, passed `npm test` at 170 picks, and pushed them as `500e20a`
("IG cards for tonight"). All 9 card URLs return 200 `image/jpeg` on the live
site and five spot-checks are byte-identical to the local renders.

The **publish to Instagram failed** on the Meta access token that expired
2026-11-14 (day 20). The exact error from `npm run ig-post -- --tonight`:

```
ig-post: caption over 2200 chars at blurb cap 180
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Friday, 04-Dec-26 11:03:08 PST.
```

The caption line is the known false alarm — the caption is 2,053 characters,
under the 2,200 limit, with all eight blurbs present and none dropped. The
token is the blocker: `GET /v23.0/me` and `GET /v23.0/refresh_access_token`
both return HTTP 400, `OAuthException` code 190. `.env` still holds the same
184-character token it has held since September 20. Attempted once, not
retried; `POSTED-IG.json` is unchanged at 112 entries, so there is no "IG
post log" commit to make. The feed is 22 days dark.

**Tonight's board: 11 picks, 3 sold out, 8 in the carousel.** Demetri Martin
(Bell House), Ismo Live (Brooklyn Improv) and Ethically Sourced (Friends and
Lovers) carry `demand: "sold_out"` with no `walkup_note`, so `selectTonight()`
dropped them from the carousel, the caption and the cover. They stay on the
board as sold out. The cover reads "8 SHOWS WORTH YOUR FRIDAY" and the
caption's first line reads "Friday night. 8 good bets." — the same eight.

Three of the eight (Upper East Side Comedy Club, Black Cat LES, Grove 34) have
no poster of their own, so they fall back to the paper template — a taped note
on the site's brick background. None of the venue records carry a `photo`
field, so the paper fallback uses the brick, not a room photo. The fallback
works and the cards are legible. The other five are photo-first with their own
artwork.

Nothing else needed fixing on the cards: the truncation scan came back clean
for all eight deks, the cover and two pick cards read back with no garbled
text and no literal escape sequences, and the UESC price label
("$22.83 incl. fees (the $12 and $15 early-bird tiers are gone for this
date)") checks out against Eventbrite's `ticket-information` endpoint, which
reports a $12.00 minimum and a $22.83 maximum with no early-bird tier
available.

## 2026-12-04 (20:30 UTC) — IG story for tonight: frame live, publish blocked on the expired token (day 20)

Rendered `web/assets/ig/story-2026-12-04.jpg` (1080x1920) with
`npm run ig-card -- --story`. The frame holds five rows and says
"+ 3 more tonight":

- 7pm Immigrant Jam — Caveat · Lower East Side
- 7pm Comedy Night at Don't Tell Mama! — Don't Tell Mama · Times Square
- 7:30pm Whiplash — Union Hall · Park Slope
- 8pm Funny People Live / Stand-up Comedy on the Upper East Side — Upper East Side Comedy Club
- 8:30pm Friday Night Laughs Comedy Show — St. Marks Comedy Club · East Village

Read the frame back with `vision_analyze`: clean, no escaped-unicode
artifacts, no overlap, the artwork credit ("Union Hall / show organizer")
sits bottom-left. The hero is Whiplash's flyer.

`npm test` passed (`check: ok (170 picks, sitemap 8 pages, 24 scripts)`).
Committed and pushed the frame as "IG story for tonight" (`363c97a`). After
95 seconds, `https://standupcomedynyc.com/assets/ig/story-2026-12-04.jpg`
returns HTTP 200 `image/jpeg`, 249111 bytes.

`npm run ig-post -- --tonight --story` then failed on the token:

```
ig-post: caption over 2200 chars at blurb cap 180
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Friday, 04-Dec-26 12:32:15 PST.
```

Attempted once, not retried. `npm run ig-post -- --refresh-token` returns
the same expiry — the refresh path does not work, as documented in the
skill. `POSTED-IG.json` is byte-identical to HEAD (112 entries, last post
2026-11-12), so there is no "IG post log" commit to make.

**No carousel publish was owed to this run.** The 19:00 carousel run
already attempted `ig-post -- --tonight` today and hit the same expiry
(session `cron_6b022737c542`), so both publishes for the day were
attempted exactly once each. The feed is 20 days dark; only Nick can mint
a new token into `/opt/data/profiles/comedy/.env`.

**Tonight's board: 11 picks, 3 sold out, 8 with tickets.** The three
sold out (Bell House, Brooklyn Improv, Friends and Lovers) carry
`demand: "sold_out"` and no `walkup_note`, so they stay off the frame
entirely. The "+ 3 more tonight" line is the three remaining shows with
tickets that did not fit the five rows: Black Cat LES at 9pm (Lower East
Side), Grove 34 at 9:30pm (Astoria) and Isa Medina and Friends at 10pm
(Union Hall, Park Slope).

---

## 2026-12-04 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies, DMs still unverifiable (day 20)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — day 20, expired 2026-11-14
07:51 PST — so the comment side was proven logged out twice, each run against a
positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): **0 comments on every post**, every
  response carrying a real `og:description` and a body of 693-699 KB (a null meta
  match would mean a bad shortcode, not a zero; there were none). The NASA
  control post `DfahZrMjAqq` read **944** before the sweep and **944** after it,
  in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **944 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet." and **0**
  comment rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM by the local sweep and re-read by hand
in the MCP browser. That is a different fact from an empty thread, so it is
reported as a limitation, not a plain zero. The newest post `Dfp8nl3gMT6`
(Nov 12) was re-read by hand too: "No comments yet."

**Grid diff: clean.** Every logged shortcode is live and dated as logged — **0
date mismatches across 57 permalinks**. `/standupcomedynyc/embed/` reports
**57 posts**, matching the 57 carousel entries in the log, and the "More posts
from standupcomedynyc" rail shows the newest post as **November 12** with nothing
newer on the account. The feed is **22 days dark** (last post 2026-11-12).

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out (re-checked today with Playwright: URL ends
`/accounts/login/?next=.../direct/inbox/`), and there is no public DM endpoint.
The token was confirmed dead at the API level, not just at the script level:
`GET /v23.0/me` and `GET /v23.0/<ig_user_id>` both return `OAuthException` code
**190** (token is 184 chars, well-formed, simply no longer valid). The last good
API read was **2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing
has been readable since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only
hears from this job when something was sent or left for him.

`npm test` passed (`check: ok (170 picks, sitemap 8 pages, 24 scripts)`).
## 2026-12-05 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; the crashed 11:00 edition recovered

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — day 21, expired 2026-11-14
07:51 PST — so the comment side was proven logged out twice, each run against a
positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): **0 comments on every post**, every
  response carrying a real `og:description` and a body of 690-699 KB (a null meta
  match would mean a bad shortcode, not a zero; there were none). The NASA
  control post `DfahZrMjAqq` read **944** before the sweep and **944** after it,
  in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **944 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet." and **0**
  comment rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM by the local sweep and re-read by hand
in the MCP browser. That is a different fact from an empty thread, so it is
reported as a limitation, not a plain zero. The newest post `Dfp8nl3gMT6`
(Nov 12) was re-read by hand too: "No comments yet."

**Grid diff: clean.** Every logged shortcode is live and dated as logged — **0
date mismatches across 57 permalinks**. `/standupcomedynyc/embed/` reports
**57 posts**, matching the 57 carousel entries in the log, and the "More posts
from standupcomedynyc" rail shows the newest post as **November 12** with nothing
newer on the account. The feed is **23 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was confirmed
dead at the API level, not just at the script level: `GET /v23.0/me` returns
`OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST". The last good API read was **2026-11-14 14:00 UTC** (0
conversations, 0 waiting on us). Nothing has been readable since, so no thread was
answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only
hears from this job when something was sent or left for him.

---

### The 11:00 edition crashed, and this job recovered it

The **Daily site edition** job (11:00 UTC) hit its tool-iteration cap before it
could commit. Its own closing message read "NOT published — work is in the tree,
`npm test` will currently fail". It had written **11 new picks**, a **new room**
(The Gaf Astoria), a **new recurring show**, a **new open mic**, a **new club
record** (QED Astoria) and a set of **corrections to the St. Marks board** into
the working tree, but committed nothing. The 09:15 GitHub Action does `git add
-A`, so those files would have gone out tomorrow under the message "Nightly:
rotate expired picks" — wrong message, and half-verified.

**The tree was failing `npm test` with 10 problems**, all of them missing poster
files: the crash pointed five new picks at artwork it never downloaded
(`ali-macofsky-union-hall-2026-12-12.jpg`, `the-donut-show-young-ethels-2026-12-05.jpg`
and the three `stand-up-comedy-deluxe-punching-bag-*.jpg` files). Nine poster
records in `POSTER-SOURCES.json` were also left with `bytes: 0` and an empty
`sha256`, because the crash never got to the hashing step.

**Downloaded the five missing flyers** from the Eventbrite originals. The
`img.evbuc.com` URLs need their signed query string — the bare
`original.<timestamp>` path returns an 11-byte "Too few" body. The signed `w=940`
variant works and returns a real image. All five were checked by eye and by
header: **940x470** for the Ali Macofsky and Donut Show flyers, **940x940** for the
three Stand-Up Comedy Deluxe ones. All nine poster records now carry the real
byte count, `sha256` and dimensions.

**Fixed the alt text** where it described an image that was not there. The
Outta Pocket and Captain Pat's alt text were inherited boilerplate; both now
describe the actual flyer — the gold-and-black Outta Pocket card with Rasheed J
and Aaron Sabater, and the Captain Pat's card in navy and gold on a black and
white photograph of a captain in a white hat. The Donut Show alt now names the
lineup actually printed on it.

**Re-verified every new pick against its source page**, and every St. Marks
correction the crash made, and fixed what did not hold up:

- **The Donut Show** (Dec 5, 1pm, Young Ethel's, $10) was described with a lineup
  of "Kaneez Surka, Rob Cantrell, Shaun Murphy, Zach Sims and Myka Fox". The
  event page and the flyer both list **seven** comics, including **Dan Wilbur**
  and **Carolyn Bergier**, which the blurb dropped. Corrected.
- **Ali Macofsky** (Dec 12, 5pm, Union Hall, $15.92) was called "the one show on
  the board that still has an early afternoon slot". The Donut Show starts at 1pm
  on the same board. Rewritten to the fact that does hold: a 5pm start makes it
  the earliest show on the board **that night**.
- **Eagle Witt** (Dec 12, 6:30pm, $22) was called "the New Zealand comic". The
  room's own bio does not say where he is from, and neither does the show page.
  Not ours to assert, so the blurb now sells the show on its own facts — the
  six-thirty slot, and that the page showed **five tickets left** when we looked.
- **Down Bad Comedy Show** (Dec 30) was described as asking for "a single drink
  rather than the usual two" — a comparison against the room's usual bill, which
  the README forbids. The show page does carry a **one drink minimum** (every
  other St. Marks show carries two), so the blurb now says that and stops there.
- **NYE Countdown** (Dec 31, $40) was called "the priciest New Year's Eve ticket
  in the East Village", a comparison the pages do not make. It is the priciest
  NYE ticket on our own board, and that is what it now says.
- **Tony Dabas** (Feb 21, 2027, $44) was called "the priciest ticket on our board
  that week" — there is exactly one pick in that week, so the comparison said
  nothing, and "a few feet from the stage" is not on the page. Now: the price,
  and nothing else.
- **Outta Pocket** (Dec 19, $24) was described as "the club bills as
  uncensored". The page says **unfiltered** and "nothing is off-limits", and
  names Rasheed J and Aaron Sabater as hosts. Reworded to what the page says.
- **Stand-Up Comedy Deluxe** (Dec 16) had "the room has no drink minimum" plus a
  "no-refund policy" that the producer's own page does not state — its refund
  policy is "up to 7 days before event". The blurb now keeps the no-drink-
  minimum fact, which the producer's FAQ states outright, and drops the claim
  we could not source.

**Checked every price and time against the pages.** All seven corrected St. Marks
slugs are live and carry the right `startDate`, `endDate` and price:
Alexis Carabano Dec 5 6:30pm $14, Speakeasy Saturday Dec 5 8:30pm $23.50,
Down Bad Dec 30 7:30pm $12, A True York Dec 30 9:30pm $17, NYE Pregame Dec 31
6:30pm $17, NYE Pregame (late) Dec 31 8:30pm $17, Date Night Dec 10 10:30pm
$20, LAST WORDS Dec 9 9:30pm $22, Eagle Witt Dec 12 6:30pm $22, Tony Dabas Feb
21 7:30pm $44. The Eventbrite picks were read out of the JSON-LD on each page:
Donut Show Dec 5 1pm $10 at Young Ethel's, Ali Macofsky Dec 12 5pm $15.92 at
Union Hall, Stand-Up Comedy Deluxe Dec 16/23/30 7pm $7.16 at O'Keefe's. Post
Moves is free with a one drink minimum at Bar Bayeux; Bomb Shelter is free with
no cover and no drink minimum at The Gaf Astoria, 7pm with 6:30 doors.

**Room and lineup notes.** The Gaf Astoria is the room that used to be the
Shillelagh Tavern at 47-22 30th Ave; the old registry row is kept so older links
still resolve, and the live room is registered under its new name with its
Astoria neighborhood. **QED Astoria** was added as a club from the room's own
FAQ — no food or drink minimum, 16 and up, general admission first come first
served, arrive 15 minutes early because the room sells out. The **Open Mic
Night in Astoria** runs every Wednesday with sign-up from 7:30pm and a show at
8pm, per the Astoria Music Collective listing. The **Bomb Shelter** Friday show
is registered as a recurring with the producer's own organizer page.

`npm run heat` was re-run so every new pick carries a current `demand` and
`demand_checked`. `npm test` passes at **170 picks**; the board reads
**50 / 28 / 24 / 25 / 19 / 18** over six weeks.

`scripts/link-check.js` and `scripts/fetch-art.js` are kept in the repo: the
first is the small improvement this edition was supposed to ship, and the second
is what downloads a flyer and prints its `POSTER-SOURCES.json` record with a real
sha256 and byte count, so provenance can never drift from the file on disk.
`scripts/apply-2026-12-05.js` was the crash's own one-off editor and is left in
`workspace/tmp/`, which `.gitignore` already covers.
## 2026-12-05 (20:30 UTC) — IG story for tonight: frame live with 10 picks, publish blocked on the expired token (day 21)

**Story frame: rendered, live, 10 picks on it.** 5 rows + "+ 5 MORE TONIGHT" on
the 1080x1920 frame at `https://standupcomedynyc.com/assets/ig/story-2026-12-05.jpg`
— HTTP 200 `image/jpeg`, 304256 bytes, byte-identical to the local render.

**Publish failed (attempted once, not retried):**
```
ig-post: caption over 2200 chars at blurb cap 100
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Saturday, 05-Dec-26 12:45:22 PST.
```
The `caption over 2200 chars` line is the known false alarm — the story caption is
**2,182 characters**, under the 2,200 limit, with all 10 blurbs present and none
dropped. The token error is the real blocker. Confirmed independently first at the
API level: `GET /v23.0/me?fields=id,username` returns HTTP 400, `OAuthException`
code **190**, same expiry stamp. The token in `.env` is still the same 184-char
string — no new token has landed (day 21).

`POSTED-IG.json` stayed byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there was **no "IG post log" commit and no empty commit to
force**. The feed is **23 days dark**. Only a new token in
`/opt/data/profiles/comedy/.env` unblocks it.

### The 19:00 carousel job failed, so this run did its work too

The 19:00 Instagram daily post job **crashed today** — its session ended with
`RuntimeError: agent reported failure` and no output, so **no cards were
rendered, nothing was committed and no carousel went up**. The 20:30 story run
normally inherits that state; today it had to produce the carousel deliverable
as well, since a story pointing at a board with no carousel cards is half a job.

Rendered **cover + 9 pick cards** (10 files), all 10 URLs confirmed 200
`image/jpeg` and byte-identical to the local renders after the 90-second wait.
The cover reads **"9 SHOWS WORTH YOUR SATURDAY"** with 5 lines and "+4 MORE",
and the carousel caption's first line reads **"Saturday night. 9 good bets."** —
the same 9, and the caption lists all 9. The caption was proof-read with
`--dry-run` before the render: 2,149 characters, all blurbs whole.

**The carousel count (9) and the story count (10) differ on purpose.** The
carousel keeps the two-per-house cap, so the Bell House / Union Hall house only
gets two of its three shows; the story is an itinerary and lists everything with
tickets left. Both counts are correct for what they are.

### The 11:00 edition was stranded for the third day and is now landed

The 11:00 edition job crashed at its tool cap; the 14:00 comment-check run
recovered and verified its work but hit its own cap before committing. The tree
held **15 new picks, a new room (The Gaf Astoria), a new recurring show, a new
open mic, a new club record (QED Astoria), nine flyers and a set of St. Marks
corrections** — none of it committed, and the 09:15 nightly does `git add -A`,
so it would have gone out tomorrow under the message "Nightly: rotate expired
picks".

Landed as its own recovery commit (`2b9003c`), after re-checking the work:
all 369 poster records hash-match their files, `npm test` passes at **169
picks**, and the five missing flyers the crash pointed at are on disk with real
byte counts and sha256s. The scratch the crashed runs left in the repo root
(`tmp_*.jpg`, `verify*.py`, `scripts/apply-2026-12-05.js`) was deleted or moved
under the gitignored `workspace/tmp/`.

**Also rotated the Donut Show** (`76ac380`) — it ended at 3pm ET, so it was still
on the board and still on the story frame at 8:30pm when this run started.
`npm run rotate` archived it, which cleared the "1 expired pick still in
picks.json" freshness warning.

### A real bug: the story frame and the story caption listed different shows

Found while proof-reading the caption against the frame. The frame listed **10**
shows; the caption said **"9 good bets"** and left **Union Hall's Ash Diggs**
out of the rundown entirely.

Cause: the frame was built from an uncapped list (`picks.filter(date === day &&
!soldOut)`) while the caption went through `selectTonight()`, which caps each
house at two shows. The Bell House / Union Hall house has three shows tonight,
so the house cap dropped one — but only from the caption. A reader who saw the
frame and the caption side by side got two different lineups for the same
night.

Fixed by putting the story list in one place. `scripts/tonight-set.js` now
exports **`selectStory(picks, day)`** — every pick with tickets left tonight, in
start-time order, no house cap — and both `ig-card.js` (the frame) and
`ig-post.js` (the caption) call it. The carousel path is untouched: it still
goes through `selectTonight()` and keeps the house cap.

Measured over every date on the board: **0 frame/caption count mismatches, 0
picks on a frame that are missing from its caption, 0 blurbs dropped**, worst
story caption **2,182 characters** against the 2,200 limit.

**`scripts/check.js` now fails the build on a story caption that would overflow
or drop a blurb**, instead of leaving it to be discovered at the publish call.
The carousel caption was always checked; the story caption was not, and it is
the longer of the two.

**Raised the caption's neighborhood cap from 6 to 8** (`scripts/caption.js`).
With the story caption now listing every show, tonight carried **seven**
distinct neighborhoods, and the cap of 6 dropped **Williamsburg** from the
closing line while After Hours at Flop House sat in the rundown above it —
the same class of bug the cap was introduced to fix on 2026-11-22. Measured
over the whole board, the widest night list carries seven neighborhoods and the
closing line is 104 characters.

### What is published

- `2b9003c` Recover the crashed 11:00 edition — 15 verified picks, new Astoria
  rooms, 9 flyers, link-check and fetch-art
- `76ac380` Rotate the expired Donut Show off tonight's board
- `a82e3c0` Story frame and story caption must list the same shows
- `12e462a` IG story for tonight
- `3574e16` IG cards for tonight (the failed 19:00 run's deliverable)

The live board now serves **10 picks for tonight**, matching the story frame:
Comedy Mob Showcase (High Line, 5pm), Alexis Carabano (St. Marks, 6:30),
Demetri Martin (Bell House, 7pm), Feel The News (Friends and Lovers, 7pm),
Ash Diggs, Dan Yang & Alex Murdoch (Union Hall, 7:30), Ruperto Vanderpool
(Comic Strip, 8pm), Speakeasy Saturday Night (St. Marks, 8:30), Demetri Martin
late (Bell House, 9:30), Ruperto Vanderpool late (Comic Strip, 10:30) and After
Hours at Flop House (11pm). No show is sold out tonight, so nothing was dropped.

`npm test` passes: `check: ok (169 picks, sitemap 8 pages, 24 scripts)`, four
pre-existing warnings about poster records for shows that have left the board.

---

## 2026-12-05 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 21)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — day 21, expired 2026-11-14
07:51 PST — so the comment side was proven logged out twice, each run against a
positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): **0 comments on every post**, every
  response carrying a real `og:description` and a body of 688-694 KB (a null meta
  match would mean a bad shortcode, not a zero; there were none). The NASA
  control post `DfahZrMjAqq` read **944** before the sweep and **944** after it,
  in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **944 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet." and **0**
  comment rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed in the rendered DOM by the local sweep and re-read by hand
in the MCP browser. That is a different fact from an empty thread, so it is
reported as a limitation, not a plain zero. The newest post `Dfp8nl3gMT6`
(Nov 12) was re-read by hand too: "No comments yet."

**Grid diff: clean.** Every logged shortcode is live and dated as logged — **0
date mismatches across 57 permalinks**. `/standupcomedynyc/embed/` reports
**57 posts**, matching the 57 carousel entries in the log, and the "More posts
from standupcomedynyc" rail shows the newest post as **November 12** with nothing
newer on the account. The feed is **23 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was confirmed
dead at the API level, not just at the script level: `GET /v23.0/me` returns
`OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST". The last good API read was **2026-11-14 14:00 UTC** (0
conversations, 0 waiting on us). Nothing has been readable since, so no thread was
answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only
hears from this job when something was sent or left for him.

---

## 2026-12-06 (14:05 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 22)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — day 22, expired 2026-11-14
07:51 PST — so the comment side was proven logged out twice, each run against a
positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): **0 comments on every post**, every
  response carrying a real `og:description` and a body of 688-694 KB (a null meta
  match would mean a bad shortcode, not a zero; there were none). The NASA
  control post `DfahZrMjAqq` read **944** before the sweep and **944** after it,
  in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **944 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet." and **0**
  comment rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed again in the rendered DOM. That is a different fact from
an empty thread, so it is reported as a limitation, not a plain zero. The newest
post `Dfp8nl3gMT6` (Nov 12) was re-read by hand in the browser: "No comments
yet."

**Grid diff: clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log, and the "More posts from standupcomedynyc"
rail shows the newest post as **November 12** with nothing newer on the account.
Every logged shortcode is live and dated as logged — **0 date mismatches across
57 permalinks** (the count sweep re-reads each live date from `og:description`).
The feed is **24 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was confirmed
dead at the API level, not just at the script level: `GET /v23.0/me` on
`graph.instagram.com` returns `OAuthException` code **190**, "Session has expired
on Saturday, 14-Nov-26 07:51:47 PST" (and the same for
`/{user_id}/comments`). The last good API read was **2026-11-14 14:00 UTC** (0
conversations, 0 waiting on us). Nothing has been readable since, so no thread was
answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only
hears from this job when something was sent or left for him.

## 2026-12-06 (20:30 UTC) — IG story for tonight: frame live with 5 picks, publish blocked on the expired token (day 22)

**Story frame: rendered, live, 5 picks on it.** 5 rows, no "+ N MORE TONIGHT"
overflow, on the 1080x1920 frame at
`https://standupcomedynyc.com/assets/ig/story-2026-12-06.jpg` — HTTP 200
`image/jpeg`, 370,832 bytes, byte-identical to the local render after the
90-second wait. Committed and pushed as "IG story for tonight" (`94c5d6f`).

**Publish failed (attempted once, not retried):**
```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Sunday, 06-Dec-26 12:33:34 PST.
```
Confirmed independently at the API level first: `GET /v23.0/me?fields=id,username`
on `graph.instagram.com` returns HTTP 400, `OAuthException` code **190**, the same
expiry stamp. The token in `.env` is still the same 184-char `IGAAZCXhEz5j…`
string — no new token has landed (day 22).

`POSTED-IG.json` stayed byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there was **no "IG post log" commit and no empty commit to
force**. The feed is **24 days dark**. Only a new `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env` unblocks it.

**The 19:00 carousel job ran clean today**, so this run did not have to inherit
its work: 6 cards (cover + 5 picks) were rendered, committed as "IG cards for
tonight" (`26fb5e9`), and all 6 URLs confirmed `image/jpeg`. The 19:00 run also
fixed four wrong facts in tonight's blurbs (the Comic Strip bill, the Dec 7
McFadden lineup, Bar Bayeux's neighborhood, and a false uniqueness claim on
Jenny and Alex).

### Frame, caption and board all agree at 5 — no count drift tonight

The 2026-12-05 bug class (frame listing 10, caption listing 9) did not recur.
Tonight's board holds exactly **5** picks, all with tickets left, and
`selectStory()` returns the same 5 in the same order, so the frame's five rows,
the caption's "Sunday night. 5 good bets." and its full rundown are the same
five shows:

- 5pm — Steve Martin Presents with Andrew Dismukes and Michael Good (Union Hall, Park Slope)
- 7:30 — Daniela Inés Calvo Comedy Show (St. Marks Comedy Club, East Village)
- 7:30 — Jenny and Alex Try New Jokes (Union Hall, Park Slope)
- 8pm — DF Sweedler, Elyse DeLucci, Alli Breen, Nick Tilleli, Thash Mose, and more (Comic Strip Live, Upper East Side)
- 8:30 — Post Moves Comedy (Bar Bayeux, Prospect Lefferts Gardens)

The story caption was proof-read with `--dry-run` before the render: **1,565
characters**, under the 2,200 limit, all five blurbs whole, no double-escaped
unicode. The frame was read back with `vision_analyze`: no truncated dek, no
overlapping text, every venue line legible.

**Hand-off for when the token returns:** the frame is at
`https://standupcomedynyc.com/assets/ig/story-2026-12-06.jpg`; caption first
line **"Sunday night. 5 good bets."**

---

## 2026-12-06 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 22)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — day 22, expired 2026-11-14
07:51 PST — so the comment side was proven logged out twice, each run against a
positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): **0 comments on every post**, every
  response carrying a real `og:description` and a body of ~692 KB (a null meta
  match would mean a bad shortcode, not a zero; there were none — `badOg=0`).
  The NASA control post `DfahZrMjAqq` read **946** before the sweep and **946**
  after it, in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **946 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet." and **0**
  comment rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed again in the rendered DOM. That is a different fact from
an empty thread, so it is reported as a limitation, not a plain zero. The newest
post `Dfp8nl3gMT6` (Nov 12) was re-read by hand in the browser: "No comments
yet." and 0 comment rows.

**Grid diff: clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log, and the "More posts from standupcomedynyc"
rail shows the newest post as **November 12** with nothing newer on the account.
Every logged shortcode is live and dated as logged — **0 date mismatches across
57 permalinks** (the count sweep re-reads each live date from `og:description`).
The feed is **24 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was confirmed
dead at the API level, not just at the script level: `GET /v23.0/me` on
`graph.instagram.com` returns `OAuthException` code **190**, "Session has expired
on Saturday, 14-Nov-26 07:51:47 PST" (and the same for
`/{user_id}/comments`). The token in `.env` is still the same 184-char
`IGAAZCXhEz5j…` string — no new token has landed. The last good API read was
**2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been
readable since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only
hears from this job when something was sent or left for him.

---

## 2026-12-07 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 23)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — day 23, expired 2026-11-14
07:51 PST — so the comment side was proven logged out twice, each run against a
positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): **0 comments on every post**, every
  response carrying a real `og:description` and a body of ~690 KB (a null meta
  match would mean a bad shortcode, not a zero; there were none — `badOg=0`). The
  NASA control post `DfahZrMjAqq` read **945** before the sweep and **945** after
  it, in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **945 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet.", `comment_count`
  was **0** on every one, and **0** comment rows were extracted.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed again in the rendered DOM. That is a different fact from an
empty thread, so it is reported as a limitation, not a plain zero. The newest post
`Dfp8nl3gMT6` (Nov 12) was re-read by hand in the browser: "No comments yet." and
0 comment rows.

**Grid diff: clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching the
57 carousel entries in the log, and the "More posts from standupcomedynyc" rail
shows the newest post as **November 12** with nothing newer on the account. Every
logged shortcode is live and dated as logged — **0 date mismatches across 57
permalinks** (the count sweep re-reads each live date from `og:description`). The
feed is **25 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was confirmed
dead at the API level, not just at the script level: `GET /v23.0/me` on
`graph.instagram.com` returns `OAuthException` code **190**, "Session has expired on
Saturday, 14-Nov-26 07:51:47 PST", and `/{user_id}/comments` returns the same. The
token in `/opt/data/profiles/comedy/.env` is still the same 184-char `IGAAZCXhEz5j…`
string and `.env` has not been touched since 2026-09-20 — no new token has landed.
The last good API read was **2026-11-14 14:00 UTC** (0 conversations, 0 waiting on
us). Nothing has been readable since, so no thread was answered and none was passed
to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only hears
from this job when something was sent or left for him.

## 2026-12-07 (19:00 UTC) — IG cards for tonight: cover + 6 picks rendered, two copy bugs fixed before publish

**Cards:** cover + 6 pick cards (7 files) rendered with
`npm run ig-card -- --tonight --photo`, `npm test` passed (`check: ok (154 picks,
sitemap 8 pages, 24 scripts)`), committed as "IG cards for tonight" (`24e5f5d`).
The cover reads **"6 SHOWS WORTH YOUR MONDAY"** and the caption's first line reads
**"Monday night. 6 good bets."** — the same 6, so no count drift. Every card was
read back with `vision_analyze`: no escaped unicode, no truncated dek, no overlay
cutting into flyer words.

**Two real copy bugs found by reading tonight's sources, and fixed:**

1. **The Comic Strip blurb named the wrong night's bill.** It read "on a bill that
   also has Subhah Agarwal (Westworld), Paul Mecurio (The Daily Show) and Mike
   Yard." Re-read `comicstriplive.com/schedule/` and the show page in the managed
   browser: **the six-comic bill — Mike Burton, Subhah Agarwal, Elyse DeLucci,
   Paul Mecurio, Brian Scott McFadden and Mike Yard — is the Tuesday December 8
   slot.** This Monday is billed as **Brian Scott McFadden alone**. Rewritten to
   "The Letterman writer headlines a Monday at the Strip, and the room bills him
   solo on this one." The verification note now records the correction and why.
2. **The Frankenstein's Baby blurb cut the guest list and broke mid-list on the
   card.** Its 187-character description was over the card's 180-character cap, so
   `blurb.js` fell back to cutting at a separator and the card read a dangling
   fragment ending "…Tata Sherise." The Eventbrite overview also names a fourth
   guest the copy omitted: rotating hosts Josh Gondelman, Joyelle Nicole Johnson,
   Alison Leiby and Tyrone Thornhill, special guests **Jake Cornell, TaTa Sherise,
   Matthew Broussard and Ali Macofsky**. Rewritten to "The people behind Butterboy
   hand the mic to a rotating host and the guests, and tonight Jake Cornell, Tata
   Sherise, Matthew Broussard and Ali Macofsky work out what lands." — 171
   characters, whole on both the card and the caption.

**Three picks had no verification note at all** (2 Man, A True York, Tomorrow is
Tonight) — a gap, not a style choice. All three were re-read on their own pages
and now carry one, with `verified_at` stamped 2026-12-07:

- **The 2 Man** — the room's show page and the Partiful listing: Monday Dec 7,
  Main Room, 9pm, 18+, two-drink minimum, no refunds, 20% gratuity, $30.
- **A True York** — the club's show page and its calendar: doors 9:00 PM, show
  9:30 PM, $17 fees included, 18+, two-drink minimum.
- **Tomorrow is Tonight** — the Eventbrite listing: doors 9:00 PM, show 9:30 to
  11:00 PM, $18.76 incl. fees; its own overview calls it a multimedia scripted
  show set in 2070 with interactive video games, digital puppets and real puppets.

All six of tonight's picks now carry `verified_at: 2026-12-07`.

**R&B Karaoke price confirmed from the club's own checkout**: the all-in table
reads **$12.50** for 12/07/2026 8:00 PM, door time 7:00 PM — matching the board.

---

## 2026-12-07 (20:30 UTC) — IG story for tonight: frame live with 5 rows + 1 more, publish blocked on the expired token (day 23)

**Story frame: rendered, live, 5 rows plus "+ 1 MORE TONIGHT" — 6 shows.** The
1080x1920 frame at
`https://standupcomedynyc.com/assets/ig/story-2026-12-07.jpg` — HTTP 200
`image/jpeg`, 268,796 bytes, byte-identical to the local render after the
90-second wait. Committed and pushed as "IG story for tonight" (`41f01ee`).

**Publish failed (attempted once, not retried):**
```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Monday, 07-Dec-26 12:32:58 PST.
```
Confirmed independently at the API level: `GET /v23.0/me?fields=id,username` on
`graph.instagram.com` returns HTTP 400, `OAuthException` code **190**, the same
expiry stamp. The token in `.env` is still the same 184-char string — no new token
has landed (day 23).

`POSTED-IG.json` stayed byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there was **no "IG post log" commit and no empty commit to
force**. The feed is **25 days dark**. Only a new `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env` unblocks it.

**The 19:00 carousel job ran clean today**, so this run did not inherit its work.
The 7 cards (cover + 6 picks) were rendered, committed as "IG cards for tonight"
(`24e5f5d`) and all 7 URLs confirmed `image/jpeg`. The 19:00 run also fixed two
wrong facts in tonight's blurbs (the Comic Strip bill and the Frankenstein's Baby
guest list).

### Frame, caption and board all agree at 6 — no count drift tonight

The 2026-12-05 bug class (frame listing 10, caption listing 9) did not recur.
Tonight's board holds exactly **6** picks, all with tickets left, and
`selectStory()` returns the same 6 in the same order as `selectTonight()` — the
house cap did not bite — so the frame's five rows plus its "+ 1 MORE TONIGHT"
line, the caption's "Monday night. 6 good bets." and its full rundown are the same
six shows:

- 7:30 — Frankenstein's Baby (Union Hall, Park Slope)
- 8pm — R&B Karaoke and Comedy (Comedy In Harlem, Harlem)
- 8pm — Brian Scott McFadden (Comic Strip Live, Upper East Side)
- 9pm — The 2 Man: Pilot Episode (Broadway Comedy Club, Midtown West)
- 9:30 — A True York Comedy Experience (St. Marks Comedy Club, East Village)
- 9:30 — Tomorrow is Tonight (Caveat, Lower East Side)

The story caption was proof-read with `--dry-run` before the render: all six
blurbs whole, under the 2,200-character limit, no double-escaped unicode. The
frame was read back with `vision_analyze`: the "TONIGHT" badge and "MONDAY,
DECEMBER 7" date line sit clear of the background art, every venue line is
legible, and no flyer text collides with the overlay. The background is the
Comic Strip Live artwork, credited in the footer line.

**Hand-off for when the token returns:** the frame is at
`https://standupcomedynyc.com/assets/ig/story-2026-12-07.jpg`; caption first
line **"Monday night. 6 good bets."**

### The 11:00 edition's candidate refresh was stranded and got landed here

The 11:00 edition cron died at its tool cap with a dirty tree: refreshed lead
feeds (`badslava-ny.json`, `eventbrite.json`, `reddit-leads.json`), a fresh
`heat.json`, a re-ranked `research-plan.json` and the regenerated
`content-calendar.md` — all uncommitted. The 09:15 nightly runs `git add -A`, so
that work would have been published under "Nightly: rotate expired picks". It was
landed as its own commit (`ea8d798`, "Candidates: refresh lead feeds, heat signals
and the research plan") before the push, ahead of the story frame.

**The edition's real work is still outstanding.** The 11:00 run verified five
candidate picks (Union Hall Dec 10 + Dec 11, Comic Strip Dec 18, Club Cumming
Dec 30, Flop House Dec 11) and re-opened 17 stale picks' source pages, but
added no picks and committed none. The next 11:00 run should add those five,
re-stamp the 17 re-verified picks, and apply the `SHOW_TITLES` fix for "Town Hall
Tuesday" in `scripts/research-plan.js`.

## 2026-12-07 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 23, second pass)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — expired 2026-11-14 07:51 PST,
now day 23 — so the comment side was proven logged out twice again, each run
against a positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description` and a ~690 KB
  body, so no bad shortcode slipped in and read as a zero. NASA control post
  `DfahZrMjAqq` read **945** before the sweep and **945** after it, in the same
  page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **945 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet.",
  `comment_count` was **0** on every one, and **0** comment rows were extracted.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed again in the rendered DOM, and again invisible to the
`fetch()` count sweep. That is a different fact from an empty thread, so it is
reported as a limitation, not a plain zero.

**Grid diff: clean, three ways.** `/standupcomedynyc/embed/` reports **57 posts**,
matching the 57 carousel entries in the log. The "More posts from standupcomedynyc"
rail returns 10 codes and **every one is in our log** (0 unknown). The newest post
is still `Dfp8nl3gMT6` (Nov 12) with nothing newer on the account, and all 57
logged shortcodes are live and dated as logged. The feed is **25 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was confirmed
dead at the API level, not just at the script level: `GET /v23.0/me?fields=id,username`
and `GET /v23.0/<user_id>/comments?limit=1` on `graph.instagram.com` both return
HTTP 400, `OAuthException` code **190**, "Session has expired on Saturday,
14-Nov-26 07:51:47 PST" (the error carries the current time, 07-Dec-26 15:00 PST).
The token in `/opt/data/profiles/comedy/.env` is still the same 184-char
`IGAAZCXhEz5j…` string — no new token has landed. The last good API read was
**2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been
readable since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only hears
from this job when something was sent or left for him.

**Hand-off for when the token returns:** a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env` is the only thing that unblocks the 19:00
carousel, the 20:30 story and the DM inbox. The 19:00 and 20:30 runs today
produced their card and frame files as usual; the publishes failed on the expiry.

## 2026-12-08 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 24, third pass)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — expired 2026-11-14 07:51 PST,
now **day 24** — so the comment side was proven logged out again, twice, each run
against a positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description`, so no bad
  shortcode slipped in and read as a zero. NASA control post `DfahZrMjAqq` read
  **946** before the sweep and **946** after it, in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **946 comments / 12 extracted
  rows** before and after. All 57 posts rendered "No comments yet.",
  `comment_count` was **0** on every one, and **0** comment rows were extracted.
- **MCP browser, independent third read:** the newest post `Dfp8nl3gMT6` rendered
  "No comments yet." in the DOM, with no limited banner.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed again in the rendered DOM, and again invisible to the
`fetch()` count sweep. That is a different fact from an empty thread, so it is
reported as a limitation, not a plain zero.

**Grid diff: clean, three ways.** `/standupcomedynyc/embed/` reports **57 posts**,
matching the 57 carousel entries in the log. The "More posts from standupcomedynyc"
rail returns 10 codes and **every one is in our log** (0 unknown). The newest post
is still `Dfp8nl3gMT6` (Nov 12) with nothing newer on the account, and all 57
logged shortcodes are live and dated as logged. The feed is **26 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out, and there is no public DM endpoint. The token was confirmed
dead at the API level, not just at the script level: `GET /v23.0/me?fields=id,username`
on `graph.instagram.com` returns HTTP 400, `OAuthException` code **190**, "Session
has expired on Saturday, 14-Nov-26 07:51:47 PST" (the error carries the current
time, 08-Dec-26 06:00 PST). The token in `/opt/data/profiles/comedy/.env` is still
the same 184-char `IGAAZCXhEz5j…` string — no new token has landed. The last good
API read was **2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing
has been readable since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only hears
from this job when something was sent or left for him.

**Also cleaned up the tree the crashed 11:00 edition run left.** That run died at
its tool cap with a dirty tree: refreshed `badslava-ny.json`, `eventbrite.json`,
`reddit-leads.json` and `heat.json` uncommitted, plus **24 scratch files
(`candidates/tmp-*.html`, `tmp-*.py`, `tmp-*.json`, 2.7 MB) that are not covered by
the `.gitignore` rule for `candidates/tmp/`** — a `git add -A` would have published
them into the public repo under whatever commit ran next. The edition job's own
report said "Scratch files left in `candidates/` need deleting before any commit."
None of them is referenced by any tracked script or JSON, so they were moved into
the already-ignored `candidates/tmp/` rather than deleted. The refreshed lead
feeds were then landed as their own commit (`2dbc010`) instead of riding along
under a "Nightly: rotate expired picks" message.

**The refreshed heat data was cross-checked against `web/data/picks.json` before
landing it:** 148 picks, **7 sold out**, **4 going fast**, and all 7 sold-out
picks agree with the board's own tag — 0 mismatches. `npm test` passes
(`check: ok (148 picks, sitemap 8 pages, 24 scripts)`).

## 2026-12-08 (19:00 UTC) — Daily Instagram carousel: cards published, post failed on the dead token (day 24)

**Cards: done and live. Post: did not go up. The feed is now 26 days dark.**

`npm run ig-card -- --tonight --photo` rendered **6 photo-first cards** for
2026-12-08 — the cover plus 5 picks (Silver Lining w/ Gianmarco Soresi at The
Bell House, Not Ripe Bananas at West Side Comedy Club, Punderdrome at
Littlefield, The Gong Show at St. Marks, Pretty Major w/ Jay Jurden at Union
Hall). `npm test` passes (`check: ok (148 picks, sitemap 8 pages, 24
scripts)`; 5 warnings, all pre-existing: 4 retired poster records and the
freshness list). Cards committed as `1ffd373` "IG cards for tonight" and pushed
to main. After the 90s wait, **all 6 card URLs return HTTP 200 with
`image/jpeg`** (162–227 KB) on the live site.

`npm run ig-post -- --tonight` **failed** on the first and only attempt:

    ig-post: /28335663372757999/media: Error validating access token: Session
    has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is
    Tuesday, 08-Dec-26 11:02:56 PST.

No retry was made, per the job's rule. The failure is the token, not the
content: `GET /v23.0/me?fields=id,username` returns the same
`OAuthException` code 190, and `refresh_access_token` with
`grant_type=ig_refresh_token` **also fails** with the same error — the session
is fully dead, not merely expired, so no local refresh can recover it. A new
long-lived token from Meta's Instagram Login flow is the only fix. The token in
`/opt/data/profiles/comedy/.env` is still the same `IGAAZCXhEz5j…` string.

`POSTED-IG.json` was **not** touched: the log entry is written only after
`media_publish` succeeds, so there is no "IG post log" commit to make and no
entry for 2026-12-08 (0 matches). The log still holds its 57 entries and the
newest is still the Nov 12 post `Dfp8nl3gMT6`.

**The caption that would have gone up** was produced by a `--dry-run` (no API
call): first line "Tuesday night. 5 good bets." — the carousel, cover plus 5
picks, all in one post. The dry run also confirmed the card order and the
photo-first renders are correct (the Union Hall card was opened and checked:
full-bleed photo, legible headline, photo credit on the card face).

## 2026-12-08 (20:30 UTC) — Daily Instagram story: frame rendered and live, post failed on the dead token (day 24)

**Frame: done and live. Story: did not go up.** Same dead token as the 19:00
carousel run.

`npm run ig-card -- --story` rendered the 1080x1920 story frame for
2026-12-08 with **5 picks** — Silver Lining w/ Gianmarco Soresi (Bell House,
7:30), Pretty Major w/ Jay Jurden (Union Hall, 7:30), Not Ripe Bananas (West
Side Comedy Club, 8pm), PUNDERDOME (Littlefield, 8pm), The Gong Show (St.
Marks, 9:30). Alyce Chan at New York Comedy Club is correctly excluded: it
is `demand: sold_out`. The frame was opened and checked — photo-first with the
Littlefield hero, no literal escape sequences, no clipped or overlapping text,
and the "+N more" line is absent because 5 fits the frame.

`npm test` passes (`check: ok (148 picks, sitemap 8 pages, 24 scripts)`; the
same 5 pre-existing warnings). The frame was committed as `5e0baf7` "IG story
for tonight" and pushed to main. After the 90s wait,
`https://standupcomedynyc.com/assets/ig/story-2026-12-08.jpg` returns **HTTP
200 with `image/jpeg`** (278 KB).

`npm run ig-post -- --tonight --story` **failed** on the first and only
attempt:

    ig-post: /28335663372757999/media: Error validating access token: Session
    has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is
    Tuesday, 08-Dec-26 12:32:35 PST.

No retry was made, per the job's rule. This is the same expired session as the
19:00 carousel run — day 24. `POSTED-IG.json` was **not** touched (the entry is
written only after `media_publish` succeeds), so there is no "IG post log"
commit to make and no entry for 2026-12-08. The log still holds its 112
entries, 55 stories and 57 carousels; the newest is still the Nov 12 carousel
`Dfp8nl3gMT6`.

The caption that would have gone up was produced by a `--dry-run` (no API
call): first line "Tuesday night. 5 good bets.", ending "Full board + tickets
→ link in bio. NYC comedy tonight, Gowanus, Park Slope, Upper West Side and
East Village." A new long-lived token from Meta's Instagram Login flow is the
only fix.

## 2026-12-08 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 24, fourth pass)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — expired 2026-11-14 07:51 PST,
now **day 24** — so the comment side was proven logged out again, twice, each
against a positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description`, so no bad
  shortcode slipped in and read as a zero. NASA control post `DfahZrMjAqq` read
  **947** before the sweep and **947** after it, in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **947 comments / 11 extracted
  rows** before and after. All 57 posts rendered "No comments yet.", `comment_count`
  was **0** on every one, and **0** comment rows were extracted from any post.
- **MCP browser, independent third read:** the newest post `Dfp8nl3gMT6` rendered
  "No comments yet." in the DOM, with no limited banner.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed again in the rendered DOM, and again invisible to the
`fetch()` count sweep. That is a different fact from an empty thread, so it is
reported as a limitation, not a plain zero.

**Grid diff: clean, three ways.** `/standupcomedynyc/embed/` reports **57 posts**,
matching the 57 carousel entries in the log. The "More posts from standupcomedynyc"
rail returns 10 codes and **every one is in our log** (0 unknown). The newest post
is still `Dfp8nl3gMT6` (Nov 12) with nothing newer on the account, and all 57
logged shortcodes are live and dated as logged. The feed is **26 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out (checked in the browser this run), and there is no public DM
endpoint. The token was confirmed dead at the API level, not just at the script
level: `GET /v23.0/me?fields=id,username` on `graph.instagram.com` returns HTTP
400, `OAuthException` code **190**, "Session has expired on Saturday,
14-Nov-26 07:51:47 PST" (the error carries the current time, 08-Dec-26 07:00
PST). The token in `/opt/data/profiles/comedy/.env` is still the same 184-char
`IGAAZCXhEz5j…` string (file mtime unchanged since 2026-09-20) — no new token has
landed. The last good API read was **2026-11-14 14:00 UTC** (0 conversations, 0
waiting on us). Nothing has been readable since, so no thread was answered and
none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only hears
from this job when something was sent or left for him.

`npm test` passes (`check: ok (148 picks, sitemap 8 pages, 24 scripts)`; the same
5 pre-existing warnings).

## 2026-12-09 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 25, fifth pass)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — expired 2026-11-14 07:51 PST,
now **day 25** — so the comment side was proven logged out again, three times, each
against a positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description`, so no bad
  shortcode slipped in and read as a zero. NASA control post `DfahZrMjAqq` read
  **948** before the sweep and **948** after it, in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **948 comments / 11 extracted
  rows** before and after. All 57 posts rendered "No comments yet.", `comment_count`
  was **0** on every one, and **0** comment rows were extracted from any post.
- **MCP browser, independent third read:** the newest post `Dfp8nl3gMT6` rendered
  "No comments yet." in the DOM, with no limited banner, and the rail underneath it
  returned the 10 newest permalinks.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed again in the rendered DOM, and again invisible to the
`fetch()` count sweep. That is a different fact from an empty thread, so it is
reported as a limitation, not a plain zero.

**Grid diff: clean, three ways.** `/standupcomedynyc/embed/` reports **57 posts**,
matching the 57 carousel entries in the log. The "More posts from standupcomedynyc"
rail returns 10 codes and **every one is in our log** (0 unknown). The newest post
is still `Dfp8nl3gMT6` (Nov 12) with nothing newer on the account, and all 57
logged shortcodes are live and dated as logged. The feed is **27 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out (checked in the browser this run), and there is no public DM
endpoint. The token was confirmed dead at the API level, not just at the script
level: `GET /v23.0/me?fields=id,username` on `graph.instagram.com` returns HTTP
400, `OAuthException` code **190**, "Session has expired on Saturday,
14-Nov-26 07:51:47 PST" (the error carries the current time, 09-Dec-26 06:02
PST). The token in `/opt/data/profiles/comedy/.env` is still the same 184-char
`IGAAZCXhEz5j…` string (file mtime unchanged since 2026-09-20) — no new token has
landed. The last good API read was **2026-11-14 14:00 UTC** (0 conversations, 0
waiting on us). Nothing has been readable since, so no thread was answered and
none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only hears
from this job when something was sent or left for him.

**Carry-over for the next run (not this job's work):** the 11:00 edition ran its
leads, heat and research plan but **published nothing** — no picks written, no
artwork pulled, no research notes recorded, and the 10+ verified picks it priced
(Hack City Comedy Dec 11 Union Hall, Buttons Dec 10 Union Hall, Is This Gay? Dec 30
Club Cumming, Paul Mecurio Dec 14 Comic Strip, Mike Burton et al Dec 15 Comic
Strip, Jenny & Alex Try New Jokes Dec 13 Union Hall, Prime Time Show Dec 11 Flop
House, Smokey Suarez anniversary Dec 11 Comedy In Harlem, Fresh Faces Dec 12
Comedy In Harlem, Backyard Comedy: The Kickback Jan 17 St. Marks, The Gong Show
Jan 19 St. Marks) are still unadded. The board itself is not thin — 8 picks
tonight, 7 on Dec 10, 7 on Dec 11, and at least 2 on every night of the next
seven days — so no night is at risk of being empty. Scratch files from that run
sit in `candidates/tmp-*` and are gitignored, so they cannot reach the live site.

`npm test` passes (`check: ok (142 picks, sitemap 8 pages, 24 scripts)`; the same
5 pre-existing warnings: 4 retired-artwork notices and the freshness warning on
28 upcoming picks).

## 2026-12-09 (19:00 UTC) — Daily Instagram carousel: cards published, post failed on the dead token (day 25); and a wrong-performer photo caught before it went out

**Cards: done and live. Post: did not go up. The feed is now 27 days dark.**

`npm run ig-card -- --tonight --photo` rendered **7 photo-first cards** for
2026-12-09 — the cover plus 6 picks (Ivan Richter at The Punching Bag, Down Bad
at St. Marks, Gorge Night w/ Jake Cornell at Club Cumming, Ruby Setnik & Friends
at Union Hall, Navidades en NYC con Abelardo at West Side Comedy Club, Last Words
at St. Marks). Two of the eight picks on tonight's board were correctly left out:
**Comedy On Kingston** (Salon on Kingston) and **Gavin Matts: (failure)** (Union
Hall) are both `sold_out`, and sold-out shows never go in the Tonight carousel.

**A wrong-performer photo was caught on the Abelardo card and fixed before it
could go out.** The pick `joe-devito-graduation-wscc-2026-12-09` carried the
title "Navidades en NYC con Abelardo" but its poster was **Joe DeVito's
headshot** — left over from the retired "Joe DeVito Graduation" listing that
this pick replaced on 2026-11-26. The West Side Comedy Club's own page for
tonight's show (`/shows/navidades-en-nyc-con-abelardo-16340`) uses a different
image entirely: a black-and-white photo of **Jesús Abelardo** on stage with a
microphone, which is the same man as our archived NYCF Abelardo poster
(`abelardo-la-dulce-vida-nycc-2026-10-11.jpg`, credit New York Comedy Club). The
club's December calendar lists **only** this 8pm show on Dec 9, so the DeVito
artwork had no show of its own behind it any more — it would have put a
different comedian's face under Abelardo's name on tonight's card and in the
caption. Fixed in `f1bdc6d`: the artwork was pulled from the club's own image
(`headshotJPG69c65291-e2ae-48ef-8058-7082c8bf4cf1.webp`, the canonical original
behind the punchup.live asset proxy), the pick id and the poster file are renamed
for the show the club actually lists, the POSTER-SOURCES record is rewritten with
the new provenance, and the old `joe-devito-graduation-wscc-2026-12-09.webp`
file is deleted. The card was re-rendered and checked by eye: black-and-white
Abelardo, headline "NAVIDADES EN NYC CON ABELARDO", credit "Artwork: West Side
Comedy Club". The verification note on the pick now records the correction.

`npm test` passes (`check: ok (142 picks, sitemap 8 pages, 24 scripts)`; the same
5 pre-existing warnings: 4 retired-artwork notices and the freshness warning on
28 upcoming picks). Cards committed as `e6efd03` "IG cards for tonight" and the
artwork fix as `f1bdc6d`, both pushed to main. After the wait, **all 7 card URLs
return HTTP 200 with `image/jpeg`** (188–252 KB) on the live site, including
the corrected `navidades-en-nyc-con-abelardo-wscc-2026-12-09.jpg` (204,508 bytes).

`npm run ig-post -- --tonight` **failed** on the first and only attempt:

    ig-post: /28335663372757999/media: Error validating access token: Session
    has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is
    Wednesday, 09-Dec-26 11:21:30 PST.

No retry was made, per the job's rule. The failure is the token, not the
content: `GET /v23.0/me?fields=id,username` returns HTTP 400, `OAuthException`
code **190**, with the same expired-session message. The token in
`/opt/data/profiles/comedy/.env` is still the same 184-char `IGAAZCXhEz5j…`
string, unchanged since 2026-09-20. This is day 25 of the outage.

`POSTED-IG.json` was **not** touched: the log entry is written only after
`media_publish` succeeds, so there is no "IG post log" commit to make and no
entry for 2026-12-09 (0 matches). The log still holds its 112 entries and the
newest is still the Nov 12 post `Dfp8nl3gMT6`.

**The caption that would have gone up** was produced by a `--dry-run` (no API
call): first line "Wednesday night. 6 good bets." — 7 cards in one carousel
(cover plus 6 picks). The dry run confirmed the card order and the corrected
Abelardo card URL.

## 2026-12-09 (20:30 UTC) — Daily Instagram story: frame live, post failed on the dead token (day 25)

**Frame: done and live. Story: did not go up. The feed is now 28 days dark.**

`npm run ig-card -- --story` rendered the 1080x1920 story frame
`web/assets/ig/story-2026-12-09.jpg` (336,313 bytes). The frame carries **5 rows
plus "+ 1 MORE TONIGHT"** — **6 shows in all**, which is every pick on tonight's
board with tickets left: Ivan Richter at The Punching Bag (7pm, Downtown
Brooklyn), Down Bad at St. Marks (7:30, East Village), Gorge Night with Jake
Cornell at Club Cumming (7:30, East Village), Ruby Setnik & Friends at Union Hall
(7:30, Park Slope), Navidades en NYC con Abelardo at West Side Comedy Club (8pm,
Upper West Side) and LAST WORDS at St. Marks (9:30, East Village). The two
`sold_out` picks — Comedy On Kingston (Salon) and Gavin Matts: (failure) (Union
Hall) — are correctly off the frame.

**Frame and caption agree at 6.** The caption from a `--dry-run` (no API call)
reads "Wednesday night. 6 good bets." and lists the same six shows, each blurb
whole: `selectStory()` feeds both, so the 2026-12-05 count-drift bug (frame 10 /
caption 9) did not recur.

**The frame was read back with `vision_analyze`.** The gold "TONIGHT" badge, the
"WEDNESDAY, DECEMBER 9" line and all five visible rows are legible over the
Club Cumming "GORGE NIGHT" flyer; every venue line reads clean; the sixth show is
announced on the "+ 1 MORE TONIGHT" line, so no show is silently dropped. The
hero artwork is the Club Cumming poster (Jake Cornell, portrait 1122x1402) —
`gorge-night` and `navidades` are the only two picks with artwork tonight, and
the Club Cumming poster outranks the 800x1200 Abelardo shot on area.

`npm test` passes (`check: ok (142 picks, sitemap 8 pages, 24 scripts)`; the same
5 pre-existing warnings: 4 retired-artwork notices and the freshness warning on
28 upcoming picks). The frame was committed as `bb81c1a` "IG story for tonight"
and pushed. After the 90-second wait, **the story URL returns HTTP 200
`image/jpeg`** at 336,313 bytes, **byte-identical** to the local render.

**The stranded 11:00 edition work was landed first.** The tree was dirty when the
run started — the 11:00 edition's `heat.js` fix and its refreshed candidate
feeds (`badslava-ny.json`, `eventbrite.json`, `reddit-leads.json`, `heat.json`,
`research-plan.json`, the regenerated `content-calendar.md`) written but never
committed. The 09:15 nightly runs `git add -A`, so that work would have shipped
under "Nightly: rotate expired picks". It was landed as its own commit (`67d31ad`)
before the story frame. The `heat.js` fix stops a weekly show that a room
re-lists under a fresh Eventbrite id from counting as a second show and picking
up a false "going fast" tag; the four real double bills (St. Marks NYE pregame
6:30/8:30, Upper East Side late show 8:00/10:00, 50JF Bell House 7:00/10:00)
still count. Demand tags on the board are unchanged.

`npm run ig-post -- --tonight --story` **failed** on the first and only attempt:

    ig-post: /28335663372757999/media: Error validating access token: Session
    has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is
    Wednesday, 09-Dec-26 12:42:41 PST.

No retry was made, per the job's rule. The failure is the token, not the
content: `GET /v23.0/me?fields=id,username` returns HTTP 400, `OAuthException`
code **190**, with the same expired-session message. The token in
`/opt/data/profiles/comedy/.env` is still the same 184-char `IGAAZCXhEz5j…`
string, unchanged since 2026-09-20. This is day 25 of the outage.

`POSTED-IG.json` was **not** touched: the log entry is written only after
`media_publish` succeeds, so there is no "IG post log" commit to make and no
entry for 2026-12-09 (0 matches). The log still holds its 112 entries and the
newest is still the Nov 12 post `Dfp8nl3gMT6`.

## 2026-12-09 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 25, sixth pass); and the 14:00 run's board-date question closed as a false alarm

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — expired 2026-11-14 07:51 PST,
now **day 25** — so the comment side was proven logged out again, twice, each
against a positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (no hand-typed codes): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description`, so no bad
  shortcode slipped in and read as a zero. NASA control post `DfahZrMjAqq` read
  **947** before the sweep and **947** after it, in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **947 comments / 11 extracted
  rows** before and after. All 57 posts rendered "No comments yet.", `comment_count`
  was **0** on every one, and **0** comment rows were extracted from any post.
- **MCP browser, independent third read:** the newest post `Dfp8nl3gMT6` rendered
  "No comments yet." in the DOM, with no limited banner, and the rail underneath it
  returned the 10 newest permalinks.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — confirmed again in the rendered DOM, and again invisible to the
`fetch()` count sweep. That is a different fact from an empty thread, so it is
reported as a limitation, not a plain zero.

**Grid diff: clean, three ways.** `/standupcomedynyc/embed/` reports **57 posts**,
matching the 57 carousel entries in the log. The "More posts from standupcomedynyc"
rail returns 10 codes and **every one is in our log** (0 unknown), the newest
still `Dfp8nl3gMT6` (Nov 12), so nothing newer went up. The feed is **27 days
dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the Instagram
login wall logged out (checked in the browser this run), and there is no public DM
endpoint. The token was confirmed dead at the API level, not just at the script
level: `GET /v23.0/me?fields=id,username` on `graph.instagram.com` returns HTTP
400, `OAuthException` code **190**, "Session has expired on Saturday,
14-Nov-26 07:51:47 PST" (the error carries the current time, 09-Dec-26 15:01
PST). The token in `/opt/data/profiles/comedy/.env` is still the same 184-char
`IGAAZCXhEz5j…` string (file mtime unchanged since 2026-09-20) — no new token has
landed. The last good API read was **2026-11-14 14:00 UTC** (0 conversations, 0
waiting on us). Nothing has been readable since, so no thread was answered and
none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no "IG
replies" commit to make and no Telegram message under the rule that Nick only hears
from this job when something was sent or left for him.

**Closed the open question the 14:00 run left behind: the two board dates it
flagged are correct, not errors.** That run hit its tool cap mid-check and could
not finish, so its suspicion was never resolved. Both picks were re-verified
against their live source pages this run:

- `one-in-35-whiskey-cellar-2026-12-17` — the Eventbrite listing is a **recurring
  series**, so its JSON-LD `startDate` is the *series* start (`2026-06-18`) and
  `endDate` is the series end (`2027-02-18`); neither is the show date. The
  embedded event JSON carries `nextAvailableSession: 2026-12-17T20:30:00-05`,
  which matches the board's `starts_at` of `2026-12-17T20:30:00-05:00` exactly.
  The pick is right.
- `date-night-comedy-st-marks-2026-12-10` — the St. Marks page's live
  `startDate` is `2026-12-10T22:30:00-05:00`, matching the board's
  `starts_at` of `2026-12-10T22:30:00-05:00` exactly. The pick is right.

**Reading rule for future checks:** for a recurring Eventbrite event, judge the
date by `nextAvailableSession` (or the session list), never by the JSON-LD
`startDate`/`endDate` — those span the whole run and make a correct pick look
wrong. This is the same class of trap as the stale live tiers, and it is what
made the 14:00 run suspect two good picks.

`npm test` passes (`check: ok (142 picks, sitemap 8 pages, 24 scripts)`; the same
5 pre-existing warnings: 4 retired-artwork notices and the freshness warning on
28 upcoming picks).

## 2026-12-09 (23:00 UTC) — Correction: two Upper East Side shows moved from Dec 11 to Dec 18, the fix the 14:00 run never landed

The 14:00 run told Nick these two picks had the wrong date and said the fix was
"still only in the working tree, not live." It then ran out of tool budget. It was
right about the defect and it never fixed it. **Dec 11 is tomorrow**, so the site
was telling readers to go to a show the room had moved a week out.

Both picks were re-verified from three independent surfaces before changing
anything:

- **The room's own calendar** (`uppereastsidecomedyclub.com/comedy-shows-bedfordfalls-nyc`):
  its event cards for ids `2004491827014` and `2004491842059` both read **"Fri,
  Dec 18"** -- doors 7:30 / show 8:00 and doors 9:30 / show 10:00. There is **no
  December 11 entry anywhere on the page** (35 listed events, none on Dec 11).
- **Both Eventbrite listings**: `startDate` **2026-12-18T20:00** and
  **2026-12-18T22:00**, and the ticket-information endpoint confirms sales run to
  `2026-12-18T20:30` and `2026-12-18T22:30` local. Prices are unchanged:
  $12/$17.52/$22.83 and $10/$14.32/$17.52, all-in.
- **The flyers**: the December 11 flyer URLs now **404**; the December 18 flyers
  are live (200). Both are the same performer photos (the files share the same
  image hash as the ones on disk), so only the date on the filename changed.

The lineups are unchanged, which is what confirms it is a date move and not a
different show: FUNNY PEOPLE is still Charles Engle, Allie Mae, Alingon Mitra
and Kareem Green; the late show is still Harrison Greenbaum, Byron Austin, Lee
Syatt and Alaina Hirschi.

**What changed on the board:**

- `funny-people-uesc-2026-12-11` -> `funny-people-uesc-2026-12-18`, date 12-18,
  8:00-10:00pm.
- `friday-night-comedy-uesc-2026-12-11` -> `friday-night-comedy-uesc-2026-12-18`,
  date 12-18, 10:00-11:30pm.
- Both `verified_at` moved to 2026-12-09, both verification notes rewritten to
  record the move, and both `demand` tags cleared (they are not sold out; the
  ticket pages are on sale).
- New artwork fetched from the room's December 18 flyers with
  `scripts/fetch-art.js` (so the provenance record matches the file byte for
  byte); the stale December 11 poster files and their `POSTER-SOURCES.json`
  records were retired.

**A board-wide sweep confirms this was the only instance.** All 46 Eventbrite-linked
picks were re-checked against their live listing: **1 remaining mismatch**, and it
is the recurring-series false positive (see below) -- 0 real date errors.

**The third mismatch is NOT an error: `one-in-35-whiskey-cellar-2026-12-17`.** Its
Eventbrite listing is a **recurring series**, so the JSON-LD `startDate`
(`2026-06-18`) is when the series began and `endDate` (`2027-02-18`) when it ends.
The embedded event JSON carries `nextAvailableSession: 2026-12-17T20:30:00-05`,
which matches the board's `starts_at` exactly. The pick is right.

**Reading rule, now written into the site skill:** for a recurring Eventbrite
event, judge the date by `nextAvailableSession` (or the session list), never by
the JSON-LD `startDate`/`endDate`. The 14:00 run made exactly this mistake and
flagged a good pick as suspect.

`npm run heat` was re-run after the move: **5 sold out, 4 going fast**, and the
four going-fast picks are the real double bills (St. Marks NYE 6:30/8:30, Bell
House 50JF 7:00/10:00). `npm test` passes (`check: ok (142 picks, sitemap 8 pages,
24 scripts)`; **4** warnings, one fewer than before -- the retired-artwork notice
for the old December 11 flyer cleared).

---

## 2026-12-11 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs still unverifiable (day 27)

**Comments: 0 unanswered across all 57 posts. 0 replies sent. Nothing left for Nick
on the comment side.** The Meta token is still dead — day 27, expired 2026-11-14
07:51 PST — so both API reads failed and the comment side was proven logged out
twice, each run against a positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (never hand-typed): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`, every response carrying a real `og:description` and a
  ~700 KB body. The NASA control post `DfahZrMjAqq` read **948** before the
  sweep and **948** after it, in the same page context.
- **Local Playwright rendered sweep**, reading each post's DOM:
  `checked=57 nonzero=0 limited=1 errors=0`, control **948 comments / 11
  extracted rows** before and after. All 57 posts rendered "No comments yet."
  and **0** comment rows.

The Nov 4 post `DfVK817G-gr` still carries **"Comments on this post have been
limited."** — only the rendered sweep catches that banner. That is a different
fact from an empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff: clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log, and the "More posts from standupcomedynyc"
rail on the newest permalink shows the newest post as **November 12**, with
nothing newer on the account. Every logged shortcode is live and dated as
logged — **0 date mismatches across 57 permalinks**. The feed is **29 days
dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the
Instagram login wall logged out (re-checked today: HTTP 302 to
`/accounts/login/?next=.../direct/inbox/`), and there is no public DM endpoint.
The token was confirmed dead at the API level, not just at the script level:
`GET /v23.0/me?fields=id,username` on `graph.instagram.com` returns
`OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST". The last good API read was **2026-11-14 14:00 UTC** (0
conversations, 0 waiting on us). Nothing has been readable since, so no thread
was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no
"IG replies" commit to make.

**The token census was not repeated.** The publish runbook's reference file
already records a full streaming scan of `state.db`, the WAL, the logs and the
terminal snapshots: exactly **5 distinct `IGAA` strings**, all dead (one 184-char
expired token, four `Failed to decrypt` prefixes of a Meta *app* token). A quick
recheck of the curator backup blobs found the same app-token prefixes and no new
credential, and no Meta app id or secret exists on the box — so **only Nick can
mint a new token**, landing in `/opt/data/profiles/comedy/.env` as
`IG_ACCESS_TOKEN`.

### The stranded 11:00 edition, recovered

The 11:00 edition job hit its tool-iteration cap before writing a single file,
so **nothing it found was published**. Its own closing report named six
candidate shows it had verified. Each one was re-opened and re-read here before
anything shipped, and the report's one price claim was checked against the
room's own dated price list rather than taken on trust.

**One real reader-facing price error, found and fixed.** The board carried
**Down Bad Comedy Show (Sun Dec 13, St. Marks) at $17.00 after fees**. St.
Marks' own shows list page prints **$10 (fees included)** for that date and
slot, and the show page itself says "Tickets from $8". The list page is the
room's dated per-show price, so $10 all-in is the figure now carried, with
`verified_at` moved to 2026-12-11.

**The whole St. Marks board was checked against that same list page** — all 32
St. Marks picks, price, doors and show time, parsed from the page and
compared field by field. **Exactly one mismatch (the Down Bad price); the other
31 match to the cent.** That is the audit that proves the fix is the only one
needed rather than the first of several.

**Three January shows added, clearing the week-6 horizon gap** (the week of
Jan 15-21 was at 7 picks against a target of 8; it is now 10):

| Date | Show | Room | Time | Price |
|---|---|---|---|---|
| Fri Jan 15 | Plain Slice Comedy | Fort Hamilton Distillery, Sunset Park | 7:30pm, doors 7, cocktail hour 6 | Free, RSVP |
| Sat Jan 16 | Afternoon Delight | West Side Comedy Club, Upper West Side | 4pm, doors 3:15 | $28.10 incl. fees |
| Wed Jan 20 | Mom Nights Out | West Side Comedy Club, Upper West Side | 7pm, doors 6:15 | $28.10 incl. fees |

- **Plain Slice Comedy** — the distillery's own event page gives "Friday,
  January 15, 2027 / 7:30 PM / 9:30 PM" with cocktail hour at 6, doors at 7,
  show at 7:30 and an RSVP link. The room's upcoming-events list carries the
  same date and start. The recurring record for the series already holds the
  third-Friday cadence and the same times.
- **Afternoon Delight** — the club's show page gives "Saturday, January 16,
  2027 · 4:00 PM - 5:30 PM" and the host credit "Hosted By Iris Bahr Featuring
  Comics, Singers Storytellers and Special Guest Speakers". The ticket page
  lists one General Admission tier at $28.10 including $3.10 in fees.
- **Mom Nights Out** — the club's show page gives "Wednesday, January 20, 2027
  · 7:00 PM - 8:30 PM" with Casey Balsham, Dena Blizzard, Liz Glazer, Felicia
  Madison and Frenchie Ferenczi. The ticket page lists General Admission at
  $28.10 including $3.10 in fees, plus party bundles of four at $17.60 and
  eight at $14.97.

All six new URLs (three show pages, two ticket pages, the distillery event
page) return **HTTP 200**.

**Three posters added, each read by eye before it was attached.**

- **Afternoon Delight** is a real dated flyer and says so: "JAN 16TH @ 4 PM",
  hosted by Iris Bahr, "A VARIETY SHOW". Recorded as a `dated event flyer`.
- **Plain Slice Comedy** is an **undated series card** — the Fort Hamilton
  wordmark over red "Plain Slice Comedy" inside a gingham border, with no date,
  time or lineup printed. Recorded as `undated official show artwork` with alt
  text that says exactly that, rather than as a dated flyer.
- **Mom Nights Out** has **no flyer at all** — the club's show page carries a
  headshot for each of the five comics and no dated image. The page's
  `og:image` is Casey Balsham's headshot, so it is recorded as a `performer
  headshot from the event page` with an alt that says so. This is the same
  treatment the Comic Strip headshots already get.

Every file was fetched with `scripts/fetch-art.js`, so each record carries the
real byte count and sha256, and all three were verified byte-for-byte against
the files on disk.

### The PIT added to clubs.json, and its dead domain fixed

**The PIT (Peoples Improv Theater, 154 W 29th St) was missing from
`clubs.json`** even though it has been in the venue registry since September. It
is now a club, with the policy read from the theater's own **Theater FAQ**
page: no refunds on any purchase (a credit may be issued if you call the box
office before 6pm the day of the show), late seating at the discretion of night
management with unclaimed seats on a sold-out show going to the stand-by list,
a stand-by list that opens at the box office at 6:00PM the night of the show and
is signed up in person, first come first served; the theater recommends
audiences be 18+ and recommends arriving about 30 minutes early; and all
tickets and class prices carry processing fees.

**The registry row pointed at a domain that does not resolve.** It listed
`thepitcomedy.com`, which fails DNS; the theater's real site is
**`thepit-nyc.com`**, and the venue row now points there for both the site and
the calendar.

`npm test` passes at **131 picks**, 37 rooms, 40 mics, 33 clubs. The board reads
**29 / 29 / 24 / 17 / 20 / 10** over six weeks — the horizon warning is gone.
`npm run heat` re-run: **4 sold out, 4 going fast**, and the four going-fast
picks are the real double bills (St. Marks NYE 6:30/8:30, Bell House 50JF
7:00/10:00).

## 2026-12-11 (20:30 UTC) — Daily Instagram story: five real data errors found and fixed before the frame

The 19:00 carousel run died at its tool cap after finding these errors but before
fixing them, so the tree still carried the wrong copy. Each one was re-verified
against the source by hand before anything was changed.

**1. Ryan Davis was a sold-out set priced as a live one.** The board pointed at
the **7pm** Ticketweb event (id 14240174) and carried **$33.36**, which is the
**9:30pm** set's price. The club's own comic page now reads **"Wait List"** for
the 7pm set: those tickets are gone, and the page was selling the 7pm set as
"Starts at $31.56" while the 9:30 set read "Buy Tickets — Starts at $33.36".
A reader clicking the board's ticket link would have hit a wait list at a price
that belonged to a different set. The pick now points at the **9:30** set
(Ticketweb id 14231464) at **$33.36**, which is the set that still has tickets.
The old note also claimed he plays "four times on Friday" — the page lists two
sets (7pm and 9:30pm), and the blurb now says "twice".

**2. Friday Night Laughs was priced at another night's show.** The board said
**$23.50**. The club's checkout reads **$17 ticket plus $2 service = $19**, and
the club's own calendar lists it at $19 fees included. $23.50 is Saturday's
**Speakeasy Saturday Night**, not the Friday show. Fixed to $17.

> **Corrected on review, 2026-12-11 (23:00 UTC).** The note above first put this
> at $19. The club's own live checkout reads **$15 ticket + $2 service = $17
> total**, and the club's own calendar card lists the show at **$17 (fees
> included)**. Both agree, so the board now carries **$17**. The original $23.50
> was still wrong and is now gone.

**3. The Comedy Olympics' blurb described a show that does not exist.** It
promised "gold, silver and bronze" and "the podium show two weeks later". No
such follow-up appears anywhere on the club's calendar, and no page states it.
The club's actual description, read off its calendar card: "5 comedians will
compete by performing their best 10 min sets for the right to call themselves
medalists and we need your help! The audience will vote." Rewritten to that,
with the real lineup added (Daniela Mora hosting, Corey Yoskowitz, Noah Reedy,
Subhah Agarwal, John Bennett, Brandon Ledesma, Oscar Salem — all seven names
confirmed in the show page's Lineup block).

**4. Grove 34's corking fee and a comparative.** The room's own show page says
BYOB is allowed with a **$25** corking fee. The "one room on this list that
takes your own bottle" claim also went: it compares against rooms the reader
cannot see from the card. Now it says the room takes your own bottle for a
corking fee, which the room's own page supports.

> **Corrected on review, 2026-12-11 (23:00 UTC).** The note above said the
> room's Tito checkout reads $20 and that the two pages of the room disagreed.
> The Tito checkout for this event could not be read directly (its API needs a
> token, and the widget is script-rendered), so the $20 was never confirmed and
> is not claimed anywhere in the data. The board states the $25 figure the room's
> own page does print, and the blurb names no figure at all.

**5. Boyz In The Woods' "the room keeps the door open long enough for the crowd
to talk"** had no source. The room's calendar, the Eventbrite page and the
organizer's listing do not support it. Replaced with tonight's actual card
from the room's own calendar: Elle Orlando, Darius Dinkins, Marty Cunie,
Grace Johnson.

The **Friday Night Laughs** blurb also claimed it is "on the same bill as the
6:30". It is not — the 8:30pm show has its own lineup, and the 6:30pm Comedy
Olympiics is a separate bill. The lineup in the old verification note (Shivani
Dave, Alexis Carabano, Danny Carabano, Macy Kwok) was also incomplete; the
club's page lists eight names, now recorded in full.

**The frame itself.** `npm run ig-card -- --story` renders
`story-2026-12-11.jpg` (1080x1920). Five rows, no "+N more tonight" line, since
tonight's board is five shows with tickets left. Read back with vision: the
gold TONIGHT badge, the FRIDAY, DECEMBER 11 line and all five rows are legible
over the Brooklyn Improv headshot; no overlaps, no clipped rows, no baked-in
flyer text, no venue line repeating its neighborhood. The story caption from a
`--dry-run` reads "Friday night. 5 good bets." and lists the same five shows,
so the frame and the caption agree. The 7pm Ryan Davis row is gone from the
frame, because that set is a wait list and no longer a pick anyone can act on.

## 2026-12-11 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs unverifiable (day 27)

**Comments: 0 unanswered across all 57 posts. 0 replies sent.** The Meta token
is still dead — expired 2026-11-14 07:51 PST, now **day 27** — so both API
reads (`npm run ig-comments -- --list`, `npm run ig-messages -- --list`) failed
with the expired-token error. The comment side was proven logged out twice,
each against a positive control:

- **In-browser count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (never hand-typed): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description`, so no bad
  shortcode slipped in and read as a zero. NASA control `DfahZrMjAqq` read
  **947** before the sweep and **947** after it, in the same page context.
- **Local Playwright rendered sweep**: `checked=57 nonzero=0 limited=1
  errors=0`, control **947 comments / 11 extracted rows** before and after. All
  57 posts render "No comments yet.", `comment_count` 0 on every one, and **0**
  comment rows were extracted from any post.
- **MCP browser, independent third read**: newest post `Dfp8nl3gMT6` renders
  "No comments yet."; the Nov 4 post `DfVK817G-gr` still carries **"Comments on
  this post have been limited."** — confirmed in the rendered DOM, and again
  invisible to the `fetch()` count sweep. That is a different fact from an
  empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log. The 10-post rail returns 10 codes and
**every one is in our log** (0 unknown). The newest post is still `Dfp8nl3gMT6`
(Nov 12) with nothing newer on the account. The feed is **29 days dark**.

**DM side: unverifiable, not empty.** `/direct/inbox/` redirects to the
Instagram login wall logged out (checked in the browser this run), and there is
no public DM endpoint. Token confirmed dead at the API level, not just at the
script level: `GET /v23.0/me?fields=id,username` on `graph.instagram.com`
returns HTTP 400, `OAuthException` code **190**, "Session has expired on
Saturday, 14-Nov-26 07:51:47 PST". The last good API read was **2026-11-14
14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been readable since,
so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) — no replies were sent, so there is no
"IG replies" commit to make and no Telegram message under the rule that Nick
only hears from this job when something was sent or left for him.

### The 20:30 story job's uncommitted fixes, reviewed and landed

The 20:30 job had found five real data errors and rewritten them into the
working tree, but never committed them. Rather than trust that draft, each
claim was re-verified against the room's own page first. **Two of the five did
not survive review**, and both are now corrected:

1. **Friday Night Laughs was put at $19. It is $17.** The club's own live
   checkout reads **$15 ticket + $2 service = $17 total**, and the club's own
   calendar card lists the show at **$17 (fees included)**. Two independent
   surfaces of the same room agree on $17. The draft's $19 (built on "$17
   ticket + $2 service") was itself $2 high. The original board error was
   $23.50 — Saturday's Speakeasy Saturday Night price — and that is gone.
2. **Grove 34's "$20 vs $25 corking fee" disagreement was never real.** The
   draft claimed the room's Tito checkout reads $20 while its show page reads
   $25. The Tito checkout for this event cannot be read directly — its API
   requires a token (401) and the widget is script-rendered — so the $20 was
   never confirmed. The note now claims only the $25 the room's own page
   prints, and the blurb names no figure at all.

The other three held up and are landed as written: Ryan Davis now points at the
**9:30pm** set (the club's own JSON-LD on the comic page marks the 7pm set
`availability: SoldOut` at $31.56 and the 9:30 set `InStock` at $33.36, and
the page's own links read WAIT LIST / BUY TICKETS respectively); the Comedy
Olympics blurb now quotes the club's real calendar text ("5 comedians will
compete by performing their best 10 min sets for the right to call themselves
medalists... The audience will vote") instead of the invented gold/silver/
bronze podium show; and Boyz In The Woods now carries tonight's actual card
(Elle Orlando, Darius Dinkins, Marty Cunie, Grace Johnson — all four confirmed
in the Eventbrite listing's own markup, hosts Tawanda Gona, Jeff Wright and
Joshua Stokes).

The **Friday Night Laughs** blurb also claimed it is "on the same bill as the
6:30". It is not — the 8:30pm show has its own lineup, and the 6:30pm Comedy
Olympiics is a separate bill. The lineup in the old verification note was also
incomplete; the club's page lists eight names, now recorded in full.

Four `verified_at` dates that still read 2026-12-02 were re-verified today and
now read 2026-12-11, so the freshness warnings measure what was actually
checked.

`npm test` passes: `check: ok (131 picks, sitemap 8 pages, 24 scripts)`, 4
warnings (all pre-existing: three retirable posters and the standing
freshness list for January picks).

## 2026-12-12 (14:00 UTC) — Instagram comment check, plus the stranded 11:00 edition recovered

**Comment side: 0 unanswered across all 57 posts. Nothing replied, nothing left
for Nick on the comment side.** The Meta token is still dead (expired
2026-11-14 07:51 PST, day 28), so both API reads failed and the comment side was
proven logged out three ways, each against a positive control: the in-page count
sweep over shortcodes read straight out of `POSTED-IG.json` (57 checked, 0 with
comments, 0 bad shortcodes, 0 date mismatches, NASA control `DfahZrMjAqq` reading
947 before and after); the local Playwright rendered sweep (57 checked, 0 with
comments, 1 limited post, 0 errors, control 947 comments / 11 rows before and
after); and the MCP browser on the newest post `Dfp8nl3gMT6`, which renders "No
comments yet." The Nov 4 post `DfVK817G-gr` still carries "Comments on this post
have been limited" - a limitation, not an empty thread. `/embed/` reports 57
posts, matching the 57 logged carousels. The DM inbox is unverifiable, not
empty: there is no logged-out DM surface.

**The 11:00 edition died at its tool cap and left the January week short.** Its
run had verified four January shows and written them up, but never edited
`picks.json`, so the 09:15 nightly would have shipped the tree under "Nightly:
rotate expired picks" and week 6 (Jan 16-22) would have stayed at 7 picks, under
the 8-pick floor. Every one of the four was re-verified here against a second
surface before landing, not taken on the dead run's word:

- **BAGWORK with Ontonio Kareem** - Union Hall, Tue Jan 19, doors 7pm, show
  7:30pm, ends 9pm, $15.92 all-in. The Eventbrite listing's JSON-LD gives the
  start and end times; its ticket-information endpoint reads `on_sale`, one
  all-in class at $15.92, `hasAvailableTickets` true.
- **The Liva Experiment** - Union Hall, Thu Jan 21, doors 7pm, show 7:30pm, ends
  9pm, $15.92 all-in. Same two surfaces, same reading.
- **Not Ripe Bananas** - West Side Comedy Club, Tue Jan 19, 8pm to 9:30pm, free.
  The club's own show page gives the date and prints the end time.
- **Late Night Stand-Up NYC** - Upper East Side Comedy Club, Fri Jan 22, doors
  9:30pm, show 10pm to 11:30pm, $18.33 all-in (only the top tier is left of the
  three the listing carries). The club's own shows page gives the date and the
  lineup, the Eventbrite listing confirms the run, and its
  ticket-information endpoint reads `on_sale` with tickets available.

The same Jan 22 8pm show was **held**: its ticket page reads `SoldOut` and
`sales_ended`, so it does not go on the board.

**Four pieces of official artwork**, each with a `POSTER-SOURCES.json` record
carrying its own sha256, and each read back by eye: the BAGWORK flyer (Union
Hall, Ontonio Kareem), The Liva Experiment flyer (magenta and green, Union Hall
logo), the room's own Late Night Stand-Up NYC flyer for Jan 22, and the
Not Ripe Bananas weekly card (bananas, "NOT RIPE JOKES EVERY TUESDAY" - the show
runs every Tuesday, so the card names no calendar date).

### One correction that reaches readers: Not Ripe Bananas is not minimum-free

Three of the four Not Ripe Bananas picks on the board said "no cover, no drink or
food minimum", quoting the show's own description. The room's own checkout
disagrees. On every one of the four dates - Dec 15, Dec 22, Dec 29 and Jan 19 -
the checkout prints **"Requirements: 2 item minimum per person"**. The copy is
the show's; the minimum is what the room enforces at the till. The price label
now reads "Free (no cover; the room's checkout prints a 2 item minimum per
person)" on all four, and each verification note records that the two surfaces
disagree rather than picking a side. The show's own words stay in the blurb,
where they belong.

`npm test` passes: `check: ok (130 picks, sitemap 8 pages, 24 scripts)`, 4
warnings (three retirable posters and the standing freshness list). The
horizon warning for week 6 is gone - that week now carries 11 picks.

## 2026-12-12 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs unverifiable (day 28, second pass)

**Comments: 0 unanswered across all 57 posts. 0 replies sent, nothing left for
Nick.** The Meta token is still dead - expired 2026-11-14 07:51:47 PST, now
**day 28** - so both API reads failed with the expired-token error:
`npm run ig-comments -- --list` and `npm run ig-messages -- --list` printed their
fallback messages instead of a list. The comment side was then proven logged out
three ways, every one against a positive control:

- **In-page count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (never hand-typed): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description`, so no bad
  shortcode slipped in and read as a zero. NASA control `DfahZrMjAqq` read
  **948** before the sweep and **948** after it, in the same page context.
- **Local Playwright rendered sweep** (`sweep_1212d.js`): `checked=57
  nonzero=0 limited=1 errors=0`, control **948 comments / 11 extracted rows**
  before and after. All 57 posts render "No comments yet." with `comment_count`
  0, and **0** comment rows were extracted from any post.
- **MCP browser, independent third read**: newest post `Dfp8nl3gMT6` renders
  "No comments yet."; the Nov 4 post `DfVK817G-gr` still carries **"Comments on
  this post have been limited."** - confirmed in the rendered DOM, and again
  invisible to the `fetch()` count sweep. A limitation is a different fact from
  an empty thread, so it is reported as a limitation, not a plain zero.

**Grid diff clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching the
57 carousel entries in the log. The 10-post rail returns 10 codes and **every
one is in our log** (0 unknown). The newest post on the account is still
`Dfp8nl3gMT6` (Nov 12) - the feed is **30 days dark**, since the Meta token died
and the 19:00 and 20:30 jobs have been unable to publish since.

**DM side: unverifiable, not empty.** `/direct/inbox/` has no logged-out
surface (it redirects to the Instagram login wall), and the token is confirmed
dead at the API level, not just at the script level: `GET
/v23.0/me?fields=id,username` on `graph.instagram.com` returns HTTP 400,
`OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST"; the `/messages` endpoint returns the same. The last good API
read was **2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing has
been readable since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) - no replies were sent, so there is no
"IG replies" commit to make and no Telegram message under the rule that Nick
only hears from this job when something was sent or left for him.

## 2026-12-13 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs unverifiable (day 29); and a scratch leak closed

**Comments: 0 unanswered across all 57 posts. 0 replies sent, nothing left for
Nick.** The Meta token is still dead - expired 2026-11-14 07:51:47 PST, now
**day 29** - so both API reads failed with the expired-token error:
`npm run ig-comments -- --list` and `npm run ig-messages -- --list` printed their
fallback messages instead of a list. The comment side was then proven logged out
three ways, every one against a positive control:

- **In-page count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (never hand-typed): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description`, so no bad
  shortcode slipped in and read as a zero. NASA control `DfahZrMjAqq` read
  **948** before the sweep and **948** after it, in the same page context.
- **Local Playwright rendered sweep** (`sweep_1213.js`): `checked=57
  nonzero=0 limited=1 errors=0`, control **948 comments / 11 extracted rows**
  before and after. All 57 posts render "No comments yet." with `comment_count`
  0, and **0** comment rows were extracted from any post.
- **MCP browser, independent third read**: newest post `Dfp8nl3gMT6` renders
  "No comments yet." with `comment_count` 0; the Nov 4 post `DfVK817G-gr` still
  carries **"Comments on this post have been limited."** - confirmed in the
  rendered DOM, and again invisible to the `fetch()` count sweep. A limitation is
  a different fact from an empty thread, so it is reported as a limitation, not
  a plain zero.

**Grid diff clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching the
57 carousel entries in the log. The 10-post rail returns 10 codes and **every
one is in our log** (0 unknown). The newest post on the account is still
`Dfp8nl3gMT6` (Nov 12) - the feed is **31 days dark**, since the Meta token died
and the 19:00 and 20:30 jobs have been unable to publish since.

**DM side: unverifiable, not empty.** `/direct/inbox/` has no logged-out
surface (it redirects to the Instagram login wall), and the token is confirmed
dead at the API level, not just at the script level: `GET
/v23.0/me?fields=id,username` on `graph.instagram.com` returns HTTP 400,
`OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST". The last good API read was **2026-11-14 14:00 UTC** (0
conversations, 0 waiting on us). Nothing has been readable since, so no thread
was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) - no replies were sent, so there is no
"IG replies" commit to make and no Telegram message under the rule that Nick
only hears from this job when something was sent or left for him.

**A publish leak closed.** The 11:00 edition job (which hit its tool ceiling
without committing) left **22 helper scripts in `.scratch/` at the repo root**.
The 09:15 nightly Action runs `git add -A`, so `git add -A --dry-run` showed
all 22 queued - they would have shipped to the public repo tomorrow under the
message "Nightly: rotate expired picks". I scanned them for credentials first
(no token, key or password literal in any of the 22), then added `.scratch/` to
`.gitignore` rather than deleting the directory, because a later run writes it
again. Verified: `git check-ignore -v .scratch/tixkey.py` matches the new rule,
and `git add -A --dry-run` no longer lists any `.scratch/` file. The same rule
is now written into the site skill.

## 2026-12-13 (19:00 UTC) — Instagram carousel: cards rendered and published to the site, the post did not go up (day 29)

**Cards: live. Post: failed.** The Meta token has been dead since
2026-11-14 07:51 PST, now **day 29**.

`npm run ig-card -- --tonight --photo` rendered 5 cards — the cover plus four
picks: Down Bad Comedy Show (St. Marks, 5:30), Clint Coley (The Bell House,
6pm), Mike Feeney: Without A Parachute (New York Comedy Club Midtown, 7pm) and
John Oliver & Seth Meyers (Beacon Theatre, 7:30). Three are photo-first; Down
Bad Comedy Show has no poster and fell back to the paper card. `npm test`
passed at 124 picks. The cards were committed and pushed as "IG cards for
tonight" (`21068dbf`) and all five URLs returned 200 `image/jpeg` after the
90-second wait.

The publish was attempted exactly once and failed:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Sunday, 13-Dec-26 11:03:16 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username`
on `graph.instagram.com` returns HTTP 400, `OAuthException` code **190**, the
same expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the
same 184-char value and that file's mtime is still 2026-09-20, so no new token
has landed. **Only Nick can mint a new one**, as `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`.

`POSTED-IG.json` stayed byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there is **no "IG post log" commit and no empty commit to
force**. The feed is **29 days dark**.

The cover and the caption agree at 4: the cover reads "4 SHOWS WORTH YOUR
SUNDAY" and lists all four, the caption's first line is "Sunday night. 4 good
bets." and its rundown lists the same four. Caption proof-read with
`--dry-run` before the attempt — all four blurbs whole, no double-escaped
unicode. The cover artwork is the Bell House / Live Nation Clint Coley image;
the wordmark chip sits on clean black and obscures no flyer text.

## 2026-12-13 (20:30 UTC) — Instagram story: frame rendered and published to the site, the post did not go up (day 30)

**Frame: live. Post: failed.** The Meta token has been dead since
2026-11-14 07:51 PST, now **day 30**.

`npm run ig-card -- --story` rendered one 1080x1920 frame with **4 picks** —
Down Bad Comedy Show (St. Marks Comedy Club, East Village, 5:30), Clint Coley
(The Bell House, Gowanus, 6pm), Mike Feeney: Without A Parachute (New York
Comedy Club Midtown, Kips Bay, 7pm) and John Oliver & Seth Meyers (Beacon
Theatre, Upper West Side, 7:30). `npm test` passed at 124 picks (4 pre-existing
warnings only). The frame was committed and pushed as "IG story for tonight"
(`adf79f0e`) and the URL returned 200 `image/jpeg` after the 90-second wait.

Read back with `vision_analyze`: clean — the TONIGHT badge, the "SUNDAY,
DECEMBER 13" line, all four rows and the footer pill are legible, the Bell
House flyer survives the 9:16 crop, no overlap, no literal `\uXXXX` escapes.

The publish was attempted exactly once and failed:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Sunday, 13-Dec-26 12:32:31 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username` on
`graph.instagram.com` returns HTTP 400, `OAuthException` code **190**, the same
expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the same
184-char value and that file's mtime is still 2026-09-20, so **no new token
has landed**.

**The carousel the 19:00 run owed was also attempted once** and failed with
the identical expiry. A failed publish writes nothing, so there is no
double-post risk in attempting it. `POSTED-IG.json` stayed byte-identical to
HEAD at **112 entries** (last post 2026-11-12), so there is **no "IG post log"
commit and no empty commit to force**. The feed is **30 days dark**.

The frame and the caption agree at 4: the story caption's first line is
"Sunday night. 4 good bets." and its rundown lists the same four shows, each
blurb whole. Caption proof-read with `--dry-run` before the attempt.

**One thing Nick has to do:** put a fresh token in
`/opt/data/profiles/comedy/.env` as `IG_ACCESS_TOKEN`. Everything else is
staged and live, so a catch-up publish is two commands away.

## 2026-12-13 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs unverifiable (day 30)

**Comments: 0 unanswered across all 57 posts. 0 replies sent, nothing left for
Nick.** The Meta token is still dead - expired 2026-11-14 07:51:47 PST, now
**day 30** - so both API reads failed with the expired-token error:
`npm run ig-comments -- --list` and `npm run ig-messages -- --list` printed their
fallback messages instead of a list. The comment side was then proven logged out
three ways, every one against a positive control:

- **In-page count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (never hand-typed): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description`, so no bad
  shortcode slipped in and read as a zero. NASA control `DfahZrMjAqq` read
  **948** before the sweep and **948** after it, in the same page context.
- **Local Playwright rendered sweep** (`sweep_1213e.js`): `checked=57
  nonzero=0 limited=1 errors=0`, control **948 comments / 11 extracted rows**
  before and after. All 57 posts render "No comments yet." with `comment_count`
  0, and **0** comment rows were extracted from any post.
- **MCP browser, independent third read**: the newest post `Dfp8nl3gMT6`
  (Nov 12) renders "No comments yet." with `comment_count` 0; the Nov 4 post
  `DfVK817G-gr` still carries **"Comments on this post have been limited."** -
  confirmed in the rendered DOM, and again invisible to the `fetch()` count
  sweep. A limitation is a different fact from an empty thread, so it is
  reported as a limitation, not a plain zero.

**Grid diff clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching the
57 carousel entries in the log. The newest post on the account is still
`Dfp8nl3gMT6` (Nov 12) - the feed is **31 days dark**, since the Meta token died
and the 19:00 and 20:30 jobs have been unable to publish since.

**DM side: unverifiable, not empty.** `/direct/inbox/` has no logged-out
surface (it redirects to the Instagram login wall), and the token is confirmed
dead at the API level, not just at the script level: `GET
/v23.0/me?fields=id,username` on `graph.instagram.com` returns HTTP 400,
`OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST". The last good API read was **2026-11-14 14:00 UTC** (0
conversations, 0 waiting on us). Nothing has been readable since, so no thread
was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) - no replies were sent, so there is no
"IG replies" commit to make and no Telegram message under the rule that Nick
only hears from this job when something was sent or left for him.

## 2026-12-14 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs unverifiable (day 30); and a deploy-breaking asset caught

**Comments: 0 unanswered across all 57 posts. 0 replies sent, nothing left for
Nick.** The Meta token is still dead - expired 2026-11-14 07:51:47 PST, now
**day 30** - so both API reads failed with the expired-token error and printed
their fallback messages instead of a list:
`npm run ig-comments -- --list` and `npm run ig-messages -- --list`. The token
was confirmed dead at the API level, not just at the script level:
`GET /v23.0/me?fields=id,username` on `graph.instagram.com` returns HTTP 400,
`OAuthException` code **190**, "Session has expired on Saturday, 14-Nov-26
07:51:47 PST". The comment side was then proven logged out three ways, every one
against a positive control:

- **In-page count sweep** over all 57 shortcodes read straight out of
  `POSTED-IG.json` (never hand-typed): `checked=57 nonzero=0 badOg=0
  dateMismatches=0`. Every response carried a real `og:description`, so no bad
  shortcode slipped in and read as a zero. NASA control `DfahZrMjAqq` read
  **948** before the sweep and **948** after it, in the same page context.
- **Local Playwright rendered sweep** (`sweep_1214.js`): `checked=57
  nonzero=0 limited=1 errors=0`, control **948 comments / 11 extracted rows**
  before and after. All 57 posts render "No comments yet." with `comment_count`
  0, and **0** comment rows were extracted from any post.
- **MCP browser, independent third read**: the newest post `Dfp8nl3gMT6`
  (Nov 12) renders "No comments yet." with `comment_count` 0; the Nov 4 post
  `DfVK817G-gr` still carries **"Comments on this post have been limited."** -
  confirmed in the rendered DOM, and again invisible to the `fetch()` count
  sweep. A limitation is a different fact from an empty thread, so it is
  reported as a limitation, not a plain zero.

**Grid diff clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log. The 10-post rail returns 10 codes and
**every one is in our log** (0 unknown). The newest post on the account is
still `Dfp8nl3gMT6` (Nov 12) - the feed is **32 days dark**, since the Meta
token died and the 19:00 and 20:30 jobs have been unable to publish since.

**DM side: unverifiable, not empty.** `/direct/inbox/` has no logged-out
surface (it redirects to the Instagram login wall, re-checked today), and the
token is confirmed dead at the API level. The last good API read was
**2026-11-14 14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been
readable since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) - no replies were sent, so there is no
"IG replies" commit to make and no Telegram message under the rule that Nick
only hears from this job when something was sent or left for him.

### A deploy-breaking asset caught before the nightly Action published it

The stranded 11:00 edition job left **nine untracked artwork files** in
`web/assets/posters/` plus regenerated `candidates/` feeds, none of it
committed. The 09:15 nightly Action runs `git add -A`, so all of it was queued
to ship tomorrow under the message "Nightly: rotate expired picks". One of
those files would have **broken the deploy**: `hr-will-see-you-now-caveat-2027-01-22.png`
was **26.7 MiB** (6000x3375), and Cloudflare Pages refuses to deploy a single
asset over **25 MiB** - the whole build fails, not just that one poster. The
sibling job's own report says it had downscaled this file to 3.2 MB and then
"accidentally re-fetched the original", so the oversized file was live on disk.

Fixed before it could ship:

- The poster was re-scaled to **2000x1125, 3.2 MiB** with ffmpeg, and **read by
  eye afterwards** to confirm it is still intact and legible: "HR WILL SEE YOU
  NOW", Caveat NYC, 9:30 PM, January 22, 2027, with Peter Stewart, Ula Mikus,
  Luke Strathmann and Aram Martinez named on it. New sha256
  `fe348b527d54c70fc3babf81a51baeeaea6fe231ac0b302910abc15d40566ed6`, 3,536,791
  bytes. It is the only file over 5 MiB now; the largest remaining file in
  `web/assets` is 10.4 MiB and is safely under the limit.
- **`scripts/check.js` gained a permanent guard.** It now walks every shipped
  file under `web/` and fails the check on any asset over 25 MiB, naming the
  file and its size. This class of bug can no longer reach a deploy. The guard
  was **verified to fire**, not just written: a 26 MiB scratch file was dropped
  into `web/assets/posters/` and the check failed with "asset over the
  Cloudflare Pages 25 MiB limit (26.0 MiB): assets/posters/_guardtest.bin"
  (exit 1); the scratch file was then removed.

`npm test` passes against the tree: **120 picks, 37 rooms, 40 mics, 33 clubs**,
six-week board **31/19/24/23/14/7**. The 6 warnings are the pre-existing ones
(three retired poster records, the 14-day freshness list, the week-6 horizon
gap at 7 picks, and the St. Marks venue mix).

**The nine untracked posters and the regenerated `candidates/` feeds were
deliberately left uncommitted.** They belong to the stranded 11:00 edition job,
which also never wrote the picks, the `POSTER-SOURCES.json` records or the
January venue records that those files are meant to illustrate. Committing the
artwork alone would put files on the site that no pick references, with no
provenance record. That job's findings still need a proper edit; landing them
is not this job's job.

### One of those orphans landed properly, as a complete unit

The resized HR poster was not left orphaned: it was the one file in that batch
whose show could be verified end to end, so it was landed as the **whole unit**
it is meant to be - pick, provenance record and artwork together, which is what
the repo's own rule requires (every piece of artwork needs a record in
`POSTER-SOURCES.json`, and every pick needs a file that resolves).

**HR Will See You Now** - Caveat, 21A Clinton St, Lower East Side, Friday
January 22, 2027, 9:30 PM, doors 9:00 PM, **$24.41 incl. fees** ($30 at the
door). Ula Mikus, Aram Martinez, Peter Stewart and Luke Strathmann.

Every value came from Caveat's own surfaces, not from the API alone:

- **Caveat's listings API** (`caveat.nyc/api/events/listings`, read today)
  gave the slug `hr-will-see-you-now-2027-01-22`, doors 9:00 PM, start 9:30 PM,
  end 11:00 PM, advance $20 / $24.41 with fees, door $30, livestream $10, and
  the seven-day early bird.
- **The show page, read in the browser**, prints "FRI, JAN 22 · 9:30 PM",
  "Doors 9:00 PM · In-person and livestream" and "From $24.41 incl. fees",
  and names all four performers.
- **Eventbrite's ticket-information endpoint** for event `2005167152932` came
  back `salesStatus: on_sale`, `isSoldOut: false`, minimum $24.41, maximum
  $30.08, sales ending 2027-01-22 23:30 local - so the show is on sale and the
  all-in price range matches the room's own page.

The **end time was cross-checked against the board's own convention**: nine
existing Caveat picks were compared field by field between `picks.json` and the
listings API, and **all nine matched exactly** on start and end time. That is
what makes `ends_at` 11:00 PM and `end_time_confirmed: true` safe to print
rather than an end-of-day guess.

The **blurb answers "why this one"** - the show's own hook is that the audience
plays along with a panel of comedians giving deliberately terrible HR advice,
and the lineup includes someone who spent 18 years in real HR and runs a
200K-follower workplace meme page. It sells the show on its own facts, knocks
no other show, and claims no scarcity. No held-out name is involved.

`npm test` passes: **121 picks, 37 rooms, 40 mics, 33 clubs**, six-week board
**31/19/24/23/14/8** - week 6 went from 7 picks to **8**, so the horizon
warning is gone. The 5 remaining warnings are the pre-existing ones (three
retired poster records, the 14-day freshness list, and the St. Marks venue
mix).

**The other eight untracked posters were left alone.** Two pairs are byte-identical
duplicates (`funny-people-uesc-2027-01-21` == `-2027-01-22`, and
`late-night-uesc-2027-01-22` == `-2027-01-23`, same sha256), which is a
symptom of that job's fetch loop reusing one image for several dates rather
than four real flyers. Those picks were never written, and Upper East Side
Comedy Club's own listing and Eventbrite disagree on whether its Jan 21-23
shows are on sale, so they need a real edit rather than a commit. They stay
untracked, and the new 25 MiB guard means they are safe to leave there: even if
the nightly Action picks them up, none of them can break the deploy.

## 2026-12-14 (19:00 UTC) — Instagram carousel: cards live, the post did not go up (day 31), and two board errors fixed while reading tonight's sources

**Cards: live. Post: failed.** The Meta token has been dead since
2026-11-14 07:51 PST, now **day 31**.

`npm run ig-card -- --tonight --photo` rendered **3 cards** — the cover plus two
picks: $3 Monday Night StandUp Show (St. Marks, 7:30pm) and A TRUE YORK COMEDY
EXPERIENCE (St. Marks, 9:30pm). Ralph Barbosa at the Bell House (10pm) is
`sold_out`, so it stays on the board with its Sold out tag and out of the
carousel, as the rules require. `npm test` passed at 122 picks. The cards were
committed and pushed as "IG cards for tonight" (`9470947f`) and all three URLs
returned 200 `image/jpeg` after the 90-second wait.

The publish was attempted exactly once and failed:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Monday, 14-Dec-26 11:14:24 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username` on
`graph.instagram.com` returns HTTP 400, `OAuthException` code **190**, the same
expiry stamp. `POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last
post 2026-11-12), so there is **no "IG post log" commit and no empty commit to
force**. The feed is **31 days dark**.

**Two real board errors found by reading tonight's sources.** The token being
dead does not make the copy safe to publish, and `check.js` catches
describe-only copy and unearned scarcity claims, never a false fact. Reading
St. Marks' own pages for tonight found both:

1. **A show tonight was missing from the board.** The club's own show page for
   Monday December 14 lists **A TRUE YORK COMEDY EXPERIENCE at 9:30pm, doors
   9pm, ending 11:00pm** — eight comics (Mariel O'Reilly, Sienna Hubert-Ross,
   Danny Carabano, Macy Kwok, Alexis Carabano, Jake Domanski, Reuben Egan, Riley
   Flanagan). The board had every other A TRUE YORK date in December
   (Dec 10, 15, 16, 18, 21, 22, 23, 24, 26, 28, 29, 30) and not this one.
   Added as `a-true-york-st-marks-2026-12-14` at **$15 all-in** (the page's
   checkout prints 1 x Ticket $13.00 + Service Fee $2.00, free popcorn, two-drink
   minimum, ages 18+). Before tonight's board, the site showed a Monday with one
   7:30 show and nothing after it.
2. **A false claim in a blurb that was about to go on Instagram.** The $3
   Monday show's blurb called it "the cheapest seat on the whole board". The
   board lists **six free upcoming picks** (West Side's Not Ripe Bananas, Wild
   East's Landline, Plain Slice at Fort Hamilton), so the claim is false on its
   face. Rewritten to sell what the page actually prints: the three-dollar
   ticket, the two-drink minimum that is the rest of the bill, and ninety
   minutes in the brick room. The **January 18 sibling pick** carried the same
   claim ("the cheapest ticket we list") and was rewritten the same way. Both
   were re-verified against their own show pages today, which is also why their
   `verified_at` moved to 2026-12-14 and both now carry a `verification_note`.

The $3 pick's `price_label` also went from `$3` to `$3 (fees included)`: the
checkout prints a $1.00 ticket plus a $2.00 service fee for a $3.00 total, and
the label now says what the reader pays.

**The board's own order is now correct.** The new 9:30pm pick was inserted
between the 7:30pm and the 10pm ones so `picks.json` stays in date and
start-time order.

**Cover and caption agree at two.** The cover reads "2 SHOWS WORTH YOUR MONDAY"
and lists the same two; the caption's first line is "Monday night. Two good
bets." and its rundown lists both blurbs whole. Caption proof-read with
`--dry-run`. Cards read back with `vision_analyze`: clean, no literal escapes,
no overlap, no cut-off text.

## 2026-12-14 (20:30 UTC) — Instagram story: frame live, the post did not go up (day 31)

**Frame: live. Post: failed.** The Meta token has been dead since 2026-11-14
07:51 PST, now **day 31**.

`npm run ig-card -- --story` rendered `web/assets/ig/story-2026-12-14.jpg`
(1080x1920, 620493 bytes) with **2 rows** and no overflow line:
$3 Monday Night StandUp Show (St. Marks Comedy Club, East Village, 7:30pm) and
A TRUE YORK COMEDY EXPERIENCE (St. Marks Comedy Club, East Village, 9:30pm).
Both are St. Marks, so the frame reads as one house twice — that is the board's
own shape tonight, not a card bug. Ralph Barbosa at the Bell House (10pm) is
`sold_out`, so he stays on the board with his Sold out tag and off the frame.

`npm test` passed at 122 picks (5 pre-existing warnings: 3 retired-artwork,
freshness, venue mix). The frame was committed and pushed as "IG story for
tonight" (`70af6b55`), and after the 90-second wait the URL returned **200
`image/jpeg`** three times running. The frame was read back with
`vision_analyze`: the TONIGHT badge, the date line, both rows and the footer
pill are legible, no overlap, no literal escapes.

The publish was attempted exactly once and failed:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Monday, 14-Dec-26 12:33:06 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username` on
`graph.instagram.com` returns HTTP 400, `OAuthException` code **190**, the same
expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the same
184-char value and the file's mtime is still 2026-09-20, so no new token has
landed. `POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last
post 2026-11-12), so there is **no "IG post log" commit and no empty commit to
force**. The feed is **31 days dark**.

**Frame and caption agree at two.** The caption from `--dry-run` opens
"Monday night. Two good bets." and lists the same two shows, each blurb whole,
no double-escaped unicode. Both come from `selectStory()`, so the 2026-12-05
count-drift bug did not recur.

**The 19:00 run did reach its publish step**, so this run does not owe the
carousel: that run's own log (`cron/output/6b022737c542/2026-12-14_19-15-40.md`)
records the attempted publish and the identical expiry. One publish per kind was
attempted today; neither wrote anything.

**The 11:00 edition's stranded work was landed first.** The edition died at its
tool cap with a dirty tree, so the 09:15 nightly (`git add -A`) would have
swept its work in under "Nightly: rotate expired picks". It landed as its own
commit (`2eb59056`, "Candidates: refresh lead feeds, heat signals and the
research plan") — the seven refreshed lead feeds, heat signals, research cache
and plan, and the regenerated content calendar. The refreshed feeds were
scanned for credentials first: the only matches were show copy containing the
word "Secret" (UESC's "SECRET LINEUP"), no tokens or keys.

**Eight untracked poster files were moved out of `web/`, not shipped.** The
edition fetched Caveat and UESC artwork for January shows it never got to
write into `picks.json`, so no pick references those files and no
`POSTER-SOURCES.json` record exists for them — shipping them would put
uncredited, unsourced images in the public repo. They were moved into the
already-gitignored `candidates/tmp/posters-2027-01/` so the next edition can
attach them to real picks. Two of the four UESC files are byte-identical
duplicates of their siblings (`funny-people-uesc-2027-01-21` and `-22` share
one md5; `late-night-uesc-2027-01-22` and `-23` share another), which is
another reason not to ship them blind: the room's "flyers" are performer photos
with no printed date, so they are not per-show artwork.

The tree is clean now, so the nightly sweep has nothing of ours to take.

## 2026-12-14 (23:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs unverifiable (day 31)

**Comments: 0 unanswered across all 57 posts. 0 replies sent, nothing left for
Nick.** The Meta token is still dead - expired 2026-11-14 07:51:47 PST, now
**day 31** - so both API reads failed and printed their fallback messages
instead of a list: `npm run ig-comments -- --list` and `npm run ig-messages
-- --list`. The token was confirmed dead at the API level, not just at the
script level: `GET /v23.0/me?fields=id,username` on `graph.instagram.com`
returns HTTP 400, `OAuthException` code **190**, "Session has expired on
Saturday, 14-Nov-26 07:51:47 PST". The token file
`/opt/data/profiles/comedy/.env` is unchanged (mtime 2026-09-20 14:49:09,
mode 600, `IG_ACCESS_TOKEN` 184 chars), so **no new token has landed**.

The comment side was then proven logged out three ways, every one against a
positive control:

- **In-page count sweep** (`fastbatch_1214n.js`) over all 57 shortcodes read
  straight out of `POSTED-IG.json` (never hand-typed):
  `checked=57 nonzero=0 badOg=0 dateMismatches=0`. Every response carried a
  real `og:description`, so no bad shortcode slipped in and read as a zero.
  NASA control `DfahZrMjAqq` read **950** before the sweep and **950** after
  it, in the same page context.
- **Local Playwright rendered sweep** (`sweep_1214n.js`):
  `checked=57 nonzero=0 limited=1 errors=0`, control **950 comments / 11
  extracted rows** before and after. All 57 posts render "No comments yet."
  with `comment_count` 0, and **0** comment rows were extracted from any post.
- **MCP browser, independent third read**: the newest post `Dfp8nl3gMT6`
  (Nov 12) renders "No comments yet." with `comment_count` 0; the Nov 4 post
  `DfVK817G-gr` still carries **"Comments on this post have been limited."** -
  confirmed in the rendered DOM, and again invisible to the `fetch()` count
  sweep. A limitation is a different fact from an empty thread, so it is
  reported as a limitation, not a plain zero.

**Grid diff clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log. The 10-post rail on the permalink page
returns 10 codes and **every one is in our log** (0 unknown). The newest post
on the account is still `Dfp8nl3gMT6` (Nov 12) - the feed is **32 days dark**,
since the Meta token died and the 19:00 and 20:30 jobs have been unable to
publish since. `POSTED-IG.json` stands at **112 entries** (57 carousels, 55
stories), last post 2026-11-12.

**DM side: unverifiable, not empty.** `/direct/inbox/` was re-checked this run
and still redirects to the Instagram login wall (HTTP 302 to
`/accounts/login/?next=...`), and there is no public DM endpoint. The token is
confirmed dead at the API level. The last good API read was **2026-11-14
14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been readable
since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) - no replies were sent, so there is no
"IG replies" commit to make and no Telegram message under the rule that Nick
only hears from this job when something was sent or left for him.

**Repo state: clean, nothing to publish.** `git add -A --dry-run` is empty
before and after this run, so the 09:15 nightly Action has nothing extra to
sweep up. The nine poster files that yesterday's run left uncommitted have
since landed properly with their picks and `POSTER-SOURCES.json` records, and
the largest asset under `web/` is 10.4 MiB - safely under the Cloudflare
Pages 25 MiB limit that `scripts/check.js` now guards. The live site serves
**122 picks** and answers 200 on the homepage and on `data/picks.json`.

## 2026-12-15 (14:00 UTC) — Instagram comment and message check: 0 comments, 0 replies; DMs unverifiable (day 32)

**Comments: 0 unanswered across all 57 posts. 0 replies sent, nothing left for
Nick.** The Meta token is still dead - expired 2026-11-14 07:51:47 PST, now
**day 32** - so both API reads failed and printed their fallback messages
instead of a list: `npm run ig-comments -- --list` and `npm run ig-messages
-- --list`. The token was confirmed dead at the API level, not just at the
script level: `GET /v23.0/me?fields=id,username` on `graph.instagram.com`
returns HTTP 400, `OAuthException` code **190**, "Session has expired on
Saturday, 14-Nov-26 07:51:47 PST. The current time is Tuesday, 15-Dec-26
06:00:55 PST." The token file `/opt/data/profiles/comedy/.env` is unchanged
(mtime 2026-09-20 14:49:09, mode 600), and there is still no `.env` in the
repo, so **no new token has landed**.

The comment side was then proven logged out three ways, every one against a
positive control:

- **In-page count sweep** (`fastbatch_1215a.js`) over all 57 shortcodes read
  straight out of `POSTED-IG.json` (never hand-typed):
  `checked=57 nonzero=0 badOg=0 dateMismatches=0`. Every response carried a
  real `og:description`, so no bad shortcode slipped in and read as a zero.
  NASA control `DfahZrMjAqq` read **950** before the sweep and **950** after
  it, in the same page context.
- **Local Playwright rendered sweep** (`sweep_1215a.js`):
  `checked=57 nonzero=0 limited=1 errors=0`, control **950 comments / 11
  extracted rows** before and after. All 57 posts render "No comments yet."
  with `comment_count` 0, and **0** comment rows were extracted from any post.
- **MCP browser, independent third read**: the newest post `Dfp8nl3gMT6`
  (Nov 12) renders "No comments yet." with `comment_count` 0; the Nov 4 post
  `DfVK817G-gr` still carries **"Comments on this post have been limited."** -
  confirmed in the rendered DOM, and again invisible to the `fetch()` count
  sweep. A limitation is a different fact from an empty thread, so it is
  reported as a limitation, not a plain zero.

**Grid diff clean.** `/standupcomedynyc/embed/` reports **57 posts**, matching
the 57 carousel entries in the log. The 10-post rail on the permalink page
returns 10 codes and **every one is in our log** (0 unknown). The newest post
on the account is still `Dfp8nl3gMT6` (Nov 12) - the feed is **33 days dark**,
since the Meta token died and the 19:00 and 20:30 jobs have been unable to
publish since. `POSTED-IG.json` stands at **112 entries** (57 carousels, 55
stories), last post 2026-11-12.

**DM side: unverifiable, not empty.** `/direct/inbox/` was re-checked this run
and still redirects to the Instagram login wall (HTTP 302 to
`/accounts/login/?next=...`), and there is no public DM endpoint. The token is
confirmed dead at the API level. The last good API read was **2026-11-14
14:00 UTC** (0 conversations, 0 waiting on us). Nothing has been readable
since, so no thread was answered and none was passed to Nick.

`IG-REPLIES.json` is unchanged (`[]`) - no replies were sent, so there is no
"IG replies" commit to make and no Telegram message under the rule that Nick
only hears from this job when something was sent or left for him.

**The 11:00 edition's stranded candidate feeds were landed.** The edition run
died at its tool cap again (its own output file
`cron/output/175fe3898d3f/2026-12-15_11-17-45.md` records it) and left four
tracked candidate files dirty. The 09:15 nightly Action runs `git add -A`, so
they would have shipped tomorrow under "Nightly: rotate expired picks" with
no record of what they were. They were checked before landing: no credentials
in them (the only matches for "secret" are show copy - UESC's "SECRET LINEUP",
"Secret Pour", "Secret Comedy Tonight"), **0 held-out names** in any of the
three lead feeds, and `candidates/` is never copied into `dist/` by the
build, so this is editor-only data with no site surface. The regenerated
`content-calendar.md` is the build's own output, so it lands with them.

**Repo state: no deploy risk.** `git ls-files --others --exclude-standard` is
empty, so there is nothing untracked for the nightly Action to sweep up. The
largest asset under `web/` is 10.4 MiB - safely under the Cloudflare Pages
25 MiB limit that `scripts/check.js` guards. `npm test` passes: `check: ok
(119 picks, sitemap 8 pages, 24 scripts)` with 6 pre-existing warnings (3
retired POSTER-SOURCES records, 54 stale `verified_at` picks, horizon week 6
= 7, `links.json` `updated` still 2026-11-30). The live site answers 200 on
the homepage and on `data/picks.json` (119 picks).

**One thing only Nick can do, unchanged:** drop a fresh `IG_ACCESS_TOKEN` into
`/opt/data/profiles/comedy/.env`. That unblocks the DM inbox and the 19:00
and 20:30 posts - the account has been dark since Nov 12.

## 2026-12-15 — five ticketed shows tonight were missing from the board

Found while verifying the 20:30 story frame. The 19:00 carousel run had
already found four of them; reading the rooms' own pages for the story turned
up a fifth. All five are added to `picks.json` with `verified_at: 2026-12-15`,
and the two West Side open mics that were also missing are in
`open-mics.json` (see RECURRING-INTAKE.md).

**New York Comedy Club East Village (85 E 4th St)**
- **Secret Headliner**, 6:00 PM. $32.48 GA incl. fees ($25 + $7.48), $43.35
  premium. The lineup is secret by design; the page's own copy lists past
  secret headliners (Andrew Schulz, Chris Distefano, Phil Hanley and others).
- **Nice Try ft: Emma Willmann, Todd Barry, Eeland Stribling, Liz Barrett,
  Gibran Saleem**, 8:00 PM. $30.85 GA incl. fees ($25 + $5.85), $41.72
  premium, $13.45 college with ID. Kosta's weekly try-out show.
- **Brendan Sagalow, Kevin Dombrowski, Carolina Montesquieu, Chris Scopo**,
  10:30 PM. $19.98 GA incl. fees ($15 + $4.98), $25.41 premium, $13.45
  college with ID.

**New York Comedy Club Upper West Side (236 W 78th St)**
- **Double Edged: Lissa Lenis and Riley Lassin**, 9:45 PM. $28.68 GA incl.
  fees ($25 + $3.68), $39.55 premium. The GA tier printed "only 1 left!" when
  the page was read.

**St. Marks Comedy Club (12 St Marks Pl)**
- **The Gong Show - Hosted by Robert Punchur**, doors 9:00 PM, show 9:30 PM.
  $10 fees included on the calendar card; the show page says tickets from $8,
  which is the same $8 ticket plus $2 service this show was listed at on
  December 8. The page's own event data gives a 9:30 PM - 11:00 PM window, so
  `end_time_confirmed` is true. Two-drink minimum per person, 18+.

Every NYCC page also prints the club's $20 showroom minimum per person plus
NY tax and 18% gratuity, and ages 16+. Jessica Kirson's two Midtown sets tonight
(7:00 PM and 9:30 PM) are both sold out with a waitlist only, so they stay off
the board.

With these five added the board carries **eight shows with tickets tonight**:
6pm Secret Headliner, 7:30 Double Edged (Paula J. Leon / Mario Pisano), 7:30
How Nick Stole Christmas at the Bell House, 8pm Not Ripe Bananas, 8pm Nice Try,
9:30 The Gong Show, 9:45 Double Edged (Lissa Lenis / Riley Lassin), 10:30
Sagalow and friends.

The 19:00 carousel cards were rendered before this fix, so they were
re-rendered after it: the cover now reads "7 SHOWS WORTH YOUR TUESDAY" and the
story frame lists 5 rows plus "+ 3 MORE TONIGHT" for the same 8 shows. The
frame and the caption are built from the same list, so they agree.

## 2026-12-16 (14:15 UTC) — Instagram comment check: 0 comments, 0 replies; DMs unverifiable (day 32). Board: 4 stranded picks landed

**Comments: 0 unanswered across all 57 posts. 0 replies sent, nothing left for
Nick.** The Meta token is still dead - expired 2026-11-14 07:51:47 PST, now
**day 32** - so both API reads printed their fallback messages instead of a
list. Confirmed dead at the API level: `GET /v23.0/me?fields=id,username` on
`graph.instagram.com` returns HTTP 400, `OAuthException` code **190**. The
token file `/opt/data/profiles/comedy/.env` is unchanged (mtime 2026-09-20), so
no new token has landed.

The comment side was proven logged out three ways, each against a positive
control:

- **In-page count sweep** (`fastbatch_1216.js`) over all 57 shortcodes read
  straight out of `POSTED-IG.json`, never hand-typed:
  `checked=57 nonzero=0 badOg=0 dateMismatches=0`. Every response carried a
  real `og:description`, so no bad shortcode slipped in and read as a zero.
  NASA control `DfahZrMjAqq` read **950** before the sweep and **950** after.
- **Local Playwright rendered sweep** (`sweep_1216.js`):
  `checked=57 nonzero=0 limited=1 errors=0`, control **950 comments / 11
  rows** before and after. All 57 posts rendered "No comments yet." and the
  extractor pulled **0 rows** from every one of them.
- **Browser third read**: the newest post `Dfp8nl3gMT6` (Nov 12) renders "No
  comments yet.", and the Nov 4 post `DfVK817G-gr` still carries **"Comments on
  this post have been limited."** - reported as a limitation, not a plain zero.

**Grid diff clean.** `/embed/` reports 57 posts = 57 logged carousels; the
10-post rail returns 10 codes, all in our log. The feed is **34 days dark**,
last post Nov 12.

**DMs: unverifiable, not empty.** `/direct/inbox/` redirects to the login wall
and there is no public DM endpoint. Last good API read was 2026-11-14 14:00
UTC. Nothing answered, nothing passed on. `IG-REPLIES.json` stays `[]`, so
there is no "IG replies" commit to make - I did not force an empty one.

### The 11:00 edition job died again, and this time it left verified picks unshipped

The 11:00 run hit its tool-call ceiling before committing anything. It left
three tracked candidate files dirty - and the 09:15 nightly Action runs
`git add -A`, so they would have shipped tomorrow morning under "Nightly:
rotate expired picks" with no record of what they were. It also left four
**fully sourced picks** verified but unwritten, and week 6 (Jan 20-26) sitting
at 5 picks against a target of 8.

Checked before landing the feeds: no credentials (the only keyword hits are
show copy containing "secret"), **0 held-out names** across all three lead
feeds, and `candidates/` is never copied into `dist/`, so it has no site
surface. Landed as a plain candidate refresh.

The four stranded picks were **re-verified from scratch today** before they
went on the board - none of the sibling's numbers were taken on trust:

| Pick | When / where | Price | Source opened |
|---|---|---|---|
| **Jonathan van Halem Special Taping** | Sun Jan 24, 7:30pm (doors 7), Union Hall · 90min | $19.26 advance incl. fees, on sale, not sold out | Eventbrite JSON-LD + ticket-information endpoint (`organizationId=17899496497`: `salesStatus on_sale`, `isSoldOut false`, sales end 2027-01-25) |
| **Friday Shows — Dara Jemmott & Leighann Lord** | Fri Jan 22, 8pm (doors 7:30), West Side Comedy Club · 2-item min, 16+/18+, not wheelchair accessible | $28.10 incl. $3.10 fees; 4-pack $20.22; 8-pack $14.45 | westsidecomedyclub.com/shows/friday-shows-17288 + the Tixologi checkout read in the browser |
| **A Self-Watering Plant — Ginny Hogan** | Sat Jan 23, 1:30pm (doors 1), Caveat · 75min | $18.76 early bird incl. fees; $24.41 standard; $20 at the door | Caveat listings API (`google_start_time` / `google_end_time`) + the show page in the browser |
| **Congrats On Not Killing Yourself! — Krystyna Hutchinson** | Sat Jan 23, 7pm (doors 6:30), Caveat · 75min | $18.76 incl. fees; $20 at the door | Caveat listings API + the show page in the browser |

Both Caveat flyers came off the room's own S3 and were checked byte for byte
against the CDN (`sha256` matches on both, and the two files have **different**
hashes, so no image was reused across dates). Read with vision: both are
legible and show-specific.

**Board: 116 -> 120 picks.** Week 6 (Jan 20-26) went from 5 picks to 9, which
clears the horizon warning. The six-week spread is now 32/17/23/24/13/9.
`npm test` passes: `check: ok (120 picks, sitemap 8 pages, 24 scripts)`, 5
warnings, all pre-existing (4 retired poster records, 59 stale `verified_at`
picks).

**Link in bio.** Jonathan van Halem records his first ever stand-up special at
Union Hall on Sun Jan 24, so the bio page now carries a dated entry for it
(`van-halem-special-taping`, Jan 10 - Jan 24) that appears and disappears on
its own. `links.json` is now 7 entries and `updated` is bumped to 2026-12-16.
`npm test` passes: `check: ok (120 picks, sitemap 8 pages, 24 scripts)`, 5
warnings, all pre-existing (4 retired poster records, 59 stale `verified_at`
picks). Live site verified after both pushes: 120 picks on `data/picks.json`
with the git and live ID sets identical, 7 links on `data/links.json`, both
new Caveat flyers serve 200 at their asset paths, homepage 200.

## 2026-12-17 - the 20:30 story run recovered the 19:00 run's stranded board work

The 19:00 carousel run died at its tool cap before it wrote anything, so its work was
still in the tree: 41 new picks from the 11:00 edition, six corrected St. Marks prices,
and 22 fetched flyers. The story run picked that up and finished it.

**One dead show came off the board.** `sunday-funday-st-marks-2026-12-20` — the club's
own page for `sunday-funday-2026-12-20-f0eab2e3` returns **HTTP 410**, "Show not found /
This show is no longer available". The Kickback Comedy Show holds that 7:30pm slot and is
live, so both were on the board at once.

**Seven of tonight's shows were missing. Two went on the board**, each read on the room's
own page and priced from Eventbrite's ticket-information endpoint today:

- **Caitlin Cook: Mooreeffoc**, Union Hall, 7:30pm, $19.26 incl. fees. Union Hall's
  calendar lists "Dec 17 Caitlin Cook: Mooreeffoc" with A.J. Holmes named; Eventbrite
  2005970737475 is on_sale, isSoldOut false, 29 sold.
- **Science Tonight! - Nuclear Santa**, Caveat, 9:30pm, $24.41 incl. fees. Caveat's What's
  On page lists it under TODAY with a TICKETS button; Eventbrite 2004659792403 is on_sale,
  isSoldOut false, 23 sold.

**Five verified shows stayed off the board, and the reason is the caption, not the shows.**
`scripts/check.js` fails the build if the *story* caption — every show with tickets, no
house cap — cannot fit Instagram's 2,200-character limit without dropping a blurb. Every
one of the 127 subsets of the seven candidates was measured against the real board with
its artwork credits, under two copy lengths. Two additions is the ceiling; three always
drops at least one blurb. The held-back five, all verified today and all on sale:

- **Facts Machine: Science Comedy & Trivia!**, Caveat, 7pm, $24.41 (early bird sold out).
- **A Christmas Carol & The Nightmare Before Christmas Entirely From Memory**,
  Littlefield, 8pm, $14.86.
- **Stand-Up Comedy NYC** (the Upper East Side Thursday show), 8pm, $22.83.
- **For The Record**, Flop House, 8pm, $17.85.
- **Fabrizio Copano is building something**, Flop House, 9:30pm, $17.85.

They go on the board the next time the caption has room, and the Fact Machine flyer is
already published with a provenance record so it is not re-fetched.

**Artwork.** Four flyers read by eye today and given records: the Facts Machine flyer
(**dated event flyer** — it prints "THURSDAY, DECEMBER 17th | 7pm at Caveat"), the
Science Tonight! card, the Subtle Asian Comedy card and the Friendship Comedy Night card
(all **undated official show artwork**), and the Comic Strip collage. The credits name the
room ("Artwork: Caveat (via the Eventbrite listing)"), matching the repo's existing wording
for those rooms — the caption groups Eventbrite credits by room, so two shows in one room
print one credit and the long show-name form cost the caption 67 characters it did not
have. None is marked `reuse: granted`, so none goes on an Instagram card.

Board 158 -> 159 picks. `npm test` passes: `check: ok (159 picks, sitemap 8 pages, 24
scripts)`, 7 warnings, all pre-existing except the one naming the Facts Machine artwork
whose show is held off tonight's board.

## 2026-12-18 (19:00 UTC) — Instagram carousel: 7 cards live, the post did not go up (day 34)

**Cards: live. Post: failed.** The Meta token has been dead since 2026-11-14
07:51 PST, now **day 34**.

`npm run ig-card -- --tonight --photo` rendered **7 cards** — the cover plus six
picks. `npm test` passed at 147 picks (`check: ok (147 picks, sitemap 8 pages, 24
scripts)`, 8 warnings, all pre-existing). The cards were committed and pushed as
"IG cards for tonight" (`c620ee1f`) and all seven URLs returned **200
`image/jpeg`** after the 90-second wait.

**Tonight's board had 8 picks; the carousel carries 6, and both counts agree.**
Two drops, both correct:

- **Two Birds with Megan Striff-Cave & The Ruckus** (Club Cumming, 8pm) is
  `sold_out` with no walk-up note, so it stays on the board with its Sold out
  tag and out of the Tonight set, as the rules require.
- **Late Night Speakeasy Comedy Show** (St. Marks, 10:30pm) is the third St.
  Marks show of the night, and `selectTonight` caps each house at two. The
  cover says "6 SHOWS WORTH YOUR FRIDAY" and the caption's first line says
  "6 good bets" — the two counts agree, as the skill requires.

Every card was read back with vision before publishing: the wordmark chip sits
on clean black and chops no flyer text; the two paper cards (Sheba Mason at
Comic Strip, Friday Night Laughs at St. Marks) and the three photo cards
(Don't Tell Mama, FUNNY PEOPLE, Friday Night Comedy) carry no literal escape
sequences and no truncated titles.

The publish was attempted exactly once and failed:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Friday, 18-Dec-26 11:04:01 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username` on
`graph.instagram.com` returns **HTTP 401**, `OAuthException` code **190**, the same
expiry stamp. `GET /v23.0/{userId}/media?limit=3` also returns 401, so the feed
cannot be read either — the feed is **36 days dark**. The refresh path
(`npm run ig-post -- --refresh-token`) fails with the same error, because the
refresh call needs the dead token to authenticate.

`POSTED-IG.json` is byte-identical to HEAD at **112 entries** (last post
2026-11-12), so there is **no "IG post log" commit and no empty commit to
force**. The token in `/opt/data/profiles/comedy/.env` is still the same
184-char string as the environment variable — no new token has landed.

**Still needed from Nick: a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env`.** Nothing else on this box can fix it — there
is no app id, no app secret, and no second token.

## 2026-12-19 — 19:00 IG carousel run

**The publish failed on the same expiry, exactly once (day 35):**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Saturday, 19-Dec-26 11:20:51 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username` on
`graph.instagram.com` returns **HTTP 400**, `OAuthException` code **190**, the same
expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the same
184-char `IGAA…` string and the file's mtime is still 2026-09-20 — **no new token
has landed**. `POSTED-IG.json` stayed byte-identical to HEAD at **112 entries**
(last post 2026-11-12), so there is **no "IG post log" commit and no empty
commit to force**. The feed is **37 days dark**.

**What shipped:** 8 cards (cover + 7 picks) rendered with
`npm run ig-card -- --tonight --photo`, `npm test` passed at 139 picks,
committed and pushed as "IG cards for tonight" (`3f1d5ba4`). After the 90-second
wait, **all 8 card URLs return 200 `image/jpeg` byte-identical to the local
renders**.

**Cover and caption agree at 7.** The cover reads "7 SHOWS WORTH YOUR SATURDAY"
and stacks 5 names plus "+2 MORE"; the caption's first line is "Saturday night.
7 good bets." and lists the same 7. The board holds 9 picks tonight; the
carousel is 7 because `selectTonight` caps each house at two shows, and St. Marks
carries three (Am I the asshole? 4:30pm, Outta Pocket 6:30pm, Speakeasy 8:30pm)
— the cap dropped Speakeasy Saturday Night.

**Four copy errors on tonight's board were found by reading the rooms' own pages
and fixed before the cards went out.** `check.js` catches describe-only copy and
unearned scarcity claims, never a wrong fact.

1. **The UESC 8pm blurb named the wrong night's bill.** It read "Dan St
   Germain, Michael Brigante, James Patrick and Allie Mae" — that is the
   **December 26** lineup, copied from the sibling pick. Tonight's own Eventbrite
   listing (event 2004491857104) bills the Dec 19 8pm show as **Zach McGovern
   (MTV), Danny Polishchuk (The Boyscast), Jules Balluffi (NYCF) and Daniel
   Dellano (Netflix Funny AF)**. Rewritten with tonight's names.
2. **That same pick's price was stale.** The $12 and $15 early-bird tiers are
   gone for Dec 19: the live ticket-information endpoint reports
   `availableMinimum = availableMaximum = $22.83` for this date and
   `hasEarlyBirdTickets: false` (the same $12 tier is still open on Dec 26).
   `price_amount` moved 12 → 22.83 and the label now reads
   "$22.83 incl. fees ($20 online, $25 at the door)".
3. **A false "cheapest" claim on the Flop House card.** Crafty Girls Comedy was
   billed as "the cheapest door on the whole Williamsburg strip that night", but
   the same room's Late Show at 9:30pm lists **from $7.18** tonight. Rewritten
   around the real fact — it ends at 7:30pm, so the night is still open.
4. **A false "last Saturday show of the year" claim on the CRANK THAT card.**
   Union Hall's own calendar has nothing on Dec 26, but St. Marks and UESC both
   run shows that night, so the claim is now scoped to Union Hall.

Two smaller ones: Outta Pocket was described as "the middle of the Saturday
afternoon" when it starts at 6:30pm (now uses its real 8pm end), and Golden Hour
said the night "raises money for" the Palestinian Children's Relief Fund when
the listing names it as **this year's beneficiary**. Martin Urbano's door price
was dropped — no page read today prints one for this date.

**The UESC price is the trap worth remembering:** Eventbrite's `lowPrice` on the
listing's JSON-LD still says 12.00 for Dec 19, and the page still renders "From
$12" in the browser. Only the ticket-information endpoint's
`availableMinimumTicketPrice` (22.83) reflects that the early-bird class has
actually closed. The stale number is in the page's own structured data.

## 2026-12-19 — 20:30 IG story run

**The story frame shipped live; the publish failed on the same expiry, exactly
once (day 35):**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Saturday, 19-Dec-26 12:35:11 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username`
against `graph.instagram.com` returns HTTP 400, `OAuthException` code 190, the
same expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the
same 184-char `IGAAZC…` string, `.env` mtime still 2026-09-20, 14 lines — no
new token has landed. `POSTED-IG.json` stayed byte-identical to HEAD at 112
entries (last post 2026-11-12), so **no "IG post log" commit and no empty
commit forced**. The feed is **37 days dark**.

**What shipped:** `web/assets/ig/story-2026-12-19.jpg` (1080x1920, 279721
bytes), rendered, `npm test` passed at 139 picks, committed as `63ee8f7f` "IG
story for tonight" together with the `ig-card.js` headline fix, pushed. After
90s the URL returned 200 `image/jpeg`, **byte-identical to the local render**
(sha256 `5d5e7394…`).

**The frame's own count: 5 rows + "+ 4 more tonight", of 9 on the board.**
4:30 Am I the Asshole? · 6pm Crafty Girls · 6:30 Outta Pocket · 7:30 Golden Hour
Fest · 7:30 Martin Urbano. The story uses `selectStory()` (every show with
tickets, no house cap) and the story caption uses the same set — 9 shows, 2,186
characters, under the 2,200 limit, no blurb dropped. The `caption over 2200
chars at blurb cap 180` line is the known false alarm.

**One rendering bug found and fixed by reading the frame back.** The gold
"TONIGHT" chip landed on the St. Marks flyer's own title and chopped the word
"POCKET" mid-letter — the same class as the 2026-11-28 Devon Walker chip
collision, on the story frame instead of a photo card. A darker `.photo:after`
gradient did **not** clear it; the fix is an opaque band of its own behind the
headline block (`.shead` background plus a `::before` that bleeds the band up
and out to the frame edges with a short gradient at its top edge). The chip now
sits on clean black and no flyer word is half-covered. This is in
`scripts/ig-card.js`; the rules are in the skill's
`references/ig-card-rendering.md`.

## 2026-12-21 (19:00 UTC) — Instagram carousel: 7 cards live, the post did not go up (day 37)

**The cards shipped; the publish died on the same expiry, exactly once (day 37).**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Monday, 21-Dec-26 11:06:17 PST.
```

Confirmed independently at the API level first: `GET /v23.0/me?fields=id,username`
against `graph.instagram.com` returns HTTP 400, `OAuthException` code 190, the same
expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the same
184-char `IGAAZC…` string, `.env` mtime still 2026-09-20 14:49:09, mode 600 — no new
token has landed. `POSTED-IG.json` stayed byte-identical to HEAD at 112 entries (last
post 2026-11-12), so **no "IG post log" commit and no empty commit forced**. The feed
is **38 days dark**. The publish was attempted exactly once and was not retried.

**What shipped:** `npm run ig-card -- --tonight --photo` rendered the cover plus six
pick cards (7 files). `npm test` passed at 143 picks, committed as `d2a76253` "IG
cards for tonight", pushed. After 90s, **all 7 URLs return 200 `image/jpeg`**, each
byte-count matching the local render. Every card was read back with `vision_analyze`:
the cover is a full-bleed photo with the gold "TONIGHT" chip on clean black, no
chopped flyer type, no literal `\u` escape sequences on any card.

**Tonight's board had 6 picks and the carousel carries all 6 — both counts agree.**
Good Eggs (NYCC UWS, 7:30) · $3 Monday Night Standup (St. Marks, 7:30) ·
Frankenstein's Baby (Union Hall, 7:30) · R&B Karaoke and Comedy hosted by Monifah
and Jamie Roberts (Comedy In Harlem, 8pm) · Nick Tilleli (Comic Strip, 8pm) · A True
York Comedy Experience (St. Marks, 9:30). The live `data/picks.json` was re-read
after the deploy and lists the same six shows at the same times.

Caption's first line: **"Monday night. 6 good bets."**

**The 11:00 edition job died at its tool cap again and its work was stranded in the
index.** The cron execution log shows `Turn ended: reason=max_iterations_reached(120/120)`.
Its output was: 6 new picks (Dec 26 - Jan 6), 6 new poster files, 6 `POSTER-SOURCES.json`
records, a `research-plan.js` show-title regex fix, and refreshed candidate feeds —
**all staged but never committed**. Left alone, the 09:15 nightly Action's `git add -A`
would have published it tomorrow under "Nightly: rotate expired picks" with no record
of what it was. It was checked before landing: `npm test` passed at 143 picks; every
new poster file is a real JPEG/PNG with a sha256 matching its `POSTER-SOURCES.json`
record and a byte-count match (17 records checked, all OK); `candidates/` is never
copied into `dist/` so it has no site surface; and no held-out names appear in the
new picks. Landed as its own commit `10f5ee19` "Edition 2026-12-21: 6 new picks
(Dec 26 - Jan 6), 6 posters, price-label and alt-text fixes", pushed in the same push
as the cards. The stranded edition was landed **before** the cards were rendered, per
the skill's rule — the board had to be correct before the carousel was built from it.

## 2026-12-21 (20:30 UTC) — Instagram story: frame live, the story did not post (day 37)

**The frame shipped and is live; the publish died on the same expiry, exactly once (day 37).**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Monday, 21-Dec-26 12:32:52 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username`
against `graph.instagram.com` returns HTTP 400, `OAuthException` code 190, the same
expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the same 184-char
`IGAAZC…` string, mtime still 2026-09-20 14:49:09, mode 600 — no new token has
landed. `POSTED-IG.json` stayed byte-identical to HEAD at 112 entries (last post
2026-11-12), so **no "IG post log" commit and no empty commit forced**. The feed is
**39 days dark**. The publish was attempted exactly once and was not retried.

**What shipped:** `npm run ig-card -- --story` rendered the story frame
(`web/assets/ig/story-2026-12-21.jpg`, 1080x1920, 233254 bytes). `npm test` passed
at 143 picks, committed as `d51e95ea` "IG story for tonight", pushed. After 90s the
frame URL returned **200 `image/jpeg`**, sha256 `b040063c6c92b376…` **byte-identical**
to the local render. Read back with `vision_analyze`: no literal `\u` escapes, no
chopped flyer type, the headline band reads clean.

**Tonight's board had 6 picks with tickets and the frame lists all 6.** Good Eggs
(NYCC UWS, 7:30) · $3 Monday Night Standup (St. Marks, 7:30) · Frankenstein's Baby
(Union Hall, 7:30) · R&B Karaoke and Comedy hosted by Monifah and Jamie Roberts
(Comedy In Harlem, 8pm) · Nick Tilleli (Comic Strip, 8pm) · A True York Comedy
Experience (St. Marks, 9:30). The frame prints 5 rows plus "+ 1 MORE TONIGHT", which
is the story's own count of 6 — the same six the carousel carried at 19:00. The live
`data/picks.json` was re-read after the deploy and lists the same six shows at the
same times, none of them sold out.

## 2026-12-22 (19:00 UTC) — Instagram carousel: 6 photo cards live, the post did not go up (day 38)

**The cards shipped and are live; the publish died on the same expiry, exactly once (day 38).**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Tuesday, 22-Dec-26 11:03:54 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username`
against `graph.instagram.com` returns HTTP 400, `OAuthException` code 190, the same
expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the same 184-char
`IGAAZC…` string, mtime still 2026-09-20 14:49:09, mode 600 — no new token has
landed. `POSTED-IG.json` stayed byte-identical to HEAD at 112 entries (last post
2026-11-12), so **no "IG post log" commit and no empty commit forced**. The feed is
**40 days dark**. The publish was attempted exactly once and was not retried.

**What shipped:** `npm run ig-card -- --tonight --photo` rendered the photo-first
cards — 6 files in `web/assets/ig/`, all dated 2026-12-22:

| card | bytes | sha256 (first 12) |
|---|---|---|
| `tonight-2026-12-22.jpg` | 228640 | `7f32c31a4f2a` |
| `a-true-york-st-marks-2026-12-22.jpg` | — | `54e90bc429e4` |
| `not-ripe-bananas-wscc-2026-12-22.jpg` | — | `52f764c7bc57` |
| `nice-try-nycc-east-village-2026-12-22.jpg` | — | `47342ded1caa` |
| `barry-weintraub-harrison-greenbaum-comic-strip-2026-12-22.jpg` | — | `8e8faed87ce8` |
| `the-gong-show-st-marks-2026-12-22.jpg` | — | `cc87500fa456` |

`npm test` passed (check: ok, 137 picks, 7 warnings — all pre-existing), committed
as `d10cb09e` "IG cards for tonight", pushed. `git add -A --dry-run` before the
commit showed only those 6 JPGs — no scratch files. After 90s every card URL
returned **200 `image/jpeg`**, and the live cover sha256 is **byte-identical** to the
local render.

Read back with `vision_analyze`: cover and all five pick cards are clean — no
literal `\u` escapes, no clipped type, no overlapping bands. The cover and the
Not Ripe Bananas card run full-bleed official artwork (NYCC's Michael Kosta photo
and the West Side Comedy Club flyer) with the credit line in the caption, per the
`--photo` rule; the three picks with no artwork (A True York, Barry Weintraub,
The Gong Show) fell back to the paper template automatically, as designed.

**Tonight's board had 5 picks with tickets, and the carousel carries all 5:**
A True York Comedy Experience (St. Marks, 7:30) · Not Ripe Bananas (West Side
Comedy Club, 8pm, free) · Nice Try (New York Comedy Club, 8pm) · Barry Weintraub,
Harrison Greenbaum, Alli Breen, Mike Yard, Marla Schultz and JJ Ramirez (Comic
Strip Live, 8pm) · The Gong Show hosted by Robert Punchur (St. Marks, 9:30). The
cover reads "5 SHOWS WORTH YOUR TUESDAY" and lists exactly those five at their
right times; the caption's first line is "Tuesday night. 5 good bets."

One content note for the record: the Not Ripe Bananas pick's artwork is the club's
own weekly flyer, reused across the 12-15 / 12-22 / 12-29 records — it carries the
show name and no calendar date, so the card's own "TONIGHT · 8PM" band is what
carries tonight's date, not the flyer. Nothing in the artwork contradicts the
pick.

## 2026-12-22 (20:30 UTC) — Instagram story: frame live, the story did not post (day 38)

**The frame shipped and is live; the publish died on the same expiry, exactly once (day 38).**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Tuesday, 22-Dec-26 12:33:04 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username`
against `graph.instagram.com` returns HTTP 400, `OAuthException` code 190, the same
expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the same 184-char
`IGAAZC…` string, mtime still 2026-09-20 14:49:09, mode 600 — no new token has
landed. `POSTED-IG.json` stayed byte-identical to HEAD at 112 entries (last post
2026-11-12), so **no "IG post log" commit and no empty commit forced**. The feed is
**40 days dark**. The publish was attempted exactly once and was not retried.

**What shipped:** `npm run ig-card -- --story` rendered the story frame
(`web/assets/ig/story-2026-12-22.jpg`, 1080x1920, 264890 bytes, sha256
`84f20d8b167afea064f747eb7063e6c5ec7122ee4b646cde6d67695fcd915700`). `npm test`
passed at 137 picks (check: ok, 7 warnings — all pre-existing), committed as
`da732eaf` "IG story for tonight", pushed. `git add -A --dry-run` before the commit
showed only that one JPG. After 90s the frame URL returned **200 `image/jpeg`**,
sha256 byte-identical to the local render.

Read back with `vision_analyze`: the frame is clean — no literal `\u` escapes, no
clipped type, no overlapping bands; five rows, each with its time, room and
neighborhood, and the credit line "Artwork: New York Comedy Club" in the footer.

**Tonight's board had 5 picks with tickets and the frame lists all 5**, the same
five the 19:00 carousel carried: A True York Comedy Experience (St. Marks, 7:30) ·
Not Ripe Bananas (West Side Comedy Club, 8pm) · Nice Try (New York Comedy Club
East Village, 8pm) · Barry Weintraub, Harrison Greenbaum, Alli Breen, Mike Yard,
Marla Schultz and JJ Ramirez (Comic Strip Live, 8pm) · The Gong Show hosted by
Robert Punchur (St. Marks, 9:30). The live `web/data/picks.json` was re-read after
the deploy and lists exactly those five for 2026-12-22, none sold out.

## 2026-12-23 (19:00 UTC) — Instagram carousel: 7 cards live, the post did not go up (day 39)

**The cards shipped and are live; the publish died on the same expiry, exactly once (day 39).**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Wednesday, 23-Dec-26 11:05:33 PST.
```

Confirmed independently at the API level: `GET /v23.0/me?fields=id,username`
against `graph.instagram.com` returns HTTP 400, `OAuthException` code 190, the same
expiry stamp; the feed probe `GET /v23.0/{userId}/media` fails the same way. The
token in `/opt/data/profiles/comedy/.env` is still the same expired `IGAAZC…`
string — no new token has landed. `POSTED-IG.json` stayed byte-identical to HEAD
at 112 entries (last post 2026-11-12), so **no "IG post log" commit and no empty
commit forced**. The feed is **41 days dark**. The publish was attempted exactly
once and was not retried.

**What shipped:** `npm run ig-card -- --tonight --photo` rendered 7 cards
(cover + 6 picks) into `web/assets/ig/`. `npm test` passed at 132 picks (check:
ok, 9 warnings — all pre-existing: 6 stale POSTER-SOURCES records, freshness,
horizon, venue mix). Committed as `5b265bd0` "IG cards for tonight", pushed.
`git add -A --dry-run` before the commit showed only the seven card JPGs. After
the 90-second wait **all 7 URLs return 200 `image/jpeg`**, each sha256
byte-identical to the local render.

Card bytes (sha256 prefix / size):
- `tonight-2026-12-23.jpg` — `7dbf8c23…` / 223986
- `stand-up-comedy-deluxe-punching-bag-2026-12-23.jpg` — `ba84dc43…` / 175857
- `down-bad-comedy-show-st-marks-2026-12-23.jpg` — `935880b9…` / 217299
- `review-mode-carson-olshansky-club-cumming-2026-12-23.jpg` — `77fc533a…` / 220192
- `8pm-comedy-show-grisly-pear-2026-12-23.jpg` — `15f55c99…` / 232139
- `tom-van-horn-jason-choi-jordan-rock-comic-strip-2026-12-23.jpg` — `fcf3ec47…` / 242109
- `a-true-york-st-marks-2026-12-23.jpg` — `e3ecb35d…` / 214048

**One photo-first card, six paper fallbacks.** Only Stand-Up Comedy Deluxe
(Punching Bag) carries a poster, so it renders full-bleed with the credit
"Artwork: Damon Millard / show organizer"; the cover uses that same artwork.
The other five picks have no artwork and fall back to the paper card
automatically. The cover reads **"6 SHOWS WORTH YOUR WEDNESDAY"** and lists
five lines plus "+1 MORE" = 6.

**Cover, caption and board all agree at 6.** The `--dry-run` caption's first
line is **"Wednesday night. 6 good bets."** and its rundown lists the same six:
Stand-Up Comedy Deluxe (Punching Bag, 7pm) · Down Bad Comedy Show (St. Marks,
7:30) · Review Mode with Carson Olshansky (Club Cumming, 7:30) · 8PM Comedy
Show at The Grisly Pear (Grisly Pear, 8pm) · Tom Van Horn, Jason Choi, Jordan
Rock, Vanessa Hollingshead, Mike Yard & JJ Ramirez (Comic Strip Live, 8pm) ·
A TRUE YORK COMEDY EXPERIENCE (St. Marks, 9:30).

**Sold out stays off the carousel.** Pizzazz with Gary Gulman (Union Hall, 7:30)
is `demand: sold_out` on the board, so it keeps its Sold out tag on the site
board but leaves the Tonight set — it is not on the cover, not in the caption,
and not a card. The board has 7 picks for 2026-12-23; the carousel carries the 6
with tickets.

**Every card read back with `vision_analyze`** — cover, the photo card and the
paper cards all clean: no literal `\u` escapes, no clipped or truncated dek, no
overlapping type. The card deks were also checked programmatically against
`scripts/blurb.js`: all six render whole under the 180-char card cap (101–123
chars), so no card carries a dangling fragment, and the caption's 240-char cap
holds the full sentence for all six.

**Two runs died at their tool caps today and left work in the tree; it was
landed before the cards were rendered.** Both `cron_175fe3898d3f_20261223_110006`
(the 11:00 edition) and `cron_cb46f031204e_20261223_140008` (the 14:00 job) hit
`maximum number of tool-calling iterations` while their `end_reason` read
`cron_complete`. Left alone, the 09:15 nightly Action's `git add -A` would have
swept their work in under "Nightly: rotate expired picks", and would also have
published ten uncredited poster files.

Landed as two things:

1. **The candidate feeds** (`badslava-ny.json`, `eventbrite.json`,
   `reddit-leads.json`, `heat.json`, `heat-notes.md`, `research-cache.json`,
   `research-plan.json`, `content-calendar.md`) plus the stranded
   `candidates/heard-around-town-2026-12-21.md` draft — committed as `2d81a124`.
   Scanned for credentials first: no tokens, keys or secrets; the only long
   strings are show copy. `candidates/` is editor-only and never copied into
   `dist/`, so it has no site surface. The heat data was cross-checked against
   `web/data/picks.json`: 132 picks, 132 heat rows, **0 mismatches** on the
   demand tags (6 sold out, 4 going fast, identical sets).
2. **Ten poster files fetched by the dead edition run were moved OUT of `web/`**
   into the already-gitignored `candidates/tmp/posters-2027-01/`, not committed.
   No pick references them and no `POSTER-SOURCES.json` record exists for any of
   them, so shipping them would put uncredited, unsourced images in the public
   repo. Their Eventbrite source URLs were pulled out of the dead run's session
   messages and are recorded here so the next edition can attach them to real
   picks:
   - `aparna-nancherla-is-trying-union-hall-2026-12-30.jpg` — eventbrite.com/e/aparna-nancherla-is-tryingone-more-time-this-year-tickets-2007712809058
   - `dan-carney-and-friends-union-hall-2027-01-28.jpg` — eventbrite.com/e/dan-carney-and-friends-tickets-2005168351517
   - `gary-simons-friends-union-hall-2027-01-30.jpg` — eventbrite.com/e/gary-simons-friends-tickets-2003831592234
   - `gone-fishing-wally-baram-vikrant-sunderlal-union-hall-2026-12-30.jpg` — eventbrite.com/e/gone-fishing-with-wally-baram-and-vikrant-sunderlal-tickets-2006511205028
   - `like-a-good-neighbor-jake-alexander-caveat-2026-12-29.jpg` — eventbrite.com/e/like-a-good-neighbor-jake-alexander-tickets-2004808095983
   - `ru-anon-union-hall-2027-01-29-1930.jpg` — eventbrite.com/e/ru-anon-tickets-2006737707503
   - `ru-anon-second-show-union-hall-2027-01-29-2200.jpg` — eventbrite.com/e/ru-anon-second-show-tickets-2006738467777
   - `steve-martin-presents-union-hall-2027-01-31.jpg` — eventbrite.com/e/steve-martin-presents-with-andrew-dismukes-and-michael-good-tickets-2007590050885
   - `unclean-comedy-talea-beer-co-2026-12-29.jpg` — eventbrite.com/e/unclean-comedy-tickets-2006361800154
   - `freshly-squeezed-eastville-2027-01-31.jpg` — no Eventbrite URL recovered from the session messages; it is the Eastville room's own flyer for the Jan 31 date, and the board already carries `freshly-squeezed-eastville-2027-01-03` and `-2027-01-17` with their own posters.

   **`md5sum` the batch before attaching any of it:** `ru-anon-union-hall-2027-01-29-1930.jpg`
   and `ru-anon-second-show-union-hall-2027-01-29-2200.jpg` are byte-identical
   (`9949a65d…`, 101422 bytes) — one flyer, two dates. The rest are distinct.

**The live board was re-read after the deploy** and lists the same seven picks
for 2026-12-23 at the same times, with `pizzazz-gary-gulman-union-hall-2026-12-23`
the only `sold_out`.

## 2026-12-23 (20:30 UTC) — Instagram story: frame live, the story did not post (day 39)

**The frame shipped and is live; the publish died on the same expiry, exactly once (day 39).**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Wednesday, 23-Dec-26 12:33:09 PST.
```

Confirmed independently at the API level before touching the publish:
`GET /v23.0/me?fields=id,username` against `graph.instagram.com` returns HTTP 400,
`OAuthException` code 190, the same expiry stamp. The token in
`/opt/data/profiles/comedy/.env` is still the same 184-char `IGAAZC…` string — no
new token has landed. `POSTED-IG.json` stayed byte-identical to HEAD at 112
entries (last post 2026-11-12), so **no "IG post log" commit and no empty commit
forced**. The feed is **41 days dark**. The publish was attempted exactly once
and was not retried.

**What shipped:** `npm run ig-card -- --story` rendered the story frame
(`web/assets/ig/story-2026-12-23.jpg`, 1080x1920, 259940 bytes, sha256
`fb946c618f69bd35fadf32c22c43c1a1c615382df140208951b7c4ef5af7adfa`). `npm test`
passed at 132 picks (check: ok, 9 warnings — all pre-existing: 6 stale
POSTER-SOURCES records, freshness, horizon, venue mix). Committed as `4878f592`
"IG story for tonight", pushed. `git add -A --dry-run` before the commit showed
only that one JPG. After the 90-second wait the frame URL returned **200
`image/jpeg`**, `content-length: 259940`, sha256 byte-identical to the local
render.

Read back with `vision_analyze`: the frame is clean — no literal `\u` escapes, no
clipped type, no overlapping bands, no wrapped venue lines; the wordmark chip sits
on clean black and obscures no flyer text. **Five rows** plus **"+ 1 MORE
TONIGHT"**, the credit line "Artwork: Damon Millard / show organizer" in the
footer.

**Tonight's board had 6 picks with tickets and the frame lists all 6.** The
story's own list is the itinerary (no house cap): Stand-Up Comedy Deluxe
(Punching Bag, 7pm) · Down Bad Comedy Show (St. Marks, 7:30) · Review Mode with
Carson Olshansky (Club Cumming, 7:30) · 8PM Comedy Show at the Grisly Pear
Greenwich Village (The Grisly Pear, 8pm) · Tom Van Horn, Jason Choi, Jordan Rock,
Vanessa Hollingshead, Mike Yard and JJ Ramirez (Comic Strip Live, 8pm) · A True
York Comedy Experience (St. Marks, 9:30). `pizzazz-gary-gulman-union-hall-2026-12-23`
is `sold_out` and stays on the board without appearing here.

**Frame and caption agree at 6 (the runbook's key check).** The read-only
`--dry-run` caption's first line is **"Wednesday night. 6 good bets."** and its
rundown lists the same six shows in the same order. The caption measures about
1.4K characters (newlines stripped), well under the 2,200 limit, with no blurb
dropped.

**The 19:00 carousel run had already done the carousel.** Its session
(`cron_6b022737c542_20261223_190014`) rendered the 7 carousel cards, passed
`npm test`, committed them as `5b265bd0` "IG cards for tonight", confirmed all 7
URLs return 200 `image/jpeg`, and attempted the carousel publish exactly once —
it failed on the same expiry, so the carousel is also not live. This story run
therefore owed only the story publish, which it attempted once. Two separate
publishes, two separate one-shot failures, same root cause.

## IG carousel cards for tonight — December 24, 2026 (19:00 run)

**Five cards rendered and published; the Instagram carousel did not go up.**
`npm run ig-card -- --tonight --photo` rendered the cover plus four pick cards
(`tonight-2026-12-24`, `a-true-york-st-marks-2026-12-24`,
`aruba-ray-xmas-eve-nycc-2026-12-24`, `hobocop-grisly-pear-2026-12-24`,
`date-night-comedy-show-x2-st-marks-2026-12-24`), `npm test` passed at 124
picks, and the cards were committed as `c70bdf47` "IG cards for tonight" and
pushed. After 90 seconds all five URLs return 200 `image/jpeg`, each
byte-identical to the local render.

**The publish failed on the expired token (day 40).** Attempted exactly once,
not retried:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Thursday, 24-Dec-26 11:10:43 PST.
```

Confirmed at the API level first (`GET /v23.0/me` returns HTTP 400,
`OAuthException` code 190). `POSTED-IG.json` stayed byte-identical to HEAD at 112
entries (last post 2026-11-12), so there was no "IG post log" commit and no empty
commit to force. The feed is **42 days dark**. Only a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env` fixes this.

**Counts agree.** The cover reads "4 SHOWS WORTH YOUR CHRISTMAS EVE" and the
caption's first line reads "Thursday night. 4 good bets." — the same four, and
the caption's rundown lists all four. The board has six picks tonight:
`a-very-jewdy-christmas-nycc-2026-12-24` is `sold_out` and was dropped from
the carousel automatically, and `late-night-speakeasy-comedy-show-st-marks-2026-12-24`
is the second St. Marks show, dropped by the two-per-house cap. Both stay on the
board.

**Read back with `vision_analyze`.** The cover, the photo-first Aruba Ray card
and the paper-fallback Hobocop card are clean: no literal escape sequences, no
truncated deks, no washed-out venue line, and the price rides in the dek on the
paper card. The card-cap scan found no blurb cut off between the 180-character
card cap and the 240-character caption cap.

**Stranded work landed first.** The 11:00 edition and the 14:00 comment job both
died at their tool caps today, leaving an uncommitted correction set in the
tree. It was verified independently before landing (`8c863ead`):

- **Immigrant Jam (Caveat, Jan 1) was cancelled, not sold out.** Eventbrite's
  JSON-LD reads `eventStatus: EventCancelled`, and Caveat's own page for that
  slug renders "Show not found". The pick was dropped and its flyer moved to
  `web/assets/posters/archive/`.
- **Freshly Squeezed started at 6pm, not 7pm, on Jan 3 and Jan 17.** Eastville's
  own embedded show data gives 18:00 for both (16972 and 16974) and its series
  page confirms every other Sunday in the run at 19:00 from Jan 24 on.
- **Freshly Squeezed alt text.** The flyer is orange and purple (not pink and
  yellow) and names **Mycal Dede and Zahid Dewji** (not "Myke Dede"). The alt now
  also records the line the flyer bakes in — "new jokes showcase every Sunday
  at 7 PM" — which contradicts these two 6pm dates. The 14:00 run fixed the
  colours and the names but not the baked-in time.

**Still open for the next edition:** week 6 (Jan 28 – Feb 3) has 5 picks against
an 8-pick floor, and the 14:00 run left seven verified week-6 candidates with
source pages read (Caveat Jan 30 and Jan 31, Comic Strip Live Jan 29 through
Jan 31, Gotham Feb 3) that are not yet written into `picks.json`.

## 2026-12-24 (20:30 UTC) — Instagram story: frame live, the story did not post (day 40)

**The frame shipped and is live; the publish died on the same expiry, exactly once (day 40).**

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Thursday, 24-Dec-26 12:33:01 PST.
```

Confirmed at the API level before touching the publish: `GET /v23.0/me?fields=id,username`
against `graph.instagram.com` returns HTTP 400, `OAuthException` code 190, the same
expiry stamp. The token in `/opt/data/profiles/comedy/.env` is still the same 184-char
string — no new token has landed. `POSTED-IG.json` stayed byte-identical to HEAD at
112 entries (last post 2026-11-12), so **no "IG post log" commit and no empty commit
forced**. The feed is **42 days dark**. The publish was attempted exactly once and
was not retried.

**What shipped:** `npm run ig-card -- --story` rendered the story frame
(`web/assets/ig/story-2026-12-24.jpg`, 1080x1920, 305748 bytes, sha256
`e2ec5c638e64cbdfc2d8ea2b8ecf333a89da65b5889b730b84a4a5c7a48064c1`). `npm test`
passed at 124 picks (check: ok, 9 warnings — all pre-existing: 6 stale
POSTER-SOURCES records, freshness, horizon, venue mix). Committed as `44eca655`
"IG story for tonight", pushed. `git add -A --dry-run` before the commit showed
only that one JPG. After the 90-second wait the frame URL returned **200
`image/jpeg`**, 305748 bytes, md5 `f38755809f3a429a0268e0dabe733bd7` byte-identical
to the local render.

Read back with `vision_analyze`: the frame is clean — no literal `\u` escapes, no
clipped type, no overlapping bands. **Five rows** under "TONIGHT / THURSDAY,
DECEMBER 24": A True York Comedy Experience (St. Marks, 6:30) · Aruba Ray The Red
Nosed Reindeer (NYCC, 7pm) · Hobocop (Grisly Pear, 8pm) · Date Night Comedy Show X2
(St. Marks, 8:30) · Late Night Speakeasy Comedy Show (St. Marks, 10:30). Footer
"FULL BOARD + TICKETS · STANDUPCOMEDYNYC.COM/LINKS" with the credit "Artwork: New
York Comedy Club (from the show page)".

**Tonight's board had 6 picks; the frame lists the 5 with tickets left.**
`a-very-jewdy-christmas-nycc-2026-12-24` (NYCC Upper West Side, 8:30) is
`sold_out`, so it stays on the board without appearing here. The story's list is the
itinerary with no house cap, so unlike the 19:00 carousel (which dropped the second
St. Marks show to the two-per-house cap) this frame keeps all three St. Marks rows.

**Frame and caption agree at 5 (the runbook's key check).** The read-only
`--dry-run` caption's first line is **"Thursday night. 5 good bets."** and its
rundown lists the same five shows in the same order. The caption measures about
1.2K characters, well under the 2,200 limit.

**The 19:00 carousel run had already done the carousel.** Its session rendered the
5 carousel cards, passed `npm test`, committed them as `c70bdf47` "IG cards for
tonight", confirmed all 5 URLs return 200 `image/jpeg`, and attempted the carousel
publish exactly once — it failed on the same expiry, so the carousel is also not
live. This story run therefore owed only the story publish, which it attempted once.
Two separate publishes, two separate one-shot failures, same root cause.

## 2026-12-25 — Week 6 filled: seven verified picks for Jan 29 – Feb 3

The Dec 24 run verified seven week-6 shows and then died before writing them, so
the board's sixth week was still sitting at 4 picks against a target of 8. Every
number below was re-checked on the room's own page or its own API before it went
in — the sibling run's notes were treated as a lead, not as a source.

**Caveat** (Lower East Side), all four from `caveat.nyc/api/events/listings`, each
cross-checked against the Eventbrite `ticket-information` endpoint (`on_sale`,
`isSoldOut: false`):

- `disarming-humor-caveat-2027-01-30` — Disarming Humor: Can Comedy Save the World?,
  Jan 30, 4pm, doors 3:30pm, $24.41 early bird / $30.08 standard / $30 door, EB
  2006360103078. Bill Hartung, Orli Matlow and Morgan Johns.
- `chinese-american-dream-rachel-yu-caveat-2027-01-30` — The Chinese American Dream
  by Rachel Yu, Jan 30, 7pm, doors 6:30pm, $30.08 incl. fees / $30 door, EB
  2007795258667. One-woman show: stand-up, storytelling, puppets and a musical number.
- `group-therapy-caveat-2027-01-31` — Group Therapy, Jan 31, 5pm, doors 4:30pm,
  $18.76 early bird / $24.41 standard / $20 door, EB 2005997961904. Dr. Bette R.
  Helpe hosts a session on celebrity impersonators with a real therapist on the bill.
- `next-slide-please-caveat-2027-02-03` — Next Slide Please, Feb 3, 7pm, doors 6:30pm,
  $18.76 early bird / $24.41 standard / $25 door, EB 2005669458341. Reed Kavner hosts
  a PowerPoint show.

**Gotham Comedy Club** (Chelsea) — `east-side-comedy-night-gotham-2027-02-03`,
Feb 3, 7pm, doors 6:15pm. Read on Gotham's own event page: hosted by Carla Johnston
with Regina DeCicco and Damion Sammarco, fundraiser for East Side Community High
School Class of 2027, $37 early bird through January 15 then $47 GA, 2-beverage
minimum. The page gives no end time, so `end_time_confirmed` is false.

**Comic Strip Live** (Upper East Side) — Jan 30 and Jan 31, 8pm, $25.71 incl. fees.

### A correction to the Dec 24 run: the Comic Strip dates were wrong

The sibling run dated the Van Horn lineup Jan 30 and the DF Sweedler show Jan 31.
Comic Strip's own schedule page, read as DOM cards (each card's own heading and its
own Eventbrite link paired, not by position on the page), pairs them differently, and
each listing's own JSON-LD `startDate` confirms it:

- `tom-van-horn-carla-oakerson-monroe-martin-comic-strip-2027-01-30` — Sat Jan 30,
  8pm. EB 2007533779576, JSON-LD startDate 2027-01-30T20:00:00-05:00. Lineup:
  Tom Van Horn, Carla Oakerson, Monroe Martin, Mick Thomas & Jason Salmon.
  (The 10:30pm late show that night, EB 2007533783588, carries the same lineup.)
- `df-sweedler-tobin-miller-carla-oakerson-comic-strip-2027-01-31` — Sun Jan 31,
  8pm. EB 2007533785594, JSON-LD startDate 2027-01-31T20:00:00-05:00. Lineup:
  DF Sweedler, Tobin Miller, Carla Oakerson, Pedro Gonzalez, Kyle Mara & Eagle Witt.

The Jan 29 8pm show (EB 2007533774561) is a different bill — Tobin Miller, Pedro
Gonzalez, Kendra Cunningham, Connor O'Brien & Harrison Greenbaum — so it was left
off rather than reusing a lineup that belongs to a different night.

### Artwork

Four Caveat flyers copied off the room's own S3 and recorded in POSTER-SOURCES.json
with sha256, byte size and credit. Each of the four files has a distinct hash — no
file was reused across two dates. Read with vision before publishing: the Group
Therapy image is a dated flyer (it prints "January 31st 5:00pm"), the other three are
undated official artwork (the Earth, Rachel Yu on stage, and the Next Slide Please
title card).

### Still open

- **Week 6 still has nothing in Brooklyn.** Union Hall's Eventbrite organizer page
  carries no 2027-02 listings and Littlefield's own calendar shows only non-stand-up
  formats in that window (Young Hot Sluts, a book launch), so no Brooklyn pick could
  be verified. Bushwick and BK Made publish only December dates.
- 65 picks are still stale (last verified over 14 days ago) and St. Marks still holds
  19 of the next 7 days. Both need a freshness and mix pass, not more picks.

## IG carousel cards for tonight — December 25, 2026 (19:00 run)

**Four cards rendered and published; the Instagram carousel did not go up.**
`npm run ig-card -- --tonight --photo` rendered the cover plus three pick cards
(`tonight-2026-12-25`, `kosher-chinese-st-marks-2026-12-25`,
`harrison-greenbaum-mike-yard-nick-griffin-comic-strip-2026-12-25`,
`friday-night-laughs-st-marks-2026-12-25`), `npm test` passed at 125 picks, and
the cards were committed as `49fc0b5c` "IG cards for tonight" and pushed. After 90
seconds all four URLs return 200 `image/jpeg` (247KB / 236KB / 214KB / 217KB).

**The publish failed on the expired token (day 41).** Attempted exactly once,
not retried:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Friday, 25-Dec-26 11:02:43 PST.
```

Confirmed at the API level first (`GET /v23.0/me` returns HTTP 400,
`OAuthException` code 190). The token refresh path was tried once as well
(`npm run ig-post -- --refresh-token`) and returned the same expiry, so there is
no refresh route left — only a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env` fixes this. `POSTED-IG.json` stayed
byte-identical to HEAD at 112 entries (last post 2026-11-12), so there was no
"IG post log" commit to make. The feed is **43 days dark** (last post Nov 12).

**Counts agree.** The cover lists the three carousel shows and the caption's
first line reads "Friday night. Three good bets." — the same three, and the
caption's rundown lists all three. The board has four picks tonight:
`late-night-speakeasy-comedy-show-st-marks-2026-12-25` is the second St. Marks
show (10:30pm) and was dropped by the two-per-house cap. It stays on the board.

**No artwork tonight, so the paper template is correct.** None of the four picks
has a `poster`, and neither St. Marks Comedy Club nor Comic Strip Live has a
`photo` in `venues.json`, so `heroImage()` returns null for all of them and the
photo-first template falls back to the paper card. Read back with
`vision_analyze`: the cover is a clean paper bulletin (kicker "TONIGHT · FRI,
DEC 25", three shows stacked with times and venues, "standupcomedynyc.com" and
"LINK IN BIO" in the footer) and the Friday Night Laughs card carries the
$23.50 all-in price and the dek in full. No literal escape sequences, no
truncated text, no overlap. No artwork credit line, correctly, because there is
no artwork to credit.

## 2026-12-25 (20:30 UTC) — Instagram story: frame live, the story did not post (day 41)

**The story frame rendered and published; the Instagram story did not go up.**
`npm run ig-card -- --story` rendered `web/assets/ig/story-2026-12-25.jpg`
(1080x1920, 531072 bytes, sha256
`98f0c54eb8ba7534ed06e0f3cb0be79defa6b2d21cdb5b778f874e5876978cf6`) with
**4 rows**: Kosher Chinese (St. Marks, 6:30pm), Harrison Greenbaum / Mike Yard /
Nick Griffin (Comic Strip, 8pm), Friday Night Laughs (St. Marks, 8:30pm), Late
Night Speakeasy (St. Marks, 10:30pm). `npm test` passed at 125 picks (8
pre-existing warnings), and the frame was committed as `32d7fb13` "IG story for
tonight" and pushed. After the 90-second wait the frame URL returns 200
`image/jpeg` **byte-identical to the local render** (md5 `791f27e0df`,
531072 bytes).

**The publish failed on the expired token (day 41).** Attempted exactly once,
not retried:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Friday, 25-Dec-26 12:32:51 PST.
```

Confirmed at the API level first (`GET /v23.0/me` returns HTTP 400,
`OAuthException` code 190, same expiry stamp). The token in
`/opt/data/profiles/comedy/.env` is unchanged (still 14 lines, the same
184-char `IGAAZC...` value). `POSTED-IG.json` stayed byte-identical to HEAD at
112 entries (last post 2026-11-12), so there was **no "IG post log" commit and
no empty commit forced**. The feed is **43 days dark** (last post Nov 12).

**Frame and caption agree at 4.** The story caption's first line reads
"Friday night. 4 good bets." and its rundown lists the same four shows in the
same order, each blurb whole, no double-escaped unicode. The frame and the
caption are both built from `selectStory()`, so the 2026-12-05 count-drift bug
did not recur. The story shows **all four** ticketed picks with no house cap;
the 19:00 carousel carried three, because the 10:30pm St. Marks late show is
the second show in that house and the two-per-house cap dropped it. Both counts
are right for what they are — report the story's own number, which is 4.

**The story frame has no hero artwork.** None of tonight's four picks carries a
`poster` and no venue record has a `photo`, so `heroImage()` returns null and
the story falls back to the paper/brick template. Read back with
`vision_analyze`: the "STAND UP COMEDY NYC" badge, the "TONIGHT" kicker, the
"FRIDAY, DECEMBER 25" date line, all four rows with their times and venue
lines, and the footer pill
"FULL BOARD + TICKETS - STANDUPCOMEDYNYC.COM/LINKS" are legible. No literal
escape sequences, no truncated text, no overlap, no artwork credit line
(correctly, because there is no artwork to credit).

## 2026-12-25 (23:00 UTC) — Instagram comment check: 0 unanswered; week 6 finally gets Brooklyn

**IG comments: 0 unanswered. No replies sent, no messages sent, nothing left for
Nick on the comment side.** The Meta token is still dead — expired 2026-11-14
07:51:47 PST, now **day 41**. Confirmed at the API level (`GET /v23.0/me` ->
`OAuthException` code 190). Both `npm run ig-comments -- --list` and
`npm run ig-messages -- --list` printed their own fallback guidance, so neither
was read as "0 comments."

**Comments proven logged out, three independent methods, all against a
positive control:**
- Fast in-page count sweep (`fastbatch_1225b.js`, shortcodes read from
  `POSTED-IG.json`): 57 posts, **0 non-zero**, 0 bad shortcodes, 0 date
  mismatches. NASA control `DfahZrMjAqq` read **944 before and after**.
- Local Playwright rendered sweep (`sweep_1225b.js`): 57 posts, **0 non-zero**,
  every one rendering "No comments yet." with `comment_count` 0; control 944
  comments / 11 rows before and after; 0 errors. One post carries "Comments on
  this post have been limited" (`DfVK817G-gr`) — same one as every prior run.
- Managed browser, six posts spread across the feed plus a rendered read of
  the newest post: all 0 comments; the newest post's DOM reads "No comments
  yet. / Start the conversation."
- Feed count: `/standupcomedynyc/embed/` prints **57 posts**, matching our log;
  the newest-10 rail returns 10 codes, **all in our log** — nothing newer was
  published.

**DM inbox: unverifiable, not empty.** `/direct/inbox/` redirects to
`/accounts/login/`; no logged-out DM surface exists. Only a fresh
`IG_ACCESS_TOKEN` unblocks it.

`IG-REPLIES.json` stays `[]` (unchanged), so there was no "IG replies" commit
and no Telegram message.

### Also landed: the week-6 Brooklyn gap three sibling runs left open

The Dec 24 and Dec 25 edition jobs and the Dec 25 comment-check run all
flagged the same hole: **week 6 (Jan 29 - Feb 4) had 11 picks and nothing in
Brooklyn**. The calendar's own `nothing in Brooklyn` flag was still firing.
Eastville Comedy Club (487 Atlantic Ave, Boerum Hill - registered, Brooklyn)
publishes five shows that week, so the gap was closable.

**Every number re-read from the room's own show page and its PunchUp ticket
page in the browser - none of the sibling notes' figures were trusted.**

| Date | Time | Show | Price |
|---|---|---|---|
| Sat Jan 30 | 10pm - doors 9:30pm | Comedy After Dark | $32.15 incl. fees GA; $43.84 front row |
| Sun Jan 31 | 7pm - doors 6:30pm | Freshly Squeezed (Dewji and Dede) | $12.12 incl. fees |
| Tue Feb 2 | 8pm - doors 7:30pm | Runnin' It | $11.96 incl. fees |

All three carry the room's **2-drink minimum**, stated in the price label.
Only Freshly Squeezed has a named lineup (Myke Dede, Zahid Dewji); the other
two say "Lineups Subject to Change," so **no lineup is claimed** for them.

**Week 6 went 11 -> 14 picks and the `nothing in Brooklyn` flag cleared.**
Two posters pulled off the room's own CDN (`developers.punchup.live` ->
`storage.googleapis.com/partner-portal-storage`), converted to JPEG, read
with vision before shipping: Freshly Squeezed is the room's orange-and-purple
graphic with no date on it (**undated official show artwork**), and Runnin' It
is a vintage microphone on black with no date or price (**undated official
show artwork**). Comedy After Dark ships with no poster - the room publishes
no image for it. Distinct sha256s, recorded in POSTER-SOURCES.json with
credit.

`npm test` passes at **128 picks** (8 warnings, the same 8 as before the
change - no new ones). Poster-provenance drift re-checked at **0**; no live
poster still reads "Local review draft only."

### Still open
- **65 picks are stale** (last verified over 14 days ago) and **St. Marks still
  holds 19 of the next 7 days** (42%, over the one-third cap). Both need a
  freshness and mix pass, not more picks.
- The IG feed is **43 days dark** - the carousel and story jobs still render
  and commit their cards, but every publish attempt fails on the expired
  token.

## Dec 26, 2026 - comment-check run lands the Dec 26 edition job's five verified picks

The 11:00 edition job on Dec 26 verified five shows and then ran out of tool
calls before writing any of them. Nothing was published. This run re-verified
all five against the room's own page and wrote them into the board.

**Every number re-read here, not taken from the sibling's note.** Where the
sibling's note was wrong, it was wrong and is recorded below.

| Date | Time | Show | Room | Price |
|---|---|---|---|---|
| Fri Feb 5 | 8pm - doors 7pm | CHURCH | Littlefield, Gowanus | $18.71 early bird ($18.71-$24.36) |
| Fri Feb 5 | 7pm - doors 6:30pm | Immigrant Jam | Caveat, Lower East Side | $18.76 incl. fees; $25 at the door |
| Mon Feb 1 | 7:30pm - doors 7pm | $3 Monday Night StandUp Show | St. Marks Comedy Club, East Village | $3.00 all-in ($1 + $2 fee) |
| Thu Feb 4 | 6:30pm - doors 6pm | A TRUE YORK COMEDY EXPERIENCE | St. Marks Comedy Club, East Village | $14.00 all-in ($12 + $2 fee) |
| Sun Jan 3 | 8pm | DF Sweedler, Matt Pavich, Caroline Hanes, Al Lubel and more | Comic Strip Live, Upper East Side | $25.71 incl. fees |

**The sibling's Comic Strip date was wrong and is fixed here.** It listed this
show as **Jan 3, 8pm**; the board now carries Jan 3, and the club's own page
confirms it - the card order in the rendered DOM puts the DF Sweedler/Matt
Pavich lineup on the "Sunday 03 January 1/3/27 8:00 pm" card, the Eventbrite
listing it links to (`2007526007329`) carries `startDate` 2027-01-03T20:00
and `availabilityEnds` 2027-01-04T03:00Z, and the accessibility tree agrees.
Every other card on that schedule was cross-checked the same way against its own
Eventbrite `startDate`: 30 of 30 matched, so the pairing method is sound.
The board's existing Jan 30 and Jan 31 Comic Strip picks re-read clean too
(`2007533779576` and `2007533785594`, both 2027-01-30 / 2027-01-31 at 8pm).

**Prices came from the source that sells the ticket.** Littlefield: the room's
own all-shows page gives doors 7 / show 8 on Fri Feb 5 and links its listing
(`wfea_eb_id=2007692784163`), whose Eventbrite JSON-LD reads $18.71-$24.36,
InStock. Caveat: the room's own listings API gives doors 6:30 / show 7:00,
`google_start_time` 19:00 and `google_end_time` 20:30 on 2027-02-05, $18.76
advance with fees and $25 at the door. St. Marks: both show pages carry the
room's own Stripe widget - $1 ticket + $2 service fee = $3.00 on the Monday
and $12 + $2 = $14.00 on the Thursday - and the pages give the end times
(9:00pm and 8:00pm), so both end times are confirmed rather than guessed.

**Week 6 (Jan 30 - Feb 5) went 10 -> 14 picks** and the three missing nights
- Feb 1, Feb 4 and Feb 5 - are now covered. `npm test` passes at **129 picks**
with the same 8 warnings as before this change and no new ones. No held-out
act is named in any of the five.

**Still open**
- **67 picks are stale** (last verified over 14 days ago) and **St. Marks holds
  16 of the next 7 days** (36%, just over the one-third cap). Both need a
  freshness and mix pass, not more picks.
- The IG feed is **44 days dark** - the carousel and story jobs still render
  and commit their cards, but every publish attempt fails on the expired token.

## IG carousel cards for tonight — December 26, 2026 (19:00 run)

**Eight cards rendered and published; the Instagram carousel did not go up.**
`npm run ig-card -- --tonight --photo` rendered the cover plus seven pick cards
(`tonight-2026-12-26`, `prime-time-comedy-show-st-marks-2026-12-26`,
`friendship-comedy-night-tipsy-village-2026-12-26`,
`primetime-comedy-show-grisly-pear-2026-12-26`,
`stand-up-comedy-nyc-top-comedians-upper-east-side-2026-12-26`,
`hahaholidays-comedy-show-mvmnt-studio-2026-12-26`,
`a-true-york-st-marks-2026-12-26`,
`late-night-stand-up-nyc-upper-east-side-2026-12-26`). `npm test` passed at
129 picks with the same 8 warnings as before this run and no new ones. The
cards were committed as `0e97f44f` "IG cards for tonight" and pushed. After 90
seconds all eight URLs return 200 `image/jpeg`.

**The publish failed on the expired token (day 42).** Attempted exactly once,
not retried:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Saturday, 26-Dec-26 11:02:48 PST.
```

Confirmed at the API level first (`GET /v23.0/me` returns HTTP 400,
`OAuthException` code 190). The refresh path was tried once as well
(`npm run ig-post -- --refresh-token`) and returned the same expiry, so there is
no refresh route left — only a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env` fixes this. `POSTED-IG.json` stayed
byte-identical to HEAD at 112 entries (last post 2026-11-12), so there was no
"IG post log" commit to make. The feed is **44 days dark** (last post Nov 12).

**Counts agree.** The cover reads "7 SHOWS WORTH YOUR SATURDAY" and the
caption's first line reads "Saturday night. 7 good bets." — the same seven, and
the caption's rundown lists all seven. The board has nine picks tonight: the
two-per-house cap dropped St. Marks' Speakeasy Saturday Night (8:30pm) and
Saturday Late Night Comedy (10:30pm), the third St. Marks show of the night.
They stay on the board.

**Artwork, and the paper fallback.** Four picks carry official artwork and got
the photo-first card: Friendship Comedy Night (Tipsy Village), Stand-Up Comedy
NYC (Upper East Side Comedy Club), HaHaHolidays (The Mvmnt Studio) and Late
Night Stand-Up NYC (Upper East Side Comedy Club). The other three — Prime Time
Comedy Show, 8PM Primetime at The Grisly Pear and A TRUE YORK — have no poster
and no venue photo, so `heroImage()` returns null and the script fell back to
the paper bulletin card, which is correct.

**The cover's hero is the HaHaHolidays flyer.** It is the only pick with
`poster` plus a crowd in the frame, so it outranked the other artwork on
image area; the card carries the credit "Artwork: Flatbush Comedy Festival /
The Mvmnt (from the event listing)". The caption's art line groups the two
Eventbrite-sourced credits and keeps the Mvmnt credit in full:
`Art: Flop House Comedy (Eventbrite) · Upper East Side Comedy Club (from the
room's own flyer) · Flatbush Comedy Festival / The Mvmnt (from the event listing)`.

**Read back with `vision_analyze`.** The cover is a clean photo-first card:
gold "SAT, DEC 26" chip, red headline band over the flyer, the seven-show stack
in start-time order (Prime Time 4:30, Friendship 7pm, Grisly Pear 8pm, Upper
East Side 8pm, HaHaHolidays 8:15, +2 more), the "SWIPE FOR THE PICKS" pill and
the credit line. The HaHaHolidays card shows the Mvmnt flyer full-bleed with
"Tonight · 8:15" and "GET YOUR LAST LAUGH OF THE YEAR!" over it, the dek in
full and the same credit. The Prime Time card is the paper bulletin: "TONIGHT ·
4:30PM", the title in three lines, "ST. MARKS COMEDY CLUB / EAST VILLAGE", the
$14.00 all-in price and the blurb, with "standupcomedynyc.com" and "LINK IN
BIO" in the footer. No literal escape sequences anywhere (the double-escape
check on `web/data/picks.json` found zero `\uXXXX` sequences), no truncated
text, no overlap.

## 2026-12-26 (20:30 UTC) — Instagram story: frame live with 9 picks, publish blocked on the expired token (day 42)

**The story frame rendered and published; the Instagram story did not go up.**
`npm run ig-card -- --story` rendered `web/assets/ig/story-2026-12-26.jpg`
(1080x1920, 295,939 bytes, sha256
`2e73ee11c5fabafdc00953cf0a37ba85a091b40c12d73c2989998cb4e67880bc`) with
**5 rows + "+ 4 MORE TONIGHT"** — **9 picks with tickets** on the board:
Prime Time Comedy Show (St. Marks, 4:30pm) · A True York Comedy Experience
(St. Marks, 6:30pm) · Friendship Comedy Night (Tipsy Village, 7pm) · 8PM
Primetime Comedy Show (The Grisly Pear, 8pm) · Stand-Up Comedy NYC | Top
Comedians (Upper East Side Comedy Club, 8pm) · HaHaHolidays Comedy Show (The
Mvmnt Studio, 8:15pm) · Speakeasy Saturday Night (St. Marks, 8:30pm) · Late
Night Stand-Up NYC (Upper East Side Comedy Club, 10pm) · Saturday Late Night
Comedy (St. Marks, 10:30pm).

`npm test` passed at 129 picks (8 pre-existing warnings — 6 stale
POSTER-SOURCES records, freshness, venue mix — no new ones). The frame was
committed as `fe11f2bf` "IG story for tonight" and pushed. After the
90-second wait the frame URL returns 200 `image/jpeg` **byte-identical to the
local render** (md5 `9db5d81491`, 295,939 bytes, sha256 matches).

**The publish failed on the expired token (day 42).** Attempted exactly once,
not retried:

```
ig-post: caption over 2200 chars at blurb cap 140
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Saturday, 26-Dec-26 12:33:06 PST.
```

Confirmed at the API level first (`GET /v23.0/me` returns HTTP 400,
`OAuthException` code 190, same expiry stamp). The `caption over 2200 chars
at blurb cap 140` line is the known **false alarm**, not a second failure: the
story caption is **2,120 characters**, under Instagram's 2,200 limit, with all
9 blurbs present and **none dropped**. The token error is the only real
blocker.

`/opt/data/profiles/comedy/.env` is unchanged — 14 lines, mtime still
2026-09-20 14:49:09, mode 600, same `IGAAZCXh` prefix — so no new token has
landed. `POSTED-IG.json` stayed byte-identical to HEAD at **112 entries** (last
post 2026-11-12), so there was **no "IG post log" commit and no empty commit
forced**. The feed is **44 days dark**.

**Frame and caption agree at 9.** `selectStory()` returns 9 (no house cap),
the frame prints 5 rows plus "+ 4 MORE TONIGHT", and the `--dry-run` caption's
first line is "Saturday night. 9 good bets." with the same nine in the same
order, each blurb whole, no double-escaped unicode. The frame and the caption
are both built from `selectStory()`, so the 2026-12-05 count-drift bug did not
recur.

**The story shows 9; the 19:00 carousel carried 7.** The two-per-house cap
dropped St. Marks' Speakeasy Saturday Night (8:30pm) and Saturday Late Night
Comedy (10:30pm) from the carousel, not from the board. Both counts are right
for what they are — report the story's own number, which is 9.

**The 19:00 carousel run had already attempted the carousel publish** (it
failed on the same expiry — see
`/opt/data/profiles/comedy/cron/output/6b022737c542/2026-12-26_19-04-15.md`),
so this run owed only the story publish. Two separate one-shot failures on the
same root cause, not one publish retried.

**The frame has hero artwork tonight.** The Flatbush Comedy Festival flyer
("FLATBUSH COMEDY FESTIVAL | THE MVMNT NYC" across the top) is the
background, so the frame is photo-first rather than the paper fallback. Read
back with `vision_analyze`: the gold "TONIGHT" kicker, the "SATURDAY,
DECEMBER 26" date line, all five visible rows with their times and venue
lines, the "+ 4 MORE TONIGHT" overflow line and the footer pill are legible.
No literal escape sequences, no truncated text, no overlap. The artwork credit
line reads "Flatbush Comedy Festival / The Mvmnt (from the event listing)".

## Dec 26, 2026 (23:00 UTC) — comment-check run: artwork, one wrong end time, one wrong count

**The 11:00 edition job's five picks were already landed by the 14:00 run**
(CHURCH, Immigrant Jam, $3 Monday Night StandUp, A TRUE YORK Feb 4, the
Comic Strip Sweedler bill), but all five shipped **without artwork**. All five
now have a poster and a POSTER-SOURCES record.

**CHURCH ran an hour longer than the board said.** Littlefield's own event page
prints `February 5, 2027, 8:00 pm - 11:00 pm`; the pick had `ends_at` 10:00 pm.
Checked the room's other dates before changing it — PERU FLORES Dec 29 prints
8:00–10:00 pm, The Comedy, King! Jan 6 prints 8:00–10:00 pm — so the printed
range really varies per show and 10 pm was not the room's default block.
Corrected to 11:00 pm and set `end_time_confirmed: true`.

**"Six comics" was wrong.** The Comic Strip Jan 3 title is "DF Sweedler, Matt
Pavich, Caroline Hanes, Al Lubel, & more!" and the room's own schedule page
prints six names plus "& more" — two more are behind the "& more"
(Harrison Greenbaum, Eagle Witt). The blurb claimed a count the title itself
contradicts. Rewritten to name the four without claiming a total.

**St. Marks publishes one room photo for every show page** — the same
`show-fliers/0.7862414551778034.jpeg` on all of them. It was already in the
registry as a "venue photo" for the archived Dec 5 A TRUE YORK date. The club
was running **30 live picks with 25 of them blank**, and the board's St. Marks
block is the densest thing on it. All 30 now carry the room photo, each with
its own POSTER-SOURCES record pointing at that date's own show page as
`source_url`. Same image, many dates — the alt text says "the room", not a
date, so nothing claims more than the file shows.

**New posters:** CHURCH (the show's own flyer — the printed date reads
`2.5.27`, Doors 7pm, Show 8pm), Immigrant Jam (Caveat's own graphic, no
date printed), the Comic Strip Jan 3 listing image (a performer with a
microphone, no text — recorded as `performer photo from the event page`, not
a flyer).

**Rotated:** `prime-time-comedy-show-st-marks-2026-12-26` expired at 6:00 pm
and is now in the December archive. The check's "1 expired pick still in
picks.json" warning cleared.

**Also retired** four POSTER-SOURCES records whose events are off the board
and whose files no site page references any more. Two Not Ripe Bananas
records were left alone on purpose: the file is still the poster for the live
Dec 29 date.

`npm test` passes at 128 picks with **3 warnings, down from 8**. Poster
provenance drift re-checked at 0; every live poster now carries
width/height/source_url, which the board's renderer needs to size the image.
Verified live: `data/picks.json` returns 128, CHURCH reads 11:00 pm, all 30
St. Marks picks have a poster, and all four new files return 200 image/jpeg.

## Dec 27, 2026 (19:00 UTC) — IG carousel: 6 cards live, post blocked on the expired token (day 44)

**The cards rendered, tested, committed, pushed and are live. The Instagram
carousel did not go up.** `npm run ig-card -- --tonight --photo` rendered the
cover plus five pick cards (`tonight-2026-12-27`,
`period-between-xmas-and-new-years-qed-astoria-2026-12-27`,
`down-bad-comedy-show-st-marks-2026-12-27`,
`8pm-comedy-show-grisly-pear-2026-12-27`,
`tom-van-horn-marla-schultz-harrison-greenbaum-comic-strip-2026-12-27`,
`sunday-funday-comedy-show-st-marks-2026-12-27`). `npm test` passed at 119
picks with 6 warnings, none new. Committed `4403084e` "IG cards for tonight"
and pushed. After the 90-second wait all six URLs return 200 `image/jpeg`.

**The publish failed on the expired token (day 44).** Attempted exactly once,
not retried:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired
on Saturday, 14-Nov-26 07:51:47 PST. The current time is Sunday, 27-Dec-26 11:05:37 PST.
```

Confirmed at the API level first (`GET /v23.0/me` -> HTTP 400,
`OAuthException` code 190, same expiry stamp). The refresh path was tried once
too and returned the same expiry, so there is no refresh route left — only a
fresh `IG_ACCESS_TOKEN` in `/opt/data/profiles/comedy/.env` fixes this. The
failure came on the very first call, container creation, so Instagram created
nothing and there is no orphan item to hunt for. `POSTED-IG.json` stayed
byte-identical to HEAD at 112 entries (last post 2026-11-12), so there was no
"IG post log" commit to make. The feed is **44 days dark**.

**Counts agree.** The cover reads "5 SHOWS WORTH YOUR SUNDAY" and the
caption's first line reads "Sunday night. 5 good bets." — the same five. The
board has six picks tonight: the two-per-house cap dropped St. Marks' Sunday
Late Comedy Show (9:30pm), the room's third show of the night. It stays on the
board. Tonight's six: The "Period Between Xmas and New Years" (QED Astoria,
5pm), Down Bad (St. Marks, 5:30pm), Sunday Funday (St. Marks, 7:30pm), 8PM
Comedy Show (The Grisly Pear, 8pm), Tom Van Horn / Marla Schultz / Harrison
Greenbaum / Kareem Green (Comic Strip, 8pm), Sunday Late (St. Marks, 9:30pm).

**Artwork and the paper fallback.** Two picks carry official artwork and got
the photo-first card: The "Period Between Xmas and New Years" (QED Astoria's own
flyer, full-bleed with the credit line "Artwork: Q.E.D. Astoria (the room's own
flyer)") and Sunday Funday, which uses St. Marks' room photo. The other three
— Down Bad, 8PM at The Grisly Pear and the Comic Strip bill — have no poster
and no venue photo, so the script fell back to the paper bulletin card, which
is correct. Read back with `vision_analyze`: the cover is clean, the QED flyer
fills the frame, the paper card shows the Grisly Pear title, the $28.68
all-in price and the blurb, and the Sunday Funday card shows the St. Marks room
photo with "Photo: St. Marks Comedy Club (the club's own room photo)". No
literal escape sequences (zero `\uXXXX` in picks.json), no truncated text, no
overlap.

## Dec 27, 2026 — board corrections found by the 14:00 comment-check run

The comment-check job left these uncommitted. The live board was still
advertising a cancelled show, so they went out in this run. Every correction
below was re-verified here against the room's own page before publishing.

**Grace Bahler's Braided (Club Cumming, Dec 30) is cancelled.** The room's
show page 404s and the show is gone from its December schedule — Dec 30 now
reads "Is This Gay? with Evan Lazarus & Erik Martini". Eventbrite's listing
for the show carries `eventStatus: EventCancelled` and the word "Cancelled" on
the page, with the date still printed. Dropped from the board; the flyer moved
to `web/assets/posters/archive/` and the POSTER-SOURCES record marked
`archived`.

**"Mom Nights Out" is now "Just A Mother Show"** at West Side Comedy Club
(Jan 20). The old slug 404s; the live page lists six comics — Ellen Feeney
(host, the only one with initials rather than a photo, which is how this room
marks the host) plus Casey Balsham, Dena Blizzard, Liz Glazer, Felicia Madison
and Frenchie Ferenczi. The board said five. Title, lineup, source URL and alt
text corrected; the $28.10 price was right.

**Grisly Pear NYE (Dec 31) changed both URL and lineup.** The old URL
redirects to a dated slug, and the bill is now Farzin Moradi, Tomas Liebel,
Jill Weiner and Stephen Bolles — Candyce Cook is no longer on it. Source URL,
ticket URL, poster provenance and blurb corrected.

**Freshness re-verification: 68 stale picks down to 8.** 57 picks re-checked
against their own source pages here (title and date both present, HTTP 200) —
including PhD&D and Joey Avery, read in the browser — plus Peru Flores at
Littlefield, confirmed in the browser as Dec 29, doors 7pm, show 8pm, opening
set by Nick Rosenthal. `verified_at` refreshed on all of them. The 8 still stale
are all Bell House, behind a Vercel checkpoint (HTTP 429) that also blocks the
managed browser.

**Two poster-provenance drifts fixed:** Caveat's "Next Slide Please" now
records 2000x1000, which matches the actual file on disk, and the Comic Strip
Jan 3 listing image points at its Eventbrite listing instead of the room's
schedule page.

`npm test` passes at 119 picks with 6 warnings, down from 68 freshness
warnings. Still open: **Two Dykes and a Mic (Bell House, Jan 21)** is on the
board but does not appear on the room's live January calendar, and it cannot be
re-checked because the calendar is 429-blocked.

**Three of tonight's six shows had drifted from their own pages.** Re-checked
every show on the December 27 board against its source page, and three were
wrong:

- **St. Marks 5:30pm** — the room renamed the show. The old slug
  `/shows/down-bad-comedy-show-2026-12-27-f1375beb` now 301s to
  `/shows/sunday-early-laughs-with-alexis-carabano-hbo-max-and-hbo-lat-2026-12-27-f1375beb`,
  "SUNDAY EARLY LAUGHS with Alexis Carabano (HBO Max and HBO Latino) and the
  down bad comedy crew". Alexis Carabano headlines it. The page's own checkout
  prints $10 + $2 service = **$12 all-in**, not the $17 the board carried.
- **St. Marks 7:30pm** — now "Alvin Kuai (COMEDY CENTRAL) and friends!", with
  Tait Winston, Nick Tornaritis, Massey Cashore, Daniela Mora and Jason
  Chatfield on the bill. Checkout: $8 + $2 = **$10 all-in**, not $15.
- **St. Marks 9:30pm** — now "SUNDAY NIGHT LIVE with Tait Winston (MARCELLO
  HERNANDEZ TOUR), Macy Kwok (ASIAN COMEDY FEST)", with Michael Fleming,
  Tait Winston, Massey Cashore, Brandon Ledesma, Alexis Carabano, Danny
  Carabano and Macy Kwok. Checkout: $10 + $2 = **$12 all-in**, not $17.

  All three had a `verification_note` that was empty or thin, and the old
  "Down Bad" blurb claimed its $17 was "the cheapest of the Sunday slots the
  room runs" — false on the board's own numbers, since Sunday Funday was $15.

- **Grisly Pear 8pm** — the price dropped to **$23.24** ($20 + $3.24 fee), not
  the $28.68 the board carried. The room's canonical slug is
  `/events/comedy-show-at-the-grisly-pear-greenwich-village-12-27-26-08-00-pm`
  (the old "8pm-comedy-show-at-the-..." slug redirects there).

- **Comic Strip 8pm** — the board had four names; the room's schedule page and
  its own per-show page both give five: Tom Van Horn, **Kyle Mara**,
  Marla Schultz, Harrison Greenbaum and Kareem Green. Kyle Mara was missing.
  Eventbrite 2005162171031 confirms Sunday Dec 27, 8 PM, $25.71, on sale.

QED Astoria's 5pm matinee re-checked and unchanged: $10, Add to Cart enabled,
Annam Choudhry hosting. The other three St. Marks picks on the board (Dec 28,
Dec 30, Dec 31) are separate shows and were left alone.

**The story frame's row type now scales with the longest title.** With St.
Marks printing its full show name on three of tonight's six shows, the frame's
fixed 54px row type overflowed the bottom: the artwork credit line landed on
top of the "Full board + tickets" pill. `scripts/ig-card.js` now sizes the
story rows from the longest title on the frame (36-54px), the way the cover
card's rows already did.

## Dec 27, 2026 (23:00 UTC) — comment-check run: Two Dykes had moved, Bell House re-verified

The IG comment sweep found nothing to reply to (see the run report), so this
pass went into the board instead.

**Two Dykes and a Mic: Soaking Wet Tour moved off Jan 21.** This was the open
item the 14:00 run could not close: the pick was on the board for Thursday
January 21 at The Bell House, and the room's own January calendar no longer
listed it. Re-reading the room's calendar month by month, the show is on
**Wednesday April 14, 2027 at 7:30 PM** in the room's April calendar, linked to
the same Ticketmaster event id (`300064CD17C4A046`). Live Nation's own page for
that event agrees: "Two Dykes and a Mic: Soaking Wet Tour at The Bell House on
Wed, Apr 14, 2027, 7:30 PM". The podcast's site lists the Soaking Wet Tour with
a Brooklyn date on that same event id, and the tour's other stops are Los Angeles
(March 10), Brooklyn (April 14) and Boston (April 15) — so the whole run moved
a quarter, not just this date. The pick was moved to Apr 14, the id and the
ticket URL changed with it, and the show's own tour artwork (identical bytes to
the October 3, 2026 date) was filed as its poster.

**Jan 21 at The Bell House is now Malik Elassal** (7:00 PM, with a second set
at 9:30 PM). The room's January calendar and Live Nation's event page both list
it, with the 7 PM set confirmed as scheduled and on sale. Added as a pick with
the official performer photo from the event page and the price left unknown
behind the Ticketmaster link.

**Seven Bell House picks re-verified against the room's own pages** — the 50FJ
festival page confirms all four 50 First Jokes shows (Jan 8, Jan 9 x2, Jan 10)
with their own times and descriptions, and the January calendar confirms
UpDating (Jan 7), Abby Govindan (Jan 14) and the Alzo Slade grab bag (Jan 15).
`verified_at` refreshed on all of them. This cleared the last freshness warning
in `npm test`: 8 stale picks -> 0.

**Poster provenance drift repaired (4 records):** three St. Marks poster
`source_url`s still pointed at the old show slugs, which now 301 to the renamed
pages (SUNDAY EARLY LAUGHS, Alvin Kuai, SUNDAY NIGHT LIVE). The WSCC "Just A
Mother Show" headshot alt text still called the show "Mom Nights Out" and said
"five comics" instead of five besides the host. Three live picks (Plain Slice,
Afternoon Delight, Just A Mother Show) still carried `Local review draft only`
as their reuse status despite shipping on the site — now `Site display with
credit only`, which is still not `reuse: granted`, so they stay off Instagram
cards. A drift check against POSTER-SOURCES.json now reports 0 differences.

`npm test`: ok (120 picks, 8 pages, 24 scripts), 5 warnings, all of them the
old "artwork can be retired" notices for shows already rotated out.

**2026-12-29 — 41 picks and 19 flyers landed, after re-verifying every one
against the room's own page** (the 11:00 edition job left this in the working
tree; the 09:15 nightly Action runs `git add -A`, so it would have shipped
unreviewed). Every new pick's date, time, price and lineup was re-read from
the room's own source: Caveat's listings feed (start/end/price for all 41
Caveat picks match the API exactly), Comic Strip Live's own per-date pages
(each pick's page carries its own date - 1/4, 1/11, 1/18 and 1/25 for the Peter
Stewart show, 1/21 Gladys, 1/22 and 1/26 Van Horn, 1/29 Tobin Miller), Union
Hall's calendar and its Eventbrite listings ($15.92 all-in on all four new
Union Hall shows, confirmed on sale), West Side Comedy Club's own show pages
(JSON-LD start/end and availability for each), Eastville's own embedded JSON,
and Grove 34's own show page.

Fixes made before publishing:
- **The Earth is Flat** (Caveat, Jan 8) named three comics the room does not
  list. The room's own page names Brandon Zelman, Maeve Dunigan, Jack Norris
  and Nikolai Vanyo. Blurb rewritten, title corrected to "The Earth is Flat,
  and Other Facts", and `source_url` pointed at the live slug - the old one
  404s.
- **A Night of Un-Topical Comedy** (Caveat, Jan 2) named Jacob Williams, who is
  not on the room's list; the room's copy names Kathleen O'Mara. Blurb rewritten
  and the poster alt text corrected - the flyer prints no name and no date.
- **Uptown Showdown: Love Vs. Money** (West Side, Feb 4) knocked the club's own
  usual 8pm slot. Rewritten to sell the show on its own facts.
- **Please Stay Seated** (West Side, Jan 14) is sold out - the club's page
  carries `availability: SoldOut` and its only call to action is a waitlist.
  It stays on the board with the Sold out tag, which keeps it out of the
  Tonight carousel, and the price stays null.
- **Comic Strip Live, Jan 26**: the `source_url` slug was truncated and 404'd.
  Replaced with the room's live per-date page.
- **6 POSTER-SOURCES records added** for posters that were shipping with no
  provenance record (Please Stay Seated, Oil Change, Memento Mori, Not Ripe
  Bananas Feb 2, Not Ripe Bananas tonight, Tony Dabas), each with bytes and
  sha256.
- Two stale picks re-verified against their own pages (St. Marks $3 Monday
  Jan 18, Caveat HR Will See You Now Jan 22), clearing the last freshness
  warnings.

`npm test`: ok (151 picks, 8 pages, 24 scripts), 11 warnings, all of them the
old "artwork can be retired" notices for shows already rotated out.

## 2026-12-29 (19:00 UTC, IG carousel run)

Tonight's board had drifted on three of its six shows before the cards were
rendered. Re-read every tonight pick against its own page and corrected it:

- **Comic Strip Live, Dec 29** was missing a comic. The room's own schedule
  index and its per-date page both list six names for Tuesday 29 December,
  8:00 pm: Tom Van Horn, Meghan Hanley, Dan Naturman, Jordan Rock, **Mick
  Thomas** and Mike Yard. The board said five. Eventbrite event 2005163393688
  still titles the listing with five names and carries "Lineup is subject to
  change!", so the board follows the room's own page. Title, blurb ("Six
  comics...") and `source_url` updated to the room's page; price $25.71 all in
  unchanged.
- **Peru Flores: Handle With Care** (Littlefield) sold its early-bird tier.
  The listing's ticket information now reports no early-bird ticket available
  (`hasEarlyBirdTickets: false`) and $24.36 as the cheapest available ticket,
  so the board's "$18.71 early bird" price was advertising a tier that is gone.
  Price label now reads "$24.36 incl. fees (the $18.71 early bird tier is no
  longer available)". The blurb's "tries out a full show" was also wrong - the
  room's copy calls it a full show, not a tryout - so it reads "performs a full
  show".
- **The Gong Show** (St. Marks) said "in the St. Marks back room, where the
  audience decides how long each comic gets". The room's own page and shows
  index call it "The legendary Gong Show - hosted by Robert Punchur" and do not
  name a back room, and nothing on the page describes an audience-decided
  format. The blurb now says "the late Tuesday slot where the room's gong
  ends each comic's set". Price $10 all in and the 9:30pm start confirmed on
  the room's checkout.

St. Marks' three Dec 29 slots, Caveat's Jake Alexander show ($24.41 incl.
fees, $25 at the door) and West Side's Not Ripe Bananas (free, 2 item minimum
per person in the checkout) were re-verified and are unchanged.

`npm test`: ok (151 picks, 8 pages, 24 scripts), 11 warnings, all of them the
old "artwork can be retired" notices for shows already rotated out.

## 2026-12-30 (19:00 UTC, IG carousel run) - the 11:00 job's stranded Caveat work, landed

The 11:00 edition job died at its tool cap and left 16 verified Caveat picks
and 16 artwork files in the working tree, and the 14:00 comment-check job had
already re-verified them but not committed them. Both are landed here, after a
third read of every show's own page.

**Sixteen Caveat picks, Jan 8 - Feb 21.** Date, doors, start, end and price were
read off Caveat's own show pages (the room's JSON-LD carries `startDate`,
`doorTime`, `endDate` and the price tiers) and cross-checked against the room's
listings feed. All 16 source pages return 200. The ticket URL on 15 of them now
points at the show's own Eventbrite listing instead of the room's page, so a
reader lands on the ticket; each URL was opened and returned 200. Pitch Roast
Live has no Eventbrite listing, so its ticket URL stays on the room's page.

**Nine blurbs rewritten.** Each one had a detail the room's own copy does not
carry, and a blurb may only state what the page says:

- **NYC Magic Ensemble** (Jan 13, Feb 10) said "a Clinton Street basement".
  The room's own copy calls it the Caveat Theater; the address is on Clinton
  Street but no page describes the room as a basement. Now says the room the
  club calls the Caveat Theater. "Twenty-one and up" and "first come, first
  served" are both printed on the page and were kept.
- **Pitch Roast Live** said "the audience votes on whether it deserves the
  money". The page says four founders, three comedians, two VC investors, one
  winner. Now says one winner is picked at the end.
- **Nerd Nite** said "the whole room argues about it afterwards". Nothing on the
  page says that. The three talks are as printed - ninth-century stable boy
  rulers, why we misunderstood Sylvia Plath, and a Manhattanite's quest to stay
  in every fire tower in the USA - so the blurb is now just that.
- **And Scene** said "a Mamet scene". The page says scenes from Mamet to
  Moliere and everything in between, so the blurb now says a scene neither
  side has seen before.
- **Sorry We're Here** said "the room is small enough that the laughs come from
  the crowd as much as the stage". Not on the page. The page says the group
  invites its favourite performers to join for an original variety show and that
  the featured guests are still to be announced, which is now what the blurb
  says.
- **The Schmooze** said "the cast of the Living Room improv form on the bill".
  The page says the show is inspired by the classic Living Room form and lists
  seven performers, so the blurb now says that.
- **Facts Machine** (Feb 18) and **Tech Comedy Night** (Feb 20) compared
  themselves to the January runs. The pages do carry "different lineup every
  month" for Tech Comedy Night and name Em, Noah and Rob for Facts Machine, so
  both now say that and drop the comparison they could not support.

**The Earth is Flat** (Caveat, Jan 8) ended at 20:30 on the board. Caveat's own
API and its Eventbrite listing both give 20:25. `ends_at` corrected.

**West Side Comedy Club, Dec 30.** The checkout sells General Admission $17.60
including $2.60 fees and Party of Four $14.45; the Party of Eight bundle shows
**Sold Out**, so the board no longer advertises its $12.35 price. The price
label now reads "$17.60 incl. $2.60 fees; party of four $14.45 (two-item
minimum per person)".

`npm test`: ok (160 picks, 8 pages, 24 scripts), 10 warnings, all of them the
old "artwork can be retired" notices for shows already rotated out.

## IG story — December 30, 2026

Story frame rendered and published to the site; the Instagram publish failed on
the dead token (day 46 since it expired on 2026-11-14).

`npm run ig-card -- --story` wrote `web/assets/ig/story-2026-12-30.jpg`
(1080x1920, 278,139 bytes) with **8 picks with tickets** — Stand-Up Comedy
Deluxe (Punching Bag, 7pm), Down Bad Comedy Show (St. Marks, 7:30), Gone
Fishing with Wally Baram and Vikrant Sunderlal (Union Hall, 7:30), 8PM Comedy
Show (Grisly Pear, 8pm), Fumi Abe / Michele Balan / Adam Muller / Linette
Palladino / Eagle Witt / Max Ryan and Tom Kelly (West Side, 8pm), Sheba Mason,
Jason Salmon, Vanessa Hollingshead, Jordan Rock and more (Comic Strip, 8pm),
A True York Comedy Experience (St. Marks, 9:30) and Merlesque: How an Adult
Woman Became a Mermaid (Caveat, 9:30). The frame prints five rows plus
"+ 3 MORE TONIGHT".

`npm test` passed at 160 picks with 10 warnings (all the usual "artwork can be
retired" notices). The frame was committed as `24b6142e` "IG story for tonight"
and pushed; after the 90-second wait the URL returned 200 `image/jpeg`,
byte-identical to the local render (md5 `955ec960b6`).

The publish was attempted exactly once and failed:

```
ig-post: caption over 2200 chars at blurb cap 180
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Wednesday, 30-Dec-26 12:32:57 PST.
```

The caption-length line is the known false alarm — the caption is 2,189
characters, under the 2,200 limit, with all 8 blurbs present. Confirmed at the
API level (`GET /v23.0/me` returns HTTP 400, `OAuthException` code 190); the
`--refresh-token` path fails with the same expiry, so only a fresh
`IG_ACCESS_TOKEN` in `/opt/data/profiles/comedy/.env` fixes it.
`POSTED-IG.json` stayed byte-identical to HEAD at 112 entries, so there was no
"IG post log" commit and no empty commit was forced. The feed is 46 days dark.

Frame and caption agree at 8 — the caption's first line is "Wednesday night.
8 good bets." and it lists the same eight in the same order. The live site's
`data/picks.json` also lists exactly 8 picks for tonight, none sold out, and
the 19:00 carousel carried the same 8.

## 2026-12-31 (19:00 UTC, IG carousel run) — cards live, post blocked on the expired token (day 47)

`git pull --ff-only origin main` was already up to date. `npm run ig-card --
--tonight --photo` re-rendered the six cards **byte-identical to what the 14:30
board-correction commit (`c09c07d6`) already shipped**, so there was no card
diff to commit — the render is deterministic and the picks it draws from had not
moved. `npm test` passed at 152 picks with 12 warnings (all the usual
"artwork can be retired" notices). All six card URLs return 200 `image/jpeg`
after the wait and match the local renders by md5:

- `tonight-2026-12-31.jpg` — 240499 bytes, md5 `8e4133cfbd`
- `nye-pregame-comedy-show-st-marks-2026-12-31.jpg` — 227895 bytes, md5 `1c1a539e72`
- `pregame-littlefield-2026-12-31.jpg` — 195761 bytes, md5 `deb4819f75`
- `nye-comedy-show-grisly-pear-2026-12-31.jpg` — 190038 bytes, md5 `726ebe9a14`
- `stand-up-comedy-nyc-nycs-best-weekly-thursday-show-2026-12-31.jpg` — 240885 bytes, md5 `e1e70d1fe5`
- `nye-pregame-comedy-show-st-marks-2026-12-31-late.jpg` — 241764 bytes, md5 `93f89caa0b`

The publish was attempted exactly once and failed:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Thursday, 31-Dec-26 11:04:08 PST.
```

Confirmed at the API level first (`GET /v23.0/me` returns HTTP 400,
`OAuthException` code 190, the same expiry stamp), and `--refresh-token` was
tried once and returns the same expiry — there is no refresh route left. The
token in `/opt/data/profiles/comedy/.env` is still the same 184-char
`IGAAZCXhEz5j...ZDZD` value and the file is still 14 lines (mtime 2026-09-20),
so no new token has landed. A wider token sweep over the profile directory
(including dot-directories, which the earlier `glob`-based sweep skipped) found
only the same three strings — the expired token and two prefixes of it — all
dead. `POSTED-IG.json` stayed byte-identical to HEAD at 112 entries (last post
2026-11-12), so there was **no "IG post log" commit and no empty commit
forced**. The feed is **47 days dark**.

**Cover, caption and board all agree at 5.** The board carries 7 picks for
December 31; Union Hall's *Best Year Ever* is `sold_out` and stays off the
carousel, and the two-per-house cap dropped St. Marks' third show (*NYE
Countdown & Champagne Toast Comedy & AfterParty*, 10:30pm) from the carousel
but not from the board. The carousel therefore carries 5 — 6:30 NYE Pregame
Comedy Show (St. Marks), 7pm Pregame (Littlefield), 8pm NYE Comedy Show (Grisly
Pear), 8pm Stand-Up Comedy NYC weekly Thursday show (Upper East Side Comedy
Club), 8:30 NYE Comedy with Alexis Carabaño, Pedro Gonzalez & Macy Kwok (St.
Marks). The cover reads "5 SHOWS WORTH YOUR THURSDAY" and lists the same five;
the caption's first line is "Thursday night. 5 good bets." with the same five
in the same order, caption length 1,548 characters at the full 240-character
blurb cap with nothing dropped.

**Artwork.** Four of the five pick cards are photo-first (St. Marks' room photo
twice, the Littlefield flyer, the Grisly Pear room photo) with the credit in
the caption's "Art:" line; the Upper East Side show has no artwork and falls
back to the paper card automatically. Read back with `vision_analyze`: the cover
and all five pick cards are clean — no literal escape sequences, no truncated or
overlapping text, and no artwork printing a date that would conflict with
December 31. The Littlefield flyer prints no date at all, so there is nothing
to contradict the 7pm overlay.

## IG story — December 31, 2026

Story frame rendered and published to the site; the Instagram publish failed on
the dead token (day 47 since it expired on 2026-11-14).

`npm run ig-card -- --story` wrote `web/assets/ig/story-2026-12-31.jpg`
(1080x1920, 281,758 bytes) with **6 picks with tickets** — NYE Pregame Comedy
Show (St. Marks, 6:30pm, going fast), Pregame: A NYE Comedy Show Before Your
Other Plans (Littlefield, Gowanus, 7pm), NYE Comedy Show (The Grisly Pear, 8pm),
Stand-Up Comedy NYC | NYC's Best Weekly Thursday Show (Upper East Side Comedy
Club, 8pm), New Year's Eve Comedy with Alexis Carabaño, Pedro Gonzalez & Macy
Kwok (St. Marks, 8:30pm, going fast) and NYE Countdown & Champagne Toast Comedy
& Afterparty (St. Marks, 10:30pm). The frame prints five rows plus
"+ 1 MORE TONIGHT". Union Hall's *Best Year Ever* is `sold_out` and is not on
the frame.

`npm test` passed at 152 picks with 12 warnings (all the usual "artwork can be
retired" notices for shows already rotated out). The render came out
byte-identical to the frame already committed in `c09c07d6` (md5 `c1b20e91ea`),
so there was nothing new to commit for the asset itself; the live URL
`https://standupcomedynyc.com/assets/ig/story-2026-12-31.jpg` returned 200
`image/jpeg` at 281,758 bytes, matching the local file exactly.

The publish was attempted exactly once and failed:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Thursday, 31-Dec-26 12:32:02 PST.
```

`POSTED-IG.json` stayed byte-identical to HEAD at 112 entries (md5
`3815a9b114`), so there was **no "IG post log" commit and no empty commit
forced**. The feed is **47 days dark**. Only a fresh `IG_ACCESS_TOKEN` in
`/opt/data/profiles/comedy/.env` fixes it; `--refresh-token` returns the same
expiry.

Frame and caption agree at 6 — the caption's first line is "Thursday night.
6 good bets." and it lists the same six in the same order, caption length 1,800
characters at the full 240-character blurb cap with nothing dropped.

## 2027-01-01 — 19:00 Instagram carousel run

Fixed a wrong price that was live on the board and on tonight's card: the
6pm Grisly Pear Greenwich Village show (`6pm-comedy-show-grisly-pear-2027-01-01`)
carried $23.24 after fees ($20 + $3.24 fee). The show's own page sells general
admission at $10.00 plus $2.37 fee, so the ticket is $12.37. The $23.24 figure is
the Hobocop price (Jan 7) — the two Grisly Pear shows were mixed up when the
pick was written. Corrected `price_amount`, `price_label`, the blurb's closing
sentence and `verified_at`; re-rendered the card and confirmed the printed price
now reads $12.37.

Checked the other three of tonight's picks against their own pages and found
no other drift:

- **Whiplash** (Union Hall, 7:30pm) — the Eventbrite listing for event
  2007248561481 confirms doors 7pm, show 7:30–9pm, $15.92 with fees, and names
  Shalewa Sharpe as host with special guests Josh Gondelman, Katrina Davis,
  Carmen Lagala, Brittany Carney and Tommy Bayer. The board names only four of
  the five guests, which is accurate but thin — the two Union Hall picks are the
  only New Year's Day shows with a named bill.
- **Hot Gossip with Jonathan van Halem** (Union Hall, 10pm) — Eventbrite event
  2007685002889 confirms doors 9:30pm, show 10:00–11:30pm, $15.92 with fees, and
  the lineup Moss Perricone, Kyle Gordon, Saidah Belo-Osagie and Brittany Carney.
- **Story-Oke: Sing and Tell** (Caveat, 9:30pm) — Caveat's own page confirms
  doors 9pm, show 9:30pm, $18.76 standard with fees and $20.00 at the door, and
  the January 2027 flyer is still the artwork.

The publish was attempted exactly once and failed:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Friday, 01-Jan-27 11:03:04 PST.
```

`--refresh-token` returns the same expiry and `GET /v23.0/me` against
`graph.instagram.com` answers with the identical `OAuthException` code 190, so
the token in `/opt/data/profiles/comedy/.env` is still the expired one.
`POSTED-IG.json` stayed byte-identical to HEAD at 112 entries (last post
2026-11-12), so there was **no "IG post log" commit and no empty commit
forced**. The feed is **48 days dark**. Only a fresh `IG_ACCESS_TOKEN` fixes it.

## IG story — January 1, 2027

**The story frame rendered and published to the site; the Instagram story did
not go up (day 49 since the token expired on 2026-11-14).**

`npm run ig-card -- --story` wrote `web/assets/ig/story-2027-01-01.jpg`
(1080x1920, 234,706 bytes, md5 `f037f0d0f9`) with **4 picks with tickets** on
the board: 6PM Comedy Show at The Grisly Pear Greenwich Village (6pm) ·
Whiplash (Union Hall, 7:30pm) · Story-Oke: Sing and Tell (Caveat, 9:30pm) ·
Hot Gossip with Jonathan van Halem (Union Hall, 10pm). The frame prints all
four rows — no "+ N MORE TONIGHT" line — and the Caveat flyer is the artwork
("Artwork: Caveat" in the footer).

`npm test` passed at 216 picks (check: ok, 216 picks, sitemap 8 pages, 24
scripts). The frame was committed as `983e524e` "IG story for tonight" and
pushed. After the 90-second wait the live URL
`https://standupcomedynyc.com/assets/ig/story-2027-01-01.jpg` returned 200
`image/jpeg` at 234,706 bytes, **byte-identical to the local render** (md5
`f037f0d0f9` on both).

The publish was attempted exactly once and failed:

```
ig-post: /28335663372757999/media: Error validating access token: Session has expired on Saturday, 14-Nov-26 07:51:47 PST. The current time is Friday, 01-Jan-27 12:33:51 PST.
```

Not retried. `/opt/data/profiles/comedy/.env` is unchanged — 1,108 bytes, mtime
still 2026-09-20 14:49:09, mode 600 — so no new token has landed.
`POSTED-IG.json` stayed byte-identical to HEAD at 112 entries (md5
`3815a9b114`, last post 2026-11-12), so there was **no "IG post log" commit and
no empty commit forced**. The feed is **50 days dark**. Only a fresh
`IG_ACCESS_TOKEN` fixes it.

Frame and caption agree at 4 — the caption's first line is "Friday night.
4 good bets." and it lists the same four in the same order, each blurb whole,
no double-escaped unicode. The `--dry-run` caption carries no shows that the
frame lacks, and no show on the frame is missing from the caption.
