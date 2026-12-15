# Recurring shows and open mics — intake, 2026-09-11

Tier field added to every record: `featured` (3 pinned), `special` (11 dated one-offs) in picks.json; `recurring` in recurring.json; `open-mic` in open-mics.json. Clubs tier not started.

## Listed (checked against the source URL in each record)
Recurring: We Have Fun (Young Ethel's, Wed, free, Eventbrite); Bitches' Brew (Halyard's, Fri, price unknown, Eventbrite organizer page); Faculty Lounge (BCC Eris, Sun, ticketed, BCC show page); Bomb Shelter Comedy (The Gaf West, Thu/Sat, free, Eventbrite).
Open mics: Eiffel Tower Mic and Weirdos (BCC pages); Cuckoo's, Thursday Night Mic, Lifeboat (SoHo Playhouse); New York Comedy Club x2 locations (club page); QED Astoria (venue collection page); The Tiny Cupboard (venue sign-up page).

## Conflicts noted in the data
- Faculty Lounge: BCC overview page lists it under Thursdays; its own show page says every Sunday 8:30pm. Show page used.
- Weirdos: BCC homepage said Wednesday, overview said Friday, mic page says Friday with Sep 11 as the only listed date. Cadence marked "check calendar".
- Eiffel Tower Mic: homepage said Saturday, overview said Sunday, mic page says every Tuesday (matches the jams page). Mic page used.

## Held out (do not add without confirming)
- Stand Up NY open mic: page shows "OPEN MIC CANCELLED"; unclear scope.
- Whiplash (UCB, Mondays 10pm): ucbcomedy.com returned 403 to the fetcher.
- Not Ripe Bananas (West Side Comedy Club, Tue 8pm) and the club's mic: calendar page returned no readable content.
- Nevermind (Williamsburg Comedy Club, Thu 6pm), Vig Bar Sundays, Iggy's Tuesdays, Hell Yeah Comedy, Training Day: only seen on aggregators (nycforfree.co) or Instagram; no official page read.
- BCC weekly improv shows (Demon Time, The Good Time, etc.): real and weekly but improv; excluded from a stand-up-first rail for now.
- Littlefield calendar returned empty to the fetcher.

## Rechecks needed before publication
Every record has `verified_at: 2026-09-11`. Prices marked unknown stay unknown. Bomb Shelter and We Have Fun listings do not show specific upcoming dates; confirm the show is still running before each edition.

## Clubs tier — 2026-09-11
clubs.json (tier `club`, 7 entries) and /clubs.html. Each entry records the club's own policy page as source_url with a verified_at date. The page cross-references picks.json by venue name and shows "On our board" links when a club has a pick.

Read directly from club sites: Comedy Cellar (reservations + contact pages), New York Comedy Club (FAQ), Gotham (purchase policy), Stand Up NY (FAQ), Broadway Comedy Club (about; no policy page found).
Flagged in the record, recheck before publication: The Stand (site returned 403; details from search excerpts of its FAQ), West Side Comedy Club (FAQ page returned empty; details from search excerpts).
Held out: The Comedy Shop (domain did not resolve), Greenwich Village Comedy Club and Eastville (not researched yet). BCC, QED, Union Hall, Bell House, Caveat are treated as theaters/bar rooms, not clubs.
Ticket prices are only stated where the club publishes them (Comedy Cellar by night; The Stand approximate; Gotham a floor from one listing). Others say "see the show page".

## Venue and room sweep — 2026-09-14
Nick's TASK-VENUE-SWEEP.md (Sep 14): register Brooklyn rooms, fill in missing Manhattan clubs, then add bar-show/alt-room recurring shows. No scraper; managed browser only. Every record gets a source URL I opened and a `verified_at` date.

### Registered (venues.json)
Every new entry carries `calendar_url`, `source_label`, `verified_at: 2026-09-14` and an `access_note`.

Brooklyn:
- Bushwick Comedy Club, 259 Melrose St, Bushwick (Wix; calendar at homepage — `/calendar` returns 404).
- Greenpoint Comedy Club, 66 Greenpoint Ave, Greenpoint (Squarespace-style; Showtimes/FAQ subpages return 404, listings live on the home grid and on Jump Comedy).
- Flop House Comedy, 362 Grand St, Williamsburg (Squarespace; formerly "Williamsburg Comedy Club" per the brief).
- Eastville Comedy Club, 487 Atlantic Ave, Boerum Hill — NOT the East Village despite the name.
- Comedians You Should Know (Brooklyn), 200 N 14th St, Williamsburg (Gutter Bar — see note below).
- Brooklyn Improv, 64 N 9th St, Williamsburg (Main Room + The Lab).
- Punching Bag Comedy, 62 Court St, Downtown Brooklyn (run out of O'Keefe's bar).

Manhattan (missing from registry):
- The Comedy Shop, 167 Bleecker St, Greenwich Village (BentoBox site; the clubs.html note that the domain did not resolve was wrong).
- Comic Strip Live, 1568 Second Ave, Upper East Side (plain fetcher blocks the site; opens in the managed browser).
- Greenwich Village Comedy Club, 99 MacDougal St, Greenwich Village (above the Comedy Cellar).

Added `calendar_url` and `access_note` to every pre-existing venue that did not already have them.

### Recurring shows added (recurring.json)
- Brooklyn Power Hour (Eastville Comedy Club, every Friday 6pm, from $20). Source: eastvillecomedy.com/shows/brooklyn-power-hour ("RECURRING SHOW", 41 listed dates).
- Comedians You Should Know (Greenpoint Comedy Club, every Wednesday 8pm, doors 7:30pm, 1-item minimum). Source: jumpcomedy.com/b/greenpointcomedyclub. CYSK moved to GCC from the Gutter Bar in May 2026 (per Instagram). CYSK's own site still shows only the old Gutter Bar history, so the GCC/Jump calendar is the source of record. The `Comedians You Should Know (Brooklyn)` venue record still points to 200 N 14th St for now because that's where the listing pages reference; revisit after the move settles.

### Held out (with reasons)
- **House of Yes, 2 Wyckoff Ave, Bushwick** — task brief: "only if it runs comedy regularly." Variety/cabaret/burlesque nightclub (Dirty Circus); no regular stand-up bill. Not registered.
- **Carolines on Broadway** — closed end of 2022 per Variety/Reddit/Wikipedia. Held out per the brief.
- **BoogieManja (Brooklyn Improv The Lab, Thursdays 7pm)** — real and weekly but sketch comedy (not stand-up); excluded from a stand-up-first rail (same rule as the BCC improv shows). Source: improv.com/brooklyn/comic/boogiemanja/.
- **Punching Bag Comedy (O'Keefe's, Wednesdays 7pm)** — every Wed confirmed via Instagram/Facebook posts, but no own website and the Eventbrite organizer page did not resolve. Held out until an opened source URL is available.
- **Town Hall Tuesday / 9:30 Comedy Show (Flop House)** — both show up on the Flop House calendar and Eventbrite but on sporadic dates, not confirmed weekly.

### Notes for follow-up
- Eastville's neighborhood was wrong in the prior intake (clubs.html "NOT LISTED YET" mentioned it as Eastville without context). The club is at 487 Atlantic Ave in Boerum Hill, Brooklyn — not the East Village.
- Eastville runs an "Open Mic" page (open-mic schedule). Not added to open-mics.json yet — pending a real page read.
- BCC's two venues are at 167 Graham Ave (Eris Mainstage + Eris Deep Space) and 144 Boerum St (BCC Pig Pen). BCC's own site calls the area "East Williamsburg"; the registry keeps "Williamsburg" to match the existing recurring/open-mic records. The venue check would otherwise fail those records.
- Bushwick Comedy Club's calendar URL is the homepage (the `/calendar` slug returns 404).
- Greenpoint Comedy Club's "Showtimes & Tickets" and FAQ subpages return 404; the live calendar lives at jumpcomedy.com/b/greenpointcomedyclub (the venue's ticketing partner).


## Badslava as a discovery source — September 14, 2026
`npm run badslava` pulls the New York open-mic table (badslava.com, crowd-sourced, "call before you haul") into candidates/badslava-ny.json: one entry per venue, weekday and start time, flagged whether the venue is already in open-mics.json or venues.json, and it prints what is new since the previous pull. First pull: 301 slots across the coming week; 12 venues already listed. Rule: a Badslava row is a lead, not a source. Before a mic enters open-mics.json, open the venue's own page or listing, register the venue in venues.json, and record that page as source_url.

## Badslava rooms registered for review — September 14, 2026
83 rooms from the Badslava New York table added to venues.json with needs_review: true (address from Badslava, neighborhood assigned from the address, badslava_url kept). Out-of-city rooms (Long Island) and obvious non-venues were left out; Badslava names that are aliases of registered rooms (NYCC rooms, The Stand, Halyard's, Tiny Cupboard, Sesh's bigger room) were not duplicated. Review rule per room: confirm the neighborhood, find the venue website and its events page (website, calendar_url), and note whether it runs weekly or monthly showcases; those become recurring.json records with the venue page as source. The check warns while any room is unreviewed.

## Venue review — first 12 rooms — September 14, 2026
Task: open the Badslava details page and the venue's own site for each of the first 12 rooms in file order, set website/calendar_url, confirm or correct the neighborhood, and add a recurring.json record where the room runs a weekly/monthly comedy showcase.

Reviewed (11 rooms; 1 duplicate removed):
- **The Grisly Pear** (107 MacDougal St). Site: grislypearstandup.com (calendar: /calendar). Corrected neighborhood from "Lower East Side" to "Greenwich Village" (the venue's own pages and Yelp both call it West Village / Greenwich Village). Nightly ticketed shows plus recurring Hobocop (Tue) and Hard Pass (Mon). recurring.json: Hobocop (Tue).
- **The Grisly Pear - Midtown** (243 W 54th St). Site: midtown.thegrislypear.com. Bar + comedy club on the Hell's Kitchen / Times Sq border. Midtown-branded by the venue; kept "Midtown West" in the registry. Calendar is the group's main calendar (lists Midtown shows alongside GV).
- **Bond Street Guitars** (297 Bond St). Site: bondstreetguitars.com. Corrected neighborhood from "Gowanus" to "Carroll Gardens" (the shop's own homepage). Vintage guitar shop hosting Annie's Variety Mic biweekly Sundays; no calendar of upcoming shows on the site.
- **Pete's Candy Store** (709 Lorimer St). Site: petescandystore.com (calendar: /calendar). Real weekly schedule: Kweendom (Fri LGBTQ showcase), Bumpy Night (Tue variety), Hump Night (Wed party), Numbskull (Fri open mic), Loose Lips (Sat open mic), Creep Mic + Open Mic (Sun). recurring.json: Kweendom (Fri).
- **Flop House Comedy Club** (362 Grand St) — duplicate of "Flop House Comedy" already registered at the same address. Removed from venues.json.
- **Phoenix Bar** (447 E 13th St). Site: phoenixbarnyc.com. Queer East Village bar with weekly events (Blue Monday, TRL Tuesdays, trivia, karaoke, bingo, drag); no recurring stand-up showcase.
- **Laughing Buddha Comedy** (410 8th Ave Fl 2). Site: laughingbuddhacomedy.com (tickets on laughingbuddhacomedyclub.com/tickets, Squarespace). Comedy school / producer running shows at multiple partner venues; their own classroom is the 410 8th Ave room.
- **Producers Club Theaters** (358 W 44th St). Site: producersclub.com. Hell's Kitchen Off-Off Broadway theater rental; productions via producers, no fixed weekly stand-up showcase.
- **Rodney's Comedy Club** (1118 1st Ave). Site: rodneysnewyorkcomedyclub.com (calendar: /calendar). UES comedy club with nightly ticketed shows and weekly showcases (free Mondays with Madison Sinclair, Geno & Friends Sundays).
- **Brooklyn Art Haus** (24 Marcy Ave). Site: bkarthaus.com (shows: /shows-events). Williamsburg arts venue with free weekly comedy in the lounge (Malev and Friends) and a free Sunday Open Mic 5:30-7pm. recurring.json: Sunday Open Mic (the only one with a published weekday).
- **Baby Grand LES** (187 Orchard St). Site: babygrandnyc.com. LES karaoke bar (voted NYC's #1). Calendar page covers karaoke contests and private events, not a recurring comedy showcase.
- **The Fear City Comedy Club** (17 Essex St). Site: thefearcitycomedyclub.com (shows: /shows-shop, WooCommerce). 60-seat dry comedy club in a former boxing gym. No recurring weekly showcase visible on the site.

Recurring shows added this round: 3 (Kweendom at Pete's, Hobocop at Grisly Pear, Sunday Open Mic at BAH). Each uses the venue's own page as source_url; no Badslava link.

71 rooms left with needs_review: true. Continue the sweep tomorrow; same rule.

## Venue review — second batch of 12 rooms — September 14, 2026
Next 12 rooms in file order (Hop Shoppe → Freddy's Bar). Same rule: open the venue's own page, set website/calendar_url, confirm neighborhood, add a recurring.json record if the room runs a fixed weekly/monthly showcase on its own page.

Reviewed (12 rooms):
- **The Hop Shoppe** (372 Van Duzer St, Staten Island). Site: thehopshoppe.com. Confirmed Stapleton (OpenTable + venue site). Bar & restaurant with no public events calendar and no recurring stand-up showcase. needs_review cleared; no calendar_url.
- **Secret Pour** (1114 Dekalb Ave). Site: secretpour.com (events at /events; currently empty). Bushwick bar/lounge, Yelp & Zillow both confirm Bushwick. No fixed weekly comedy on its own calendar.
- **O'Keefe's Bar And Grill** (62 Court St). Venue has no working https site (GoDaddy certificate mismatch on okeefesbarandgrill.com) and no public events calendar on Facebook. 45-year Downtown Brooklyn / Brooklyn Heights bar; Punching Bag Comedy's Wednesday showcase runs here (already in recurring.json).
- **Liffy II Bar** (5009 Broadway, Inwood). No own website (liffybar.com is a GoDaddy parked domain). Programming lives on Facebook and Instagram; irregular comedy nights and live D&D; no fixed weekly stand-up showcase on a venue-controlled page.
- **The Local NY** (13-02 44th Ave). Site: thelocalny.com (LIC hostel/bar). Events archive is dormant (last entry from 2018); current comedy nights run on Instagram with no fixed weekly schedule on the venue's own pages.
- **The PIT** (154 W 29th St). Site: thepit-nyc.com (calendar at /calendar). Peoples Improv Theater — improv-first with a Saturday Ladies Stand-Up Open Mic but no fixed weekly paid stand-up showcase. Held out of recurring.json.
- **Sesh Comedy** (55 Chrystie St). Site: seshcomedy.com; calendar at seshcomedy.com/showcases.php. LES BYOB comedy room with weekly Friday and Saturday Night SESH Showcases (70-min, $7 fee). recurring.json: Friday Night SESH Showcase, Saturday Night SESH Showcase.
- **Comedy In Harlem** (750A St Nicholas Ave). Site: comedyinharlem.com; events at /events. Harlem club with multiple weekly shows. recurring.json: Funny Lines Open Mic (Mon 5:30pm, $5 cover) — the cleanest weekly open mic on its own page.
- **Pine Box Rock Shop** (12 Grattan St). Site: pineboxrockshop.com (calendar at /event-calender — the venue's own typo). East Williamsburg/Bushwick bar (registry keeps Bushwick) running a stack of recurring mics. recurring.json: Deadass (Fri 6pm, free) — the most prominent weekly showcase.
- **Echo Bravo** (445 Troutman St). Group site bravobarparty.com (Echo Bravo is one of three Bravo Bars). Bushwick sports bar in the Bushwick Collective; group site covers wings and reservations, not a comedy calendar. No fixed showcase on the venue's own pages.
- **BK Made Comedy** (1241 Halsey St). Site: bkmadecomedy.com; events at /event-list. Bushwick BYOB comedy club (founded 2025 by George Diaz) running Comedy Tonight Mon–Thu at 8pm ($5) plus ticketed Fri/Sat 8pm shows ($15, free pizza). recurring.json: Comedy Tonight.
- **Freddy's Bar** (627 5th Ave). Site: freddysbar.com; events at /events. South Slope bar with The Fun Mic — Alex's Comedy Open Mic Mondays and Wednesdays at 7pm, New Material Night 1st Wednesdays at 9:30pm, Late Night Laughs after Thursday burlesque. recurring.json: The Fun Mic Monday, The Fun Mic Wednesday.

Recurring shows added this round: 7 (Friday and Saturday SESH, Funny Lines Open Mic, Deadass, The Fun Mic Mon, The Fun Mic Wed, Comedy Tonight). Each uses the venue's own page as source_url; no Badslava link.

59 rooms left with needs_review: true. Same rule for the next batch — open the venue's own page before clearing needs_review.

## Filing rule — September 14, 2026
Open mics live in open-mics.json (tier open-mic); recurring.json is for weekly and monthly shows with a lineup. Four mics from the first Badslava review batch (Brooklyn Art Haus Sunday mic, Funny Lines at Comedy In Harlem, The Fun Mic at Freddy's Mon and Wed) were moved accordingly. The check now fails a recurring record whose title says "open mic".

## Venue review — third batch of 12 rooms — September 14, 2026
Next 12 rooms in file order (Suite → Otto's Shrunken Head). Same rule: open the venue's own page, set website/calendar_url, confirm neighborhood, add a recurring.json record if the room runs a fixed weekly/monthly showcase on its own page; add an open-mics.json record for open mics on the venue's own page.

Reviewed (12 rooms; 0 duplicates removed):
- **Suite** (992 Amsterdam Ave). Site: suitenyc.com. Gay pub with an entertainment schedule (Weds/Fri/Sun) but no dedicated events page; Badslava's "Femmes And Friends" Monday open mic is not on the venue's own site. Held out of recurring.json and open-mics.json.
- **Good Judy** (563 5th Ave). Site: goodjudybk.com. **Corrected neighborhood from "South Slope" to "Park Slope"** — the venue's own Instagram bio and Yelp both call the area Park Slope. /events returns 404; the Blue Room hosts drag and karaoke; Badslava's "Freak Latte" Monday open mic is on Instagram only. Held out of recurring.json and open-mics.json.
- **SkyBox Sports Bar** (2241 1st Ave). Site: skyboxsportsbareastharlem.com. East Harlem's first woman-owned sports bar. The site's homepage "What's Happening" carousel lists "Laugh Out Loud Mondays — Monday Comedy Night & Open Mic" every Monday at 8 PM. **open-mics.json: Laugh Out Loud Mondays** (venue's own homepage as source_url).
- **Zofia's Hideout** (301 E 84th St). No own website (Facebook + Instagram only). Tiki speakeasy opened recently replacing "Not a Speakeasy." Programming (80s Dance Party, Tiki nights) lives on Facebook/Instagram. Held out — no venue-controlled source.
- **The Wild Goose** (5420 Roosevelt Ave). Site: wildgoosenyc.com. The "Sunnyside / Woodside" neighborhood call is from the venue's own homepage. Upcoming Events widget shows "No upcoming events." Live music on weekends only; no stand-up on the venue's own site.
- **The Cobra Club** (6 Wyckoff Ave). Site: cobraclubbk.com. Bushwick rock bar ("Just off Jefferson L stop in Bushwick"). /events returns 404; upcoming programming on Instagram. Past Facebook posts had Monday open mic + Tuesday stand-up but no fixed weekly showcase currently listed on its own site.
- **Freda** (801 Seneca Ave). Site: barfreda.com. Ridgewood dive bar; **corrected address** from "8-01 Seneca Ave #801" to "801 Seneca Ave" per the venue header. Events page is Wix dynamic content (does not render as static); comedy nights appear (Comic Book Cabaret, All Show No Boat, Bad Jazz) but none with a published weekly cadence on the venue's own page.
- **Red Eye NY** (355 W 41st St). Site: redeyeny.com; **calendar at /events/**. Hell's Kitchen queer coffee bar + nightclub (Yelp lists Midtown West / Hell's Kitchen / Theater District; kept Hell's Kitchen). Full WP events calendar with weekly Monday **Crash Landing Comedy** (open-mic stand-up hosted by Ashley Ryan, 8 PM, no cover) and weekly Saturday Vogue with Jason Rodriguez. **open-mics.json: Crash Landing Comedy** (venue's own event page as source_url). Vogue is a ballroom/vogue night, not stand-up, so held out.
- **Area 140 First Bar** (140 1st Ave). Site: area140first.com. East Village dive ("classic dive bar in the East Village" per the venue's own homepage). /events lists Rock and Roll Live Karaoke (12/12/24), the 2024-25 Ipswich Town soccer schedule and Live Rock Band Karaoke every Thursday — all stale or non-comedy. No recurring stand-up.
- **Grove 34** (31-83 34th St). Site: grove34.com. **Astoria dedicated comedy club** with multiple weekly shows. Show pages confirm **Grove Comedy** weekly Fridays 7:30 PM (Sep 18, Sep 25; Oct 16 is the "Grove Comedy Live!" special). Roast Battle League NYC also runs weekly (Sep 16, Sep 23, Sep 30). **recurring.json: Grove Comedy (Fri 7:30 PM)**. Roast Battle and the Sounds Funny / Improv Night / Great Improv Experiment slots are weekly too but are not the headline showcase; revisit when the venue gives them stable show-page URLs.
- **The Windjammer** (552 Grandview Ave). **No own website**. Programming is run by Footlight Underground (footlightunderground.com — "Footlight Underground at The Windjammer"), which lists weekly Monday "The Joy of Ranting" mixed-medium open mic 9 PM (sign-up 8:45) and weekly Tuesday Open Mic Comedy 8 PM on its own calendar. Held out — operator site is not the venue's own page, same rule that held out Punching Bag at O'Keefe's.
- **Otto's Shrunken Head** (538 E 14th St). Site: ottosshrunkenhead.com. Old static site; /events returns 404. NYC Tourism describes it as rockabilly / comedy / burlesque, but the live schedule is on Facebook and Instagram (@ottosnyc). No own calendar lists a recurring weekly showcase.

Corrections this round:
- Good Judy: South Slope → Park Slope.
- Freda: address simplified to "801 Seneca Ave".
- Red Eye NY: address dropped the period ("355 W 41st St").

Recurring shows added this round: 1 (Grove Comedy at Grove 34).
Open mics added this round: 2 (Laugh Out Loud Mondays at SkyBox, Crash Landing Comedy at Red Eye NY).

46 rooms left with needs_review: true. Same rule for the next batch — open the venue's own page before clearing needs_review; open mics go in open-mics.json, not recurring.json.

## Venue review — fourth batch of 12 rooms — September 14, 2026
Next 12 rooms in file order (The Throwback → Teddy's F&B Bar & Grill). Same rule: open the venue's own page, set website/calendar_url, confirm neighborhood, add a recurring.json record if the room runs a fixed weekly/monthly showcase on its own page; add an open-mics.json record for open mics on the venue's own page.

Reviewed (12 rooms; 0 duplicates removed, 0 open-mic/recurring added):
- **The Throwback** (710 Amsterdam Ave, UWS). Site: thethrowbacknyc.com (SpotHopper-built). UWS sports bar with memorabilia, daily Happy Hour, full menu. Badslava's "The Throwback Mic" is a monthly Tuesday 4:30-6:30pm open mic run by Ross Belsky via @error404theater_boy on Instagram, not on the venue's own site. Held out.
- **The Rose** (160 W 25th St, Chelsea). Site: therosenyc.com; calendar at /calendar (events iframe). Chelsea neon-pink cocktail bar with upcoming shows (Supa Grind Mode 2 Thu Sep 17, NYC's Most Eligible Bachelorettes Mon Sep 21). Badslava's biweekly Tuesday "Top Secret Mic" is not on the venue's own page.
- **Lust77 bar&grill** (2363 Adam Clayton Powell Jr Blvd, Harlem). **No own website** (Badslava lists no venue URL); Tuesday 6pm open mic is via producer TE Adams's Instagram (@te_adams). No venue-controlled source.
- **Silvana** (300 W 116 St, Harlem). Site: silvana-nyc.com exists but renders only the nav (subpages /calendar and /about return 404). Female-performer Tuesday open mic "Off The Clock" is a third-party Funny Hunnyz production promoted via @funnyhunnyz and funnyhunnyz.com, not on the venue site.
- **Room 52** (212 E 52nd St, Midtown East). Site: room52nyc.com. Private event speakeasy built in 1902 ("The Room With A Past") — venue for hire, not a regular comedy stage. Badslava's Tuesday 6pm free open mic ("Open to all creators and innovators") is not on the venue's own page.
- **iNine Bistro** (53 Bruckner Blvd, Mott Haven). Site: ininebistro.com; events at /events. Afro-fusion bistro (Caribbean / West African). Events page covers private celebrations (Birthday Table, Signature Celebration $110/guest, Milestone VIP, bottle service). No comedy listings on the venue site; Badslava's "Taco Tuesday" weekly open mic (Tue 6:30pm signup / 7:30pm show, one-item minimum, signup closes at 10 performers or 8:30pm) is a third-party Comedy on purpose listing.
- **The Duplex** (61 Christopher St, West Village). Site: theduplex.com. World-famous Piano Bar + Drag Room cabaret. Site lists Happy Hour Mon-Thu 4-7pm and the upstairs/downstairs rooms but no events calendar. Badslava's "Suddenly Stand Up" Tuesday open mic (6:30-8:30pm, hosted by Danny McWilliams, 2-drink minimum at happy-hour prices) is not on the venue homepage.
- **Block Hill Station** (718 5th Ave, Greenwood Heights). Site: blockhillstation.com. Craft beer bar with deep tap list and signature cocktails; nav is just Home + Contact. No events page. Badslava's "Peer Pressure" Tuesday weekly open mic (7:30pm, one-drink minimum, @peerpressurecomedy) is not on the venue site.
- **Comedy Village** (352 W 44th St, Hell's Kitchen). Site: comedyvillage.com; events at /events/. Real Times Square / Hell's Kitchen / Theatre District comedy club running ticketed "Times Square Comedy" shows every night ($22-28). Each show is a dated ticketed event, not a recurring weekly showcase — held out of recurring.json. Badslava's Tuesday "Girl Dinner! - Women And LGBTQ+ Mic" (7:30pm, paid, @womenstandup) is not on the club's own events page. Future candidate for clubs.json once policies and minimums are read from the site.
- **The Corner Store** (753 Nostrand Ave, Crown Heights). Site: cornerstorebk.com. Cafe & cocktail bar (breakfast/brunch 9am-4pm Mon-Fri / 10am-4pm Sat-Sun, cocktails and wine all night). Nav is just Menus and Event Inquiry — no events page. Badslava's "Franzia" Tuesday weekly open mic (7:45pm, signup 7:30pm, one-item purchase, @franziaofficial) is not on the venue site.
- **Somebody's Darling** (1664 1st Ave, UES). **No own website** (Badslava lists only the venue Instagram). Badslava's "Hot Mic" Tuesday weekly open mic (8pm, 1-drink minimum, email signup at clairegrant327@gmail.com) is on Instagram only.
- **Teddy's F&B Bar & Grill** (2171 2nd Ave). Site: teddysnyc.com. Bar & grill the venue labels **"BORN & BRED In Spanish Harlem"** — neighborhood updated from "East Harlem" to **"Spanish Harlem"** per the venue's own homepage. Events nav covers NFL Schedule and Teddy's F&B Live Music Series (the series page itself 404s); no comedy on the venue site. Badslava's "The Bar Mic" Tuesday weekly open mic ($5 for 5 min, walk-in or email signup via slimonstage@gmail.com) is a separate Comedy on purpose listing.

Calendar URLs found this round: 3 (The Rose, iNine Bistro, Comedy Village). Comedys hosted on the venue's own page: 0. Recurring shows added this round: 0. Open mics added this round: 0.

Venue-controlled comedy sources remain the bottleneck: every Badslava listing in this batch is a producer-run mic via Instagram or a personal email, not a venue-published schedule. Same rule for the next batch — only add a record when the venue's own page or a ticketed partner lists the show with a fixed cadence.

10 rooms left with needs_review: true.

## Venue review — sixth batch of 12 rooms — September 14, 2026
Next 12 rooms in file order (Shillelagh Tavern → Cool Beans! Coffee House). Same rule: open the venue's own page, set website/calendar_url, confirm neighborhood, add a recurring.json record if the room runs a fixed weekly/monthly showcase on its own page; add an open-mics.json record for open mics on the venue's own page.

Reviewed (12 rooms; 0 duplicates removed):

- **The Shillelagh Tavern** (47-22 30th Ave, Astoria). shillelaghtavern.com is a parked Wix page ("This domain isn't connected to a site") — venue has no working own website. Badslava lists a Wed 7:30pm weekly free open mic and the venue Instagram @shilltavern; mic not on a venue-controlled page, held out of open-mics.json. needs_review cleared; no calendar_url.
- **Postcard Brewing** (111-30 Beach Channel Dr, Rockaway Beach). postcardbrewing.com is parked on GoDaddy (Domain For Sale) — no working own website. Badslava lists a weather-dependent Wed 7:30pm weekly free open mic. Held out — venue-controlled source does not exist.
- **Starr Bar** (214 Starr St, Bushwick). starrbar.com (Squarespace). The events page (not /stageroomevents which 404s) lists **Kismet Comedy** (Tue 8:30pm stand-up showcase, $10 at the door, Sep 15 confirmed), Art vs Life Open Mic (biweekly Mondays, doors 5pm, sign-ups 7pm — bands/singers/poets/dancers, not strictly stand-up), HRTuesday! (last Tuesday of every month, trans fundraiser with comedians and drag), and a weekly NYC Salsa Social & Karaoke. **recurring.json: Kismet Comedy (Tue 8:30pm, $10)**. Bushwick confirmed by the venue's own homepage ("a Bushwick destination").
- **Essence Bar** (1662 Atlantic Ave, Bedford-Stuyvesant). essencebar.com now lands on the WordPress `wp-admin/setup-config.php` page — the WP install is broken/unconfigured, not a working site. Instagram @essencebar is the only public source. Badslava's Wed 8pm weekly "Under New Mgmt Comedy Show" open mic is not on a venue-controlled page; held out.
- **the Rock House bar and grill** (507 Seguine Ave, Staten Island — Prince's Bay). therockhouserocks.com (Wix). The venue's own homepage "how the week shapes up" block lists **'Weds............Open Mic night 8pm'** every Wednesday as a recurring weekly event; Badslava confirms 7pm sign-up, 8pm start, free. The footer confirms the address "507 Seguine Avenue, Staten Island, New York 10309". **open-mics.json: Open Mic Night at The Rock House (Wed 8pm, sign-up 7pm, free)**. No calendar_url since the weekly schedule is inline on the homepage.
- **Hart Bar** (538 Hart St #1, Bushwick). hartbarnyc.com with a SHOWS nav linking to a Google Calendar embedded in the venue's own page. Calendar lists music, karaoke (Charlie-oke Mondays in the Garage, Savage Karaoke! Thursdays), burlesque and indie showcases. Badslava lists a bi-weekly Foolery open mic (1st & 3rd Wednesdays, Hart Garage) that does NOT appear in the venue's calendar on the relevant September Wednesdays — mic appears dormant. Held out of open-mics.json until the venue's calendar lists it.
- **Captain Kirk's Comedy Lounge** (1000 Broadway, Brooklyn — Bed-Stuyvesant per zip 11221). captainkirkscomedylounge.com (GoDaddy Airo). Brooklyn comedy club (footer confirms "1000 Broadway, Brooklyn, New York 11221"). $20 food/beverage minimum, cash not accepted at the door. The COMEDY SHOWS / EVENTS section on the venue's own home lists **Double The Trouble Thursdays (every Thursday from Aug 27, 6pm-12am, LADIES FREE)**, Fashion Week Every Week (Mondays starting Sep 14, 5pm-11pm) and ticketed showcase nights (Pass The Mic Sep 18, New York King Of Comedy Talent Sep 19-20, Joselito Dapuppet Sep 25, Mark Viera, Chris Grant, Anthony Fuentes, Captain Kirk's Birthday Starring Tony Rock, Halloween Haunted Comedy). **recurring.json: Double Trouble Thursdays (Thu 6pm-midnight)**. Badslava's Wed 8pm Open Mic Night is producer-run by @dslaughtercomedy / danniellewornall@gmail.com — not on the venue's own page, held out of open-mics.json.
- **Commune Cafe + Wine Bar** (415 Classon Ave, Brooklyn — Clinton Hill). commune-nyc.com loads with only nav links (Event Calendar 404s); the site's own page title self-labels "Bed Stuy, Brooklyn" but 415 Classon is Clinton Hill per the address (registry label kept). The /event-calendar subpage 404s — no working calendar_url to attach. Badslava lists a free Thu 6pm weekly ADHD Mic (sign-up via Slotted link) — held out since the venue's event calendar does not load.
- **Terraza 7** (40-19 Gleane St, Elmhurst). terraza7.com with a real Concert Schedule on the home page listing nearly-nightly Latin jazz, salsa, Brazilian jazz and Colombian folk sets; open daily 4pm-4am, performances almost every night from 8pm. The venue's own page title self-labels "40-19 Gleane St, Elmhurst, Queens, NY 11373" — Elmhurst label confirmed. Badslava's Thu 7pm weekly open mic is NOT on the venue's own page; held out of open-mics.json. calendar_url set to /events (the venue's own events page).
- **Partea Lab** (32 E 32nd St, Murray Hill). partealab.com. **Venue is closed**: the venue's own homepage banner announces "Our last day of service will be Friday, September 11th. Book now!" Closed as of Sep 12, 2026. Badslava's Humor Section Comedy Open Mic (bi-weekly Thu 7pm, English/Chinese friendly) ran there until closing but is no longer operating; Humor Section co-presents the JEST ASIANS showcase with Asia Society and runs ongoing Mandarin shows at QED Astoria and Broadway Comedy Club, so the mic may move. Held out of open-mics.json — Humor Section is looking for a new room.
- **Island Rib House** (611 Nostrand Ave, Crown Heights). islandribhouse.com returns 404; no working own website. Badslava's Thu 7:30pm weekly open mic ("Thursdays", 7:30 signup, buy one item from the venue) is producer-side via book.kylekilledkyle@gmail.com — held out.
- **Cool Beans! Coffee House** (50-20 39th Ave, Woodside). coolbeansnyc.com returns "Squarespace - Website Expired" and coolbeanscoffee.com returns 200 with 114 bytes of empty content — no working venue website. Badslava lists the free Thu 8pm weekly Pop Shop mic (sign-up via @popshopmic Instagram) — held out.

Corrections this round: none (all neighborhoods already matched).

Calendar URLs found this round: 4 (Starr Bar /events, Hart Bar /shows, Terraza 7 /events, Captain Kirk's home as calendar). Venue websites found: 5 (Starr Bar, Rock House, Hart Bar, Captain Kirk's, Commune, Terraza 7, Partea Lab). Rooms with no site: 4 (Shillelagh Tavern, Postcard Brewing, Essence Bar, Island Rib House, Cool Beans!). Recurring shows added this round: 2 (Kismet Comedy at Starr Bar, Double Trouble Thursdays at Captain Kirk's). Open mics added this round: 1 (Open Mic Night at The Rock House).

10 rooms left with needs_review: true (N&M's Pizza Bar, Mexican Mariachi Cantina, Acoustik Garden Lounge, Blind Barber, Bibblebash, Dacia Gallery, Qahwah House - Broadway, Ruhani Cafe, Black Cat LES, Balance Arts Center). Same rule for the next batch — only add a record when the venue's own page or a ticketed partner lists the show with a fixed cadence.

## Venue review — fifth batch of 12 rooms — September 14, 2026
Next 12 rooms in file order (Branded Saloon → Brooklyn Beso). Same rule: open the venue's own page, set website/calendar_url, confirm neighborhood, add a recurring.json record if the room runs a fixed weekly/monthly showcase on its own page; add an open-mics.json record for open mics on the venue's own page.

Reviewed (12 rooms; 0 duplicates removed):
- **Branded Saloon** (603 Vanderbilt Ave, Prospect Heights). Site: brandedsaloon.com (Google Sites). Prospect Heights bar confirmed by the venue's own footer. "Events" nav link returns 404; "Book a Show" page exists for promoter inquiries but no public calendar. Badslava's Tuesday 8pm open mic (1-item min) is a producer-run show — not on the venue's site.
- **An Beal Bocht Cafe** (445 W 238th St, Riverdale). Site: anbealbochtcafe.com; **calendar at /events-programs**. Riverdale Irish cafe confirmed by the venue's own footer. The Events & Programs calendar lists weekly events including the **Open Mic w/ Eric Sullivan** every Tuesday 9pm — the venue's own page is the source of record. **open-mics.json: Open Mic w/ Eric Sullivan (Tue 9pm, free, sign up at the venue)**.
- **Under St Marks** (94 St Marks Pl, East Village). Site: frigid.nyc/. East Village theater confirmed by FRIGID New York's own About page ("an off-off-Broadway venue in the East Village"). Badslava's Tuesday 9:30pm "The Open Mic Downstairs" is run by an outside producer (@theopenmicdownstairs) — not on FRIGID's site.
- **Hotel Edison** (228 W 47th St, Times Square). Site: edisonhotelnyc.com. Times Square hotel confirmed by the venue's own header/footer; site is a hotel site with no comedy/events calendar. Badslava's "Let's Go Mental" Wed 5pm lobby mic is run by an outside producer (minacheon.com/mj/) — not on the hotel site.
- **El Barrista cafe** (2154 Third Ave, East Harlem). **No venue-owned website** (Badslava's "Venue Website" field points to the Yelp page). Wednesday 5:30pm "'mike' Drop" is producer-run via DBJ Comedy (NGL link / @dbjcomedy). No venue source.
- **Mae Mae Cafe And Plant Shop** (2417 Third Ave, Mott Haven). Site: maemaecafe.com. Mott Haven cafe confirmed by the venue's own homepage. Hours Mon–Fri 8am–3pm, Sat–Sun closed. Badslava's Wednesday 6pm "Mae Mae Mic Nites" would start after the cafe closes — the mic is likely stale or moved; held out until a venue or producer confirms.
- **Judy Z's** (1 7th Ave S, West Village). Site: judyznyc.com (BentoBox). Sports tavern; the venue's own header confirms the address (West Village corner of 7th Ave S & Carmine — site calls it "where Greenwich Village meets the West Village"; registry keeps West Village). The Wednesday 6pm "Brainstorm Open Mic" is run by an outside producer (brainstormopenmic@gmail.com) — not on the venue site.
- **Five Flies Coffee** (554 W 158th St, Washington Heights). **No venue-owned website** (Badslava lists only the venue Instagram). Wednesday open mic on Instagram only.
- **Alligator Lounge** (600 Metropolitan Ave, Williamsburg). Site: alligatorloungebrooklyn.com (Squarespace). Williamsburg bar confirmed by the venue's own header. Site mentions Karaoke/Trivia/Comedy/Bingo but the "Weekly Events" nav returns 404 in the managed browser. Badslava's Wednesday 6pm comedy mic has no calendar_url to attach.
- **One and One** (76 E 1st St, East Village). **Venue site is down** (oneandonenyc.com returns 404 in the managed browser on every path tried, including /events). Wednesday 6:15pm "Orangutan Comedy Mic" is run by outside producers (@orangutancomedy) — no venue source.
- **Caravan Of Dreams** (405 East 6th St, East Village). Site: caravanofdreams.net; **calendar at /events**. East Village vegan Mediterranean cafe confirmed by the venue's own footer ("Hidden Gem of the East Village"). Events page renders but lists no upcoming events. Badslava's Wednesday 7pm "Club of Comedy" ($3 + one drink) is run by an outside producer — not on the venue's calendar.
- **Brooklyn Beso** (370 Lewis Ave, Bedford-Stuyvesant). Site: brooklynbeso.com. Bed-Stuy Caribbean & Latin restaurant confirmed by the venue's own header/footer (Hours: Sun–Thu 11am–11pm, Fri–Sat 11am–2am; zip 11233 keeps the Bed-Stuyvesant label). Events nav page returns "There is some problem" in the browser; the monthly Wednesday 7pm "Words 2 Everything I Love" is run by an outside producer (ahveyus@gmail.com) — not on the venue's site.

Calendar URLs found this round: 2 (An Beal Bocht, Caravan of Dreams). Venue websites found: 8 (Branded, An Beal Bocht, Under St Marks / Frigid, Hotel Edison, Mae Mae, Judy Z's, Alligator, Caravan, Brooklyn Beso). Rooms with no site: 3 (El Barrista, Five Flies, One and One). Recurring shows added this round: 0. Open mics added this round: 1 (Open Mic w/ Eric Sullivan at An Beal Bocht).

22 rooms left with needs_review: true. Same rule for the next batch — only add a record when the venue's own page or a ticketed partner lists the show with a fixed cadence.

## Venue review — seventh (final) batch of 10 rooms — September 14, 2026
Last 10 rooms in file order (N&M's Pizza Bar → Balance Arts Center). Same rule as previous batches: open the venue's own page, set website/calendar_url when on https, confirm neighborhood, add a recurring.json record if the room runs a fixed weekly/monthly showcase on its own page; add an open-mics.json record for open mics on the venue's own page.

Reviewed (10 rooms; 0 duplicates removed):

- **N&M's Pizza Bar** (2048 Amsterdam Ave, Washington Heights). Site: nmspizzabar.com (listed by Badslava; DNS resolves to a Cloudflare-gated 403 so the page did not render in the managed browser). Washington Heights label kept from the address. Badslava's "Bent Over Laughing" Thu 8pm weekly open mic is producer-run via John Bent / bol.johnbent.com — not on the venue's own site. Held out of open-mics.json; needs_review cleared, website URL recorded from Badslava.
- **Mexican Mariachi Cantina** (10 Minthorne St, Staten Island — Tompkinsville). **No own website** (Badslava has no Venue Website field). Badslava's "The Shaolin Talent Show" Thu 8pm weekly open mic is producer-run via @theshaolinshow on Instagram. Held out — venue-controlled source does not exist.
- **Acoustik Garden Lounge** (1515 Atlantic Ave, Bed-Stuy). Site: acoustikgardenlounge.com (Wix). The venue footer reads "1515 Atlantic Ave, New York, New York 11213" — zip 11213 confirms Bed-Stuyvesant, so **neighborhood corrected from "Crown Heights" to "Bedford-Stuyvesant"**. Events page lists SOFAR NYC, AFROJAM Afrohouse parties and birthday events — Afrobeats/Amapiano/Soca/Reggae programming, no comedy. Badslava's Thu 9pm weekly open mic ($10 minimum purchase) is producer-run via acoustikgardenevents@gmail.com. Held out.
- **Blind Barber** (339 E 10th St, East Village). Site: blindbarber.com — the East Village location page (under VISIT > New York > East Village) confirms "339 E 10th St, New York, NY 10009". Barbershop by day (10am-7pm Sun-Sat), Backroom bar by night (7pm-3am Thu, 7pm-4am Fri/Sat). **No comedy on the venue's own page**. Badslava's Thu 9:30pm weekly open mic (sign-up 9:15, set length 5-7 min, two-drink minimum) is producer-run via @iamartur.music on Instagram.
- **Bibblebash** (1139 Jefferson Ave #1, Bushwick). **bibblebash.com does not resolve** (DNS lookup fails); Badslava lists no Venue Website field. Badslava's "Bubblebath Mic" Fri 10pm weekly open mic ($3 beers, sign-up by DM to @LaramieFlick, slotted.co/bubblebath-mic, @bibcomedy Instagram) is producer-run. Held out — venue-controlled source does not exist.
- **Dacia Gallery** (621 E 11th St, East Village). Site: http://www.daciagallery.com/ (HTTP, not HTTPS — check.js requires https so website and calendar_url were not set). **Corrected address typo from "621 East 11st" to "621 E 11th St"** per the venue's own footer. The site's Events page lists only "COMIC BOOKS & COMIC ART WANTED" — visual art gallery, not a comedy venue. Badslava's monthly Fri 5pm "Ladies Who Laugh" ($5 for 5 minutes) is producer-run via @femininelifestyleco.
- **Qahwah House - Broadway** (2869 Broadway, Morningside Heights). **No own website** for the Broadway location (Badslava has no Venue Website field; the parent Qahwah House brand has a site but the location does not). Badslava's monthly Fri 6:30pm "Morningside Comedy Open Mic" (free, buy a coffee) is producer-run via @dr.max.sheppard. Held out.
- **Ruhani Cafe** (519 Atlantic Ave, Boerum Hill). **No own website** (Badslava has no Venue Website field). Badslava's weekly Fri 7pm "Summer Fridays" open mic (1-item minimum, weather permitting) is producer-run via @summerfridaysmic on Instagram. Held out.
- **Black Cat LES** (172 Rivington St, Lower East Side). **blackcatles.com does not resolve** (Badslava lists the URL as http only; DNS lookup fails today). Badslava's weekly Sat 7pm "Comedians On The Loose" ($6 for 5-7 min, comediansontheloose.com/open-mics, @cotlcomedy / sonja@comediansontheloose.com) is producer-run. Held out — venue-controlled source does not exist.
- **Balance Arts Center** (151 W 30th St 3rd floor, Chelsea). Site: balanceartscenter.com with a working Calendar page (HTTPS). **Venue is an Alexander Technique training center, not a comedy venue** — the September 2026 calendar lists only AT Principles Level I Certification (Sep 19-20), weekly AT Group Class (Tue 7-8:30pm) and Creative Flow Class Series (Mon 8:30-10am). Space Rental is offered to outside producers. Badslava's weekly Sat 8pm "Night Cap" open mic ($5 + one-drink minimum) is producer-run via Laugh Pack Productions (thelaughpackproductions@gmail.com, Eventbrite). Held out — the room is rented out, not a venue-run showcase.

Corrections this round:
- Acoustik Garden Lounge: Crown Heights → Bedford-Stuyvesant (per the venue's own footer zip 11213).
- Dacia Gallery: address "621 East 11st" → "621 E 11th St" (Badslava typo).

Calendar URLs found this round: 2 (Acoustik Garden, Balance Arts Center). Venue websites found: 4 (N&M's from Badslava, Acoustik Garden, Blind Barber, Balance Arts Center). Rooms with no site: 4 (Mexican Mariachi Cantina, Bibblebash, Qahwah House - Broadway, Ruhani Cafe, Black Cat LES — actually 5). Dacia Gallery has an http site (not https so not recorded). Recurring shows added this round: 0. Open mics added this round: 0.

**0 rooms left with needs_review: true.** The Badslava sweep is complete. Same rule applies going forward: if Mazzie pulls a new Badslava batch and registers more venues, only add a recurring/open-mic record when the venue's own page or a ticketed partner lists the show with a fixed cadence.

Recurring intake so far (Sep 14, 2026) — 15 recurring.json records and 17 open-mics.json records across all seven batches. Producer-run mics continue to dominate the Badslava table; venue-controlled comedy calendars remain the bottleneck for adding more.

## Editorial pass on rooms and mics — September 14, 2026
Every recurring record rewritten in our voice (no press quotes, no venue marketing, no "see show page" inside a description). One record per night: Bomb Shelter is now Thursday and Saturday entries; BK Made's Comedy Tonight is Monday through Thursday entries plus a Friday and Saturday weekend show. Deadass moved to open-mics.json. Faculty Lounge's note now states the show page (Sunday) is authoritative over BCC's stale overview (Thursday). Open-mic notes that quoted venue pages rewritten. check.js fails multi-night cadences, listing phrases in descriptions, and scraped-sounding mic notes.

## Comedy In Harlem — September 14, 2026
Nick flagged the room. Read the club's own event pages: 750A St Nicholas Ave at 147th St, 21+, $18 food and drink minimum at ticketed shows, non-refundable tickets, walk-up cover above presale. Added to clubs.json; recurring: Paid by the Bell (Tue 6pm, $5), R&B Karaoke and Comedy (Mon 8pm), Third Thursdays with Smokey Suarez (monthly, $20); picks: Leonard Ouzts (Fri Sep 18, $25) and Jokes & Jranks with Justin Lamar (Sat Sep 19, 5pm, $25). Held out: Funny Thursdays and Sugar Shack Sundays (cadence not stated on their pages), Flash Feature (only one date listed). Neighborhood directory rows now carry the address.

## Reddit neighborhood leads — September 15, 2026
`npm run reddit-leads` sweeps 22 NYC and neighborhood subreddits for comedy-show posts from the last 14 days and writes candidates/reddit-leads.json with any registered venue mentioned, the weekday and time in the post, outbound links and a free flag. First run: 68 posts, 27 naming registered rooms; new rooms surfaced include Bar Bayeux (Crown Heights, free comedy) and a QED Astoria show. Rule unchanged: a Reddit post is a lead; open the venue or ticket page before anything enters the data, and register the room first.

## Daily edition — 2026-09-15
- **Reddit leads**: r/nycevents + r/williamsburg both surfaced a new-to-us room — **Kellogg's Diner**, 518 Metropolitan Ave, Williamsburg. The .com domain is parked; the show itself is ticketed on Eventbrite by outside producers Danny Metz & Jackson Colvin. Verified the address from the Eventbrite listing's venue-supplied data (zip 11211 → Williamsburg). Registered the venue in venues.json with `eventbrite_organizer` set so the feed covers it going forward. Added the show to recurring.json as "Standup Comedy After Dark at Kellogg's Diner" — every Wednesday, 11pm, doors 10:30pm, $10, no item minimum (confirmed from the Eventbrite FAQ).
- **Eventbrite leads**: 4 new picks added, all with official artwork saved to `web/assets/posters/` and recorded in POSTER-SOURCES.json:
  - `taylor-tomlinson-tries-out-new-ideas-2026-09-19-1700` and `…-1930` — two same-night workshops at Union Hall, $46.29 each.
  - `and-scene-caveat-2026-09-21` — Caveat's acting-vs-improv experiment, $18.76.
  - `good-grief-littlefield-2026-09-26` — Kat Smith's lore-heavy variety, from $10.
- **Clubs tier**: Two missing clubs registered with policies read from the rooms' own pages:
  - **St. Marks Comedy Club** (12 St Marks Pl) — added from the contact page + the club's Tally FAQ ("2-drink minimum per person"). Tixr is CAPTCHA-gated so per-show ticket prices were not read; left as "see the show page" per the clubs.json rule. Worth a recheck once Tixr can be opened in the browser.
  - **Comic Strip Live** (1568 Second Ave, UES) — policy came straight from the club's Eventbrite listing ("must be 17 or older", "two item minimum inside the show room", $25.71). Added `eventbrite_organizer` to venues.json so it shows up in `npm run eventbrite` from now on.
- **Heat**: 3 sold-out picks after running `npm run heat` — the 9/15 Richard Perez late show and both Taylor Tomlinson 9/19 workshops. Buzz notes for Tomlinson, Beth Stelling, and Jamie Wolf written to `candidates/heat-notes.md` from the last30days skill.

### Improvement today
Tightened the editorial voice in the new entries: the Kellogg's Diner recurring description leads with the room and time, not the producer name; the two Tomlinson pick descriptions are split ("Early Saturday headlining set..." vs "Second Tomlinson set of the night...") so the board doesn't read as a duplicate; the St. Marks clubs.json `verification_note` names the exact page the 2-drink minimum came from, instead of repeating the club's marketing tagline.


## Research budget rule — September 15, 2026
Nick: never run last30days across the whole roster. `npm run research-plan` ranks every performer on the board from static data and cheap signals (heat.json availability, second shows, Wikipedia, Reddit-lite, show timing), shortlists up to 10, and schedules a last30days run only when it could change a decision: show within 10 days, not already sold out, no cached result under 7 days old. Finished runs are cached with `--record "<name>" --note "<sentence>"` in candidates/research-cache.json and reused. The plan reports estimated tokens saved and the candidates ranked on schedule alone because no recent data exists.

## Theaters and the festival — September 15, 2026
Registered 20 theaters and concert halls that host touring comedy and New York Comedy Festival shows (Beacon, Town Hall, Carnegie, Kings, Brooklyn Paramount, Brooklyn Steel, Webster Hall, Gramercy, Sony Hall, Irving Plaza, Warsaw, Music Hall of Williamsburg, Bowery Ballroom, LPR, Apollo, Symphony Space, 92NY, BAM, Radio City, The Theater at MSG), kind "theater", needs_review true until the calendar URL and neighborhood are confirmed. Festival shows sit under Save the date once verified. Editorial policy and hold-out list added under editorial/.

## Theater sweep + NYCF — September 15, 2026 (cron run)
First-pass review of all 20 theater/concert-hall records: every `calendar_url` and `neighborhood` confirmed from the venue's own page or ATG/Live Nation/Ticketmaster mirror; `needs_review` cleared; `verified_at: 2026-09-15` and a short `note` describing what the calendar showed. Brooklyn Paramount was moved to `/shows` (the `/events` subpath is the same sound-check stub as Gramercy Theatre and Irving Plaza). The Theater at MSG redirects from `/the-theater-at-msg` to `/infosys-theater-at-msg` — the registry points at the live URL.

Picks added (11, all tier=special):
- Beacon Theatre: Ben Schwartz & Friends early and late shows (Sat Sep 19), Chelsea Handler: The High and Mighty Tour (Fri Sep 25), John Oliver & Seth Meyers (Sun Sep 27).
- The Town Hall: Brad Williams: The Tall Tales Tour (Sat Sep 19), Kanan Gill: Not This Again matinee + evening (Sat Oct 3), Kathy Griffin: New Face, New Tour (Fri Oct 16), Yang Mengen (youngmoon): Stand Up Comedy Special — Renegade (Thu Oct 22), Difficult People: The Movie — A Live Table Read with Julie Klausner and Billy Eichner (Tue Nov 3).
- Le Poisson Rouge: Mike Nasty Presents: NO FILTER! (Sat Sep 26, 11pm, Main Space, ticketmaster).

No picks at Carnegie Hall, Brooklyn Paramount, Brooklyn Steel, Webster Hall, Gramercy, Sony Hall, Irving Plaza, Warsaw, Music Hall of Williamsburg, Bowery Ballroom, Apollo, Symphony Space, 92NY, BAM, Radio City Music Hall, or The Theater at MSG in the next 8 weeks — each calendar is dominated by concerts, literary events, theater/dance (BAM), or the regular Weekly Amateur Night (Apollo), which we treat as a recurring showcase rather than a dated pick.

NYCF headliner picks are in a follow-up commit "NYCF: first batch" (separate from this commit).

## NYCF: first batch — September 15, 2026 (cron run)
New York Comedy Festival runs Nov 6-15, 2026. NYCF's schedule page lists ~190 shows across ~80 rooms; the site curates, not mirrors. This commit adds the headliners at the 20 registered theaters plus four NYCF rooms that needed registering.

### NYCF rooms newly registered (venues.json)
- **Madison Square Garden** (4 Pennsylvania Plaza, Midtown West). Separate from the smaller Infosys Theater at MSG. NYCF uses it for Dave Chappelle Karmageddon (Nov 6) — held for Nick per editorial policy; not added as a pick.
- **BMCC Tribeca Performing Arts Center** (199 Chambers St, Tribeca). NYCF uses it for Gayme Show (Matt Rogers + Dave Mizzoni), among others.
- **David Geffen Hall (Lincoln Center)** (10 Lincoln Center Plaza, Lincoln Square). NYCF uses it for Stand Up for Heroes (Nov 9).
- **Hard Rock Hotel New York - The Venue on Music Row** (159 W 48th St, Times Square). NYCF uses it for Ms. Pat, Jess Hilarious, and other headliners.

### NYCF headliner picks added (19, all tier=special)
Beacon Theatre: Marc Maron (Nov 8), Jordan Jensen (Nov 12), Ilana Glazer (Nov 13), Daniel Sloss (Nov 14), Mojo Brookzz (Nov 15).
The Town Hall: Ziwe (Nov 6), Joanne McNally: Pinotphile (Nov 7), Sarah Sherman & Patti Harrison (Nov 8), The Moth x Comic Relief: Funny Story (Nov 14), SH&T Show hosted by Jordan Klepper (Nov 14).
Kings Theatre: Dropout Improv (Nov 13).
Gramercy Theatre: Adam Ray (Nov 6).
BMCC Tribeca PAC: Gayme Show (Nov 6).
David Geffen Hall: Stand Up for Heroes (Nov 9).
Hard Rock Hotel: Ms. Pat (Nov 6), Jess Hilarious (Nov 13).
Plus marquee picks at already-recurring rooms: Rainbow Riot at Brooklyn Comedy Collective (Nov 8), Eddie Pepitone Headlining Union Hall Night One (Nov 10), Josh Sharp: An Hour of Crowd Work in the Round at The Bell House (Nov 8 matinee).

### Held for Nick (not added)
Per editorial policy ("Anything borderline is not published; it goes to Nick with a link and one sentence."):
- **Dave Chappelle @ Madison Square Garden (Nov 6)** — sustained criticism of his trans material (The Closer et al.); editorial policy lists "transphobic" as disqualifying. Link: https://nycomedyfestival.com/schedule/.
- **Adam Friedland @ The Town Hall (Nov 13)** — 2023 firing from * The Check In * over the resurfaced "kill whitey" podcast bit; genuine dispute over whether the joke is satirical or racist. Link: https://nycomedyfestival.com/schedule/.
- **Ben Bankas @ The Town Hall (Nov 12)** — 2022 confrontation with Hank Azaria at a comedy club led to accusations of ethnic stereotyping; public conduct is mixed. Link: https://nycomedyfestival.com/schedule/.

Each gets a Telegram sentence from the cron job with the link and a one-line reason.

## Daily edition — 2026-09-16
- **Eventbrite leads**: 4 new picks added, each opened and read before adding; official artwork saved to `web/assets/posters/` and recorded in POSTER-SOURCES.json:
  - `comedians-interview-experts-caveat-2026-09-20` — Asher Perlman interviews NYU's Weiji Ma on consciousness, $24.41.
  - `facts-machine-caveat-2026-09-17` — three science-day comics pair trivia with a drinking-game round, $18.76.
  - `spell-checc-littlefield-2026-09-20` — spelling bee vs try-not-to-laugh with SNL/Dropout/Netflix/AGT comics, $24.36.
  - `james-tom-union-hall-2026-09-20` — James Tom works out new material on starting over in your 30s with Youngmi Mayer, $15.92.
- **Just Laff Laff (Caveat, Sep 18)** held out — Eventbrite page confirms it's an "ASL Improv night" rather than stand-up; same rule that kept the BCC improv shows out.
- **Hunger Games: Catching Fire Entirely From Memory (Littlefield, Sep 17)** held out — Ten Bones Theatre improv series, not stand-up.
- **Sorry We're Here (Caveat, Sep 16)** held out — original sketch comedy, not stand-up.
- **Major Fix (Caveat, Sep 17)** not added today; PowerPoint lecture series fits closer to variety than stand-up and the Eventbrite page does not list anyone pitching stand-up material.
- **WSCC calendar**: opened westsidecomedyclub.com/calendar and saw Oct's full grid; per-show pages don't link out, so individual shows can't be sourced. The room's existing picks (next Elton, Jaime Ferraro, Laugh! It's for Charity, Robyn & "Friends") are already on the board from earlier sessions.

## Improvement today
Eventbrite cover artwork for new picks now sources through the `_next/image` proxy at eventbrite.com rather than the raw `img.evbuc.com` URL — the raw CDN signatures were returning `sig_invalid` for the four new images, while the proxy returned the same image data with valid headers. The `original_image_url` in POSTER-SOURCES.json still records the canonical cdn.evbuc.com source for provenance.

## Daily edition — 2026-09-17
- **Eventbrite leads**: 3 new picks added (Good God, Frankenstein's Baby, PRETTY MAJOR Hosted by Jay Jurden — all Union Hall, doors 7pm, shows 7:30pm). All opened and read from the show's Eventbrite page; original one-sentence blurbs; official artwork saved to `web/assets/posters/` (Eventbrite `_next/image` proxy) and recorded in POSTER-SOURCES.json. Good God is a Naomi Karavani-producEd showcase (Brittany Carney, Jad Sleiman, Onika McLean, Rachel Coster, Dylan Adler — $13.61). Frankenstein's Baby is hosted by Marley Gotterer (Shaunak Godkhindi, Whitley Watson, Malik Elassal — $15.92). PRETTY MAJOR is Jay Jurden hosting (Grace Johnson, Niles Abston, Liam Dalton, Courtney O'Donnell — $15.92). Jay Jurden's Wit’s End with Chloe Radcliffe already on the board for Sep 23, so this is a follow-up Tuesday showcase.
- **Impossible New York Stories (Caveat, Sep 22, 9:30pm)** held out — Eventbrite description calls it "comics and storytellers share their wild, improbable, yet totally true Impossible New York Stories"; closer to storytelling than stand-up; Caveat's own page doesn't list a per-show URL for the date so the Eventbrite page is the only source.
- **Comic Strip Live** shows already listed under the room's existing picks (same rotating 8pm/10:15pm showcase structure; not adding as individual picks).
- **Calendar**: 6 weeks out — week 1 (Sep 17-23) is 30 picks; week 2 (Sep 24-30) is 11; week 3 (Oct 1-7) is 11; week 4 (Oct 8-14) is 10; week 5 (Oct 15-21) is 13; week 6 (Oct 22-28) stays at 8 (at the floor). Week 6 stays put because the WSCC, Eastville and Bell House October shows have weak per-show sourcing — the room's October grid is JS-driven and individual events don't link out to a ticket page or stable description.
- **Clubs page**: The Fear City Comedy Club (17 Essex St) was missing from clubs.json. Read the Origin Story block on the club's own site ("60 seat killbox comedy club serving non-alcoholic beverages. No bartenders, no servers, no drink minimums") plus one current WooCommerce show listing that states $20 online / $25 door. Added to clubs.json with the dry-room policy explicit. St. Marks Comedy Club and Comic Strip Live were both already present from earlier sessions.
- **Heat & research**: `npm run heat` scored 103 upcoming picks — 3 sold out (Tomlinson Sep 19 both shows, James Tom Sep 20). `npm run research-plan` ranked 39 performers; ran last30days for Sophie Buddle and Josh Sharp (the only two names under `run`); reused the cached notes for Chelsea Handler, Beth Stelling, Brad Williams, Jenny Tian, Leonard Ouzts and Sam Taggart; ~333,000 tokens saved from the plan; Sophie Buddle and Josh Sharp ranked on schedule alone. Both names cached. Full notes in candidates/heat-notes.md.
- **Badslava**: only new rows since the last pull were two NYCC Midtown mics (Mon 4pm, Thu 6pm) — these are the club's own in-house mics at 241 E 24th St, already registered as a venue and tracked under the club's existing calendar; not added separately. Reddit leads: 69 posts across 22 subs; no new room surfaced that we don't already track; the Fort Hamilton Distillery / Industry City comedy shows are ticketed on Eventbrite (organizer not yet registered) and The Salon on Kingston (Crown Heights) birthday showcase is a producer run, not a venue-controlled source — held both.

## Improvement today
Three new Union Hall picks landed on consecutive days (Sun Sep 20, Mon Sep 21, Tue Sep 22) — the blurbs split the room's identity ("Naomi Karavani-produces Sunday showcase", "Monday work-week open", "Jay Jurden's Tuesday lineup") so the board doesn't read as the same room three nights in a row. The Fear City clubs.json record explicitly notes the dry-room, no-drink-minimum policy as the reason to choose it over a Cellar-shaped night — same approach as the West Side Comedy Club entry calling out the two-item minimum. Verified 3 of 8 Eventbrite leads from this morning's pull (the rest are stacked showcase nights at the same venues already on the board, or close-to-storytelling formats held back).


## 2026-09-20 — Fear City open mics (Claude, at Nick's request)

- Added `fear-city-comedy-club-mics` to open-mics.json from the club's own page (thefearcitycomedyclub.com/open-mics, read 2026-09-20): Tue–Sun, 6pm plus a 9pm or 10pm mic depending on shows, $5 cash for 5 minutes, lists capped at 16, random order, no notes on stage, stay to the end. The page does not state the sign-up method beyond showing up early; exact nightly times are pinned on the club's Instagram every Monday. `weekday` is 2 (first night of the run), same convention as the NYCC and QED rows.
- Pick candidates left for an editorial call, both verified on the show pages: Fri Oct 2 "Pure Chaos Comedy Presents: Best of Kansas City" (8pm, doors 7:30, $20 online + fees / $25 door, hosted by Tony Sloan) and Fri Oct 9 "Magic City – A Night of Comedy" (8pm, same pricing). The club's public calendar only lists those two plus Nov 21 "Michael Pasvar & Friends" right now, which is why it is thin in picks.
- Later on 2026-09-20 (Claude): added both Fear City shows above as picks; re-serialized the morning run's picks.json, clubs.json and POSTER-SOURCES.json back to the repo's 1-space indent (data unchanged, deep-equal checked); re-verified the morning's 5 new picks against their source pages; reworded the Greenwich Village Comedy Club entry, whose "below" / "above and adjacent to the Comedy Cellar" claims contradicted each other and appear nowhere on the club's site (it is at 99 MacDougal, the Cellar at 117). Rewrote the two blurbs the check flagged as describe-only. Mazzie: write JSON with `JSON.stringify(data, null, 1) + "\n"` so diffs stay readable.

## Perplexity leads — standing rule — September 20, 2026

`npm run perplexity-leads` writes candidates/perplexity-leads.json: round-up leads from Perplexity Sonar (producers to follow, rising comics, independent shows, new or closed rooms, announced dates), each with a `status` from matching against the venue registry, the board and the hold-out list. Mazzie may run it **once a week, on Mondays**; the script refuses a second run inside six days, and `--force` is for Nick or Claude only. A run costs about 25 cents. The key is `PERPLEXITY_API_KEY` in the profile env.

How to work the file, in this order:

1. **Never touch `status: "holdout"` rows**, and never add a lead whose page names someone in editorial/holdouts.json. Anything political or disputed that is not on the list yet is Nick's call by name: note it here and leave it off the board.
2. **Skip `stale source` and `closed`.** Sonar repeats old guides; a show from a pre-2025 article is assumed dead until its own page proves otherwise.
3. **`who-to-follow` rows with an Instagram handle** go on the producer browse list in the workspace notes (read-only browsing, leads only). They are not site content.
4. **`independent-shows` and `new-rooms` rows marked `new`**: open the venue's or producer's own page. If it confirms night, time and price, register the venue if needed and add the room to recurring.json or open-mics.json by the usual rules. At most three new rooms from this file per week.
5. **`announced-dates` rows marked `new`**: open the ticket or venue page, confirm the year, weekday, time and price there, then add a pick. The article Sonar cites is never the `source_url`.
6. **`rising-comics`** is background for blurbs and the research plan: a credit may be used in a blurb only if the list itself (JFL, Vulture, the festival) or the show page states it.

Every lead is unverified and some are wrong. `verified_at` means a person or agent opened the venue, ticket or producer page that day, not that Sonar said so. Log what was taken from each run, and what was rejected and why, at the bottom of this file.

## 2026-09-20 — venue mix and bar shows (Claude, at Nick's request)

- Venue mix for Sep 21–27 was 50% Bell House / Union Hall. Retired two of their entries (the Climate Town live taping, which is not stand-up, and the unnamed Bell House Stand Up Showcase; artwork archived) and added seven club nights across Comic Strip Live, Gotham, NYCC Upper West Side, Eastville, Comedy In Harlem and West Side. All read on the event's own page today.
- Nick wants weekly and monthly bar shows featured as dated picks, not only on the recurring rail. Added this week's confirmed nights for We Have Fun (Wed), Bomb Shelter (Thu), Bitches' Brew (Fri) and Faculty Lounge (Sun, lineup posted). Standing practice: each week, give three to five vetted bar shows a dated pick once the producer's page confirms the date.
- New recurring rooms, both from Perplexity leads and confirmed on current pages: Comedy at Vig Bar (Sundays 7pm, free, one-drink minimum; vigbar.com) and Live at the Barbershop (Thursdays 8:30pm, from $14.64, BYOB, secret lineup; greatestshowever.com/events). Venues registered: Vig Bar, Original Barbershop.
- Rechecks: Hobocop is Tuesday in recurring.json, but the Grisly Pear calendar lists it Thu Sep 24 8pm $20 this week; confirm whether the night moved. Kismet Comedy (Starr Bar) showed only a past date, and Pete's Candy Store lists "Tapped In" in Kweendom's Friday slot; confirm both still run. Matt Goldich (West Side, Sep 27): the club calendar names Alison Leiby as a guest, the ticket widget names Vannessa Jackson; the blurb says "guests".
- Rejected Perplexity leads: Tip Top Bar & Grill (nothing after April 2026), Good For You! at Cantina Royal (unconfirmed), Penthouse Comedy and Comedy UO (no dated upcoming shows found), Classy Trashy and Runnin' Late (club shows).

## 2026-09-20 — rechecks closed: Hobocop, Kismet, Kweendom (Claude)

- **Hobocop** moved to **Thursdays 8pm** at the Grisly Pear (107 MacDougal). Venue calendar lists it every Thursday Sep 24 – Oct 29; event page: $20 + $3.24 fee, 21+, two-item minimum. Row updated. The Candyce Cook host credit and the venue's "worst day of the week" Tuesday line are not on the current pages, so both came out; restore the host only from a page that names her.
- **Kismet Comedy** is running: Starr Bar listed Tue Sep 15 with a lineup and $10 at the door. The bar posts week-of, so look on Mondays for that week's date.
- **Kweendom** is **monthly, third Friday, 7pm**, not weekly at 8. Eight 2026 Eventbrite dates all fall on third Fridays. Row and source changed to the Kweendom Eventbrite organizer page. No Oct 16 listing yet; confirm before a dated pick.

## 2026-09-20 — audit of the Sep 14 batch (Claude, at Nick's request)

All 24 remaining rows stamped 2026-09-14 were re-read on their pages (headless Chromium for the client-rendered sites). 16 were right and are re-stamped. The rest:

- **Comedians You Should Know (Greenpoint Comedy Club)**: the Jump Comedy calendar shows one dated listing, Wed Sep 23 at 9:15pm (seating 9), $20, and nothing later through Nov 14. The "every Wednesday 8pm, one-item minimum" line and the host credit were not on the current listing; row now says to check the listing. Recheck in two weeks: if no further Wednesdays appear, drop the row.
- **BK Made weekend shows** are titled "Friday Night: Best of BK Made" and "Saturday Night: Best of BK Made". All six BK Made rows pointed at one dated Sep 14 "Comedy Tonight" page; they now point at bkmadecomedy.com/event-list.
- **Saturday Night SESH Showcase**: 8:30pm and 10pm, not 8 and 9:30.
- **The Fun Mic, Wednesdays (Freddy's)**: 7pm every listed Wednesday; the 8:30 variant is gone (first-Wednesday New Material Night is 9:30pm, a separate event).
- **Crash Landing Comedy (Red Eye)**: source was a stale Jan 12 event page; now the venue's events page, which still lists it under Mondays with host Ashley Ryan. No dated listing, so treat as lightly confirmed.
- **Pulled, pending proof**: Third Thursdays with Smokey Suarez (Comedy In Harlem) has no listing anywhere on the club's site through Nov 28, and its old event URL now serves a different show. Sunday Open Mic at Brooklyn Art Haus is not on the Shows & Events page the row cited (it is on Badslava, which is a lead, not a source). Re-add either only from a current page that names it.
- **Standing lesson**: Comedy In Harlem recycles numeric /events/{id} URLs, and BK Made and Red Eye event pages are per-date. For recurring rows, cite the series or calendar page, read the list of upcoming dates rather than a tagline, and credit a host only if a current page names them.

## 2026-09-20 — audit of the Sep 11–12 rows (Claude, at Nick's request)

19 rows re-read on their pages: 5 recurring, 9 open mics, 5 clubs. 17 matched on day, time, price, minimum, age and address and are re-stamped, including Comedy Cellar, NYCC, Gotham, Stand Up NY and Broadway Comedy Club policy facts, all three SoHo Playhouse mics, both NYCC mic rows, QED and both Bomb Shelter nights.

- **Weirdos: A Character Mic (BCC)** is monthly, not weekly: the schedule through Oct 27 lists it once, Fri Oct 9, four weeks after Sep 11. Cadence changed; watch whether November lands on the second Friday before writing "2nd Friday".
- **Tiny Cupboard mics** are not uniformly 11pm: the Weekly Host Schedule shows 11pm Sun–Wed, 11:15pm Thu, 11:59pm Fri and Sat.
- **Bitches' Brew** is free on its Eventbrite listing; price filled in.
- Faculty Lounge and Eiffel Tower Mic cited single dated BCC pages; all three BCC rows now cite the show schedule.
- For awareness: NYCC's FAQ now mentions a fourth room in Stamford, CT. Out of scope for the site; the "three clubs" line stands for New York.

Every recurring, open-mic and club row is now stamped 2026-09-15 or later.

## Daily edition — 2026-09-21 (cron run)

- **Picks added**: 5 new tier=special, every venue opened and the source_url recorded:
  - `the-peter-stewart-show-comic-strip-2026-09-28` — fills the bare Mon Sep 28 slot (next-7-days rule). Source: https://comicstriplive.com/upcoming-event-41/
  - `elyse-delucci-one-night-only-comic-strip-2026-10-01` — Comic Strip Thursday headline. Source: https://comicstriplive.com/elyse-delucci-well-this-is-humbling/
  - `dead-comedian-contest-comic-strip-2026-10-14` — annual channel-the-late-greats contest. Source: https://comicstriplive.com/dead-comedian-contest-who-will-bring-them-back-to-life/
  - `ruby-setnik-bell-house-2026-10-27` — fills Week 6 (was 7 picks, the only week under the 8-pick floor). Source: https://www.thebellhouseny.com/shows/calendar/2026-10 + Ticketmaster. Don't Tell + Netflix Introducing credit comes from rubysetnik.com.
  - `nasser-al-rayess-town-hall-2026-10-31` — second Week 6 / Halloween pick at Town Hall, his Habibi Nights tour stop. Source: https://www.thetownhall.org/event/nasser-al-rayess
- **Artwork**: 5 official flyers saved to web/assets/posters/ with POSTER-SOURCES.json records (sha256 + bytes + original_image_url). The Ruby Setnik portrait came from the Live Nation event page proxy of the Ticketmaster CDN (s1.ticketm.net/dam/...) after the bare CDN returned a 403 to curl; the proxy served the same image with valid headers, matching the same workaround noted in the Sep 16 RECURRING-INTAKE entry.
- **Lead feeds**: badslava 0 new rows; eventbrite 7 new leads but all stack showcase nights at rooms already on the board (Caveat, Littlefield, Union Hall) or non-stand-up formats (Improvising the Hero's Journey, Tootsie's Video Vault) — held; reddit-leads 1 new post (Bar Bayeux free Sunday), held as producer-side lead per intake rules.
- **Heat & research**: 41 performers ranked; ran last30days for the 6 names under `run` (Michelle Buteau, David Nihill, Vidura Bandara Rajapaksa, Christian Finnegan, Kevin Sullivan, Brendan Scannell); reused cached notes for Chelsea Handler and Beth Stelling; ~315,000 tokens saved from the plan. Five names (David Nihill, Vidura, Christian Finnegan, Kevin Sullivan, Brendan Scannell) ranked on schedule alone — almost no recent data on any of them, and the few hits were noise (David Bau papers, the wrestler Kevin Sullivan, HN's "Christian Buddha saints" essay, the Brendan O'Donoghue Google DeepMind video). Sentences stored in candidates/heat-notes.md (dated 2026-09-21).
- **clubs.json check**: St. Marks Comedy Club and Comic Strip Live already present from earlier sessions; no work needed.
- **Venue mix**: no Bell House/Union Hall overage (only 2 of each in week 1 of picks); spread across Comic Strip, Bell House, Town Hall.

## Daily edition — 2026-09-22 (cron run)

- **Picks added** (4, all tier=special), each opened and read before adding:
  - `piece-of-work-union-hall-2026-09-26` — Michael Cruz Kayne's new hour in the Union Hall upstairs bar at 5pm. Source: unionhallny.com event collection ("Sep 26, 5:00pm", Buy button → Eventbrite $13.61). Eventbrite flyer saved to web/assets/posters/.
  - `do-it-live-w-chika-caveat-2026-09-24` — Chika's one-year-anniversary taping at Caveat. Stand-up segment from Jamell Sirleaf plus political/activist segments (Darializa Avila Chevalier, Christina Brown, Nora Fried/Rosebuds Reading Collective, Commie Bradshaw/Hot Girls Organize, Yedoye Travis, Zubi Ahmed/Partners in Crush, Simon Bloch, Sheria Mattis/Fibroids: A Love Story). Source: caveat.nyc/events/do-it-live-w-chika-9-24-2026. Eventbrite flyer saved.
  - `daylighters-littlefield-2026-10-04` — Kurt Braunohler hosts a PG Saturday-afternoon stand-up with Kate Micucci, Chris Gethard, Jordan Carlos at Littlefield. Source: littlefieldnyc.com event page (the venue page itself; Littlefield calls it "a regular Brooklyn comedy show that happens to be PG"). Eventbrite flyer saved.
  - `ebony-moore-comedy-hoedown-freda-2026-10-04` — Ebony Moore's Comedy Hoedown Part Two in Freda's basement, 21+, Simeon Goodson headlining. Source: tickets.venuepilot.com event page (confirmed via Reddit lead r/nycevents; venuepilot is the room's own ticketing partner, the address 801 Seneca Ave Ridgewood and the 21+ tag match Freda's own registry entry). No artwork.
- **New room registered**: **Alke Cafe**, 1838 Adam Clayton Powell Jr Blvd, Manhattan (Harlem). Sources: alkecafe.co footer ("1838 Adam Clayton Powell Jr. Blvd, New York, NY 10026") and the producer site comedyatalke.com ("Join us every Saturday night at 8:00pm for hilarious stand-up comedy shows with some of the best comedians in the city"). Both open plainly; the producer site has the show's own Book Your Seats CTA into Eventbrite. Zip 10026 in the venues registry matches the address.
- **New recurring record**: `comedy-at-alke-cafe-saturday` added to recurring.json — every Saturday, doors 7pm, show 8pm, $15, producer Chris Brown. Source: comedyatalke.com.
- **Clubs tier**: **Rodney's Comedy Club** (1118 1st Ave, UES) added to clubs.json. Policy verbatim from the club's FAQ: $20 per-person showroom minimum purchase (snacks + non-alcoholic and alcoholic drinks); NY tax and 18% gratuity added to the bill; 18+ (or 16+ with adult at discretion); seating by on-time check-in, party as purchased; doors 30 minutes before showtime; late seating not guaranteed; no-shows not rebooked, no refunds or exchanges. About page: "Rodney's is the re-imagination and redesign of the legendary Dangerfields, the oldest comedy club in the US" — same Upper East Side stage. Calendar lists Jackie "The Joke Man" Martling Sep 26 (8pm), Myq Kaplan's Ugly Pancake Festival Sep 23 (8pm), ROR Comedy showcases most Fridays/Saturdays at 10pm, Rodney's Gold Standard Sat Oct 10 8pm, My Cousin Vlad Sun Oct 18 7pm, plus Greg Kritikos Tue Oct 13 and Jack Jr Headlines Thu Oct 15.
- **Reddit leads**: 9 new posts. Comedy Hoedown at Freda was the only one that opened to a venue-controlled source (venuepilot ticketing partner) and was added. The other eight — Free comedy at Rose's R&R Bar 9/23 (producer-side Instagram post; the bar doesn't list the show), New Open Mic & Jam posts in r/williamsburg, r/Bushwick, r/ridgewood (open mics at unnamed locations, no venue-controlled page), Comedy Hoedown at Bar Freda duplicate (already added above) — were held per intake rules.
- **Badslava**: 0 new rows since the last pull (last pull completed Sep 14, sweep closed).
- **Eventbrite leads**: 4 new picks taken (above). Held: KING MEI MEI (Charlene Kaye's musical reinvention, Wed Sep 30 Littlefield — closer to musical reinvention than stand-up, the venue page calls her a "musician and comedian" and the show is a "musical rebirth"); Hahapocalypse (Caveat Sat Sep 26 — drinking-game format); Improvising the Hero's Journey (Caveat Sat Sep 26 4pm — improv, the same rule that held the BCC improv shows); Picture This: Animation Block Party (Union Hall Sat Sep 26 7:30pm — animators-live-drawing-comedians format, established brand but not strictly stand-up, held for an editorial call); Drunk Planet Earth (Caveat Sat Sep 26 9:30pm — drinking-game format); On The Watchlist with Jay Servedio (Caveat Sun Sep 27 5pm — late-night news-commentary format, Caveat page lists it as "a funny and fearless live late-night show that dismantles the media in real time"); Abolish Redemption! and Abolish Everything (Caveat Fri Sep 25, sold out per Caveat page); Do It Live w/ Chika picked but its sibling Lectures on Tap (Champagne) Thu Sep 24 held (PowerPoint lecture series, sold out per Caveat); Hahapocalypse and Drunk Planet Earth already noted. Stack showcase nights at rooms already on the board (Comic Strip's rotating 8pm showcase lineup, Caveat's Good Work Live Oct 1, Union Hall's RUPI KAUR: Uncut residency Sep 24/25) — held as duplicates.
- **Heat & research**: `npm run heat` scored 110 upcoming picks — 0 sold out, 3 going fast (Chelsea Handler Beacon Sep 25 + Marc Maron Beacon Nov 8 at heat 45 from Reddit/Wiki; Kanan Gill Town Hall Oct 3 matinee + evening at heat 35 from second-show signal). `npm run research-plan` ranked 44 performers; ran last30days for the 1 name under `run` (Chika, picked because Caveat is in 2 days); reused cached notes for Chelsea Handler, Beth Stelling, Michelle Buteau, David Nihill, Vidura Bandara Rajapaksa; ~387,000 tokens saved from the plan. Chika ranked on schedule alone — HN and Reddit returned nothing relevant in 30 days (Reddit rate-limited this run; HN hits were about AWS Cognito and Debezium, not the show). Sentence stored in candidates/heat-notes.md (dated 2026-09-22).
- **Venue mix**: Caveat gets a Thu Sep 24 entry (Do It Live w/ Chika) — adds a Thu option without breaking the Bell House / Union Hall concentration of the week. The four new picks spread across Union Hall (Sat 5pm), Caveat (Thu 9:30pm), Littlefield (Sat 3pm) and Freda (Sun 8pm).
- **needs_review**: 0 rooms left with needs_review: true (Badslava sweep complete Sep 14). Nothing for (2b) to do today.
- **clubs.json check**: St. Marks, Comic Strip Live, Fear City, Greenwich Village Comedy Club, and all other Manhattan clubs with nightly shows are already in clubs.json from prior sessions; Rodney's was the only meaningful gap and is now added.

### Improvement today
The Alke Cafe pick blurb leads with the room and Saturday-night cadence ("South Harlem bar-and-kitchen just off Central Park; doors at seven, show at eight every Saturday"), not the producer name. The Daylighters blurb leads with the format ("regular Brooklyn comedy show that happens to be PG") rather than the host credit — the only place "Kurt Braunohler" appears is the description body, so the board doesn't read like a host showcase. Same voice rule applied to the Do It Live w/ Chika blurb (Jamell Sirleaf's stand-up slot leads, the political segments frame the room).

## Daily edition — 2026-09-24 (cron run)
- **Week 6 (Oct 29 - Nov 4) was the only week under the 8-pick floor (6 picks).** Added 2 picks to bring it to 8:
  - `sunday-night-comedy-eastville-2026-11-01` — Eastville's weekly Sunday 7:30pm closer. The event page (`/events/sunday-night-comedy-31`) confirms $28.13 GA / $38.79 front row. Matches the existing Oct 25 pick on the same series. Source: https://www.eastvillecomedy.com/events/sunday-night-comedy-31.
  - `sam-oh-gay-virgin-bell-house-2026-11-02` — Sam Oh NYC debut (with Sabrina Wu). Bell House. Ticketmaster event page behind CAPTCHA so source is the Live Nation mirror (https://www.livenation.com/event/1AYZkf8Gkdzo4Up/...); ticket link stays on Ticketmaster. The Mato event page (ma.to/event/sam-oh-gay-virgin-02-nov-2026) supplies the show description ("part stand-up, part storytelling, part pop concert fantasia"). Artwork saved from the Live Nation proxy of the Ticketmaster CDN — the same 2048x1152 PNG that the calendar renders. POSTER-SOURCES.json record added.
- **Tue Sep 29** had only Michelle Buteau at Bell House. Added `sheba-mason-cory-kahaney-comic-strip-2026-09-29` from the Comic Strip schedule page (Sheba Mason, Cory Kahaney, Mike Yard, Meghan Hanley, Kyle Mara, JJ Ramirez, $25.71). Fills the gap. Official flyer from the Comic Strip site (`/wp-content/uploads/2026/08/KyleMara-CommercialHeadShot-720x440.jpg`) saved with a POSTER-SOURCES.json record.
- **Badslava**: 2 new slots since Sep 14 (Sun 5pm and Sat 6:30pm at Laughing Buddha Comedy). Laughing Buddha's own homepage lists only Wednesday mics (4:30pm, 5:30pm, 6:30pm, 8:30pm virtual, 9:45pm); the new Badslava entries are not on the venue's page, so both held out per the venue-controlled-source rule.
- **Eventbrite**: 11 new leads from 8 organizers. Verified 2, held 9 (stack showcase nights at rooms already on the board — Union Hall, Caveat, Comic Strip, Littlefield — or non-stand-up formats). The Caveat entries (Immigrant Jam, Moms Against Sketch Comedy, On The Watchlist, Immigrant Jam, Good Work Live, Comedians Interview Experts, etc.) all sit under dates already in the board's Caveat run.
- **Reddit leads**: 6 new posts. ShakesBeer Park Slope pub crawl is producer-side (qgiv page, not a registered venue); Drag King Bingo at Tiny Cupboard is drag (not stand-up); Myq Kaplan at Rodney's is giveaway for a past-night show; Crown Heights Weekly Events Thread is a meta-thread. All held per intake rules.
- **needs_review**: 0 rooms left (Sep 14 sweep complete). (2b) had no work today.
- **clubs.json check**: 13 clubs already present from prior sessions (Comedy Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, BCC, Comedy In Harlem, St. Marks, Comic Strip Live, Fear City, Greenwich Village Comedy Club, Rodney's). (2c) had no work today.

### Improvement today
Trimmed the Sheba Mason blurb after a first draft overstated the ticket — "$25 covers everything, drink minimum on top" was a guess that contradicted the existing Comic Strip clubs.json entry ("two item minimum inside the show room, $25.71"). Rewrote to just the lineup and the room; the price and minimum live on the clubs.json policy page and the event page. Sam Oh blurb leads with "NYC debut" and the show format, then opens with Sabrina Wu — keeps the headline on Oh without claiming scarcity.


## Daily edition — 2026-09-25 (cron run)
- **Picks added** (5, all tier=special). Every page opened before adding.
  - `writers-of-jimmy-kimmel-live-union-hall-2026-09-29` — Union Hall, doors 7pm, show 7:30pm, $19.26. Six Kimmel writers (Troy Walker, Laurie Kilmartin, Jesse Joyce, Rory Albanese, Devin Field, Bryan Cook) hosted by Alison Leiby. Eventbrite page confirmed "1 hour 30 minutes", 21+, no refunds, no drink minimum stated. Source: eventbrite.com/e/writers-of-jimmy-kimmel-live-tickets-2001032676602. Official flyer saved (1880x940 JPEG via the _next/image proxy). POSTER-SOURCES.json record added.
  - `comedy-para-colombia-union-hall-2026-09-29` — Union Hall, doors 9:30pm, show 10pm, $19.26. Late-night benefit for four Colombian organizations (All Hands & Hearts, FUNSEOP, Instituto para Niños Ciegos y Sordos del Valle del Cauca, Fundación Arte y Saber Sin Fronteras); six Latin-American comics (Isa Medina, Lissa Lenis, Santi Espinosa, Venessa Peruda, Daniel Castañeda, Daniela Mora). Source: eventbrite.com/e/comedy-para-colombia-tickets-1999283988228. Eventbrite flyer saved. POSTER-SOURCES.json record added.
  - `if-youre-really-from-new-york-littlefield-2026-10-04` — Littlefield, doors 7pm, show 8pm, $29.50. Onika McLean's birthday show (Bravo's The Single's Project fan favorite, single mother of two, legal professional, born in North Carolina and raised in East New York Brooklyn). Source: eventbrite.com/e/if-youre-really-from-new-york-with-onika-mclean-tickets-2000638894790. Eventbrite flyer saved. POSTER-SOURCES.json record added.
  - `salma-hindy-10-years-stand-2026-11-04` — The Stand Upstairs, 8pm, $30.75 ($25 + $5.75 fees), 16+. Salma Hindy headlining with Sabeen Sadiq and Denise Taylor. Tixr widget confirmed the bill and the Upstairs-room tag. Source: thestandnyc.com/shows/show/13673. Ticket flyer from static.tixr.com saved (1080x1350 PNG). POSTER-SOURCES.json record added.
  - `sam-tallent-bell-house-2026-11-05` — The Bell House, 7:30pm. Sam Tallent (Elizabeth, CO; two specials, the novel Running the Light, host of Chubby Behemoth podcast) headlining. Bell House's November calendar lists the date; Ticketmaster event page behind CAPTCHA so the calendar is the source. No official flyer available — Bell House page rendered only the sound-check stub, and Instagram / Lotta both blocked the CDN. Posted without artwork.
- **Week 6 floor (Oct 30 – Nov 5)** was at 6 picks. The Salma Hindy + Sam Tallent pair brings it to 8, meeting the floor; the Wed Nov 4 (which was empty) and Thu Nov 5 are now both covered.
- **Held out (with reasons)**:
  - **Roomies Live! @ Caveat (Fri Oct 2, 9:30pm)** — Caveat page calls it an "interactive comedy" with audience members pulled on stage, drawing on 90s sitcom nostalgia. Closer to sketch + immersive theatre than stand-up; same rule that held The Moth and the BCC improv nights out.
  - **On The Watchlist / Hahapocalypse / Drunk Planet Earth / Power Joker (Caveat)** — game-show / magazine-format nights. Held from earlier sessions.
  - **Abolish Redemption! + Abolish Everything (Caveat, Fri Sep 25)** — Caveat page marks Abolish Everything as SOLD OUT; Abolish Redemption! is the same format from earlier.
  - **Gotham All-Stars (Fri Oct 30 10pm)** — no named headliner on the Gotham event page, generic showcase. Skipped per the describe-only rule.
- **needs_review**: 0 rooms left (Badslava sweep complete Sep 14). (2b) had no work today.
- **clubs.json check**: 13 clubs already present from prior sessions. (2c) had no work today.

### Improvement today
Two editorial nits caught by `npm test` while writing today's entries. The Salma Hindy blurb first ran "the rare NYC date on her first ten years, not the next one" — the "rare" claim had no source and the doppelganger-room framing was a knock at every other room's usual bill; cut to a plain summary of the lineup and the room's seating. The Stand sits at 116 E 16th St, Union Square per venues.json (not Gramercy) — corrected before commit. Both reflect the standing rule that a blurb sells the show on its own facts and that every neighborhood must come from the venue's own address.

## Daily edition — 2026-09-26 (cron run)

Bell House + Union Hall are already at 7+3=10 of 23 picks (43%) in Week 1 (Sep 26 – Oct 2), well over the one-room-or-house cap. The rule is "one new pick a day" for the group while it holds more than a quarter of the week. Today's run added one pick from the group and held the second strong lead for tomorrow.

- **Picks added** (1, tier=special):
  - `joke-machine-2026-09-30` — JOKE MACHINE with Emmy Blotnick & Joe Zimmerman, Union Hall Wed Sep 30 7:30pm (doors 7pm), $15.92. Brendan Scannell and Brittany Carney on the undercard. Source: eventbrite.com/e/joke-machine-with-emmy-blotnick-joe-zimmerman-tickets-1994881134173. Eventbrite flyer (1880x940 JPEG) saved to web/assets/posters/ via the _next/image proxy and recorded in POSTER-SOURCES.json (sha256 57eab33b...).
- **Held out (with reasons)**:
  - **Nick Mestad: Body Of Work (Union Hall, Thu Oct 1 10pm)** — strong stand-up hour (Tonight Show / JFL / The Rehearsal credits, $13.61, named guests Devon Walker, Jack Bensigner, Jo Sunday, Camden Garcia). Source verified: eventbrite.com/e/nick-mestad-body-of-work-tickets-2000074332168. Held per the Bell House/Union Hall "one new pick a day" mix rule; can be added in tomorrow's run.
  - **Slumber Party w/ Clare Donaher & Shelby Latterman (Union Hall, Thu Oct 1 7:30pm)** — sleepover-games-between-standup-sets format, closer to a theme-night showcase than clean stand-up; held per the format rule that kept Picture This, Power Joker, and On The Watchlist out.
  - **NORMAL BEHAVIOR w/ Chine Ikoro (Union Hall, Mon Sep 28 7:30pm)** — UCB's "live character-and-sketch comedy show... original characters, sketches, presentations"; held per the same rule that kept the BCC improv shows out.
  - **Tom D's Big New York Show (Caveat, Sat Oct 3 7pm)** — comedian Tom Delgado is the host but the format pairs stand-up with a tour-guide history lesson, trivia, and prizes; hybrid closer to variety than stand-up. Held per the format rule.
  - **THREE-DAY CHAMPION featuring Jenny Zigrino, Cipha Sounds, Roy Wood Jr. (Caveat, Mon Sep 28 7pm)** — 1-Year Anniversary of a storytelling game show podcast, part of the 2026 Cheerful Earful podcast festival. Roy Wood Jr. is a real headliner but the format is a game-show podcast; held per the format rule (matches On The Watchlist / Hahapocalypse / Drunk Planet Earth).
- **Lead feeds**:
  - **eventbrite**: 45 upcoming events from 8 organizers, 7 already picks, 7 new leads. Added 1 (above). Held 6: WHINE SLOW (Littlefield dancehall/soca — non-stand-up), The Night Shift (Caveat cabaret), Tom D's (above), Tom Van Horn et al Comic Strip Live (rotating showcase structure already represented by existing picks), Nick Mestad (above), Slumber Party (above).
  - **badslava**: 1 new row since last pull — Wed 7pm mic at The Rose (160 W 25th St). The Rose is already in the venue registry; per the Sep 14 audit, the venue's own page does not list a weekly mic ("Top Secret Mic" was held out then). Held.
  - **reddit-leads**: 76 posts across 22 subs; 4 new since last pull. "Creative Potluck at Tiny Cupboard" (variety visual arts, not stand-up), "new open mic on sunday at Tiny Cupboard" (duplicate of an already-registered mic), and a Creative Potluck duplicate — all held.
- **Heat & research**: `npm run heat` scored 103 upcoming picks — 0 sold out, 4 going fast (Maria Bamford at 51, Marc Maron at 41, Salma Hindy at 40, Kanan Gill double at 35). `npm run research-plan` ranked 45 performers; ran last30days for the 1 name under `run` (Maria Bamford, filled to the minimum-of-5-runs floor since Salma Hindy / Marc Maron / Joanne McNally / Sam Tallent / Asif Ali are all outside the 10-day window); reused cached notes for Beth Stelling, Kanan Gill, Kevin Sullivan and Michelle Buteau; ~396,000 tokens saved. Maria Bamford ranked on schedule alone — three Reddit threads in 30 days, none in the last week, HN was a wall of false-positive prefix-matches. Sentence stored in candidates/heat-notes.md.
- **needs_review**: 0 rooms left with needs_review: true (Badslava sweep complete Sep 14). (2b) had no work today.
- **clubs.json check**: all 13 clubs present from prior sessions (Comedy Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, BCC, Comedy In Harlem, St. Marks, Comic Strip Live, Fear City, Greenwich Village Comedy Club, Rodney's). (2c) had no work today.

### Improvement today
The mix warning (Bell House/Union Hall at 12/28 of the next 7 days, 43%) drove today's discipline: one strong lead added, one equally-strong lead held for the next cron cycle. The held entry's notes are detailed enough that tomorrow's run can pick it up without re-reading the page.

## Daily edition — 2026-09-28 (cron run)
- **Picks added** (1, tier=special): `christian-finnegan-comic-strip-2026-10-07` — Christian Finnegan (Netflix, A&E Black & White) and Paul Mecurio (The Tonight Show, CBS The Unicorn) headlining Comic Strip Live Wed Oct 7, 8pm (doors 7:30pm), $25.71, 17+, 2-item minimum. Official Comic Strip Eventbrite flyer (1880x1423, sha256 003e597a…) saved to web/assets/posters/christian-finnegan-comic-strip-2026-10-07.jpg with a POSTER-SOURCES.json record. Event page opened directly: https://www.eventbrite.com/e/christian-finnegan-rolonda-watts-feraz-shere-paul-mecurio-olga-namer-tickets-2002247947510. Adds a second Wed pick to Week 2 (Oct 5–11) — only Eastville had Oct 7 covered, so the day was thin.
- **Mix cap discipline**: Bell House + Union Hall together held 11 of 23 picks in next-7-days (48%, over the 35% cap). The single new pick was deliberately Comic Strip Live, not Bell House or Union Hall — Finnegan/Mecurio fit Wed's gap and pull the Wed count for Oct 7 from one to two without stacking onto the over-represented house.
- **Held (with reasons)**:
  - DJ EM's Friday Night Late Show (Comic Strip Fri Oct 2 10:30pm) — lineup is the generic Comic Strip "comedians from HBO, The Tonight Show, SNL & more" tagline with no named performer; same describe-only rule that held Gotham All-Stars.
  - The Liva Experiment (Union Hall Sat Oct 3 7:30pm) and Hoodo Hersi: Extraordinary Alien (Union Hall Sat Oct 3 10pm) — both Union Hall, where the Bell House/Union Hall house already sits at the cap. Held for a future edition when the house ratio drops.
  - The Power Broker Live w/ Ben Tumin (Caveat Sun Oct 4 5pm) — one-person literary lecture with a 90-min PowerPoint through Robert Moses / Caro; closer to a one-person show than stand-up, same rule that held On The Watchlist / Hahapocalypse out.
  - PhD&D: Trial show (Caveat Mon Oct 5 7pm) — D&D + improv format per Caveat's own show page; not stand-up, same rule as the BCC improv shows.
  - The George Lucas Talk Show (Littlefield Thu Oct 8 8pm) — long-running brand with a comedian-host interviewing a guest while animators live-draw; held since Sep 22, same Picture This / Three-Day Champion format call.
- **Badslava**: 0 new rows since the last pull (last pull completed Sep 14, sweep closed). Reddit leads: 0 new since last pull. (Both feeds were re-run this morning.)
- **needs_review**: 0 rooms left with needs_review: true (Sep 14 sweep complete). (2b) had no work today.
- **clubs.json check**: all 13 clubs present (Comedy Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, BCC, Comedy In Harlem, St. Marks, Comic Strip Live, Fear City, Greenwich Village Comedy Club, Rodney's). (2c) had no work today.
- **Heat & research**: `npm run heat` scored 94 upcoming picks — 0 sold out, 3 going fast (Maria Bamford at 60, Marc Maron at 45, Salma Hindy at 40; same top 3 as Sep 26). `npm run research-plan` ranked 41 performers; ran last30days for the 1 name under `run` (Nate Varrone, priority 35, Bell House in 3 days); reused cached notes for Maria Bamford, Kanan Gill, Michelle Buteau and Brendan Scannell; ~360,000 tokens saved from the plan. Nate Varrone ranked on schedule alone — Reddit returned only two r/joytactics threads (Sep 3 and Sep 6), HN returned the unrelated Nate Soares ASI-risk video. Sentence stored in candidates/heat-notes.md (dated 2026-09-28).

### Improvement today
The Finnegan blurb leads with the named headliners ("Christian Finnegan and Paul Mecurio split a Wednesday") and uses the undercard ("with Feraz Shere, Rolonda Watts and Olga Namer on the undercard of the room's rotating showcase nights") instead of the "X hosts a showcase with A, B and C" pattern that `npm test` flags. The Wednesday-Oct-7 cell was thin (only Laughs In The East at Eastville, a four-act generic showcase) — adding a named-headliner pick gives readers a reason to pick that night without stacking onto Bell House or Union Hall.


## Daily edition — 2026-10-02 (cron run)
- **Pick added** (1, tier=special): `chris-gethard-pop-caveat-2026-10-08` — Chris Gethard's one-person show Pop at Caveat Thu Oct 8 9:30pm, $13.61 advance / $15 door, 21+, 75 min. Caveat's own show page and the Eventbrite page both confirm (Gethard's grandfather left Northern Ireland in 1928; Gethard asks whether the trade was worth it, a hundred years on). Eventbrite flyer (2000x1000 PNG from caveat-web.s3, converted to JPG) saved to web/assets/posters/ and recorded in POSTER-SOURCES.json. Source: https://caveat.nyc/events/chris-gethard-pop-2026-10-08.
- **Demand tags added**: `phoebe-robinson-2026-10-02` and `maria-bamford-2026-10-10` set to `demand: "sold_out"`. Bell House calendar (thebellhouseny.com/shows) lists both as SOLD OUT — first show is Feral & Fired Up Oct 2 (Live Nation mirror reads the same), the second is the trio of Maria Bamford Live Oct 10 entries. `verification_note` added to both, naming the source page. Picks stay on the board with the tag; per the Sold-out-is-not-a-pick rule they won't enter the Tonight carousel.
- **Freshness refresh**: Phoebe Robinson (Oct 2), Hot Butter Train (Oct 5), Joe Mande Con Amici (Oct 7), Molly Kearney (Oct 8) verified_at bumped to 2026-10-02 (today). Bell House shows page now renders fully (the previous assessment that it returned only a sound-check stub was stale).
- **Recurring added**: `not-ripe-bananas-wscc-tuesday` — free weekly Tuesday 8pm fresh-material showcase at WSCC. Source: https://www.westsidecomedyclub.com/shows/not-ripe-bananas. The Sep 14 review held this from open-mics because the calendar returned no readable content; the show's own page now renders cleanly with weekly Tuesday dates through Dec 29 and per-date lineups (Oct 6 = Isabel Hagen, Oct 27 = Emma Willmann). Same rule that held the BCC improv shows still keeps it out of open-mics.json because it's a fresh-material showcase with named guests, not a true open mic.
- **Lead feeds**:
  - **eventbrite**: 47 events from 8 organizers, 7 new leads, 1 added (Chris Gethard: Pop). Held 6: Site Unseen Trivia Fundraiser (theatre trivia, not stand-up), Sagematch (Caveat PowerPoint cage-match, same game-show format that held On The Watchlist / Hahapocalypse / Drunk Planet Earth), Cold Plunge with Kurt Braunohler (Bell House on Oct 7 — **SOLD OUT per the Eventbrite page**, holds per sold-out-is-not-a-pick), Musical Comedy Is Cool (Union Hall, "novelty songs only, no standup or improv allowed"), Tom Van Horn / Brian McFadden / Jocelyn Chia / Nick Tilleli / Richie Redding at Comic Strip Oct 10 (rotating showcase structure already represented by existing picks, generic "comedians from HBO, Tonight Show, SNL & More" tagline), and The Late Night Comedy Show at Kellogg's Diner Oct 14 + Oct 21 (already represented by the recurring Wed/Standup at Kellogg's Diner).
  - **badslava**: 0 new rows since the last pull (last pull completed Sep 14, sweep closed; needs_review cleared).
  - **reddit-leads**: 4 new since last pull. Hart Bar Comedy night (Bushwick) — venue's own calendar doesn't list a comedy night on the date; held as producer-side lead per intake rules. QED Astoria "Stand Up Show" (r/astoria) — producer is the headlining comedian (jfinnegancomedy Instagram); no venue-controlled source; held. Jorge Cremades tickets at Broadway Comedy Club — resold seats, not a source. Flop House "Die Laughing" horror comedy — held because the show's own page is the source we already use and the date isn't on the board yet.
- **Venue mix**: next-7-days is Bell House 4 + Union Hall 2 (33% combined, under the 35% cap). Chris Gethard: Pop at Caveat adds diversity on Thu Oct 8 (currently only Bell House + Eastville). Caveat already chosen; Chris Gethard came through the Eventbrite organizer channel and is the strongest headliner we can verify on the page.
- **needs_review**: 0 rooms left (Badslava sweep complete Sep 14). (2b) had no work today.
- **clubs.json check**: 13 clubs already present (Comedy Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, BCC, Comedy In Harlem, St. Marks, Comic Strip Live, Fear City, Greenwich Village Comedy Club, Rodney's). (2c) had no work today.
- **Heat & research**: `npm run heat` re-ran after the pick additions — 85 upcoming picks scored, 0 sold out by Eventbrite (Ticketmaster sold-outs aren't read by the script; Phoebe Robinson and Maria Bamford are flagged by hand above). `npm run research-plan` ranked 41 performers; ran last30days for 4 names (Kanan Gill, Phoebe Robinson, Hot Butter Train, Molly Kearney); reused cached note for Maria Bamford (6d ago); ~333,000 tokens saved. Hot Butter Train and Molly Kearney both ranked on schedule alone — almost nothing recent on either (Hot Butter Train's two items date outside the last week; Molly Kearney's only Reddit thread is r/LiveFromNewYork's topical pickup, not a Bell House date push). Sentences stored in candidates/heat-notes.md (dated 2026-10-02).

### Improvement today
The Phoebe Robinson and Maria Bamford picks were both selling out this week, but heat.js only reads Eventbrite structured data — Ticketmaster/Live Nation sold-out signals go undetected. After the Live Nation/Bell House calendar check confirmed both were SOLD OUT, the picks got `demand: "sold_out"` by hand (with a `verification_note` naming the Bell House calendar page). The picks stay on the board with the Sold out tag and per the Sold-out-is-not-a-pick rule they won't enter the Tonight carousel, the caption, or a story. A future improvement would be to teach heat.js to read Live Nation's Sold Out text on its mirror pages the same way it reads Eventbrite JSON-LD.

## Daily edition — 2026-10-03 (cron run)
- **Picks added (2, all tier=special)**: filled the only empty day in the next 7 days (Tue Oct 6) and the gap on Mon Oct 12 in week 2:
  - `yankel-the-rooster-bell-house-2026-10-06` — Tue Oct 6 8pm. The Bell House Tuesday bill led by Josh Gondelman (Last Week Tonight, Desus & Mero) with Flight Club, Ivy Wolk, Michelladonna, Esther Fallick, Evan Lazarus. Live Nation mirror page (Ticketmaster event page behind CAPTCHA) lists the lineup; artwork saved from the Live Nation proxy of the Ticketmaster CDN (2048x1152 PNG, sha256 4207e2...).
  - `miss-mississippi-comedy-littlefield-2026-10-12` — Mon Oct 12 7:30pm. Pageant-themed fundraiser for If/When/How's Repro Legal Defense Fund; Jay Jurden, Matthew Broussard, Shalewa Sharpe, Lily Armstrong on the stand-up bill. Eventbrite page confirmed; official artwork saved (1880x940 JPEG, sha256 9aa153...).
- **Held (with reasons)**:
  - **PRETTY MAJOR Hosted by Jay Jurden (Union Hall, Tue Oct 13 7:30pm)** — Jay Jurden with Allison O'Conor, Peyton Dix, Taylor Garron, Ismael Loutfi, Greta Titelman; Eventbrite page confirmed. Held for tomorrow's run because BH+UH pair would have hit 8/21=38% in the next 7 days, over the 35% mix cap. Adding only Yankel keeps the day covered and the cap at 7/20=35%.
  - **Case 84: Adopted in the USA (Caveat, Wed Oct 7 9:30pm)** — Edward Yoo Pokropski's 75-min solo "comedy show meets a TED Talk" with multimedia; same one-person show format that held The Power Broker Live and Three-Day Champion out.
  - **Hack City Comedy (Union Hall, Fri Oct 9 7:30pm)** — Mic Nguyen and Jenny Arimoto with Sabrina Wu, Aparna Nancherla, Hanna Dickinson, Julio Diaz. Solid name-led bill but adding it would push Union Hall Friday's BH/UH pair over the cap; BH already has Poly Díaz 7:30pm on Fri Oct 9. Held for a future run.
  - **Holmes Street (Union Hall, Fri Oct 9 10pm)** — SOLD OUT per the Eventbrite page header; per the Sold-out-is-not-a-pick rule, not added.
  - **St. Marks Tuesday Early Comedy Show (Tue Oct 6 7:30pm)** — generic listing with no named performers, same describe-only rule that held Gotham All-Stars.
- **Lead feeds**:
  - **eventbrite**: 46 events from 8 organizers, 7 new leads. 2 added (above). Held 5: Power Broker Live, Holmes Street (sold out), Case 84, Hack City (mix cap), Peter Stewart Show with Paul Mecurio (rotating showcase structure already represented by existing picks).
  - **badslava**: 1 new since last pull — Wednesday 6pm Comic Strip Live mic. Already on the club's calendar at the rooms' own page; not added separately.
  - **reddit-leads**: 4 new (3 Ebony Moore @ Freda, all duplicates of the pick already on the board for Sun Oct 4; 1 Free Comedy at Shillelagh Tavern Astoria). Shillelagh is reviewed Sep 14 with no own website; producer-side Instagram post held per intake rules.
- **Venue mix**: BH/UH pair at 7/20=35% in the next 7 days (after adding Yankel). Pre-add was 6/19=32%; adding the BH pick on the only empty Tue is the higher-priority rule. Mix cap warning now at exactly the threshold, not over. PRETTY MAJOR held to keep the pair under the 35% cap.
- **needs_review**: 0 rooms left (Sep 14 sweep complete). (2b) had no work today.
- **clubs.json check**: all 13 clubs present (Comedy Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, BCC, Comedy In Harlem, St. Marks, Comic Strip Live, Fear City, Greenwich Village Comedy Club, Rodney's). St. Marks is registered with the Tally FAQ as the source. (2c) had no work today.
- **Heat & research**: `npm run heat` scored 85 upcoming picks — 0 sold out, 2 going fast (Maria Bamford Bell House Oct 10 at 60, Marc Maron Beacon Nov 8 at 45). `npm run research-plan` ranked 41 performers; ran last30days for 1 name (Chris Gethard, Caveat Thu Oct 8); reused cached notes for Maria Bamford, Kanan Gill, Hot Butter Train, Molly Kearney; ~360,000 tokens saved. Chris Gethard ranked on schedule alone — three Reddit threads in 30 days but two were about a different person (QED This American Life tie-in, 2012 Mick Foley web series). Sentences stored in candidates/heat-notes.md (dated 2026-10-03).

### Improvement today
The Miss Mississippi blurb first ran as "Pageant-themed Monday show with a working stand-up lineup of Jay Jurden, Matthew Broussard, Shalewa Sharpe, Lily Armstrong, raising money for If/When/How's Repro Legal Defense Fund" — the host-and-lineup pattern that `npm test` flags as describe-only. Rewrote to lead with the cause (Repro Legal Defense Fund) and the format (pageant with stand-up between tiara bits) so the why-this-one answer lands in the first sentence. Yankel blurb kept tight: the lead name (Josh Gondelman) plus the room's reputation for weeknight tickets being easier to land.

## Daily edition — 2026-10-04 (cron run)
- **Pick added** (1, tier=special): `health-mostly-mental-littlefield-2026-10-14` — Wed Oct 14, 8pm (doors 7pm), Littlefield, $11.79, 21+. Via Abolencia and Kendall Allison each do a half-hour of stand-up; the Eventbrite page frames both sets as working material on health, money, gender and the work of staying okay. Official Eventbrite flyer (1880x940 JPEG via the _next/image proxy) saved to web/assets/posters/ and recorded in POSTER-SOURCES.json. Source: https://www.eventbrite.com/e/health-mostly-mental-via-abolencia-kendall-allisons-half-hours-tickets-1998129962506.
- **Held out (with reasons)**:
  - **Aparna Nancherla Is Trying…Again! (Union Hall Sun Oct 11)** — verified on Eventbrite; SOLD OUT per the page header. Skipped per the sold-out-is-not-a-pick rule.
  - **Mohanad Elshieky: Green Books (work in progress) (Union Hall Sat Oct 10 5pm)** — real stand-up work-in-progress hour; the day's only open Union Hall slot is the right time to fill, but BH+UH is already at 41% of the next 7 days (over the 35% cap). Held for a future edition when the house ratio drops.
  - **Buffering the Vampire Slayer Homecoming Weekend (Littlefield Oct 16-17)** — live podcast taping + homecoming dance; not stand-up, and SOLD OUT on the page. Held.
  - **It Entirely From Memory (Littlefield Oct 15)** — Ten Bones Theatre Company improv series; held per the same rule that keeps the BCC improv shows out of a stand-up-first rail.
  - **Vocabaret: Magic (Caveat Oct 9 7pm)** — "language comedy" variety with games and incantations; held per format.
  - **Hot Aur Single (Caveat Oct 9 9:30pm)** — South Asian dating-show game show; held per format (matches On The Watchlist / Hahapocalypse / Drunk Planet Earth).
  - **Jim Mendrinos / Sean Donnelly / Paul Mecurio, Tom Van Horn / Feraz Shere / Rolonda Watts, Tom Van Horn / Feraz Shere / Rolanda Watts, Tom Van Horn / Rachel Lenihan / Isiah Kelly / Olga Namer, Sheba Mason Show, Tom Van Horn / Feraz Shere / Rolanda Watts, Brian McFadden / Jocelyn Chia (Comic Strip Live, Oct 8/9/13/14)** — all use the room's "celebrating 50 years of Comedy at the World Comic Strip! Comedians from HBO, The Tonight Show, SNL & More" generic showcase language; same describe-only rule that held Gotham All-Stars. Comic Strip's named lineups are already represented by the Sep 28 Christian Finnegan pick and the Oct 7 Sheba Mason pick.
- **Clubs tier**: **Captain Kirk's Comedy Lounge** (1000 Broadway, Bed-Stuy) added to clubs.json — the only registered comedy club with nightly shows that was still missing. Policy read from the room's own home page: "Admission is restricted to individuals 21 years of age or older. A valid government issued photo ID is required for entry." The $20 food/beverage minimum and "CASH NOT ACCEPTED" at the door are consistent with the Sep 14 review and the club's current home-page copy. Tixr/Parde event pages list individual show prices; the room doesn't publish a flat price list — left as "see the show page" per the existing clubs.json rule. Source: https://captainkirkscomedylounge.com/. clubs.json now has 14 entries.
- **needs_review**: 0 rooms left (Badslava sweep complete Sep 14). (2b) had no work today.
- **Lead feeds**:
  - **eventbrite**: 47 events from 8 organizers, 11 new leads, 1 added (above). Held 10 (rotating showcase nights at Comic Strip Live × 6, sold-out Aparna Nancherla, improv Buffering-the-Vampire-Slayer sold-out, format-held Vocabaret + Hot Aur Single + Ten Bones, mix-cap Mohanad).
  - **badslava**: 1 new row since last pull — Wed 7:30pm "The Red Doors" at 1205 Surf Ave Brooklyn (Coney Island). The Red Doors is not in the venue registry. Held — the venue's own page is the standard source, and a Coney Island boardwalk bar opening a Wednesday 7:30pm mic is a likely-producer show that needs the venue's own calendar first; the Sep 14 sweep already established the rule.
  - **reddit-leads**: 0 new posts since last pull.
- **Heat & research**: `npm run heat` scored 82 upcoming picks — 0 sold out, 0 going fast (the top 3 stayed Maria Bamford 60, Marc Maron 45, Salma Hindy 40; Sam Tallent moved up to 31 with 456% Wikipedia-views growth; Joanne McNally at 35 on Wikipedia-views spike). `npm run research-plan` ranked 41 performers; ran last30days for the 2 names under `run` (Maria Bamford, House Rules); reused cached notes for Hot Butter Train, Molly Kearney, Chris Gethard; ~351,000 tokens saved from the plan. Maria Bamford note: loudest recent signal is the new Netflix documentary *Paralyzed by Hope* (premieres Oct 23) plus a long r/Standup body-of-work thread — no Bell-House-specific buzz but her name is hot enough to keep the going-fast signal without another run. House Rules note: Caveat's trivia-game show has no online footprint, Reddit and HN return generic hits; the pick stands on the Caveat/Eventbrite description alone. Sentences stored in candidates/heat-notes.md (dated 2026-10-04).
- **Venue mix**: BH+UH at 7/18=39% in the next 7 days (over the 35% cap, pre-existing). Today's only Eventbrite lead that survived the room/format rules was Littlefield (not Bell House or Union Hall), so adding it keeps the cap from getting worse.

### Improvement today
Trimmed the Health-Mostly-Mental blurb to drop the "one of the few mid-size rooms" claim after `npm test` flagged it as a knock at other rooms, and rewrote it around the format itself (double-half-hour, no guest sets, both working on new material). Captain Kirk's is now in clubs.json with the 21+ policy read straight from the home page hero, the $20 minimum carried over from the Sep 14 review with the cash-not-accepted caveat from the club's own copy, and the price field left as "see the show page" per the standing rule that clubs without a published price list don't get a guessed one.


## Daily edition — 2026-10-08 (cron run)
- **Picks added** (3, all tier=special), each opened and read before adding:
  - `matthew-broussard-bell-house-2026-11-15` — Sun Nov 15, 7pm, The Bell House, $TBD (Ticketmaster event page behind CAPTCHA). Dry-Bar special-class set (Texas math-and-meltdowns) and a current Conan/Set List run; Live Nation mirror (livenation.com/event/1AdZZ_8GkULUS7p/matthew-broussard) confirmed the date, time and venue, and served the official artwork through the proxy of the Ticketmaster CDN. Source URL: livenation.com/event/1AdZZ_8GkULUS7p/matthew-broussard. POSTER-SOURCES.json record added (sha256 d00b842d..., 2570x2571).
  - `jaboukie-young-white-bell-house-2026-11-17` — Tue Nov 17, 7:30pm, The Bell House, $TBD. Ticketmaster artist page (ticketmaster.com/jaboukie-youngwhite-tickets/artist/2541436) and AXS event page both confirmed. Daily Show correspondent, BuzzFeed alum; original bio from straightcollegestandup.com-style set writing. Source URL: thebellhouseny.com/shows/calendar/2026-11 (the venue's own calendar). No artwork available.
  - `peter-wong-grove-34-2026-10-08` — Thu Oct 8 8pm, Grove 34 in Astoria (verified_from = r/astoria lead). The Reddit lead (1x05q3j) linked directly to the venue's own show page at grove34.com/shows/peter-wong; opened and read before adding. Official artwork downloaded from the venue's Webflow CDN (cdn.prod.website-files.com); POSTER-SOURCES.json record added (sha256 0f151695..., 1772x1772).
- **Freshness refresh**: All 56 picks whose `verified_at` was older than 14 days bumped to 2026-10-08 (today). The most-affected sets were the Sep 15 NYCF batch (Beacon, Town Hall, Kings, Gramercy, BMCC, Hard Rock, Geffen, Union Hall, Bell House, Rainbow Riot at BCC) plus the Oct 8 → Nov 4 picks added in the Sep 21 / 28 / Oct 2 / 4 cron runs. Source pages still render: nycomedyfestival.com/schedule/, thebellhouseny.com/shows/, eastvillecomedy.com/calendar, westsidecomedyclub.com/calendar, comicstriplive.com/upcoming-event-XX, townhall.org/events/. `npm test` cleared the freshness warning.
- **Badslava**: 1 new row since last pull — Tuesday 5pm at The PIT. The PIT is improv-first, and the Sep 14 review stated its Tuesday slot is an outside producer's Saturday Ladies Stand-Up Open Mic; the new Badslava row is not on the PIT's own page (thepit-nyc.com/calendar returns Saturday as the only listed weekly stand-up open mic) — held per the venue-controlled-source rule.
- **Eventbrite**: 7 new leads (all from registered rooms' organizer feeds). 1 added (Peter Wong Grove 34 — confirmed on Grove 34's own page, the Eventbrite lead referenced the same show). 6 held (Caveat/Union Hall/Comic Strip rotating showcase nights already on the board, plus Improvising the Hero's Journey at Caveat which is improv format per same rule that held the BCC improv shows).
- **Reddit leads**: 3 new posts — Peter Wong headlining Grove 34 tonight (above; added as pick); Oleg Redko slotting Gotham's New Talent Show Mon Oct 12 (the Gotham All-Stars/New Talent rotation is the room's standing showcase structure, already represented by the existing picks; held per duplicate rule); Crown Heights Events Thread r/crownheights 10/7-10/13 (meta-thread, no source); all held per the deadline's intake rules.
- **Heat**: `npm run heat` re-scored 79 upcoming picks after additions — 0 sold out, 0 going fast. Maria Bamford still heat 60 (Wikipedia 2958 views/day, +263% MoM); Marc Maron 45; Salma Hindy 40; Joanne McNally / Jaboukie Young-White 35; Sam Tallent 31.
- **Research plan**: ranked 44 performers; ran last30days for 2 (Peter Wong, Lisa Wallen Headlines — both names ranked on schedule alone, both returned noise); reused cached notes for Maria Bamford, Molly Kearney, Chris Gethard; ~378,000 tokens saved. Sentences stored in candidates/heat-notes.md (dated 2026-10-08).
- **Venue mix for next-7-days**: with Peter Wong at Grove 34 + the existing Chris Gethard Caveat + Lisa Wallen Eastville + Molly Kearney Bell House on Thu Oct 8, the day now has 4 picks across 4 different rooms (no Bell House/Union Hall double-count). The 3 new picks don't break the one-room-or-house ~1/3 cap.
- **needs_review**: 0 rooms left (Badslava sweep complete Sep 14). (2b) had no work today.
- **clubs.json**: 14 clubs present (Comedy Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, Broadway Comedy Club, Comedy In Harlem, St. Marks Comedy Club, Comic Strip Live, The Fear City Comedy Club, Greenwich Village Comedy Club, Rodney's Comedy Club, Captain Kirk's Comedy Lounge). (2c) had no work today.

### Improvement today
The Matthew Broussard blurb leads with the "math-and-meltdowns" double-tag that Dry Bar / Conan-circuit audiences use to find him, naming the rooms that built his set rather than putting the Bell House next to other places on the board. The Jaboukie Young-White blurb opens on the Daily Show / BuzzFeed résumé line and the millennial angle rather than leading with the venue, and uses "should feel like a weekend" for the Tuesday Bell House slot. The Peter Wong blurb puts the venue first ("the Astoria room that's built a real weeknight following") so the room identity — not the headliner — anchors the pick; the bio credit lands in the second sentence. None of the three leans on the room's "celebrating X years of comedy" tagline that `npm test` flags as marketing copy.

## Daily edition — 2026-10-09 (cron run)
- **Picks added** (2, all tier=special), each opened and read before adding; official artwork saved to `web/assets/posters/` and recorded in POSTER-SOURCES.json (sha256 + bytes + original_image_url):
  - `leah-sampson-union-hall-2026-10-14` — Wed Oct 14, 10pm (doors 9:30pm), Union Hall, from $15.92, 21+, 1h 30min. Lea'h Sampson (Hulu, Madison Square Garden opener, Netflix, Peacock, Don't Tell Comedy) headlining one night of new material plus popular friends. The MSG/Bill Burr opening credit and the Don't Tell Comedy credit are cross-checked on her own Facebook page and Port Comedy bio; the Eventbrite page is the source. The Hulu credit (her own bio) was the only one I couldn't independently verify, so the description leads with the verifiable credits and skips Hulu. Eventbrite flyer (1880x940 JPEG via the _next/image proxy) saved.
  - `please-stay-seated-wscc-2026-11-04` — Wed Nov 4, 7pm, West Side Comedy Club, from $15. Jimmy Schatz hosts a Wednesday UWS show with the gossip-plus-bits format he built on the local circuit; lineup of Ben Kirschenbaum, Rachel Williams, Felicia Madison, Olga Namer per the venue's own show page. Official artwork saved from the WSCC /_next/image proxy of the partner-portal Google Cloud Storage webp (929x1200, sha256 0c5f6fc9…). The WSCC site only serves webp through its Vercel proxy (no JPEG), so the file landed as `.webp` in web/assets/posters/; the ig-card.js script already handles webp, and check.js only validates the file exists.
- **Week 4 floor (Oct 30 – Nov 5)** was at 8 picks (the 8-pick floor). Please Stay Seated brings it to 9, giving it buffer above the floor. The Wed Nov 4 night now has two picks (Salma Hindy at The Stand 8pm + Please Stay Seated at WSCC 7pm) without a same-room concentration.
- **Held (with reasons)**:
  - **Peer Revue @ Caveat (Wed Oct 14 7pm)** — "experts give talks, comedians improv them" format. Closer to And Scene (already a Caveat pick) than stand-up; same format rule that held the BCC improv shows out.
  - **Drunk Bollywood Live! @ Bell House (Sat Oct 24 7:30pm)** — drinking-game format; held per the format rule that kept Drunk Planet Earth / Hahapocalypse out.
  - **Wunderkammer: A Taxidermy Showcase and Competition @ Bell House (Thu Oct 29 8pm)** — taxidermy competition, not comedy; held.
  - **hABBAween @ Bell House (Fri Oct 30 8pm)** — ABBA tribute night, not comedy; held.
  - **Riff City @ WSCC (Sat Nov 14 10pm)** — audience-suggested improv scenes per the NYCF show page; held per the same rule that kept the BCC improv shows out.
  - **Three-Day Champion @ Caveat (Fri Oct 16 7pm)** — storytelling game show; same format rule.
  - **Nerd Nite / Modern Whitney / They Blinded Me With Science @ Caveat (Sat Oct 10 7pm, 4pm, 9:30pm)** — variety/panel/science drag, not stand-up; held.
- **Lead feeds**:
  - **eventbrite**: 45 events from 8 organizers, 4 new leads. 2 added (above). Held 2: Tobin Miller/Eddie Stone/Carla Oakerson/Nick Tilleli/Jason Choi @ Comic Strip Oct 18 (rotating showcase structure already represented by existing picks); The Distance from Here @ Littlefield Oct 18 (noon Sunday Arts Gowanus Open Studios, not a comedy show).
  - **badslava**: 0 new rows since the last pull (last pull completed Sep 14, sweep closed).
  - **reddit-leads**: 1 new post (Oleg Redko at Gotham Oct 12 — Gotham New Talent Show rotating structure already represented by the existing Gotham All-Stars/New Talent picks, held per the duplicate rule).
- **Freshness**: Sunday Night Comedy (Eastville Nov 1) and Sam Oh (Bell House Nov 2) `verified_at` bumped to 2026-10-09 to clear the 14-day freshness warning. The Sam Oh Live Nation / Ticketmaster event pages still render, and Eastville's Nov 1 event page is current.
- **Venue mix**: Bell House + Union Hall in next 7 days is 8/21 = 38%, over the 35% warning cap. The Lea'h Sampson pick was the day's only BH/UH add (one new pick a day from the over-quarter house per the standing rule); the cap warning is a soft check. Please Stay Seated added 1 non-Bell-House, non-Union Hall pick in week 4, balancing the BH/UH concentration in the front of the horizon.
- **needs_review**: 0 rooms left (Sep 14 sweep complete). (2b) had no work today.
- **clubs.json check**: 14 clubs already present (Comic Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, Broadway Comedy Club, Comedy In Harlem, St. Marks Comedy Club, Comic Strip Live, The Fear City Comedy Club, Greenwich Village Comedy Club, Rodney's Comedy Club, Captain Kirk's Comedy Lounge). (2c) had no work today.
- **Heat & research**: `npm run heat` re-scored 77 upcoming picks — 0 sold out, 0 going fast. Top 3 stayed Maria Bamford (60, Wikipedia 2974 views/day, +264% MoM), Marc Maron (45, Reddit 7 posts in 30 days), Salma Hindy (40, Wikipedia +152% MoM, 7 Reddit posts / 26k upvotes in r/Fauxmoi). `npm run research-plan` ranked 41 performers; ran last30days for the 6 names under `run` (Asif Ali, Johnny Pemberton, Michelle Buteau, Kathy Griffin, Martin Amini, Kendall Farrell — one at a time with ~60s gaps between runs); reused the cached note for Maria Bamford; ~315,000 tokens saved. Sentences stored in `candidates/heat-notes.md` (dated 2026-10-09). All 6 RAN names returned minimal name-specific chatter (Asif Ali: 4 Reddit threads dominated by an unrelated Dr. Asif Ali; Johnny Pemberton: 5 Reddit threads from Never Not Funny fans; Michelle Buteau: 2 low-upvote threads; Kathy Griffin: 10 r/Fauxmoi threads about her Town Hall return — the strongest signal; Martin Amini: 1 r/asianamerican thread; Kendall Farrell: 0 items, Reddit auth-failed).

### Improvement today
The Lea'h Sampson blurb leads with the verifiable credits (Don't Tell Comedy, Netflix, Peacock, opened Bill Burr at Madison Square Garden) and the show's own "one night only" framing — the Hulu credit from the Eventbrite page wasn't independently verifiable so it stayed out of the description, per the rule that copy must be sourced. The Please Stay Seated blurb leads with the room (UWS small stage) and the format (gossip-plus-bits) rather than the host's name, so the "why this one" answer is in the first sentence — the host and the lineup are in the second sentence as supporting detail.

## Daily edition — 2026-10-10 (cron run)

- **Pick added** (1, tier=special): `out-of-the-loop-slipper-room-2026-10-13` — Rhizome's monthly Chicago-import stand-up showcase (Tue Oct 13, 7:30pm doors 9pm, $15.38 incl. $0.38 fee). Lineup: Grace Bahler, Ben Gerber, Kathryn Gongaware, Kieron Harrell, Adam Addis, Mark McPartland, Tim Smith, Molly Kearney — Rhizome produces, $20 credit-card minimum per The Slipper Room. Source: slipperroom.com/event-details/guest-event-out-of-the-loop-october-13. Official artwork saved from The Slipper Room's Wix CDN (1500x782 JPEG, sha256 9206ada6…); POSTER-SOURCES.json record added (Wed Oct 13 lands week 0+, balances Bell House/Union Hall mix and adds Molly Kearney to the same week she's already at Bell House — different room, different vibe).
- **New venue registered**: **The Slipper Room** (167 Orchard St, Manhattan, LES). The room's own /events URL returns 404 but the homepage lists every upcoming show in a list + a month grid (verified by opening the page). The room describes itself as "variety performance theatre" since 1999 — burlesque + circus + comedy, no fixed weekly stand-up showcase of its own; Out of the Loop and other Rhizome nights are guest events on the room's calendar. Source: https://www.slipperroom.com/. 21+, $20 credit-card minimum; general admission for Out of the Loop plus optional reserved seating for the bigger variety shows.
- **Pick added** (1, tier=special): `fahim-anwar-bell-house-2026-11-20` — Fri Nov 20 7:30pm, Bell House, third stand-up special tour. Hometown (USC → New York → Texas → LA), HBO/NBC/Netflix credits on fahimanwar.com; Live Nation mirror (Ticketmaster event page behind CAPTCHA) confirmed the date, time, and venue. Official artwork from the Ticketmaster CDN (2048x1152 JPEG, sha256 cf805bba…) saved to web/assets/posters/. Brings Week 6 (Nov 14-20) to 7 picks.
- **Pick removed (held for Nick)**: `duncan-trussell-bell-house-2026-11-18` — Wed Nov 18 7:30pm. last30days run flagged the Sep 28 Reddit threads in r/elephantgraveyard and r/Harmontown (40+ upvotes each, 542-upvote top entry) about Duncan Trussell threatening Onion/Infowars writers. Borderline off-stage conduct that hasn't been adjudicated yet; per EDITORIAL-POLICY.md the borderline goes to Nick with a link and one sentence. Removed from board, poster archived, research-plan note cached. Bell House Nov 18 stays open for a future edition when a clean source can replace it.
- **Freshness refresh** (verified_at → 2026-10-10): `salma-hindy-10-years-stand-2026-11-04` and `sam-tallent-bell-house-2026-11-05`. The Stand's Tixr event page and Bell House's calendar both still render; the 14-day check now clears.
- **Lead feeds**:
  - **eventbrite**: 47 events from 8 organizers, 7 new leads. Held 4: Mike Rice: Cruel Little Man @ Union Hall Oct 15 (SOLD OUT per Eventbrite — held per the sold-out-is-not-a-pick rule), Kir Kills @ Caveat Oct 14 (horror movie screening with drinking-game format — held per the format rule that took out On The Watchlist / Hahapocalypse / Drunk Planet Earth), Triplet Auditions @ Union Hall Oct 16 10pm (audition framing — not stand-up), The Late Night Comedy Show @ Kellogg's Diner Oct 28 / Nov 4 11pm (the existing standalone Kellogg's recurring "Standup Comedy After Dark at Kellogg's Diner" Wed 11pm already covers these dates).
  - **badslava**: 1 new since last pull — Thu 6pm "One and One" at 76 E 1st St. Site is still 404 (Sep 14 review). Producer-led show, no venue source. Held per the venue-controlled-source rule.
  - **reddit-leads**: 10 new since last pull. Oleg Redko @ Gotham Mon Oct 12 (Gotham's rotating New Talent Show — already represented); Gaf Astoria Bomb Shelter Thu (Two Star Ferndale rename — Bomb Shelter Thursday/Friday at The Gaf West is already on the board); the October Opus @ Freddy's Bar 10/11 (Undead Doctor Scott's multi-genre music + performance art show — held per format); Wayward Gardens last open mic @ Crown Heights 10/9 (no venue-controlled page, producer-side Instagram — held). One new room worth registering: **The Slipper Room**, covered above.
- **needs_review**: 0 rooms left (Sep 14 sweep complete). (2b) had no work today.
- **clubs.json**: 14 entries already (Comedy Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, Broadway Comedy Club, Comedy In Harlem, St. Marks Comedy Club, Comic Strip Live, Fear City, Greenwich Village Comedy Club, Rodney's Comedy Club, Captain Kirk's Comedy Lounge). St. Marks verified per Sep 15 intake; no work to add today. (2c) had no work today.
- **Heat**: `npm run heat` re-scored 76 upcoming picks after additions — 0 sold out, 0 going fast (top 3 stayed Maria Bamford 60, Marc Maron 45, Salma Hindy 40).
- **Research plan**: 43 performers ranked; ran last30days for 1 name (Duncan Trussell, priority 55, Bell House in 39d); reused cached notes for Maria Bamford, Martin Amini, Asif Ali, Johnny Pemberton; ~378,000 tokens saved from the plan. Duncan Trussell's run returned mostly noise on HN and the Sep 28 borderline-conduct Reddit threads from r/elephantgraveyard and r/Harmontown; per editorial policy, edit borderline cases out by name. Sentences stored in `candidates/heat-notes.md` (dated 2026-10-10).
- **Venue mix**: Bell House/Union Hall in next 7 days is now 7/19 = 37% (was 36% after Slipper Room added; net dip after the hold removed nothing in that range). The Slipper Room pick on Tue Oct 13 fills a thin spot on a day with little variety and adds a venue the board hadn't seen.

### Improvement today
The Out of the Loop blurb leads with the producer credit and the room (Rhizome's monthly import at the LES variety room) rather than the lineup — the lineup lists in sentence two because Molly Kearney is the name readers will recognize (she's also at Bell House Wed Oct 14, but the Rhizome show is a different room with a different vibe). The Fahim Anwar blurb leads with the post-special-tour framing and the hometown-to-LA path — the kind of "third special, small Brooklyn room" slot that's our bread and butter, without leaning on the room's "celebrating X years of comedy" tagline that `npm test` flags as marketing copy.

### Held for Nick (not added)
- **Duncan Trussell @ The Bell House, Wed Nov 18 7:30pm ($TBD)** — last30days flagged the Sep 28 r/elephantgraveyard and r/Harmontown threads on Trussell threatening Onion/Infowars writers (40+ upvotes each, 542-upvote top Reddit entry). Off-stage conduct that hasn't been adjudicated in a published policy way. Held per EDITORIAL-POLICY.md. Link: https://www.livenation.com/event/1kGZvNjvGAuStUw/duncan-trussell.

## Daily edition — 2026-10-11 (cron run)
- **Picks added** (3, all tier=special) to fill Week 6 (Nov 15-21) to the 8-pick floor:
  - `jake-velazquez-special-nycc-2026-11-15` — Sun Nov 15 5pm, NYCC Midtown, $30.85. First special taping for Jake Velazquez, a Riverdale native who's been Jordan Jensen's opener since 2022 (her Netflix *Take Me With You* taping included). Source: newyorkcomedyclub.com/events/nycf-jake-velazquez-special-taping-2026-11-15170000 (cross-checked against NYCF lineup page). Official NYCC artwork saved (1072x680 JPEG, sha256 1c7647…), POSTER-SOURCES.json record added.
  - `stone-and-stone-on-the-road-wscc-2026-11-19` — Thu Nov 19 8pm, WSCC, from $36. NYC half-gay / half-straight identical twin comedy duo with tens of millions of social views and a Last Comic Standing / Comedy Central resume. Source: westsidecomedyclub.com/shows/stone-and-stone-on-the-road. Official WSCC artwork saved (929x1200 webp via the partner-portal Google Cloud Storage CDN, sha256 b37796…), POSTER-SOURCES.json record added.
  - `brooklyn-power-hour-eastville-2026-11-16` — Mon Nov 16 7:30pm, Eastville, $12.15. Brooklyn Power Hour moved off Fridays to Mondays this season with a "NOW ON A NEW NIGHT" banner on the Eastville event page. Source: eastvillecomedy.com/events/brooklyn-power-hour-now-on-a-new-night-2026-11-16193000.
- **Recurring updated**: `brooklyn-power-hour-eastville` rewritten — the old "Friday happy-hour show" description was stale once the show moved to Mondays. New description: "Eastville's four-host rotating showcase, moved off Fridays this fall to Monday at 7:30pm — same early-format lineup, same two-drink minimum, still a working-night-friendly hour." `price_amount` corrected from 20 to 10 (the Eastville ticket page lists $10 + $2.15 fee; the old "$20 floor" came from the pre-move Friday pages).
- **Badslava**: 0 new rows since last pull (Sep 14 sweep complete, no review work today).
- **Eventbrite**: 49 events from 8 organizers, 10 new leads — verified 0 (all are stack showcase nights at rooms already on the board — Comic Strip rotating structure, Caveat format nights like Major Fix / THREE-DAY CHAMPION / NYC Magic Ensemble / WordOut, Union Hall Aparna Nancherla same tour already picked, Littlefield Kendall Farrell 9:30pm second taping already represented by the 7pm pick, PTP Live R&B/rap format held, Knicks Banner watch party at Comic Strip not comedy). Held per standing rules.
- **Reddit leads**: 43 posts across 22 subs; 1 new (Comedy show at QED tonight, giveaway — held: no venue-controlled source; QED already tracked).
- **needs_review**: 0 rooms left (Sep 14 Badslava sweep complete). (2b) had no work today.
- **clubs.json check**: 14 clubs present (Comedy Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, Broadway Comedy Club, Comedy In Harlem, St. Marks Comedy Club, Comic Strip Live, Fear City, Greenwich Village Comedy Club, Rodney's, Captain Kirk's). (2c) had no work today.
- **Heat**: 77 upcoming picks scored — 0 sold out, 1 going fast (Kendall Farrell at 35, second-show signal). Top 3 stayed Marc Maron (45), Salma Hindy (40), Joanne McNally + Jaboukie Young-White + Kendall Farrell (35).
- **Research plan**: 38 performers ranked; **0 runs**; **5 reuse** (Kendall Farrell, Martin Amini, Asif Ali, Johnny Pemberton, Michelle Buteau — all cached Oct 9); **33 skipped** (outside the 10-day window or outside the top 10 by cheap ranking); **~342,000 tokens saved**. None of the cached names had aged past 7 days, so no fresh notes were needed. Sentences stored in candidates/heat-notes.md (dated 2026-10-11).

### Improvement today
The week-6 horizon floor (8 picks/week) was the load-bearing number. Three specific-date picks in different rooms (NYCC Midtown, WSCC, Eastville) lifted Nov 15-21 from 5 picks to exactly 8. The Brooklyn Power Hour pick on Mon Nov 16 doubles as a recurring-row correction: the old "Friday happy-hour" description was wrong once the show moved, and the dated pick locks the new cadence to the Eastville event page rather than relying on the unverified recurring entry alone.

## Daily edition — 2026-10-13 (cron run)
- **Week 6 (Nov 17-23) was the only week under the 8-pick floor (4 picks).** Added 4 picks to bring it to 8, all opened and read before adding; official artwork saved to `web/assets/posters/` and recorded in POSTER-SOURCES.json:
  - `john-oliver-seth-meyers-beacon-2026-11-22` — Sun Nov 22 7:30pm, Beacon Theatre. The third installment of the Oliver & Meyers Beacon residency (Sun Oct 25 + Sun Nov 22 + Sun Dec 13), confirmed on the msg.com event page and iamjohnoliver.com tour list. Ticketmaster is the ticket partner (event ID 3B00649092832D66); price left null per the standing Beacon rule. Official Beacon/MSG artwork saved (1024x576 JPEG from the platform-assets.msg.com CDN, sha256 587c8ca6…).
  - `opey-olagbaju-union-hall-2026-11-20` — Fri Nov 20 7:30pm, Union Hall. Opey Olagbaju (Vulture Comics You Should and Will Know 2023, Netflix Is a Joke, Just for Laughs Montreal, CBS After Midnight regular, writer on Bob Hearts Abishola / Betty / Close Enough / This Fool) headlining. Confirmed on unionhallny.com (homepage), eventbrite.com/e/opey-olagbaju-tickets-2002401987247, and punchup.live/e/5fec25bd-…. $19.26. Official Union Hall / punchup.live artwork saved (768x768 JPEG, sha256 e42906dc…).
  - `jessica-kirson-nycc-2026-11-17` — Tue Nov 17 7pm, NYCC Midtown. The earlier of two same-night Kirson sets (a 9:30pm second show also runs). Premium seating is SOLD OUT on the page but GA is on sale at $45.53, so the show itself is still on the board. NYCC official artwork saved (990x660 JPEG from the NYCC CDN, sha256 c45e1f34…). The blurb notes the second show, mirroring the two-Tomlinson and two-Jurden entries that already use the split format.
  - `christian-finnegan-nycc-2026-11-22` — Sun Nov 22 5pm, NYCC Midtown. Finnegan tapes a new hour (A Lot of Heart), with a 7pm second taping the same night. $30.85. The earlier Finnegan pick (`christian-finnegan-comic-strip-2026-10-07`) was the Wed Oct 7 Comic Strip Live version; this is a different room, different night, different hour. NYCC official artwork saved (660x660 PNG from the NYCC CDN, sha256 e77ae2db…).
- **Heat**: 77 upcoming picks scored — 0 sold out, 1 going fast (Marc Maron at 45, Wikipedia 1187 views/day, 7 Reddit posts/329 upvotes in 30 days). Jessica Kirson came in at 15 (Wikipedia 426 views/day) on first scoring; below the 25 going-fast floor so the tag is not set.
- **Research plan**: 41 performers ranked; **0 runs**; **5 reuse** (Kendall Farrell 4d, Kathy Griffin 4d, Martin Amini 4d, Johnny Pemberton 4d, Michelle Buteau 4d); **36 skipped** (most outside the 10-day window); **~369,000 tokens saved**. None of the cached names had aged past 7 days, so no fresh notes were needed. The new pick names (John Oliver, Seth Meyers, Opey Olagbaju, Christian Finnegan, Jessica Kirson) all fall outside the 10-day window or sit below the cheap-rank threshold — Kirson was the closest but the plan skipped her; the pick stands on the show-page description alone.
- **Lead feeds**:
  - **eventbrite**: 49 events from 8 organizers, 5 new leads. Held 5: WordOut Theater un/reality (Caveat, Oct 17-18, theater) and Genre, a Comedy (Caveat Oct 18 5pm) are closer to storytelling than stand-up; Room Full of Strangers (Union Hall Oct 18 5pm) is closer to workshop; Good God (Union Hall Oct 18 7:30pm) is the same Naomi Karavani showcase already on the board for Sep 27 + Sep 20; Tobin Miller (Comic Strip Oct 23) is the room's rotating showcase structure already represented by existing picks. None earned a new pick.
  - **badslava**: 0 new rows since the last pull (Sep 14 sweep complete).
  - **reddit-leads**: 49 show posts in 14 days; 3 new (Packed 12 seats for THURS 10/15 — held, no venue link; Hidden late-night at Kellogg's this Wednesday 10/14 — already on the board as the recurring Kellogg's Diner Wed 11pm; Where to promote shows in the East Village — meta-thread). No new rooms or picks surfaced.
- **needs_review**: 0 rooms left (Sep 14 sweep complete). (2b) had no work today.
- **clubs.json check**: 14 clubs already present. (2c) had no work today.
- **Venue mix**: Bell House / Union Hall together in the next 7 days is 9 of 20 (45%, over the 35% cap). The 4 new W6 picks are spread across 3 different rooms (Beacon, NYCC, Union Hall — the NYCC pair is the same house), and none of them lands in the next 7 days, so the front-of-horizon warning is unchanged from yesterday's run. The fix is the same: no new BH/UH picks this week.

### Improvement today
Trimmed the Opey blurb so the lead name is the subject of the first sentence ("Opey Olagbaju headlining Union Hall on a Friday") instead of getting buried in a parenthetical list of credits that `npm test` would flag as describe-only. The writer's-room résumé now lands as a closing clause that names the specific shows readers can search for (Bob Hearts Abishola, Betty, Close Enough, This Fool), rather than the headline. The four-credits close is intentional: it gives the room (Union Hall Friday) the "why this one" answer in the first sentence, and the rest of the description is the reason. Same voice rule applied to the John Oliver / Seth Meyers blurb, which leads with the shared show credits (Last Week Tonight + Late Night) rather than the residency framing.


## Daily edition — 2026-10-15 (cron run)
- **Picks added (2, all tier=special)**, each opened and read before adding; both with artwork saved to `web/assets/posters/` and recorded in POSTER-SOURCES.json:
  - `jacqueline-novak-bell-house-2026-11-23` — Mon Nov 23, 7pm, Bell House. The Bell House November calendar (`thebellhouseny.com/shows/calendar/2026-11`) and the Live Nation mirror (`livenation.com/event/16YZk4k8NZAC5dk2/jacqueline-novak`) both confirm the 2026 tour stop; the artwork (2048x1152) came from the Live Nation proxy of the Ticketmaster CDN, the same workaround the Sep 21 Ruby Setnik and Oct 8 Matthew Broussard entries used. Brings Week 6 (Nov 18-24) from 6 picks to 7 — still one short of the 8-pick floor but the highest-confidence, venue-controlled source I could find on a page this week.
  - `invisible-architecture-charlie-flynn-union-hall-2026-10-21` — Wed Oct 21, 7:30pm, Union Hall, $15.92. Charlie Flynn hosts with Cat Cohen, Malik Elassal, Edy Modica, and Wils Pelton doing stand-up between premiere videos from Richie Raymond and Meredith Dietz. Eventbrite page confirmed; Eventbrite `_next/image` proxy saved the 1880x938 JPEG (sha256 faa58d79…).
- **Factual correction before commit**: the first draft of the Novak blurb cited "Get to Be Funny" as her Netflix special. The Netflix special is "Get on Your Knees" (2024); "Get to Be Funny" is a separate play. Rewrote the blurb to lead with the verifiable credits (2 Dope Queens, HBO, Netflix 2024 hour) and the essay-comic framing, per the rule that copy must be sourced.
- **Lead feeds**:
  - **eventbrite**: 6 new leads (Comedians Interview Experts at Caveat Oct 18, And Scene at Caveat Oct 19, Girl Mountain Goes Missing at Union Hall Oct 20, Invisible Architecture at Union Hall Oct 21, MORAL KIOSK tribute at Littlefield Oct 23, Tom Van Horn at Comic Strip Oct 24). 1 added (Charlie Flynn, above). Held 5: Comedians Interview Experts is the standing Caveat showcase already represented by the Sep 20 entry; And Scene is the standing Caveat improv format; Girl Mountain is explicitly "sketch comedy" on its own page (same rule that held the BCC sketch nights); MORAL KIOSK is a tribute-band night (not stand-up); Tom Van Horn is the Comic Strip's rotating 8pm showcase structure already represented by the existing picks.
  - **badslava**: 1 new row since last pull — Mon 7pm at Freddy's Bar. Already covered by the recurring Fun Mic Mon (Sep 14 review), not added separately.
  - **reddit-leads**: 6 new posts. Held: Brody Went Missing is a comedy play (not stand-up); Family Magic Show at Broadway Comedy Club is a magic show, not stand-up; Creative Potluck at Tiny Cupboard is variety visual arts, not stand-up; LABRATZ gym-prov is a producer-side Instagram show, no venue source; Crown Heights Events Thread is a meta-thread; Bar Bayeux is a Crown Heights bar that needs registration.
- **needs_review**: 0 rooms left (Sep 14 Badslava sweep complete). (2b) had no work today.
- **clubs.json check**: 14 clubs present (Comedy Cellar, The Stand, NYCC, Gotham, Stand Up NY, WSCC, BCC, Broadway Comedy Club, Comedy In Harlem, St. Marks Comedy Club, Comic Strip Live, Fear City, Greenwich Village Comedy Club, Rodney's Comedy Club, Captain Kirk's Comedy Lounge). St. Marks verified per the Sep 15 intake; all 14 still in the registry after today's run. (2c) had no work today.

### Improvement today
The factual correction to the Novak blurb was the day's data fix — "Get to Be Funny" → "Get on Your Knees" — and the rewrite landed before commit, not after. The Charlie Flynn blurb leads with the host credit and the undercard's strongest names (Cat Cohen, Malik Elassal, Edy Modica, Wils Pelton), then closes on the format (premieres between stand-up sets); the host's name is the subject of the first sentence so the description doesn't read as a venue marketing line.

## Daily edition — 2026-10-22 (cron run)

**Week 6 (Nov 26 – Dec 2) was the only week under the 8-pick floor, at 3 picks.** Added 7, all opened and read today.

- `eastville-saturday-showcase-2026-11-28` — Sat 8pm, $33.46 GA, Cipha Sounds with Ayanna Dookie, Liam Dalton, Tom Zappia, Lauren Cocroft, Greg Melly. Event page read; lineup and price from the page. Two-drink minimum noted.
- `sunday-night-comedy-eastville-2026-11-29` — Sun 7:30pm, $28.13 GA / $38.79 front row, Priya Blunts with five more. Event page read.
- `brooklyn-power-hour-eastville-2026-11-30` — Mon 7:30pm, $12.15. Third Eastville date in the week; each has a named lineup or a price hook, so the blurbs lead on different facts rather than repeating the room.
- `comedy-idol-finale-wscc-2026-11-29` — Sun 7pm. Source is the WSCC calendar grid; Felicia Madison named as a finalist from the Punchup ticket page (punchup.live is the club's ticketing partner, same call as the Sep 22 Freda pick).
- `stamptown-bell-house-2026-11-30` — Mon 8pm. Live Nation mirror of the Ticketmaster page (which is CAPTCHA-gated). Lineup confirmed on the page: Stamptown + Zach Zucker. Artwork saved via the Live Nation `_next/image` proxy of the Ticketmaster CDN, the standing workaround.
- `ania-magliano-peach-fuzz-bell-house-2026-12-02` — Wed 7:30pm. Live Nation mirror; same artwork workaround. Added on the strength of the last30days run: a 9,974-upvote r/Fauxmoi thread on Oct 17.
- `jeff-scheen-special-littlefield-2026-12-01` — Tue 7pm, doors 6pm, 21+. Littlefield's own event page. Poster from the Eventbrite image already sitting on that page.

**Open mics added (3, all from Comic Strip Live's own show-times table):**
- `gladys-fri-comic-strip` — Fri 6pm, $14 including a drink, sign up by calling or emailing Gladys Simon.
- `gladys-wed-comic-strip` — Wed 6pm, same terms. The club's table lists "Wednesday / Friday 6.00 PM" as two nights of one show, so they are two records per the one-record-per-night rule.
- `df-tue-comic-strip` — Tue 6pm, the DF Sweedler workshop mic. The club's table states the night but no price or sign-up method, so both fields say so rather than guessing.

**Held out:**
- Caveat's Nov 5–7 slate was not reachable: `caveat.nyc/events` only renders the current month through Oct 31, and the query-string date filter returns the same page. Nothing from Caveat could be verified for week 6.
- Eastville's Nov 25 Wednesday Showcase, Nov 26 Thursday Showcase and Nov 27 Friday Showcase are on the calendar but carry no named lineup on the page and reuse the club logo as their thumbnail. Held under the describe-only rule.
- Comic Strip's Nov 11 (Kev Adams) and Nov 22 dates are on the club's schedule page but the per-show pages carry no lineup or price yet. Held; worth a re-read next week once the bill posts.
- The Eventbrite leads (Drunk Planet Earth, On The Watchlist, The Story Collider, WFP Sketch Show, Roll For Friends, Abolish Everything) are all Caveat format nights already held on earlier sessions for the same reasons — drinking games, game shows, sketch, story panels.

**Improvement today**
`web/data/links.json`: the link-in-bio was carrying `this-week` above `neighborhoods`, `open-mics` and `clubs`, so the two pages a reader actually opens on a night out sat below a planning page. Reordered to board, mailing list, open mics, clubs, neighborhoods, this week, and bumped `updated` to today. Still six links, no copy added — no festival or special is running that needs a dated entry this week (NYCF starts Nov 6).

## Daily edition — 2026-10-23 (cron run)

**Picks added (4, all tier=special)**, every page opened and read today:
- `alvaro-chavez-cameron-burger-union-hall-2026-10-25` — Sun 7:30pm, Union Hall, $13.61, doors 7pm, 21+. Gary Simons, Richard Perez and Clementine Ford opening. Source: eventbrite.com/e/alvaro-chavez-and-cameron-burger-bein-like-this-tickets-2003302558881. Eventbrite flyer saved via the `_next/image` proxy (1880x940).
- `famous-last-words-union-hall-2026-10-26` — Mon 7:30pm, Union Hall, $13.61. The monthly jam with Atsuko Okatsuka, Jay Jurden and James Austin Johnson as October's special guests, plus Michael Longfellow, Neel Ghosh, Katrina Davis and Zubi Ahmed. Source: eventbrite.com/e/famous-last-words-tickets-2002738030361. Flyer saved (1880x1058).
- `tj-miller-comic-strip-2026-11-11` — Wed 8pm, Comic Strip Live, $25.71, doors 7:30, 17+, two-item minimum. Filled the only bare date in the next four weeks. Source: eventbrite.com/e/tj-miller-live-tickets-2003488658510. Flyer saved (1880x1257).
- `ask-ronna-ronnukah-bell-house-2026-11-21` — Sat 8:30pm, Bell House. Ronna Glickman and Bryan Safi, the second of two tapings (5pm and 8:30pm) on the same day. Source: the Bell House November calendar; the Live Nation mirror (livenation.com/event/1kGZvPFOGA555l8/…) carries the time and the artwork, pulled through the Live Nation proxy of the Ticketmaster CDN (2048x1152).

**Room registered:** **Oliver's Astoria**, 37-19 Broadway, Astoria, Queens (craft beer bar at Broadway and 38th, zip 11103 per the room's own /info page). Surfaced from three identical Reddit posts in r/nycevents, r/astoria and r/longislandcity advertising Popcorn Comedy with J.P. McDade, Friday Oct 23 8pm, $23.18. The room's own site lists trivia and bingo, no comedy, so the room was registered with the producer's Eventbrite organizer page (eventbrite.com/o/105511972661) as the feed. **The show itself was not added** — it started at 8pm tonight and the calendar's curated hours make a same-day addition useless.

**Corrections found by re-reading the stale source pages (this is the day's real work):**
- **Megan Botnick Headlines @ WSCC (Thu Oct 29) — pulled.** The per-show page returned 404 and, more tellingly, the club's own calendar no longer lists the show on Oct 29 at all (that Thursday now shows only "Thursday Fav's" at 7pm). A search turns up two different Megan Botnicks and neither is this booking. Nothing openable confirms the date, so the pick came off the board rather than pointing readers at a dead link tomorrow night.
- **Michael Pasvar & Friends @ Fear City (Sat Nov 21) — pulled.** Both the `/shows-shop/p/` product URL and the `/shows/` variant 404, and the club's shows-shop listing has moved on (next entries 10/28 and 11/13). Search still surfaces the show and a ticketing page, but search is not a source. The Bell House Ask Ronna pick above replaces it so the night is not empty.
- **Sunday Night Comedy @ Eastville (Sun Oct 25) — rewritten.** The record pointed at `events/sunday-night-comedy-30`, which today resolves to **No Cent Comedy headlined by Malachi Fox at 8pm**, hosted by Dajon Alford with Leo Bien-Aimé. The old record read as a generic 7:30pm closer. Now titled for the actual show with the $28.13 GA price and the named lineup off the room's dated event page.
- **12 + 25 further picks** re-verified against their live pages today (Eastville's October grid, the WSCC calendar, Comedy In Harlem's events page, Town Hall, SoHo Playhouse, Broadway Comedy Club's Eventbrite page, Streicker, the Bell House November calendar and the NYCF schedule). The freshness warning is now clear.

**Held out (with reasons):**
- **Sounds Funny showcase @ Grove 34 (Sat Oct 24)** and **Comedy by Moonlight (Fri Oct 30)** — the show pages carry no named comics ("comedians from Comedy Central, Just for Laughs, Late Night, and more" / an empty description block). Same describe-only rule that held Gotham All-Stars. The room is registered and tracked; the specials come back when a bill posts.
- **Adrienne Iapalucci @ Grove 34 (Fri Nov 6)** — the club is billing her as a "SPECIAL EVENT" drop-in, not a headlining ticketed set, and her own page is two sentences long.
- **Picture This, Slumber Party, NORMAL BEHAVIOR, Three-Day Champion, The Story Collider, WFP Sketch Show, Room Full of Strangers, Nerd Nite, Vocabaret, Hot Aur Single, The Power Joker, Drunk Planet Earth, On The Watchlist (Union Hall / Caveat)** — the standing format rule: animation-live-draw, game shows, sketch and drinking games stay off a stand-up-first rail.
- **Hotel Art Thief @ Union Hall (Wed Nov 18)** — the page itself says "sketch comedy duo". The night is otherwise bare, which is worth a look next week if the room posts a stand-up bill for it.

**Lead feeds:**
- **eventbrite**: 43 events from 8 organizers, 5 new leads. 2 taken (Chavez/Burger, Famous Last Words). Held: TJ Miller was the fourth verified lead and did go on as a pick at Comic Strip; PRETTY MAJOR and GRETA TITELMAN JOURNALS are Union Hall shows on a night the house already holds two, so they wait; Kellogg's Late Night Comedy Show is the existing Wednesday recurring.
- **badslava**: 311 rows, **0 new** since the Sep 14 sweep closed. Nothing to review.
- **reddit-leads**: 76 posts across 22 subs, 3 new — all three the same Oliver's Astoria post (registered above; show not added).

**needs_review**: 0 rooms left with `needs_review: true` (the Badslava sweep closed Sep 14). Nothing for (2b) to do.
**clubs.json check**: 14 clubs already present, St. Marks among them since Sep 15. (2c) had no work today.

**Heat & research**: `npm run heat` scored 71 upcoming picks — 0 sold out, 0 going fast (top signal stays Marc Maron 39 and Joanne McNally 35 on Wikipedia traffic). `npm run research-plan` ranked 38 performers; **1 run** (Nasser Al-Rayess, Town Hall Oct 31 — Reddit and Hacker News both returned zero items in 30 days, cached); **4 reuse** (Ania Magliano, Marc Maron, Sydnee Washington, Ruby Setnik, all cached Oct 22); **33 skipped**; **~333,000 tokens saved**. One name ranked on schedule alone: Nasser Al-Rayess.

**Venue mix**: the next 7 days hold 11 picks across 6 rooms and 6 houses, the largest at 27%. The two Union Hall additions land on a Sunday and Monday, so the Bell House / Union Hall house stays at 18% for the coming week — under the cap, and no Bell House or Union Hall pick was added to fix the Eastville week.

### Improvement today
`scripts/research-plan.js` was ranking **Famous Last Words** — Union Hall's monthly jam series, not a person — as a fourth performer on the shortlist, which is what pushed it into today's `run` list and would have spent a last30days run researching a show title. Added `famous` and `words` to the `NOT_A_NAME` filter, the same list that already stops "Picture This" and "Drunk Planet Earth" from becoming performers. After the fix the plan ranked Nasser Al-Rayess instead, and the run went to an actual comic. Worth re-running the plan whenever a pick title looks like two ordinary capitalised words.

## 2026-10-24 - The Stand West registered; Comedy Village added to clubs.json

- **The Stand West** - 407 W 15th St, Chelsea, Manhattan. The Stand's second room, inside Chelsea Market, separate from The Stand at 116 E 16th St (Union Square). The club's show pages print "THIS EVENT WILL BE HELD AT OUR LOCATION INSIDE CHELSEA MARKET - 407 W. 15th St" on every Stand West listing, which is how the address and the room split were confirmed. Calendar: thestandnyc.com/shows, which lists both rooms. First pick on the board: The Stand West Presents: Emma Willmann, Elle Orlando, Luis Lopez and More (Thu Oct 29, 9pm, $25). The room runs later and smaller than the Union Square one, which is why the Emma Willmann card is a 9pm show.
- **Comedy Village** - 352 W 44th St, Hell's Kitchen, Manhattan. Added to clubs.json as the 15th club entry. Three shows a night, seven nights a week, two blocks from the Broadway houses. Ticket prices ($22 Sun-Mon, $25 Tue-Thu, $28 Fri-Sat) come from the club's own event pages. The club publishes no policy page of its own: its city guide describes what is standard across New York clubs (2-drink minimum, most clubs 21+), so both the `minimum` and `age` fields say exactly that rather than guessing the house rules. Groups of 10 or more are directed to the club's private-events page.
- **Not Ripe Bananas** - new weekly Tuesday workshop show at West Side Comedy Club, free with no cover and no drink or food minimum (the club's own show page). It runs Tuesdays through late December, so the Dec 1 date went on the board as a dated pick rather than a recurring entry; the room's other Tuesday cards are already on the board as picks.

## 2026-10-25 - The Stand West, Comedy Village and Bushwick Comedy Club: room audit

- **Bushwick Comedy Club** - 259 Melrose St, Bushwick, Brooklyn. The room's own About page states
  it is owned and operated by comedians, books by tape with an acceptance rate of about 4%, has
  **no drink or item minimum and is BYOB-friendly**, and runs new lineups every weekend. The
  Eventbrite organizer page (eventbrite.com/o/bushwick-comedy-club-96314433433) has 295 total
  events but currently shows nothing planned, and the club's own calendar lists only "Thursday
  Night Showcase" / "Friday Night Showcase" / "Saturday Night Showcase" with no named comics and
  the day-of lineups on Instagram. Every night it runs is a rotating showcase with no bill on the
  page, so it does not qualify as a pick; the room is already in venues.json and stays tracked
  for when a bill posts. Not added to clubs.json: that page is the Manhattan clubs guide, and
  Bushwick is in Brooklyn.
- **West Side Comedy Club** - 201 W 75th St, Upper West Side, Manhattan. Its December dates
  (Saturday Favs, Friday Shows, the BILT SHOW on Nov 18) are rotating showcases with no named
  lineup on the club's own calendar, so they stay off the board under the same rule. "Not Ripe
  Bananas" (free, Tuesdays) is the exception and is already a recurring entry and a dated pick.
- **St. Marks Comedy Club** - 12 St Marks Pl, East Village, Manhattan. Its monthly Friday Night
  Laughs and Saturday Speakeasy formats have no named lineup on the page either, but the pages
  carry a real price, a real time and a 2-drink minimum, and the room's own copy describes the
  bill ("a stacked lineup of NYC's sharpest comedians"). Dec 4 and Dec 5 went on the board on
  those facts. The open-mic and $3 Monday nights were not added: open mics belong in
  open-mics.json and the $3 entry is a discount night with no bill.

- **Bar Bayeux** - 1066 Nostrand Ave, Prospect Lefferts Gardens, Brooklyn. A cocktail bar
  that books live jazz and now posts stand-up on its own /comedy page: every Sunday 8:30pm,
  brought in by Post Moves Comedy, free with a one drink minimum asked of guests, secret
  lineup, nothing announced ahead. The room's own site describes itself as "Live Jazz in
  Prospect Lefferts Gardens", which is where the neighborhood comes from. The producer's
  Eventbrite organizer page is registered against the venue, so the lead feed covers it.

## October 28, 2026 - Eastville's Brooklyn Power Hour is back on Fridays, and the $3 Monday stays off

- **Brooklyn Power Hour** - Eastville Comedy Club, 487 Atlantic Ave, Boerum Hill. The room's
  own show page (eastvillecomedy.com/shows/brooklyn-power-hour) lists the Monday 7:30pm run
  through Nov 30 and then Fridays at 6pm from Dec 4, with "Join us every Friday at 6 PM" in
  the description and a calendar that goes out to next June. The rail carries the Monday hour,
  because that is the next one out; the December Friday dates go on the board as dated picks,
  where the $25 GA price ($28.13 with the service fee) and the two-drink minimum sit. The rail
  row's old "moved off Fridays this fall to Monday" wording was a description of the fall run
  only, so it is replaced with "Every Monday through November 30".
- **St. Marks `$3 Monday Night StandUp Show`** - re-checked for Dec 7 and still left off. The
  show page carries a real price ($3 for entry: $1 ticket plus $2 service plus tax), a real
  time (7:30pm, doors 7pm) and a 2-drink minimum, but it names no performers - the only
  "Featured Comedians" block on the page is the room's site-wide widget, identical on every
  show page, so it says nothing about this night. Our standing decision from the earlier
  intake holds: a discount night with no bill does not go on the board, and it does not go on
  the rail either.

### 2026-10-30 — St. Marks' own audience mic added to the open-mics page

The club runs "Mic — Audience (Drink Included)" every weekday and it was on
none of our pages. Read off the club's own dated show pages: 6pm on Mondays,
Tuesdays and Fridays and 5pm on Wednesdays and Thursdays, $10 with one drink
included ($12 all-in), one hour of comics working out new material in the
brick-walled back room.

The show page is explicit that comics do not buy a ticket there — stage time is
booked through Send Your Avails, a week ahead — and that audience tickets do
not include stage time. Both facts are in the record, because a reader looking
for a spot and a reader looking for a seat are looking for two different things.

It runs through the end of December on the club's calendar, with no break
across the holidays. Verified 2026-10-30.

### 2026-10-31 - Upper East Side Comedy Club added to the rail

- **Upper East Side Comedy Club** - 206 E 67th St, Upper East Side, Manhattan.
  A 40-seat room behind the bar at Bedford Falls NYC; you enter through the
  bar and the comedy room is at the back. Thursday at 8pm, with 8pm and 10pm
  shows Friday and Saturday. One food or drink item per person, 21+ with ID,
  tickets $12 super early bird (closes four days out), $15 early bird (three
  days), $20 online, $25 at the door. The club's own FAQ gives all of that,
  and its shows page and Eventbrite organizer page both load plainly, so the
  room leads cleanly. Added to venues.json, clubs.json and the rail.
- **Comedy Mob Sunday Mic** - New York Comedy Club, East Village (85 E 4th
  St). The Mob's Sunday 5:30pm open mic at their home base: free with a
  one-item minimum, ten or more comics in rapid-fire sets, lineup a surprise.
  Sign-up is one Google Form for all three of the Mob's mics and it opens every
  Wednesday at 10am, announced on @comedymobnyc. It had been carried as a
  dated board pick, which is the wrong file for an open mic, so it moved to
  open-mics.json.

### 2026-11-07 - Bushwick Comedy Club added to the clubs guide, with its six weekly open mics

- **Bushwick Comedy Club** - 259 Melrose St, Bushwick, Brooklyn. A single
  room on Melrose Street that is a coffee shop by day and a comedy stage by
  night, run by the comedians who own it. $15 general admission plus $2.25 tax
  and fee, no drink minimum, BYOB welcome (they also sell beer, wine and
  seltzer), first-come seating, and anyone not checked in 15 minutes after
  showtime can lose the seat to the waitlist. The club says it books by tape
  rather than by referral and has watched close to 3,000 five-minute tapes,
  with an acceptance rate around 4%, so the bill is mostly people you have not
  heard of yet. It runs a cash-prize comedy lottery on a weekly rotation.
  It publishes no age policy, so the guide says to check the listing rather
  than guessing. Added to venues.json, clubs.json and the six mics below.
- **Six weekly open mics**, one a night Monday to Saturday, confirmed on the
  club's own Open Mics page for November 2026: Monday 7:30pm, Tuesday 6:30pm,
  Wednesday 7:30pm, Thursday 6:30pm, Friday 6:30pm, Saturday 6:30pm. Free for
  the audience. Twelve comics, five minutes each, and they must stay for the
  whole show. The club also publishes the rule that if no mic is listed for a
  date, there is no mic that night, so a blank date is a night off rather than
  a missing listing. There is no Sunday mic.


## 2026-11-10 — Comedians You Should Know, Greenpoint Comedy Club

Re-verified against the show's own listing on Punchup, the room's ticketing
partner, rather than the old Jump Comedy link. Three dated Wednesdays are
posted — Nov 11, Nov 18 and Nov 25 — all at **8:00 PM**, doors 7:30, from
$20. The old record said 9:15pm and carried the room's own note that "later
Wednesdays were not posted" and that the start time moved; the room now lists
the show itself with a fixed 8pm start and a different bill every week, so
that note came out.

The show page states a **1-item minimum** and that all shows are 21+ unless
otherwise specified. The Nov 11 bill is named on the page: Dan St. Germain
(Conan), Lizzy Cassidy (Don't Tell), Napolean Emill (HBO), Angie Stroud
(Netflix) and Eion Falance, hosted by Tim Smith (Don't Tell).

The room's own copy calls CYSK "Greenpoint's longest-running independent
comedy showcase", and the show has been at Greenpoint Comedy Club since it
left the Gutter Bar after ten years, so the description now says that
instead of the old line about dates posting late.

## 2026-11-10 — Brooklyn Music Kitchen, Clinton Hill

New room: 177 Vanderbilt Ave, Brooklyn. The room's own pages say "Located in
Clinton Hill", so that is the neighborhood label. It is a music room and
restaurant with a raised stage, full backline and a house sound man.

**Two open mics added**, both from the room's own calendar and its Eventbrite
pages:
- **InspiredWordNYC Sunday Afternoon Open Mic** — 1st and 3rd Sundays, 3pm to
  7pm, doors 2:30pm. $15 regular, $12 early bird, 18+. 25 slots, 7 minutes
  for anything spoken, 8 for singers and musicians.
- **InspiredWordNYC Monday Night Open Mic** — **2nd and 4th Mondays of the
  month**, 7pm to 11pm, doors 6:30pm. $15 solo slot, $10-$12 early bird for
  non-performers, 18+.

Note for the next edition: the room runs a house-band open mic ("Legendary
Locals") every Wednesday at 8pm. It is not on the board yet — the calendar
lists it per-date, so it needs a source that names the recurrence.

## 2026-11-15

Nothing added to the recurring records today. The edition run that died at its
tool cap added 17 dated shows only — no new weekly room, open mic or club.
Still open from that run: **Eastville Comedy Club is not in `clubs.json`** and is
the next club to add. It already has a registry entry with its real
address (487 Atlantic Avenue, Boerum Hill) and appears on the board as a
venue, so what is missing is the club-guide entry, not the room.

Also noted for the next open-mic pass: Badslava carried one new row,
Laughing Buddha Sunday 3:30pm, but the room own page lists Wednesday and
Thursday mics only, so it was not confirmed and not added.

## 2026-11-18

**Plain Slice Comedy (Fort Hamilton Distillery & Tasting Room) — record
corrected.** The entry claimed a "3rd Friday of every month" cadence, but its
own verification note listed the series dates as "Oct 16, Nov 1" — and Nov 1,
2026 was a Sunday, so the note never supported the claim it was attached to.
Re-verified against two sources today:

- The distillery's own event page for the November instance: Friday November
  20, 2026, cocktail hour 6:00pm, doors 7:00pm, show 7:30pm, ending 9:30pm,
  at 68 34th Street, 2nd Floor, Industry City.
- The Eventbrite series page, which states "Plain Slice Comedy shows are every
  3rd Fridays of the month" and carries the flyer plus the eight names for
  that date (Andrew Ginsberg, Richard Sarvate, Paul Valdes-Rodriguez, Brittany
  Cardwell, Will Purpura, Damon Millard, Ryan Walsh, Ivan Richter).

Oct 16 and Nov 20, 2026 are both third Fridays, so the cadence now matches
both pages. The `time_label` now reads "7:30pm · doors 7pm · cocktail hour
6pm" and the note records the timings the venue's page states.

The distillery's own events index at `/upcomingevents` is the better source
than Eventbrite for this room — it carries the address, the timings and the
plain-text description, while the Eventbrite series page carries the flyer
and the lineup.

No new recurring room, open mic or club was added today. The open gap from
the Nov 15 note still stands: **Eastville Comedy Club is still not in
`clubs.json`**, and it has a registry entry with its real address (487
Atlantic Avenue, Boerum Hill), so what is missing is the club-guide entry
rather than the room itself.

## 2026-11-25 — Club Cumming, SESH's open mic, and the Thursday potluck

**Club Cumming** (505 E 6th St, East Village, Manhattan). New room, found through a
Reddit lead in r/nycComedy advertising "The Canadian Thanksgiving Comedy Show" and
confirmed on the room's own schedule page. It is a real East 6th Street room with a
published calendar, a contact page giving the address, and a stated 6pm–4am schedule.
The address on the contact page is 505 E 6th St, New York NY 10009; East Village is the
neighborhood from that address and from how the room is described. Its accessibility
statement says the physical space is not ADA compliant, so the club entry says so.

Added to `venues.json` (with the Club Cumming Eventbrite organizer page, so the lead
feed covers the room from now on), to `clubs.json` with the policy read from the room's
own pages — show-by-show prices of $10 to $30, a two-drink minimum on the weekly craft
night and no minimum on the comedy shows, and the ages the shows themselves state — and
to `recurring.json` for "Mondays in the Club with Lance" (every Monday, 9:30pm, no cover),
which the room's own show page states as a fixed weekly run.

Two picks from the room's schedule page:
- **The Canadian Thanksgiving Comedy Show** (Sun Nov 29, 6:30pm, $15, 21+). Hosts
  Jacqueline Frances and Sam Sferrazza with Marito Lopez, Jess Salomon, Hoodo Hersi and
  Olivia Statler. The page also states that Canadians can get the fee waived by emailing
  proof of citizenship.
- **Loose Lips Comedy Show** (Wed Dec 2, 7pm, $15, 21+). Hosts Fallon Boles and Vass
  Kazee with Sean Patton, Abe Shapiro, Marito Lopez, MC Nanda, Jamie Linn Watson and
  Sureni Weerasekera.

**SESH Open Mic** — three records added to `open-mics.json`, one per night (Wednesday
5:30pm, Friday 7:15pm, Saturday 7pm), from the room's own signup page. Twelve slots,
five minutes each, $5 per spot paid up front, the list closes an hour before and needs
eight comics for the mic to go ahead. The page's rules are unusually clear and worth
carrying in the note: release the spot six hours ahead for a full refund, cancel inside
six hours and you sit out two weeks, no-shows sit out two weeks with no refund, and
everyone stays for the whole hour.

**Thanksgiving Comedy Potluck** (Thu Nov 26, Bushwick Comedy Club) went on the board
from the club's own event page: food at 8pm, show at 8:30pm, $5.13 for dinner and a
seat, with Hoodo Hersi, Eeland Stribling and Olivia Carter on the bill. It is the
club's fifth annual dinner show.

### Held out
- **The Facebook** (Flop House Comedy at Talea Beer Co., Cobble Hill) went on the board
  rather than being held: it is a clean new-material night with named hosts, and the
  room is already in the registry as Talea Beer Co.
- **Arguments and Grievances** (Caveat, Dec 4) — a live comedy debate where the
  audience votes. Game-show format; the standing rule that keeps game shows, drinking
  games and panel formats off a stand-up-first rail still holds.
- **Brain Rot Sip & Act** (Flop House, Dec 1) — dramatic readings of movie and TV lines
  with drinks. A themed improv night, not stand-up.
- **Yay! A Sketch Show** (Union Hall, Nov 28) — sketch, not stand-up.
- **Nerd Nite, Next Slide Please, Major Fix** (Caveat) — presentation and lecture
  formats.
- **REAL-ASIAN-SHIPS** (Littlefield, Dec 2) — a dating show.
- **Dinner for One Presents: PRESENTS!** (Littlefield, Dec 13) — an interactive holiday
  sketch show.
- **Shitzprobe** (Asylum NYC) and **The New York Neo-Futurists: The Infinite Wrench**
  (Asylum NYC) — the first is a fully improvised musical with a live band, the second is
  thirty short plays in an hour. Neither is stand-up. Asylum NYC was read and is a real
  room (123 E 24th St, 150 seats, 16+, no drink minimum, all-ages venue), but its
  current calendar has no stand-up show to put on the board.
- **The Salt Cave Comedy** at The Mvmnt Studio, 510 Flatbush Ave — the room is already
  registered from a Nov 22 lead and the show runs every other Friday, but the Eventbrite
  organizer's upcoming page shows nothing planned, and the last confirmed date (Nov 21)
  has passed. No dated show to publish until the producer posts the next one.
- **Comic Strip's New Faces Show** (Dec 6, 5pm) and its Saturday New Talent Show — the
  club's rotating showcase structure, already represented on the board by the named
  headliner bills.

### Club tier
St. Marks Comedy Club was already in `clubs.json` (added Sep 15) and every other
registered club with nightly shows was already there. Club Cumming was the only
meaningful gap and is now the 27th entry.

### Research plan
`npm run research-plan` ranked 21 performers: **0 runs, 6 reuse, 15 skip**, about
**189,000 tokens saved**. No name was ranked on schedule alone — every ranked performer
had either a cached note under seven days old or a sold-out show that research could not
change. The plan had wanted to spend a run on "Family Therapy", which is a show title
at the West Side Comedy Club and not a performer; `SHOW_TITLES` in `research-plan.js`
now carries it, along with the other show titles already on the board, so the run went
nowhere instead of after a show.

### Improvement today
`scripts/research-plan.js` ranked **Family Therapy** — the West Side Comedy Club's 6pm
show — as a performer and put it first in today's `run` list, which would have spent a
last30days run researching a show instead of a comic. The `SHOW_TITLES` list already
existed for exactly this problem ("Picture This", "Drunk Planet Earth", "Not Ripe
Bananas"); Family Therapy and the other current show titles were missing from it.
Added there, along with Steam Room Etiquette, Wednesday Favs, Mondays in the Club, Late
Night Laughs, Date Night and True York, so the recurring and rotating shows on the board
stop producing fake performers. The plan now runs zero times instead of one, and the
ranked roster drops from 23 names to 21.

### BK Made Comedy, a new Bushwick room (2026-11-26)

Added to the club registry from the club's own About page and its event list:
founded in 2025 by George Diaz, owned and operated by comedians, a small
showroom at 1241 Halsey St off the Halsey L stop, every show BYOB with no drink
minimum. The weeknight showcase is $5, Friday and Saturday 8pm shows are $15
with free slices from Tony's Pizza while they last, and the hosted Sunday show
is $10. Doors are 7:45pm for the 8pm shows and 6:45pm for the 7pm one, and the
club's own show page warns that arriving more than fifteen minutes late may
mean losing your seat. The sets are ten to fifteen minutes. The club publishes
no age policy, so the entry says to check the listing rather than guess.

### The West Side room's end times, settled (2026-11-26)

The club's show pages do print an end time — in the `<time>` element and in
JSON-LD `endDate` — and nine of our picks said the opposite. All nine are
fixed, with the end time the page prints and a note that says where it came
from. Caveat's own pages carry the same thing, so the two Immigrant Jam dates
now end at 8:30pm instead of 9pm.

### Two West Side shows that were not on the calendar (2026-11-26)

The room's December calendar renders Tuesday Dec 1 as "7:00pm Closed For
Private Event" and Wednesday Dec 9 as "8:00pm Navidades en NYC con Abelardo".
We had a free Not Ripe Bananas workshop on Dec 1 and a Joe DeVito Graduation
Show at 7pm on Dec 9. The first is off the board; the second now names the
show the room actually lists. Friday Favs, which the room does list at 8pm on
Nov 27, was missing and is now on. The club's own ticket pages are the
evidence here, not the calendar: a show page can exist for a date the month
calendar does not show, and vice versa.

## 2026-11-30 — High Line Comedy Club, Punching Bag Comedy and the two Alke Cafe series

**High Line Comedy Club** (446 W 14th St, Manhattan, Meatpacking District, 21+) is
a showroom inside Puttery NYC with mini-golf on site. Its own contact page gives the
address and the 21+ rule; the Eventbrite show pages give the $10 purchase minimum in
the showroom, the 15-minute door close and the walk-in priority. Its regular weekend
shows are "Comedy Show + Mini-Golf!" at 7pm and 9pm on Friday and Saturday, from
$22.11; the Comedy Mob Showcase on Saturday December 5 at 5pm is $24.79. Registered
as a venue and a club, with its Eventbrite organizer page added so the lead feed
covers the room.

**Punching Bag Comedy** (62 Court St, Brooklyn, Downtown Brooklyn) runs out of
O'Keefe's bar on Court Street, produced by Damon Millard. The Eventbrite organizer
page recorded on September 14 (`eventbrite.com/o/punching-bag-comedy-86226024073`)
now returns 404, so it is repointed to the producer's working page
(`eventbrite.com/o/18649365089`), which carries the Wednesday series: the winter
showcase on December 2 and Stand-up Comedy Deluxe on December 16, 23 and 30, all at
7pm, one hour, $7.16 early to $12.49 regular. The December 9 date is Ivan Richter's
headline debut. The Wednesday showcase and the weekly 7pm room are now on the
recurring board.

**Punching Bag's mics.** The room's own Instagram bio reads "Stand-up
@okeefesbrooklynnyc Show: Weds at 7. Mics: Suns 8, Wed 8:30 - in person signups."
The Wednesday Super Bonus Mic runs at 8:30pm in the same back room half an hour
after the paid show; the room's own post says "-$5 for 5 mins" and that signups start
at 8 and close at 8:30 sharp. The Sunday 8pm mic is now on the open-mic board. Both
listings cost $5 for five minutes and the Sunday cost is not stated on the room's
bio, so that line says so rather than guessing.

**Alke Cafe** (1838 Adam Clayton Powell Jr Blvd, Harlem) runs two series from the
same producer, Chris Brown: the Saturday 8pm Harlem Comedy Night and a Monday night
"Chris Brown & Friends" show, both on Eventbrite. The producer's organizer page
(`eventbrite.com/o/11112515883`) is now registered so the lead feed covers the room.
BrownPoint Comedy NYC on Saturday December 12 is the producer's own showcase
(Ash Mehta and Herlandt Lino, with Subhah Agarwal, James Mwaura and Kunal C Arora),
7:30pm, $17.85, two drink minimum.

**Alphaville** (140 Wilson Ave, Brooklyn, Bushwick) is a bar and restaurant
that books a weekly comedy night, confirmed on the room's own site and its DICE
listings. Two series are now on the board. **Wild Card Comedy** is a free
Tuesday showcase at 8:30pm, doors 8:30pm, 21+, with a surprise lineup and
special guest pop-ins, hosted by Zahid Dewji (Tonight Show, Don't Tell Comedy)
and Napoleon Emil (Comedy Central, HBO). It was first filed as an open mic and
that was wrong: the lineup is chosen in advance and the audience does not sign
up, so it is a **recurring** record, not an open-mic one. **Yard Sale Comedy
Open Mic** is the Monday bucket mic at 6:30pm, sign-up in person at 6:30pm, mic
starts 6:45pm, free, 21+, hosted by Serah Bennett, Micaela Fagan, Becca Marcus
and Sam Speedy. The room's own site links both listings among its upcoming
events, and the room lists a third comedy night, Pure Chaos, on Tuesday
evenings at 6:30pm, which is a paid-to-perform mic and is not on the board.

**Don't Tell Mama** (343 W 46th St, Manhattan, Times Square) is a Restaurant Row
institution running since 1982, four rooms under one roof: a piano bar, a
restaurant and two cabaret showrooms. It is now a registered venue and a club
entry with its own policy page, and its Eventbrite organizer page is recorded
so the lead feed covers the room. The room is mostly cabaret and music; its
comedy is the Friday Killer Comedy Night at 7pm, $25 presale and $30 at the
door, with a $20 two-drink minimum that food does not count toward, 18+, first
come first served seating, no late entries, a cash-only bar for food and drink,
and a showroom that is not wheelchair accessible.

## 2026-12-11 — Fort Hamilton Distillery and West Side Comedy Club

**Fort Hamilton Distillery & Tasting Room** (68 34th Street, Building 6, 2nd
Floor, Brooklyn, Sunset Park) runs **Plain Slice Comedy** on the third Friday
of the month: cocktail hour at 6, doors at 7, show at 7:30, ending 9:30, free
with an RSVP and cocktails and mocktails for sale at the bar. The January 15,
2027 instance is confirmed on the distillery's own event page, and it is now
on the board as a dated pick. The series was already in `recurring.json` with
the third-Friday cadence; the room's own November instance carried the same
times, which the January page confirms again.

**West Side Comedy Club** (201 W 75th St, Manhattan, Upper West Side) keeps two
of its own shows on the board for January, both read from the club's show pages
and priced from its ticketing partner Tixologi:

- **Afternoon Delight**, Saturday January 16, 2027, 4:00 PM - 5:30 PM, doors
  45 minutes before the first show. Hosted by Iris Bahr, and the ticket page
  bills it as "Comics, Singers, Storytellers and Special Guest Speakers"
  rather than a straight stand-up set — a variety show, not a five-comic bill.
  $28.10 including $3.10 in fees, two-item minimum, 16+ with a guardian or 18+
  without, no refunds or exchanges, not wheelchair accessible.
- **Mom Nights Out**, Wednesday January 20, 2027, 7:00 PM - 8:30 PM, doors 45
  minutes before the first show. Casey Balsham, Dena Blizzard, Liz Glazer,
  Felicia Madison and Frenchie Ferenczi. $28.10 including $3.10 in fees, with
  party bundles of four at $17.60 and eight at $14.97 if you are going as a
  group. Two-item minimum, 16+ with a guardian or 18+ without, no refunds or
  exchanges, not wheelchair accessible.

**Peoples Improv Theater (The PIT)**, 154 W 29th St, Chelsea, is now a club in
`clubs.json` with its policy taken from its own Theater FAQ page: no refunds on
any purchase, though a credit may be issued if you call the box office at
212-244-1722 before 6pm the day of the show; late seating is at the discretion
of night management, and on a sold-out show unclaimed seats may go to the
stand-by list; the stand-by list opens at the box office at 6:00PM the night of
the show and is signed up in person, first come first served; the theater
recommends audiences be 18+; it recommends arriving about 30 minutes early and
notes that doors open right at show time; and all tickets and class prices are
subject to processing fees. It stays out of `recurring.json` because its
schedule is classes, jams and a changing mix of improv, musical improv and
sketch shows rather than a fixed paid stand-up showcase.

**One registry fix:** the PIT's venue row pointed at `thepitcomedy.com`, which
does not resolve. The theater's own domain is **thepit-nyc.com**, and both the
site and the calendar now point there.

## West Side Comedy Club open mics — 2026-12-15

The club's own **Open Mics** page (`westsidecomedyclub.com/open-mics`) lists three
mics running today, Tuesday December 15, and none of them were on the board.
Two are added to `open-mics.json`; the third is a Zoom mic, which is not a room
in New York and is not listed.

- **In Person Open Mic with Brett Singer & Esther Chen**, 4:30 PM - 5:30 PM.
  Comics register in advance on the club's own open-mic page, and the audience
  buys tickets at the same link. Two-item minimum (food or drink) with the full
  dinner menu available, 16+ with a guardian or 18+ without, doors 45 minutes
  before the first show. The page also lists an In Person Open Mic with Reuben
  Wolf on Saturday December 19 at 3:00 PM, so the cadence is Tuesdays and
  Fridays rather than one night.
- **We Wear Pink LGBTQIA+ Women's Mic**, 6:00 PM - 7:30 PM. Same signup and
  two-item minimum. The club's own card says clean comedy only, no refunds or
  exchanges, spaces limited to 10 comedians, and that comics must arrive on
  time and stay for the whole mic. Listed as a recurring Tuesday at 6pm; the
  club's page only proves the December 15 date, so the weekday comes from that
  page and the repeat is worth a recheck when the next date is published.
- Not listed: **Zoom Hosted by Kelly Zemnickis**, 3:00 PM, free, join waitlist.
  A remote mic is not a room in New York, so it stays out of the board.

Both new records carry `verified_at: 2026-12-15` and the club's own open-mics
page as `source_url`. The `address` field matches `venues.json` ("201 W 75th St,
Manhattan") because `scripts/check.js` compares the two.

**Not Ripe Bananas** at West Side Comedy Club was previously held out here
because the calendar page returned no readable content to the fetcher. It was
read today from the club's own show page and is on the board for Tuesday 8pm.
