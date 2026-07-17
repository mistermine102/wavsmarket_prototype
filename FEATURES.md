# WavsMarket — Product Feature Specification (v1)

WavsMarket is an online marketplace where music producers sell beats and artists buy licenses to use them. Producers upload their work, choose how it's sold, and get paid automatically. Buyers browse, listen, purchase a license, and instantly receive the files and a signed license agreement they can always come back to.

This document describes the complete feature set of the first full release. It is based on the interactive prototype and the product decisions made on top of it. A final section lists ideas deliberately left for later.

---

## 1. Accounts & Sign-In

**One account type.** Every registered user can both buy and sell. There is no separate "artist" or "producer" registration — anyone can browse and purchase, and anyone becomes a seller simply by uploading. A separate **administrator** role exists for the platform team (see section 11).

**Registration and sign-in:**
- Sign up with a producer name (nickname), email address, and password.
- New accounts must confirm their email address: after signing up, the user receives a verification email and lands on a "check your inbox" page. Clicking the link in the email activates the account.
- Sign in with email and password, or with one click via **Google**.
- **Forgot password:** users can request a reset link by email and set a new password.

**Account deletion.** Users can delete their account from Settings. Deletion is permanent and clearly warned about. Important consequences the user must be shown before confirming:
- Their published beats are removed from the marketplace.
- Anything they *sold* remains with the buyers — buyers permanently keep their files and license agreements (see section 8).
- Anything they *bought* becomes inaccessible to them once the account is gone.

---

## 2. Discovering Beats

### Home page
- **Hero search** — a prominent search bar plus quick links for popular tags that lead into Browse.
- **Featured beats** — a hand-picked selection, curated by administrators from the admin panel.
- **Trending Now** — the top 5 beats of the week, ranked automatically by plays over the last 7 days. Fully automatic, no curation.
- **"Select Your Vibe"** — a fixed set of themed collections (e.g. "The Night Shift" — dark trap) that link to Browse with matching filters pre-applied. These collections are defined once by the team, not managed day-to-day.
- **"Start Selling" section** — invites producers to join. Honest claims only: automatic payouts, keep your rights. (The prototype's "0% commission on first 10 sales" and "detailed analytics" promises are dropped.)

### Browse page
- **Text search** across beat titles, producer names, and tags.
- **Filters:** mood, musical key, genre, BPM range, price range, and a "free only" toggle.
- **Sorting:** newest, most played, price (low→high, high→low).
- Results are paged so the list stays fast no matter how large the catalog grows.
- Only approved, currently listed beats ever appear.

### Beat page
Each beat has a public page showing:
- Cover art, title, producer (linked to their profile), play button, and a **waveform** of the track that reflects the actual audio and can be clicked to jump around while playing.
- Play count and like count.
- Track details: BPM, key, mood, genre, instruments, description.
- **License options and prices** (see section 7) with a Buy button per license — or, for externally sold beats, a "contact the producer" notice (see below).
- A flat **comment section** (see section 9).
- "You might also like" — related beats with a similar mood or tempo.
- A **report** button (see section 10).

**Externally sold beats.** A producer may list a beat that is purchased outside the platform. Its page shows no checkout; instead it explains that the beat is sold directly by the producer and points visitors to the producer's profile and social links. No money flows through WavsMarket for these beats, and they still pass the same review process as everything else.

---

## 3. Listening

- A **persistent player** sits at the bottom of the screen. Once a visitor presses play — anywhere: home, browse, a beat page, a profile — playback continues while they keep navigating the site. The player shows the current beat, play/pause, seeking on a mini waveform, volume, and links back to the beat page.
- **What plays is always the preview version.** If the producer uploaded a **tagged version** (a copy with a voice tag over it), that is what streams and it plays full-length. If no tagged version exists, the original streams. Producers are strongly encouraged to tag; the clean, untagged files are only ever delivered after a purchase.
- **Play counting.** A play is counted when a visitor actually listens to a meaningful portion of the track (not a mere click), and repeated listens by the same person in a short period count once. Play counts feed the Trending ranking and the numbers shown on beat and profile pages.

---

## 4. Free Downloads

A producer can publish a beat as a **free download** instead of setting prices.

- Downloading requires a signed-in account — free beats are a reason for visitors to register.
- The downloader receives the **tagged version** of the beat.
- Every free download comes with a fixed **Free License**: personal and non-commercial use only, producer credit required, no resale or streaming-platform distribution. The exact wording is standard across the platform, just like paid licenses.
- Free beats can later be switched to paid (this counts as an edit and goes through re-review). Everyone who already downloaded keeps the file and the Free License they got at the time.

---

## 5. Uploading & Publishing

Uploading is a guided three-step flow.

**Step 1 — Files**
- Main audio file (WAV or MP3, up to 50 MB), via drag-and-drop or file picker.
- Optional **tagged version** (MP3) — used for streaming previews and free downloads.
- Optional **stems archive** — the individual track layers. Required if the producer wants to offer a license tier that includes stems.
- Cover art (JPG/PNG, square, recommended 1000×1000).

**Step 2 — Details**
- Title, BPM, key, genre, mood, main instruments, free-text description, and tags.

**Step 3 — Pricing**
- Choose **Free Download** or **Paid**.
- If paid, choose *how* it's sold:
  - **Through WavsMarket** — pick which license tiers to offer and set a price for each (section 7). Requires the producer's payout account to be connected (section 8).
  - **Outside the platform** — the beat page will direct interested buyers to the producer's profile and social links instead of a checkout.

Submitting does **not** publish the beat. It enters the review queue (section 6). The producer manages all their submissions from a **My Tracks** view showing each beat's current state: *awaiting review*, *published*, *rejected* (with the reviewer's reason, and the option to fix and resubmit), *unlisted*, or *sold exclusively* (permanently locked).

