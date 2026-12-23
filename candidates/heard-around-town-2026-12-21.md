# Heard around town — week of December 21, 2026

Draft for review. Not on the site. Five items, in our voice — plain, specific, the kind of sentence a friend would send you in a text. Sources at the bottom of each item.

It is the deadest stretch of the comedy year and the festival is over, so this week's five are mostly about what you can still get into: a free Tuesday in a Bushwick cellar, the last NYC date on a comic's tour, a show that just got extended, and the argument people are having about what a $45 ticket buys you.

---

**1. A free Tuesday night in a Bushwick basement, with Liz Miele, and no drink minimum because there is no bar.**
Bibblebash is a not-for-profit DIY comedy speakeasy in the basement of a townhouse off the Halsey J, and the organizer calls this the last show of 2026. Liz Miele headlines, with Derek Humphrey and Kendall Farrell on the bill. Nothing is sold behind the bar, so you bring your own from the deli across the street. Doors 6:30, show 7:00, free, and you get tickets by DM to Laramie Flick or in the comments. Bibblebash, 1139 Jefferson Ave #1, Brooklyn, Tuesday, December 22, 7:00 PM.

Source: [Don't Miss the Last Show of 2026 at Bibblebash in Bushwick with Liz Miele](https://www.reddit.com/r/Bushwick/comments/1yp5k7a/dont_miss_the_last_show_of_2026_at_bibblebash_in/)

**2. Gary Gulman's new special is the year's best, and his only New York date is Wednesday — and it is already gone.**
*Grandiloquent* came out on HBO Max on December 19, and the r/Standup thread took 91 upvotes with people calling it his best work yet, several of them saying the clips do not do it justice. His only NYC date this winter is Wednesday, December 23 at Union Hall, and that one is marked sold out on the listing — after that he goes to LA, Berkeley, San Francisco and Ann Arbor. So this one is a watch-at-home, not a go-out. Union Hall, 702 Union St, Brooklyn, Wednesday, December 23, 7:30 PM (sold out).

Source: [Gary Gulman — Grandiloquent, r/Standup, Dec 19](https://www.reddit.com/r/Standup/comments/1yoo129/gary_gulman_grandiloquent/) · [Pizzazz with Gary Gulman, Union Hall, Dec 23](https://www.eventbrite.com/e/pizzazz-with-gary-gulman-tickets-2004157228220) · [Live dates](https://garygulman.com/)

**3. Rachel Kaly's show about 300 hospital visits just got extended again, and it is one of the funniest things you can see in New York right now.**
The comedian plays her own medical history forensically — the hospital emails, the old LiveJournal posts, the crowdfunding attempt for an improv class — and the show has now been extended through January 24, with five dates left. Vulture ran a long Q&A with her on December 17. The show carries a content advisory for suicide, self-harm and depression, and the room is The Culture Club, 530 W 27th St. January 10, 12, 15, 17 and 24.

Source: [Welcome to Rachel Kaly's Mental-Illness World Cup — Vulture, Dec 17](https://www.vulture.com/article/rachel-kaly-hospital-hour-interview.html) · [Hospital Hour tickets](https://hospitalhour.com/)

**4. A Brooklyn poster went to the Bell House, did not like the show, and the thread explained why: you were watching a tryout.**
Jacqueline Novak's set got 32 upvotes and 31 comments from someone who felt it was half-baked and made up on the spot. The top reply has it exactly right — the Bell House, Littlefield and Union Hall are the rooms where comics work out material, not the rooms where they play a finished hour — and another thread reply points out the listing should say so when that is what is happening. The Bell House, 149 7th St, Brooklyn, December 18.

Source: [Anyone left the Jacqueline Novak show at the Bell House feeling disappointed? — r/Brooklyn](https://www.reddit.com/r/Brooklyn/comments/1yocusr/anyone_left_the_jacqueline_novak_show_at_the_bell/)

**5. The Times ran a piece on what comedians actually get paid for appearing in documentaries, and it names Maria Bamford and Dane Cook.**
It is about participation fees becoming an explicit subject in films involving Nathan Fielder, Dane Cook and Maria Bamford, which adds a layer of the business we do not usually see. Worth the read if you want the argument side of the year.

Source: [In These Comedian Documentaries, There's a Price to Pay and It's in Cash — The New York Times, Dec 20](https://www.nytimes.com/2026/12/20/movies/you-can-see-everything-dane-cook-funny-money-maria-bamford.html)

---

**Editor notes**

- **Corrected against the sibling run's draft (2026-12-21).** That draft said Gulman had a $12 set at QED Astoria "this week" and that it was still bookable. It was not: the QED listing is `PIZZAZZ with Gary Gulman - DEC 17`, it is marked **Sold Out** on the room's own product page, and the only NYC date left on his tour page is the sold-out Union Hall one on December 23. QED's own product feed (85 products) has no other Gulman date. Item 1 above drops the QED claim and says plainly that the Union Hall date is gone.
- **Verified for this draft:**
  - Bibblebash — the lead's own post: free, BYOB, no bar, 7 PM, doors 6:30, Liz Miele / Derek Humphrey / Kendall Farrell, Tuesday December 22. The room is already in `venues.json` (Bushwick, 1139 Jefferson Ave #1). It has no venue-owned website (the domain does not resolve) and it is deliberately held out of `open-mics.json`, so it is not on the board.
  - Gulman — r/Standup thread read in full (91 upvotes, 17 comments; top comments call it his best work and say the clips cannot do it justice), the Union Hall Eventbrite JSON-LD reads `2026-12-23T19:30:00-05:00` with `offers.availability: SoldOut`, and his own site lists no other NYC date before February.
  - Rachel Kaly — Vulture article confirmed published December 17 (`datePublished 2026-12-17`), it says the show was extended "through January 24" and that she has done the show 50 times in New York. The venue is **not** in the Vulture piece; it comes from the show's own site `hospitalhour.com` and its AudienceView checkout (`ci.ovationtix.com/37116`), which lists five dates: January 10, 12, 15, 17 and 24, at The Culture Club, 530 W 27th Street, New York, NY 10014. The show has a content advisory for suicide, suicidal ideation, self-harm, anxiety and depression.
  - Novak — thread timestamped December 18 at 9:27 PM ET, so the show was December 18. Top replies confirm the tryout explanation for the Bell House / Littlefield / Union Hall.
  - NYT — headline and date confirmed from the Times Arts RSS feed; the article body is paywalled, so only the headline and RSS description are used.
- **Not used, and why.** The Culture Club is not in `venues.json`, so Hospital Hour is not on the board and should not be until Nick decides whether we register the room. Rachel Kaly's January dates sit inside our six-week horizon and would be worth a pick if the room gets registered. Time Out NY, Brooklyn Vegan and the Village Voice ran no NYC comedy this week (checked Dec 21 by the sibling run; not re-checked today). Gulman on QED is excluded because the date is past and sold out. Bell House's own calendar is behind a Vercel bot wall, so the December 18 date comes from the Reddit timestamp rather than the room's page.
- **Research method.** The last30days keyless leg returned no usable signal on every run (Reddit 404/429, Hacker News false positives). Every Reddit number above was re-read through the repo's own read-only OAuth path.
- **Not committed to the site.** `candidates/` is editor-only — the build copies `web/` only, so this file has no site surface. It is landed with the other candidate feeds so the Monday 13:00 job starts from the research instead of repeating it.