Producers can **unlist** a published beat at any time — it disappears from the marketplace, but everything already sold remains with its buyers.

---

## 6. Moderation & Review

Nothing goes public without human approval.

- **Every new upload** lands in the admin review queue. An administrator listens, checks the details and artwork, and approves or rejects it. Rejections include a reason shown to the producer.
- **Every edit is re-reviewed.** Changing *anything* on a published beat — price, license selection, text, files — creates an updated version that goes back through the same review queue. Crucially, **the previously approved version stays live and purchasable while the new version waits**, so editing never takes a beat off the market and unreviewed changes are never visible to the public. On approval the new version replaces the old one; on rejection the old version simply remains.
- **Automatic duplicate check.** Every uploaded audio file is automatically compared against files that were previously sold exclusively or removed by moderation. An exact match doesn't auto-reject — it flags the submission prominently for the reviewing admin. (Smarter "same recording, different file" detection is a planned later upgrade — see section 13.)
- **Notifications.** Producers are notified when their track is approved or rejected.

---

## 7. Licensing

Licensing uses **fixed, platform-defined tiers**. The terms of each tier are the same across the whole marketplace — producers choose only *which* tiers to offer on each beat and *what price* to charge for each. This keeps every contract consistent and buyers always know exactly what a tier means.

| Tier | Buyer receives | Streams allowed | Rights |
|---|---|---|---|
| **Basic Lease** | Untagged MP3 | Capped (e.g. 10,000) | Non-exclusive |
| **Premium Lease** | WAV + MP3 | Higher cap (e.g. 100,000) | Non-exclusive |
| **Unlimited Lease** | WAV + MP3 + stems | Unlimited | Non-exclusive; commercial and radio use |
| **Exclusive** | WAV + MP3 + stems | Unlimited | Full exclusive rights |

*(Stream caps shown are placeholders — final numbers are a business decision and can be tuned before launch without changing anything else.)*

Rules that follow from the tiers:
- A producer can only enable the Unlimited or Exclusive tier if the beat has a stems archive uploaded.
- Offering Exclusive alongside leases is normal: an exclusive buyer takes ownership **subject to leases sold before their purchase**, and the contract says so explicitly.
- **When an Exclusive license sells, the beat is automatically and immediately delisted**, and the listing is permanently locked — it can never be edited, relisted, or offered again. Existing lease holders keep everything they bought.
- The producer always remains the author; leases grant usage rights, they do not transfer the copyright. Exclusive transfers the agreed exclusive rights per the contract.

**License agreements.** Every purchase (and every free download) generates a written license agreement between the producer and the buyer, filled in with the beat, the parties, the tier terms, the price, and the date. The buyer can reopen and print/save it at any time, forever.

---

## 8. Buying, Selling & Money

### Buying
- All prices are in **US dollars**; the site is in English.
- Purchasing requires a signed-in account (no guest checkout).
- Checkout is **direct**: the buyer picks a license on the beat page and pays immediately for that one item. (The flow is designed so a multi-item cart can be added later without reworking checkout.)
- Payment is processed by Stripe, the payment provider — the platform never sees card numbers.
- Immediately after payment, the buyer gets the files for their tier, the license agreement, and an email confirmation.

### The permanence rule (applies everywhere)
**What a buyer bought can never be changed by anyone afterwards.** At the moment of purchase, the buyer's copy of everything is frozen: the exact audio files as they were, the cover art, the beat title, the producer's name, the license terms, and the contract. The purchases list in the dashboard shows beats **as they were at purchase time** — later edits, renames, delistings, or even the producer deleting their account have zero effect on what the buyer sees, owns, and can re-download. A purchase entry links to the live beat page only for as long as one exists.

### Selling & payouts
- To sell paid beats through the platform, a producer connects a payout account (Stripe Connect) from Settings — a one-time onboarding that also handles identity and banking details. Free beats and externally sold beats don't require it.
- The platform takes a **flat commission** on each sale (exact percentage is a business setting, changeable without rework); the rest is the producer's earnings. Both amounts are always shown transparently on the sale record.
- Payouts happen **automatically** on the payment provider's regular schedule — no withdrawal requests, no balance to manage.

### Dashboard
One dashboard with two tabs:
- **My Purchases** — every purchase with its frozen details, the license badge, price paid, date, a download button, and the contract.
- **My Sales** — every sale with buyer name, tier, price, the platform fee and net earnings, and the contract.
- Header shows lifetime totals: total spent and total earned.
- A transaction can be in one of three states: completed, pending (payment still processing), or refunded.

### Refunds
Refunds are **admin-mediated**. A buyer with a problem contacts support / files a report; an administrator reviews the case and can issue a refund, which returns the money, voids the license, and deducts the producer's share. Producers cannot refund on their own, and there is no automatic refund right — digital goods sales are final unless an admin rules otherwise.

---

## 9. Community

- **Likes.** Any signed-in user can like a beat. Like counts are public. A **Liked Beats** page lets users revisit everything they've liked.
- **Follows.** Users can follow producers. Follower counts appear on profiles, and followers are notified when a producer they follow publishes a new beat.
- **Comments.** Each beat page has a flat (non-threaded) comment section, newest first. Signed-in users can post, delete their own comments, and report others'. Producers are notified of new comments on their beats.

---

## 10. Notifications & Reporting

### Notifications
Delivered two ways: an **in-app notifications page** (with an unread indicator in the navigation) and **email**. Users control each notification type from Settings, separately for in-app and email where it makes sense.

Notification triggers:
- Your upload was approved / rejected (with reason)
- Your beat sold (with tier and earnings)
- Purchase confirmation and file delivery (buyer side)
- Someone liked your beat
- Someone commented on your beat
- Someone followed you
- A producer you follow published a new beat
- A report you filed was resolved
- Refund issued (both parties)

### Reporting
A report button exists on **beats, comments, and producer profiles**. Reporting asks for a category (e.g. stolen content, offensive content, spam, scam) and an optional explanation. Reports go to the admin reports queue; reporters are told the outcome. Reporting is the platform's main defense for anything human review can't catch up front — including the most important case: an exclusive buyer discovering their beat re-listed.

---

## 11. Admin Panel

A separate area for administrators containing:

- **Review queue** — all pending uploads and pending edits, with audio preview, full details, duplicate-check flags, and approve / reject-with-reason actions.
- **Reports queue** — all open reports with the reported content in context, and actions: dismiss, remove content, warn user.
- **Content control** — take down any beat or comment directly.
- **User management** — view accounts, suspend or ban users. Banning a seller also stops their pending earnings from paying out while the case is investigated.
- **Refunds** — issue refunds on any transaction (section 8).
- **Featured curation** — pick and order the beats shown in the home page's featured section.

---

## 12. Producer Profiles & Settings

### Public profile
Every user has a public profile page: avatar, display name, location, "joined" date, bio, follower / total plays / uploads statistics, ordered social links (Instagram, Twitter/X, YouTube, TikTok, SoundCloud, BeatStars, Facebook, personal website), a Follow button, and the list of their published beats.

### Settings
- **Profile:** avatar upload, display name, location, bio.
- **Social links:** add, remove, and reorder links from the supported platforms.
- **Notifications:** per-type toggles (section 10).
- **Payments & payouts:** connect / manage the payout account; shows connection status.
- **Security:** change password, change email (re-verified).
- **Danger zone:** delete account, with the consequences from section 1 spelled out.

---

## 13. Explicitly Out of Scope for v1 (Future Ideas)

Documented so they're designed *around*, not forgotten:

- **Shopping cart** — multi-item checkout across producers. Checkout is deliberately structured so this bolts on later.
- **Audio fingerprint matching** — recognizing a re-uploaded recording even after re-export or trimming (upgrade to the v1 exact-match duplicate check).
- **Producer analytics** — plays/sales/earnings over time, top-beat charts.
- **In-app messaging or contact forms** — direct buyer↔producer conversations (external sales rely on social links in v1).
- **Threaded comment replies.**
- **Producer search / directory** — searching people, not just beats.
- **Multi-currency pricing and translations** (v1 is USD + English).
- **Automatic preview tagging** — the platform overlaying its own voice tag so producers don't have to prepare a tagged file.
- **Playlists / collections** made by users.
- **Bundles and discount codes** for producers.
- **Mobile app** — the platform's internal boundaries are kept clean so a future mobile client can reuse the same functionality.

---

## 14. Ground Rules Worth Restating

Three principles that resolve most edge cases in this document:

1. **Nothing unreviewed is ever public.** Every upload and every edit passes an administrator; the last approved version stays live in the meantime.
2. **Purchases are frozen forever.** No later action by the producer, an admin, or the platform changes what a buyer already received — files, contract, or the record of the deal. Only an explicit refund voids a license.
3. **Exclusive means the end of the listing.** An exclusive sale permanently delists and locks the beat; the automatic duplicate check, the review queue, the report system, and the contract itself all exist to keep it that way.
