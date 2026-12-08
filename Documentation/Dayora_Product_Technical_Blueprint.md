# Dayora — Product Requirements & Technical Development Blueprint

**Document:** Product specification, technical architecture and implementation roadmap  
**Version:** 2.0 · **Status:** Proposed blueprint · **Updated:** 8 December 2026

> **Single source of truth.** Version 2.0 merges everything from `Dayora.docx` (12 modules, feature checklist, monetisation, sitemap, folder structure) into this blueprint, and adds the merged **Themes** hub, **Card Studio** and the **`.dayora` package format**. Where the two earlier documents disagreed, the conflict is listed in §18 as an open decision. The clickable prototype of every screen is the *Dayora App Prototype* design canvas (https://claude.ai/artifact/T2VnL7BVQK67Af5wfeai1x).

## 1. Executive summary

Dayora is a mobile-first application for remembering meaningful dates, planning celebrations, organising shared activities and preserving personal or family memories. It combines a special-day calendar, event planning, collaborative spaces, memory journaling, location-aware outing planning, a greeting-card studio, deep theming and optional AI assistance.

### Product goals
- Capture and remember important dates; turn them into practical plans.
- Support shared planning for couples, families, friends and invited groups.
- Preserve photos, notes, diaries and milestones.
- Let people make and send meaningful cards for the days that matter.
- Offer deep visual customisation without making the interface hard to use.
- Keep AI optional and user-controlled.
- Protect private memories through clear permissions, export, deletion and backup controls.

### Product principles
**Personal** — users control the visual style. **Useful** — reminders lead to next steps. **Shared by choice** — collaboration is opt-in. **Private by default** — diaries are not automatically shared. **Portable** — users can export their content. **Progressive** — build a reliable calendar before advanced features.

### The 12 modules
| No. | Module | Main purpose | Where in this document |
|---|---|---|---|
| 01 | Special Day Management | Create and manage every type of occasion | §4.1 |
| 02 | Calendar & Countdown | Calendar, reminders, countdowns and count-ups | §4.1, §4.8 |
| 03 | Theme Studio | Create and customise themes and UI components | §4.5 |
| 04 | Theme Marketplace | Discover, share and install community themes | §4.5, §4.14 |
| 05 | Shared Spaces | Shared calendar, Couple, Family and Friends modes | §4.3 |
| 06 | Relationship Management | People profiles and relationship timeline | §4.13 |
| 07 | Event Planning | Checklist, gift tracker and budget tracker | §4.2 |
| 08 | Location & Travel | Map pins, place search and city-walk planning | §4.7 |
| 09 | Memories & Diary | Photos, videos, journals and memory collections | §4.4 |
| 10 | Synchronisation & Sharing | Multi-device sync, import, export and sharing | §4.8, §4.9 |
| 11 | AI Assistant | Event assistant and memory summary | §4.10, §4.11 |
| 12 | Personalisation & Settings | Themes, widgets, privacy and account | §3 (Me tab), §4.5, §4.6 |
| + | Card Studio *(new in v2.0)* | Design and send flat, folded, envelope and 3D pop-up cards | §4.12 |

## 2. Product scope

### User groups
| User | Needs |
|---|---|
| Individual | Birthdays, holidays, personal milestones and reminders |
| Couple | Anniversaries, date planning, shared memories and relationship timeline |
| Family | Birthdays, gatherings, children's milestones, family travel and budget |
| Friends / groups | Trips, celebrations, group gifts and group event plans |

### Special-day categories
- Cultural/public holidays: Chinese New Year, Christmas, Hari Raya, Deepavali, etc.
- Personal: birthdays, graduation, achievements.
- Relationship: first meeting, first date, anniversary, trips.
- Family: birthdays, reunions, school events and milestones.
- Custom one-time or recurring dates, including lunar-calendar dates.

Holiday calendars must be region-aware; do not assume one country's holiday calendar applies to everyone.

### Release scope
**MVP:** account/profile, personal calendar, event creation, recurrence, reminders, event details, built-in themes, basic photo/note memories, export and privacy controls.

**V1:** shared spaces (Couple/Family/Friends), checklist, gift and budget trackers, calendar import/export, relationship timeline, Card Studio (flat, folded and envelope cards with built-in templates).

**V1.5:** maps and city walks, phone widgets, 3D pop-up and interactive surprise cards, offline-first sync.

**V2 and later:** AI Event Assistant, AI Memory Summary, the full Themes hub (Studio editor, `.dayora` import/export, Marketplace), public card templates, creator profiles and paid creator content.

## 3. Information architecture & navigation

The earlier "Shared" tab is replaced by a **space switcher**. Sharing applies to everything (an event, a memory, a place or a card can each be personal or shared), so it works better as a filter at the top of each tab than as a separate destination. That frees a tab for Map.

### Five bottom tabs
| Tab | Contains |
|---|---|
| **Home** | **Milestone stack**: the next three milestones as a fanned stack of cards that bounce in. Swipe the stack or tap a card behind to bring it forward; the countdown rolls like an odometer. Also: "Up next", Ask Dayora bar, On This Day, quick actions |
| **Calendar** | Header: Search and ＋. Views: **Year · Month · Week · Day · Events**, swiping between periods, a picture or GIF for any day → **Event workspace** (Checklist · Gifts · Budget · Places · People · Memories · Card) |
| **Memories** | Timeline · Albums · Diary · Memory map, AI yearly recap |
| **Map** | Saved places, memory pins, **City Walk planner** |
| **Me** | Profile, People, Spaces & roles, **Themes** (Discover · Mine · Create), **Cards**, widgets, sync, export, privacy, subscription |

There are exactly **five** tabs. Pages such as a space's relationship timeline (**Me → Us**) are sub-pages. They keep the dock with their parent tab highlighted and add a back button.

### The floating dock
The bottom navigation is a **floating dock**, not a full-width bar, so screens get more room.
- **Position:** 12 pt from each side, height 60 pt, as low as possible: on iPhone, just above the home indicator using safe-area insets (`react-native-safe-area-context`). Content scrolls underneath it.
- **Layout:** inactive tabs show the icon only. The active tab grows into a pill showing icon and label, which springs open when the tab is selected.
- **Icon animations:** each icon animates its own parts when its tab becomes active, and again when the active tab is pressed:

  | Tab | Animation |
  |---|---|
  | Home | The roof drops and bounces, and the door lights up |
  | Calendar | The top page flips like a tear-off calendar, and the rings wiggle |
  | Memories | The sun pops up and the mountain line draws itself |
  | Map | The map unfolds and a pin drops in |
  | Me | The head nods and the shoulders draw in |

  Every tab shrinks slightly when pressed and springs back.
- **Haptics:** a light `expo-haptics` selection tap on each switch.
- **Reduce Motion:** when the system setting is on, the animations are replaced by a plain colour change.
- **Dock style** is part of the theme: Soft, Ink or Liquid Glass (§4.5).
- **Build:** a custom `tabBar` for Expo Router / React Navigation bottom tabs. The icons are `react-native-svg` paths animated with Reanimated (`useAnimatedProps` for stroke-dashoffset, transforms for drop/flip/unfold). The pill width and label use a `withSpring` layout transition.

### Global elements
- **Space switcher** (top of Home, Calendar, Memories and Map): Personal · Us · Family · Friends. It filters what you see and sets where new items are saved.
- **＋ Create** (floating button): event, memory, diary entry, card, walk, gift idea, expense, `.ics` import, or "type it in plain words".
- **Ask Dayora** (AI): appears inside the screens where it helps; it is not a tab and only produces drafts the user approves.
- **Outside the app:** widgets, notifications, shared card links, the website and the web companion dashboard.

### Core screens
Onboarding, sign-in, Home, Calendar, Event workspace, Event editor, Planning (Gifts/Budget), Memories, Memory composer (display effects), Relationship timeline, Map, City Walk, Create sheet, Ask Dayora, Themes (Discover/Mine/Create), Card gallery, Card Studio, Card opening (receiver), People, Spaces & roles, integrations, settings and privacy.

## 4. Functional requirements

### 4.1 Calendar & special days
**Capabilities:** month/week/agenda views; one-time and recurring events; all-day and timed events; categories, colours, icons, tags and covers; Personal/Couple/Family/Friends/Holiday calendars; search and filters; timezone-safe dates; regional holiday packs; **lunar-calendar dates** (e.g. birthdays kept on the lunar date, Chinese New Year, Mid-Autumn); **countdowns and count-ups** ("37 days to go", "1,059 days together"); smart notifications; duplicate, move, archive and delete; per-event reminders.

**Calendar screen design:**
| View | Design | Navigation |
|---|---|---|
| Year | 3×4 grid of mini months; today, event days and days with pictures highlighted; tap a month to open it | Swipe left/right = previous/next year |
| Month | 7-column grid; each day can show its own **picture or GIF as the cell background**; event dots; today filled, selected day ringed; selected-day list below | Swipe = previous/next month |
| Week | Day chips with picture thumbnails, an all-day row and an hour grid (08:00–24:00) with event blocks and a "now" line | Swipe = previous/next week; scroll for hours |
| Day | Hero banner showing the day's picture, title, countdown; hour-by-hour timeline with free gaps | Swipe = previous/next day |
| Events | Upcoming events grouped by month, with picture badges, countdowns ("in 4 days") and space filters | Scroll up/down |

- The header has **Search** and **＋**; there is no floating add button on this screen.
- The view switcher uses a sliding highlight with a press animation, and each view has its own entrance animation. These respect the system "reduce motion" setting.
- There is no month picker: users change period only by swiping. A **"Back to today"** pill appears whenever they have swiped away from the current period.
- The selected-day heading reads **"Today"** for today and "Sat, 12 December" for any other day.
- **Day pictures:** JPEG, PNG, WebP or GIF (proposed limit 10 MB, GIF ≤ 8 MB), stored as `media_assets` and linked through `day_covers`. A picture added to a shared calendar day is visible only to that space's members. React Native: `expo-image-picker` to choose, `expo-image` to show animated GIFs, and `react-native-gesture-handler` Pan + Reanimated for swipe paging.

**Methods:** use a consistent timezone-aware date model; store the intended timezone separately where local time matters; represent recurrence explicitly (RRULE-compatible model); store lunar recurrences as a separate rule type and convert to Gregorian occurrences with a tested conversion library; generate occurrences for display/reminders; make reminder jobs idempotent.

**Acceptance criteria:** annual birthdays remain on the intended local date; a lunar birthday lands on the correct Gregorian date for each of the next 10 years; editing one occurrence differs from editing a series; hiding a shared calendar does not delete events; reminders respect timezone and notification preferences.

### 4.2 Event planning workspace
| Module | Functions | Suggested priority |
|---|---|---|
| Checklist | Tasks, due dates, assignees, priorities, completion, checklist templates per occasion, AI "suggest tasks" | MVP/V1 |
| Budget | Planned/actual cost per category, currency, receipt photos, who-paid split, over-budget alerts, budget report | V1 |
| Gifts | Wishlist and ideas, recipient, status (idea → bought → wrapped → given), price, links, notes, gift history per person, "don't repeat" warning | V1 |
| Location | Address, map pin, meeting point, link to a City Walk | V1.5 |
| Memories | Photos, captions, diary notes | MVP |
| Card | Make or attach a card for this event (§4.12), optional scheduled send | V1 |
| Participants | Invitations, roles, attendance | V1 |
| Activity | Event updates and completed actions | V1 |

Example budget (from the prototype, RM): Restaurant 200 planned / 180 actual, Gift 150/130, Flowers 80/80, Transport 50/35 — **480 planned / 425 actual**.

Keep the event as the parent record. Store tasks, gifts, expenses, participants, cards and attachments in related tables. Use transactions for multi-record updates. Enforce permissions in APIs and the database, not just in the UI.

### 4.3 Shared spaces: Couple, Family & Friends modes
- Shared spaces and secure invitations; one user can belong to several spaces.
- Shared calendar and event details; task assignment; shared albums and selected milestones; shared reminders.
- Leave a space, revoke invitations and remove members.
- Per-event visibility: private, shared space or invited participants. Private content can exist inside a shared space.

| Mode | Typical content |
|---|---|
| **Couple** | Anniversaries, relationship timeline, days-together counter, date planning, shared bucket list, gift history, shared expenses, private notes, couple themes |
| **Family** | Family birthdays, parents' anniversaries, children's milestones, school events, family holidays and travel, shared albums, family budget, family gift planning, member-specific reminders |
| **Friends** | Group trips, birthday surprises, group gifts with cost split, shared albums, event polls |

**Roles**
| Role | Permissions |
|---|---|
| Owner | Full control, including deleting the space |
| Admin | Manage members and shared content |
| Editor | Create and modify shared content |
| Viewer | Read-only access |

**Privacy rule:** joining a shared space must not automatically expose a user's private diary, personal calendar or existing attachments.

**Methods:** membership records, backend authorisation, PostgreSQL Row-Level Security (RLS), random/expiring invitation tokens and audit logs. Test every role against every resource type.

### 4.4 Memories, diary & timeline
Support photos/videos (within storage limits), **voice notes**, captions, **mood**, event-linked memories, private/shared diary entries (daily diary, letter to someone, gratitude, trip journal), **On This Day** resurfacing, memory collections and albums, memory map, search, favourites, archive, download, delete and export.

**Export formats**
| Format | Use |
|---|---|
| PDF | Printable memory book or diary |
| ZIP | Original media bundle |
| HTML | Offline browsable archive |
| JSON | Structured backup |
| CSV | Events and expenses for spreadsheets |
| ICS | Calendar events |
| PNG | Single memory card for social media |
| JPEG | Photo collage |
| MP4 | Animated memory recap |

PDF, ZIP and HTML are generated by the backend or a local export engine, never only by screenshotting the app.

**Memory composer and display effects:**
- **Opening the composer:** Memories → **New memory**, ＋ Create → Memory, or Card Studio → **Photos**.
- **What the user does:** adds a title, date and space, then adds several photos or GIFs at once (the first one is the cover; tap any photo to make it the cover).
- **Display effect:** the user picks how the photos are shown. A live preview plays the effect using their own photos:

| Effect | What it does | Gestures |
|---|---|---|
| **Stack** | A tilted pile of photos; the top one is thrown to the back | Drag, flick, tap |
| **Bounce** | Photos bounce in as a fan; the tapped one lifts out and the others spread | Tap |
| **Morph** | Each photo melts into the next with a liquid displacement | Swipe, arrows, autoplay |
| **Holo** | The cover becomes a foil collectible card; the shine and glitter follow the tilt | Drag, phone tilt (gyroscope) |
| **Circular** | A 3D ring of photos that coasts and snaps | Drag with momentum, tap to bring forward |
| **Flex** | An endless strip of photos flowing through glass edges | Autoplay, drag to scrub |
| **Depth** | Photos recede into the distance on a 3D rail | Swipe, arrows, autoplay |

- **Where the effect shows:** it is saved as `memories.display_effect`, and the Timeline shows multi-photo memories with it. For example, the Timeline's top memory uses Stack: drag or tap to shuffle, plus a "1 / 6 ›" button for keyboard and screen-reader users.
- **Cards:** the same effects can be used inside a card (§4.12).
- How each effect is built: §4.15.

**Methods:** binary media in object storage; metadata and permissions in PostgreSQL; thumbnails and optimised previews; private buckets and expiring signed URLs; validate MIME type and size; ensure deletion covers metadata, original media and derived thumbnails.

### 4.5 Themes (Studio + Marketplace in one hub)
Theme Studio and Theme Marketplace are **one feature**, opened from **Me → Themes**, with three tabs:
- **Discover** — the marketplace: search, categories (Romantic, Minimalist, Dark, seasonal collections such as Lunar New Year), free and premium themes, creator profiles, ratings.
- **Mine** — installed and self-made themes, the active theme, **Undo** and **Restore default**.
- **Create** — the studio editor.

**What a theme can customise:** backgrounds, surfaces, accent colours, typography, spacing, radius, shadows, event colours/icons, dashboard layout, event-card and countdown styles, calendar design, sticker packs, Lottie animations, in-app logo/header art and tab-bar icon style, **dock style**, widget styles, and a *suggested* app icon from the built-in set.

**Dock styles** (chosen in Create → Dock style, with a live preview; applied instantly like any other token):

| Style | Look | How the app draws it |
|---|---|---|
| **Soft** (default) | Frosted cream, hairline border | `expo-blur` `BlurView` (light) + tint |
| **Ink** | Dark dock, light active pill | Solid surface |
| **Liquid Glass** | Clear glass that bends what is behind it, with a bright rim (the React Bits *Glass Surface* look) | iOS 26+: the system Liquid Glass material through `expo-glass-effect` (check SDK support). Other iOS versions and Android: `BlurView` + a Skia displacement shader for the edge refraction, falling back to plain blur on low-end Android |

On the website (Next.js) the Glass Surface component can be used directly. Its SVG displacement only renders in Chromium browsers; Safari and Firefox fall back to blur.

**Studio editor phases:** presets → live palette/typography/corner editor → dashboard and card-layout controls → drag-and-drop editor → widget and event-card styles → export/publish.

**Install vs Apply:** *Install* downloads and validates the package. *Apply* opens a sheet listing exactly what will change, with an **"Also change app icon"** switch that is **off by default**.

#### What changes instantly, and what the phone limits
| What changes | When | Platform limit | How Dayora handles it |
|---|---|---|---|
| Colours, backgrounds, corners, spacing, dark mode | Instantly, no restart | None (Dayora's own UI) | A `ThemeProvider` (React context) swaps the token values; every screen redraws |
| Fonts | Instantly | None | `expo-font` `loadAsync()` loads the packaged font at runtime |
| Stickers, Lottie, event-card and countdown styles, in-app logo | Instantly | None | Assets are loaded from the installed package |
| Home-screen widgets | Within a second or two | The OS decides when widgets redraw | Write theme values to shared storage (iOS App Group, Android SharedPreferences) and request a reload (WidgetKit `reloadAllTimelines`, Android `updateAppWidget`) |
| **App icon — iOS** | Instantly, no restart | Icon must be **built into the app**; iOS **always shows a system alert** ("You have changed the icon for Dayora") that apps must not suppress | Ship a built-in icon set; tell the user the alert will appear |
| **App icon — Android** | After the user leaves the app | Uses `activity-alias`; switching the active alias **closes the app** on many launchers, some launchers update slowly, and pinned shortcuts can disappear | Queue the change and switch only when `AppState` goes to `background`, so the user never sees a restart |
| Notification sound | Next notification | iOS: sound file must be in the app bundle or the app's `Library/Sounds` folder (≤30 s). Android: a notification channel's sound cannot change after the channel is created | iOS: copy the sound into `Library/Sounds`. Android: create a new channel per sound |

**Result:** one tap applies the theme; nothing restarts while the user is in the app. The only visible side effects are the iOS icon alert and the Android icon updating after the user leaves.

**Icon decisions:** themes can only *point to* an icon in Dayora's built-in set (about 8–12 icons, extended through seasonal **icon packs** shipped in app updates, e.g. Christmas, Lunar New Year, Valentine's). Changing the app icon needs a config plugin and a native build (prebuild/EAS), so it does not work in Expo Go; candidate libraries are `expo-alternate-app-icons` and `@howincodes/expo-dynamic-app-icon` (check SDK compatibility before choosing).

**Package format:** themes are `.dayora` packages (`kind: "theme"`) with colours and type stored as W3C Design Tokens — see Appendix A.

**Import safeguards:** validate schema version and required fields; allow approved file types and size limits; reject scripts, HTML injection and unsafe remote references; sanitise metadata and SVG; preview before applying; retain a default theme and rollback action. Community themes are untrusted input.

### 4.6 Phone widgets
Countdown, upcoming events, anniversary/birthday card, days-together counter and optional daily memory prompt/photo. Match the active theme where supported (see §4.5). iOS uses WidgetKit; Android uses app widgets/Glance-compatible approaches. Refresh is controlled by the operating system. Hide sensitive content on lock screens unless opted in. A `widget-schema` package describes widget layouts so the app and website preview them identically.

### 4.7 Maps & city-walk planning
Save event location/meeting point; **search places**; pin multiple places; see memory pins on the map; build a walk itinerary; reorder stops by hand; **optimise stop order**; choose **Fastest / Shortest / Relaxed**; set time spent at each stop; show opening hours and warn when a stop will be closed; estimate distance and duration; plan **multi-day trips**; open directions in a map provider; share the itinerary; **save a completed walk as a memory**.

Example (prototype): Central Market → Petaling Street (~7 min walk) → Merdeka Square (~12 min) → KL Tower (~42 min); the user's order is 4.6 km / 61 min walking, the optimised order (Merdeka Square → Central Market → Petaling Street → KL Tower) is 3.2 km / 40 min.

**Methods:** store coordinates, place name, address and provider place ID where permitted; use provider geocoding, places, directions and route-optimisation APIs; distinguish walking/driving/cycling/transit; label estimates as estimates; request location only when needed; allow manual address entry. The dark 3D map style in the prototype needs a provider with 3D buildings and custom styling (see §18).

**Prerequisites:** choose provider after reviewing price, quotas, attribution and coverage; restrict API keys; define fallback when directions/geocoding fail.

### 4.8 Calendar import & export
Support `.ics` and **CSV** import/export, duplicate detection, import preview and optional **Google, Apple and Outlook/Microsoft** integrations. Use iCalendar-compatible parsing, OAuth minimum scopes, provider IDs/sync tokens, timezone handling and retry-safe sync. File import/export is not the same as continuous two-way provider synchronisation.

### 4.9 Sharing, sync & data portability
**Sharing:** share selected events, memories, walks and cards through secure links or the device share sheet (Android Sharesheet, iOS share sheet, Web Share API with download/copy-link fallback), so WhatsApp, Telegram, WeChat, email and others appear when installed. Confirm third-party API support before promising direct publishing or automated messaging.

**Privacy levels for anything shared:** Private · Only me and my partner · Selected family members · Anyone with the link · **Password-protected link** · Public. Links can expire and can be revoked at any time. Never expose permanent public storage URLs for private media.

**Exports:** JSON (structured backup), CSV (tabular data), ICS (calendar), ZIP (media bundle) plus the memory formats in §4.4.

**Offline-first multi-device sync (V1.5):** local SQLite on the device, a sync queue, UUID identifiers, updated timestamps, change tracking, conflict detection, soft deletion and version history; changes upload when connectivity returns and other devices are notified. Avoid blanket last-write-wins: checklist items use independent completion records, while conflicting diary edits produce a conflict copy for the user to resolve.

### 4.10 AI Event Assistant
Use cases: checklist suggestions; gift brainstorming; itinerary and date-plan drafts; restaurant and budget suggestions; finding a free date that suits everyone in a space; writing a message or card text; preparation timelines; converting natural-language requests into draft events/tasks.

**Workflow:** (1) user submits prompt and selects context (the screen shows what the AI can see, e.g. "Us space · saved places · budget — not your diary"); (2) backend authenticates and checks access; (3) send minimum relevant context to model; (4) receive structured JSON; (5) validate schema and permissions; (6) show preview and require user confirmation before writes.

AI suggestions are drafts, not automatic actions. Add rate/token limits, cost controls, provider error handling, generated-content labels and manual alternatives. Never expose another member's private content.

### 4.11 AI Memory Summary
User selects date range and source memories; app shows included records; backend checks permissions and minimises data; AI creates a draft (monthly or **yearly recap**, **memory book**) with source links; user edits, saves, exports or discards. Make this opt-in. Do not present inferred details as facts. Allow deletion of generated summaries.

### 4.12 Card Studio *(new)*
Design and send cards for special days — Christmas, Valentine's, birthdays, anniversaries, Lunar New Year, Raya, Deepavali — inside the app.

**Entry points:** ＋ Create → Card; the Card section of an event; Me → Cards; "Reply with a card" when receiving one.

**Card types** (the creator picks one; each opens differently for the receiver):
| Type | What the receiver sees in the app | Release |
|---|---|---|
| Flat 2D | One card; elements can animate in (stickers fly in, text writes itself) | V1 |
| Folded | Tap to open on its hinge: front, inside, back | V1 |
| Envelope reveal | Tap the seal, the envelope opens and the card slides out | V1 |
| 3D pop-up | As the card opens, paper layers stand up in 3D (a heart, tree, cake); confetti or sparkles burst out with optional sound and vibration; tilting the phone shows depth | V1.5 |
| Interactive surprise | Scratch to reveal, shake for confetti, tap a gift box to unwrap, photo carousel inside | V1.5 |
| Tri-fold / multi-page | Swipe through pages like a mini booklet | V2 |
| Full 3D object | A rotating 3D gift box or ornament | V2 (optional) |

**Sizes:** phone portrait 9:16, square 1:1, postcard 6×4 in, greeting card 5×7 in, A6, wide 16:9 and custom. Sizes are stored in millimetres so any card can also be exported for printing at 300 dpi.

**Editor:**
- Layers: background (colour, gradient, pattern, image), photo (from Memories), text (fonts, curved text, placeholders), stickers, shapes, frames, Lottie effects, pop-up layers.
- Snap guides, alignment, undo/redo, lock elements, duplicate, layer order.
- Three views: **2D** (edit each panel flat; folded and pop-up cards show Front / Inside / Pop-up tabs), **3D** (drag with one finger to spin the card a full 360° and tilt it; double-tap resets; Closed/Half/Open sets how far it opens; arrow keys rotate it for keyboard users; the receiver can spin the card the same way after it opens), **▶ Play** (the receiver's full opening experience).
- An animation timeline: each step has a trigger (`onOpen`, `onTap`, `onShake`, `afterMs`) and an effect (pop, fly-in, write-on, confetti, hearts, snow, sparkle, fade, sound).
- Placeholders such as `{{recipient}}`, `{{sender}}`, `{{date}}` and `{{days_together}}` are filled automatically.
- **Photos with effects:** the **Photos** tool opens the memory composer in card mode ("Add to card"). A card can hold a photo group shown with any display effect from §4.4: a Holo photo on the front, a Circular ring inside a pop-up, Morph between two photos as the card opens. It is stored as a `photo_group` layer with `photo_effect`.

**How the 3D pop-up works:** every element has a `depth` (layer) and a `fold` (which crease it is attached to). The opening angle (0–180°) drives each layer's rotation and rise using Reanimated 3D transforms (`perspective`, `rotateX`, `translateZ`). Layers are flat images moved in 3D, so no game engine is needed and it runs smoothly on mid-range phones. Effects use Lottie, `expo-haptics` and built-in sounds; `expo-sensors` adds tilt parallax. The optional full 3D object would use `@react-three/fiber` with `expo-gl`.

**Rendering stack:** `@shopify/react-native-skia` (included in Expo) for the canvas, `react-native-gesture-handler` + `react-native-reanimated` for drag/pinch/rotate, Skia snapshots for PNG export.

**Sending and receiving:**
- In the app to a person in a shared space, with optional **scheduled send** on the special day.
- As a private web link opened on the website at `/c/[id]` with the same opening animation (expiring and revocable, optional password).
- Export as PNG or PDF (print) or MP4 (the opening animation).
- The receiver can **Save to Memories** and **Reply with a card**.

**Templates:** built-in templates grouped by occasion, size and card type; community templates per §4.14. Using a template creates the user's own editable copy.

**Designs from other tools:** users can upload a PNG, JPEG or PDF made in Canva, Procreate, Figma or similar as a card background (or a theme wallpaper) and add Dayora text, photo and effect layers on top. Canva and Figma project files cannot be imported directly.

**Package format:** card templates are `.dayora` packages (`kind: "card-template"`) — see Appendix A.

### 4.13 Relationship Timeline & People *(new)*
A dedicated signature feature, not just another event category.

**People profiles:** name, photo, relationship, birthday (Gregorian or lunar), important dates, likes and sizes, gift history, notes, which spaces they belong to.

**Milestones:** first met, first conversation, first date, official relationship date, anniversaries, first holiday/trip, special gifts, achievements, marriage milestones, children's milestones and custom milestones. Each can hold date/time, description, location, photos, videos, personal messages, tags, associated people and a countdown if it is in the future.

**Automatic calculations:** days/months/years together, days since first meeting, time until the next anniversary, total recorded milestones. The big "days together" number rolls up like an odometer when the page opens (Counter effect, §4.15).

**Views:** vertical timeline, horizontal timeline, photo scrapbook, calendar view and an interactive map timeline showing where memories happened.

### 4.14 Creator publishing & community templates *(new)*
Applies to both themes and card templates.

**How other products do it**
| Product | Where creators make it | Format | How it is published |
|---|---|---|---|
| Canva | Canva's own editor | Closed | Apply to the Creators program, publish as Free or Pro; paid from a royalty pool based on template usage |
| Figma Community | Figma | Community file | Share → Publish to Community; a duplicate is an independent copy without later updates |
| VS Code themes | Any editor | JSON theme packaged as `.vsix` | Publisher account, then `vsce publish` |
| Samsung Galaxy Themes | Galaxy Themes Studio (invite only) | Closed | Portfolio review, then sold only on Galaxy Store |
| LINE Creators Market | Any tool, strict image specs | PNG images | Upload, review, then sold in the store |
| Polotno (editor SDK) | Its own editor | Open JSON schema with `schemaVersion` | Template library; templates are JSON with placeholders |

**What Dayora adopts:**
1. **Create in the app** — Studio and Card Studio produce valid packages by construction; uploading a hand-made `.dayora` file is also allowed but goes through the same validation.
2. **Publish from the editor:** *Publish* → choose Free (Premium/paid later), category, tags, licence → automated validation → **review queue** → listed in Discover / the card gallery.
3. **Licences:** "personal use only" or "remix allowed". Remixed items credit the original creator.
4. **Copies, not links:** installing a theme or using a template makes the user's own copy; creator updates are offered as optional updates for themes (versioned) and never alter cards already made.
5. **Creator profile:** avatar, bio, published items, follower count, "used by N", ratings.
6. **Moderation:** report button, takedown flow, copyright claims, repeat-infringer policy; built-in content and featured items are curated.
7. **Creator payouts and marketplace analytics** come later with the Creator tier (Appendix B).

### 4.15 Motion & effects library *(new)*
The effects used across Home, Memories, Themes and Cards follow components from **React Bits** (reactbits.dev).
- **Web only:** React Bits components are React DOM (CSS, SVG filters, WebGL). They work in the **Next.js website** as they are, but **not in React Native**.
- **Phone app:** the Expo app needs native versions with the same look and behaviour, built in a shared `packages/motion` module.

| Effect | Used in | Website (Next.js) | Phone app (Expo) |
|---|---|---|---|
| Bounce Cards | Home milestone stack; Bounce photo effect | React Bits *Bounce Cards* | Reanimated `withSpring` transforms + gesture-handler Pan |
| Counter | Countdowns; "days together" | React Bits *Counter* | One Reanimated column of 0–9 per digit, `withSpring` translateY |
| Glass Surface | Liquid Glass dock style | React Bits *Glass Surface* | `expo-glass-effect` (iOS 26+), else `expo-blur` + Skia displacement shader |
| Stack | Memories with many photos | React Bits *Stack* | gesture-handler Pan + Reanimated; fling velocity sends the card to the back |
| Morph Slider | Morph photo effect | React Bits *Morph Slider* (WebGL) | Skia `RuntimeEffect` displacement shader animated by a Reanimated shared value |
| Holo Card | Holo photo effect | React Bits *Holo Card* | Skia gradient + noise shader with blend modes; tilt from `expo-sensors` DeviceMotion or the finger |
| Circular Carousel | Circular photo effect | React Bits *Circular Carousel* | Reanimated `rotateY` + `perspective` per item, `withDecay` momentum then snap |
| Flex Carousel | Flex photo effect | React Bits *Flex Carousel* | Reanimated infinite translateX loop; glass edges with `BlurView` |
| Depth Carousel | Depth photo effect | React Bits *Depth Carousel* | `react-native-reanimated-carousel` custom layout (translateX/scale/opacity by offset) |

**Rules:**
- **Licence:** React Bits is **MIT + Commons Clause**. Dayora may use the components in its own apps and website, including commercially. It must not sell or redistribute the components themselves (for example as a paid UI kit or inside a theme package). Keep the licence notice in the website repository.
- **Install (website):** through the shadcn registry, e.g. `npx shadcn@latest add @react-bits/<Component>-TS-TW`. Check each component's props and dependencies (some need `three`/`ogl` or `motion`) before adding it.
- **Accessibility:** every effect respects Reduce Motion, which shows a static grid or crossfade instead. Each one has a non-gesture alternative (buttons, arrow keys) and announces the current photo ("3 of 6") to screen readers.
- **Performance budget:** 60 fps on a mid-range Android phone. At most 20 images are loaded into an effect at once, as downscaled thumbnails (≤1080 px). GIFs play only in the front card. Shaders compile once per session.
- **Data:** the user's choice is stored as an enum — `stack | bounce | morph | holo | circular | flex | depth` — in `memories.display_effect` and card `photo_effect`. New effects are added to the enum, and old apps fall back to `stack`.

## 5. Non-functional requirements

| Area | Requirement |
|---|---|
| Performance | Responsive screens; paginate large memory collections; card animations at 60 fps on mid-range phones |
| Availability | Define service-level objectives after usage assumptions |
| Security | TLS, secure authentication, least privilege, server-side authorisation |
| Privacy | Private by default, consent-based sharing, export and deletion |
| Accessibility | Screen-reader labels, contrast, scalable text, keyboard support where relevant, reduced-motion option for card animations |
| Localisation | Locale and timezone preferences; translated UI strings; lunar calendar |
| Reliability | Retry-safe jobs, backups, monitoring, graceful provider failures, offline use |
| Scalability | Separate media storage from relational data; index common queries |
| Maintainability | Typed API contracts, reusable components, migrations and tests |
| Observability | Structured logs, error tracking, metrics and audit events |

Suggested initial targets (validate under expected load): p95 ordinary API reads below 500 ms; no duplicate reminders after retry; daily database backups with tested restore; automated permission tests for private-data paths.

## 6. Recommended technical architecture

### Technology baseline
| Layer | Recommended option | Purpose |
|---|---|---|
| Mobile | React Native + Expo (development builds, not Expo Go, once native modules are added) | Shared iOS/Android code |
| Web/admin | Next.js + TypeScript | Website, card web viewer, web companion, admin |
| UI | Design tokens (W3C DTCG format) + reusable components | Consistent themeable interface |
| Graphics | React Native Skia, Reanimated, Lottie | Card Studio, animations, theme previews |
| Backend | Supabase (PostgreSQL, Auth, Storage, Realtime, Edge Functions) | Fast MVP foundation |
| Alternative backend | FastAPI (Python) or NestJS + PostgreSQL, with Celery/Redis workers | More control; Python suits later AI work — see §18 |
| Background jobs | Queue/worker or scheduled server functions | Reminders, sync, media processing, package validation, exports |
| Local data | SQLite on device + sync queue | Offline-first sync |
| Push | APNs and FCM | iOS/Android notifications |
| Maps | Google Maps Platform or Mapbox — see §18 | Places, geocoding, directions, route optimisation |
| AI | Provider-agnostic backend adapter | Provider flexibility and cost control |
| Monitoring | Sentry or equivalent | Crash and API monitoring |
| CI/CD | GitHub Actions + EAS Build; Vercel for the website | Repeatable builds/releases |

Validate current pricing, platform constraints, data residency, vendor terms and team capability before committing.

### High-level architecture
```text
iOS / Android App                 Website / Web companion / Admin
 (SQLite + sync queue)                        |
       |                                      |
       +-------------- HTTPS API -------------+
                      |
              Authentication
                      |
              Application Layer
   (events, sharing, sync, themes, cards, AI)
                      |
       +--------------+----------------+
       |              |                |
   PostgreSQL     Object Storage   Background Jobs
       |              |        (reminders, exports, package validation)
       +--------------+----------------+
                      |
       +--------------+----------------------+
       |              |          |           |
   Push Service    Calendar    Maps       AI Provider
                   Providers   Provider
```

Start with a modular monolith. Keep business rules on the backend, use typed contracts and migrations, isolate external providers behind adapters, use background jobs for retryable work, and never ship provider secrets in the mobile app. Keep `theme-schema`, `theme-renderer`, `card-schema` and `widget-schema` as shared packages so the website previews themes and cards with the same code the app uses (Appendix D).

## 7. Initial data model

| Entity | Important fields / purpose |
|---|---|
| users | id, display_name, email, locale, timezone, plan |
| spaces | id, name, type (personal/couple/family/friends), owner_id |
| memberships | space_id, user_id, role, status |
| people | id, owner_id, space_id, name, relationship, birthday, birthday_calendar (gregorian/lunar), notes |
| calendars | id, space_id, name, visibility |
| events | id, calendar_id, title, start_at, end_at, timezone, recurrence, recurrence_type (rrule/lunar), visibility |
| reminders | id, event_id, user_id, remind_at, channel, status |
| tasks | id, event_id, title, assignee_id, due_at, priority, status |
| gifts | id, event_id, person_id, title, status, cost, link |
| expenses | id, event_id, category, planned_amount, actual_amount, currency, paid_by, receipt_asset_id |
| milestones | id, space_id, title, occurred_at, location, people, is_future |
| places | id, owner_id, event_id, name, address, latitude, longitude, provider_place_id |
| walks | id, space_id, event_id, title, date, preference (fastest/shortest/relaxed), total_distance_m, total_minutes |
| walk_stops | id, walk_id, place_id, position, stay_minutes, leg_minutes |
| memories | id, owner_id, event_id, space_id, visibility, type, mood, caption, cover_asset_id, display_effect (stack/bounce/morph/holo/circular/flex/depth), created_at |
| media_assets | id, memory_id, storage_key, mime_type, size |
| day_covers | id, owner_id, space_id, date, media_asset_id, visibility — the picture/GIF shown behind a calendar day |
| themes | id, creator_id, name, kind, visibility, licence, status (draft/in_review/published/removed) |
| theme_versions | id, theme_id, version, package_key, schema_version, checksum |
| theme_installs | user_id, theme_version_id, applied_at, icon_id |
| card_templates | id, creator_id, name, card_type, size, occasion, licence, status, package_key, use_count |
| cards | id, owner_id, template_id, event_id, card_json (photo_group layers carry asset ids + photo_effect), created_at |
| card_sends | id, card_id, recipient_user_id, share_link_id, scheduled_at, opened_at |
| creator_profiles | user_id, handle, bio, followers, payout_status |
| content_reports | id, reporter_id, resource_type, resource_id, reason, status |
| invitations | id, space_id, token_hash, expires_at, status |
| share_links | id, resource_type, resource_id, permissions, password_hash, expires_at, revoked_at |
| sync_changes | id, device_id, table_name, row_id, op, version, created_at |
| audit_logs | id, actor_id, action, resource_id, created_at |

Use non-guessable IDs, consistent timestamps, foreign keys, indexes for calendar/date and membership queries, explicit ownership/visibility semantics, currency rules and a documented deletion/retention policy.

## 8. API & integration design

API groups: auth/profile, spaces, people, calendars, events, reminders, planning, memories, places & walks, themes, cards, creators & moderation, integrations, sync, AI and export.

| Integration | Prerequisites | Main concerns |
|---|---|---|
| Apple/Google push | Developer accounts, app identifiers, credentials | Permission prompts, token lifecycle |
| Google Calendar | Cloud project, OAuth consent, API enablement | Scopes, verification, quota |
| Apple Calendar | Platform permission / EventKit | User consent and OS restrictions |
| Outlook / Microsoft | Azure app registration, Microsoft Graph | Scopes, tenant consent |
| Maps | Provider account, API keys, billing, attribution | Cost, quota, key restrictions |
| AI provider | API account, server-side key, budget limits | Privacy, cost, schema validation |
| WhatsApp/Telegram/WeChat sharing | Native share sheet or supported SDK | App availability and platform rules |
| Alternate app icons | Native build, icons bundled at build time | iOS alert, Android restart (§4.5) |
| `.dayora` file association | iOS document types (UTI), Android intent filters | Validation of untrusted files |
| Cloud media | Storage bucket, access policies, lifecycle | File security and storage cost |

Use a device share sheet as the initial sharing approach. Do not claim direct messaging/publishing unless the provider API explicitly supports it and the user authorises it.

## 9. Development phases & roadmap

Time estimates should be assigned only after team size and delivery constraints are known. Each phase has a goal, work, methods, prerequisites, deliverables and exit gate.

### Phase 0 — Product discovery & definition
- **Goal:** remove ambiguity before coding.
- **Activities:** user interviews; journeys; MVP definition; platform/region/language decisions; user stories; acceptance criteria; privacy model; provider cost review; resolve §18 decisions.
- **Methods:** journey mapping, MoSCoW prioritisation, story mapping, risk register, architecture decision records (ADRs).
- **Prerequisites:** product owner and access to representative users.
- **Deliverables:** scope, backlog, wireframes, architecture decisions, privacy outline.
- **Exit gate:** MVP, users, permissions and launch platform agreed.

### Phase 1 — UX, design system & clickable prototype
- **Goal:** coherent and accessible experience.
- **Activities:** navigation (5 tabs + space switcher + Create); design tokens; home/calendar/event/memories/map/me prototypes; usability testing. *Started: see the Dayora App Prototype canvas.*
- **Methods:** low/high-fidelity prototyping, component-driven design, accessibility review, responsive testing.
- **Prerequisites:** Phase 0 scope and journeys.
- **Deliverables:** design system, component inventory, clickable prototype, usability findings.
- **Exit gate:** no major usability blockers in core tasks.

### Phase 2 — Engineering foundation & authentication
- **Goal:** secure, testable foundation.
- **Activities:** initialise mobile/backend projects (monorepo, Appendix D); configure local/dev/staging/prod; CI; lint/type/test setup; migrations; secrets; monitoring; authentication; profile, locale and timezone; database policies.
- **Methods:** short-lived branches, database migrations, typed API contracts, least privilege, automated CI.
- **Prerequisites:** approved stack, developer accounts, repository and environment ownership.
- **Deliverables:** app shell, authentication, schema baseline, CI pipeline.
- **Exit gate:** users sign in and access only authorised records.

### Phase 3 — MVP calendar & event management
- **Goal:** deliver the core reason to use Dayora.
- **Activities:** calendar views; event CRUD; recurrence (including lunar); categories; countdowns; search/filters; reminder scheduling; push notification flow; regional holidays if required.
- **Methods:** timezone-aware modelling, recurrence rules, background jobs, idempotency keys, indexed queries, unit/integration tests.
- **Prerequisites:** Phase 2 authentication and schema.
- **Deliverables:** personal calendar, event management, recurring dates, reminders.
- **Exit gate:** timezone, recurrence and notification tests pass.

### Phase 4 — Memories & basic personalisation
- **Goal:** make Dayora personal.
- **Activities:** photo uploads; memory entries; event-linked notes; timeline; built-in themes with instant apply (`ThemeProvider`); basic dashboard controls; export and deletion.
- **Methods:** object storage, signed URLs, thumbnails, design tokens, schema validation, deletion jobs.
- **Prerequisites:** event model, storage bucket, privacy rules, design system.
- **Deliverables:** memories, basic timeline, theme presets, initial export.
- **Exit gate:** users can add, view, export and delete memories safely.

### Phase 5 — Shared spaces: Couple, Family & Friends modes
- **Goal:** collaboration with clear privacy boundaries.
- **Activities:** spaces and invitations; membership roles; space switcher; shared calendars/events; task assignment; shared memories; people profiles; relationship timeline; member management; audit events.
- **Methods:** RBAC, RLS, invitation token lifecycle, permission matrix tests, audit logging, realtime updates where useful.
- **Prerequisites:** stable user, event, memory and permission models.
- **Deliverables:** shared spaces, invitations, roles, relationship timeline and collaboration.
- **Exit gate:** cross-user tests prove private records remain private.

### Phase 6 — Event planning tools & Card Studio V1
- **Goal:** turn event records into actionable plans, and let users send cards for them.
- **Activities:** checklists and templates; task assignment; gift tracker and history; budget/expense tracker with split; participants and attendance; preparation progress; **Card Studio V1** (flat, folded and envelope cards, built-in occasion templates, send in-app and by link, PNG/PDF export, scheduled send).
- **Methods:** relational modelling, transactions, currency-aware calculations, optimistic UI and conflict handling; Skia canvas, gesture handling, `card-schema` package, web card viewer.
- **Prerequisites:** event detail workspace and shared-space permissions.
- **Deliverables:** complete event planning workspace; Card Studio V1 in time for Valentine's or Christmas.
- **Exit gate:** users can collaboratively track tasks and spending, and a card sent from one phone opens correctly on another phone and on the web.

### Phase 7 — Integrations, maps, widgets & sync
- **Goal:** connect Dayora to existing tools and devices.
- **Activities:** ICS/CSV import/export; provider calendar integration; map pins and place search; geocoding/directions; city-walk itinerary with optimisation; iOS/Android widgets; native share sheet; password-protected links; offline-first sync; **3D pop-up and interactive cards (Card Studio V1.5)**.
- **Methods:** OAuth 2.0, iCalendar parsing, sync cursors, idempotent sync, provider adapters, API key restrictions, native extensions, SQLite sync queue, Reanimated 3D transforms.
- **Prerequisites:** stable event schema, developer accounts, provider selection and platform builds.
- **Deliverables:** calendar interchange, maps and walks, widgets, sync, sharing and pop-up cards.
- **Exit gate:** provider failures are handled gracefully, offline edits sync without data loss and permissions are transparent.

### Phase 8 — AI assistance
- **Goal:** add useful AI without compromising control or privacy.
- **Activities:** checklist suggestions; gift brainstorming; itinerary drafts; message/card text writer; free-date finder; memory summary and yearly recap; usage limits; cost tracking; feedback and quality evaluation.
- **Methods:** structured JSON/schema output, authorised context retrieval, prompt versioning, human approval before writes, evaluation datasets and cost monitoring.
- **Prerequisites:** stable event/memory APIs, privacy policy, AI provider account and budget controls.
- **Deliverables:** AI assistant features and safety controls.
- **Exit gate:** outputs are validated, permission-checked and reviewable; non-AI workflows still work.

### Phase 9 — Themes hub, community templates & creators
- **Goal:** support user-created, shareable themes and card templates.
- **Activities:** Themes hub (Discover · Mine · Create); Studio editor; `.dayora` packages (Appendix A); import/export and file association; validation; preview/undo/restore; built-in icon packs; publish flow and review queue; public card templates; creator profiles; reporting and moderation; later creator payouts and analytics.
- **Methods:** JSON Schema validation, asset sanitisation, version migration, moderation workflow, safe asset hosting.
- **Prerequisites:** stable design tokens, Theme Studio editor and Card Studio.
- **Deliverables:** package format, importer/exporter, marketplace and community template gallery.
- **Exit gate:** unsafe packages cannot execute arbitrary content or break the app; applying any theme can be undone in one tap.

### Phase 10 — Hardening, launch & continuous improvement
- **Goal:** production-ready and supportable release.
- **Activities:** security review; load, battery, offline and network testing; store compliance; backup restore drill; support/incident process; staged release; monitoring.
- **Methods:** regression suite, device matrix, OWASP MASVS as a review reference, load testing, release candidates, observability and runbooks.
- **Prerequisites:** feature freeze, production infrastructure, legal/privacy review and store accounts.
- **Deliverables:** production release, operational dashboards and support documentation.
- **Exit gate:** critical defects resolved, restore proven and release approved.

## 10. Testing strategy

| Test type | What to test / example |
|---|---|
| Unit | Recurrence and lunar date calculation |
| Integration | Upload memory and save metadata |
| API | Viewer cannot edit a shared event |
| UI/E2E | Create event, set reminder, complete task, send a card |
| Timezone | DST and timezone changes |
| Security | Prevent cross-user media access; reject malicious `.dayora` packages |
| Performance | Paginated large memory gallery; pop-up card animation frame rate |
| Accessibility | Screen-reader event actions; reduced motion |
| Recovery | Restore database into staging |
| Compatibility | OS versions, devices, launchers (app icon switch) and widgets |
| Sync | Two devices edit offline, then reconnect |

Critical scenarios: leap years/timezone changes; lunar dates across years; revoked invitations; leaving spaces; private diary isolation; partial uploads; retried reminders; duplicate/malformed ICS; invalid or oversized theme and card packages; app-icon switch while the app is open; offline conflicts; malformed AI output; export and account deletion.

## 11. Security, privacy & compliance checklist

- [ ] HTTPS/TLS for all network traffic.
- [ ] Server-side secret management; no provider secrets in mobile binaries.
- [ ] Secure authentication and session handling.
- [ ] Backend and database authorisation; test for IDOR.
- [ ] Private storage buckets and expiring signed URLs.
- [ ] File type/size validation and rate limits.
- [ ] `.dayora` packages: JSON Schema validation, no executable content, SVG sanitisation, size limits, checksum, font licence check, server-side scan before publishing (Appendix A).
- [ ] Password-protected and revocable share links; expiring card links.
- [ ] Community content: review queue, report and takedown flow, copyright claims process.
- [ ] Data retention, deletion and backup retention policies.
- [ ] Account and data export/deletion flows.
- [ ] Explicit photo, calendar, location, motion-sensor and notification permissions.
- [ ] Minimise personal data sent to AI services.
- [ ] Incident response and breach handling process.
- [ ] Review target-market privacy laws (e.g. Malaysia PDPA and Singapore PDPA) with qualified legal advice.
- [ ] Publish privacy notice, terms, creator terms and community content rules.

## 12. Deployment & operations

**Environments:** local, development, staging and production.

**Release pipeline:** pull request → CI lint/type/tests/build → review/merge → deploy compatible migration and server code → internal mobile release → smoke tests → gradual rollout → monitor crashes, API errors, notification delivery and costs.

**Operational essentials:** database backups and restore drills; storage lifecycle/quota monitoring; error tracking and structured logs; background-job metrics; push-token cleanup; provider quota/billing alerts; moderation queue monitoring; incident runbooks and rollback procedures.

## 13. Team, skills & prerequisites

| Responsibility | Skills |
|---|---|
| Product owner | Scope, prioritisation, user feedback |
| UI/UX designer | Mobile flows, design systems, accessibility, motion design for cards |
| Mobile developer | React Native, Expo, Skia/Reanimated, native platform APIs |
| Backend developer | PostgreSQL, APIs, auth, background jobs |
| QA / automation | Test planning, E2E, device coverage |
| DevOps (part-time) | CI/CD, monitoring, secrets, backups |
| Community/moderation (later) | Reviewing published themes and templates |

**Before development:** confirm brand direction and name, launch platform/region/language, MVP, roles/visibility, provider costs, repository/issue tracker, developer accounts, privacy/deletion approach and initial wireframes.

## 14. Prioritisation matrix

| Feature | User value | Complexity | Release |
|---|---:|---:|---|
| Personal calendar/events | Very high | Medium | MVP |
| Recurrence/reminders | Very high | Medium-high | MVP |
| Basic memories | High | Medium | MVP |
| Built-in themes (instant apply) | High | Low-medium | MVP |
| Shared spaces (Couple/Family/Friends) | Very high | High | V1 |
| Relationship timeline & people | High | Medium | V1 |
| Checklist | High | Medium | V1 |
| Gift tracker | Medium-high | Medium | V1 |
| Budget tracker | Medium-high | Medium | V1 |
| Card Studio — flat/folded/envelope | High | Medium-high | V1 |
| Calendar import/export | High | Medium | V1 |
| Lunar calendar | Medium-high | Medium | V1 |
| Maps/city walks | Medium-high | Medium-high | V1.5 |
| Phone widgets | High | High | V1.5 |
| Card Studio — 3D pop-up & interactive | High | High | V1.5 |
| Offline-first sync | High | High | V1.5 |
| Alternate app icons / icon packs | Medium | Medium | V1.5 |
| AI assistant/summary | Medium-high | Medium-high | V2 |
| Theme Studio editor + import/export | High | High | V2 |
| Themes marketplace & public card templates | Medium | High | V2+ |
| Creator payouts & analytics | Low-medium | High | V2+ |

**MVP discipline:** a polished calendar, reminders, event details, memories and reliable privacy are more valuable than many incomplete modules.

## 15. Risks & mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Scope growth | Delayed launch | Freeze MVP and phase releases |
| Shared-space privacy bug | Severe trust loss | RLS, permission matrix and adversarial tests |
| Timezone or lunar-date errors | Missed occasions | Explicit timezone model and test matrix |
| Push delivery inconsistency | Missed reminders | Delivery status, retries and in-app upcoming list |
| Media storage costs | Higher operating cost | Compression, quotas and lifecycle policy |
| Third-party API pricing changes | Cost/feature disruption | Provider adapters and budget alerts |
| AI hallucinations | Poor recommendations | Draft-only workflow, validation and approval |
| Unsafe theme or card files | Broken UI/security issue | Strict schema and asset validation |
| Copyrighted community content | Legal/takedown risk | Licence choice, review queue, report and takedown |
| App-icon switching quirks | Confusing UX on some phones | Icon change off by default, switch in background, clear messaging |
| Heavy card animations | Jank, battery drain | Flat-layer 3D, frame-rate tests, reduced-motion option |
| Vendor lock-in | Migration difficulty | Export formats and documented schema |
| Accidental sharing | Privacy incident | Clear visibility labels and confirmation UI |
| Name conflict ("Dayora" used by other apps) | Store/brand confusion | Decide final name before launch (§18) |

## 16. Success metrics

- **Activation:** percentage creating first event, enabling a reminder and adding a first memory.
- **Engagement:** weekly active users, events created, reminder interactions, shared-space participation, memories saved, cards sent and opened.
- **Quality:** crash-free sessions, reminder delivery success, API error/latency, export completion and privacy-related support issues.
- **Retention:** 7-day/30-day retention and returns around saved special dates.
- **Community (later):** themes installed, templates used, creator retention, report rate.

Set numerical targets after measuring a baseline. Avoid collecting more personal content than necessary for analytics.

## 17. Recommended first build sequence

The `Dayora.docx` advice to **build the website first** is kept for marketing and waitlist purposes; the app build follows this sequence:

1. Confirm MVP, roles and privacy rules.
2. Design navigation and core screens.
3. Set up mobile app, backend, database and CI.
4. Implement sign-in, profile, locale and timezone.
5. Implement personal calendar and event CRUD.
6. Add recurrence and reminders.
7. Add event notes and basic photo memories.
8. Add built-in themes and dashboard customisation.
9. Implement export, deletion and backup operations.
10. Pilot with a small group and refine.
11. Add shared spaces, relationship timeline, planning modules and Card Studio V1.
12. Add integrations, maps, widgets, sync, pop-up cards, AI and the Themes hub.

### Definition of MVP complete
A user can create an account; set locale/timezone; create, edit and delete personal special days; set recurring dates and reminders; browse upcoming events; attach a note/photo memory; apply a built-in theme; export and delete data; and use the app without AI, maps or third-party calendar integration.

## 18. Decisions requiring product-owner confirmation

1. Launch platform: iOS, Android or both?
2. Launch regions and supported languages?
3. Authentication: email/password, social sign-in, passkeys or combination?
4. Shared spaces: free, paid or usage-limited?
5. Media storage limits and supported video formats?
6. Essential calendar provider integrations?
7. **Map provider and budget:** `Dayora.docx` says Google Maps only; this blueprint allows Google Maps Platform or Mapbox. The dark 3D map style in the prototype favours a provider with 3D buildings and custom styles. *Open.*
8. AI provider and acceptable data-processing terms?
9. Curated, community-published or hybrid theme and template gallery?
10. Team size, budget and target launch date?
11. **Theme timing:** `Dayora.docx` puts Theme Studio and Marketplace in its phase 2; this blueprint puts the full hub in V2+ after calendar and memories are solid. *Recommendation: follow this blueprint; ship built-in themes in the MVP.*
12. **Backend:** `Dayora.docx` proposes FastAPI + Celery/Redis + Supabase Auth; this blueprint proposes Supabase alone for the MVP. *Recommendation: Supabase alone for the MVP, add a Python (FastAPI) service later for AI and heavy exports.*
13. **3D card scope:** stop at layered 3D pop-up cards (Reanimated), or also build full 3D objects (`@react-three/fiber`)? *Recommendation: layered pop-ups only until usage proves demand.*
14. **Creator payouts:** when to open paid themes/templates and how to share revenue?
15. **Product name:** keep "Dayora" (already used by other apps) or adopt an alternative before store submission?

## 19. Glossary

| Term | Meaning |
|---|---|
| MVP | Minimum Viable Product |
| RBAC | Role-Based Access Control |
| RLS | Row-Level Security |
| OAuth 2.0 | Authorisation framework for third-party account access |
| iCalendar / ICS | Standard calendar event interchange format |
| APNs | Apple Push Notification service |
| FCM | Firebase Cloud Messaging |
| Signed URL | Time-limited URL granting access to a protected object |
| Idempotency | Repeating an operation does not create unintended duplicates |
| ADR | Architecture Decision Record |
| CI/CD | Continuous Integration / Continuous Delivery or Deployment |
| DTCG | W3C Design Tokens Community Group; its Format Module 2025.10 is the stable token file format |
| `.dayora` | Dayora's ZIP package for themes and card templates (Appendix A) |
| Space switcher | Personal · Us · Family · Friends filter at the top of the main tabs |
| Lottie | JSON-based vector animation format |

## 20. Final recommendation

Build Dayora as a **mobile-first, privacy-conscious special-day and memory platform**. Start with the personal calendar, recurring reminders, event workspace, basic memories and built-in customisation. Establish robust ownership and visibility rules before collaboration. Add Card Studio early because cards give people a reason to open Dayora on the days that matter. Add maps, widgets, AI and user-generated themes and templates as independent phases.

The strongest differentiator is **personalised design + shared planning + meaningful memory keeping + cards worth opening**, supported by dependable calendar behaviour and user control over private data.

---

## Appendix A — `.dayora` package specification

One container for themes and card templates: a ZIP file with the `.dayora` extension and a `kind` field in its manifest.

```text
my-package.dayora
├─ manifest.json
├─ tokens.json        (kind = theme)
├─ card.json          (kind = card-template)
├─ assets/
│  ├─ backgrounds/    .webp .png .jpg
│  ├─ stickers/       .png (transparent) .svg (sanitised)
│  ├─ layers/         pop-up layers, .png (transparent)
│  ├─ lottie/         .json (Lottie)
│  ├─ sounds/         .m4a (≤10 s)
│  └─ fonts/          .ttf .otf (open licence only, e.g. SIL OFL)
└─ preview/
   ├─ thumbnail.webp
   └─ screen-1.webp … screen-6.webp
```

**manifest.json**
```json
{
  "schemaVersion": 1,
  "kind": "theme",
  "id": "com.creator.soft-spring",
  "name": "Soft Spring",
  "version": "1.2.0",
  "author": { "handle": "dayora", "name": "Dayora" },
  "licence": "personal-use",
  "minAppVersion": "1.5.0",
  "tags": ["romantic", "light"],
  "suggestedIcon": "icon-blush",
  "files": { "assets/backgrounds/petals.webp": "sha256-…" }
}
```

**tokens.json** (themes) uses the W3C Design Tokens Format Module 2025.10, so the same file can be read by design tools; light/dark variants use the DTCG Resolver module.
```json
{
  "color": {
    "background": { "$type": "color", "$value": "#FFF9F2" },
    "surface":    { "$type": "color", "$value": "#FFFFFF" },
    "text":       { "$type": "color", "$value": "#342D2A" },
    "primary":    { "$type": "color", "$value": "#D9878A" },
    "accent":     { "$type": "color", "$value": "#A9B99A" }
  },
  "radius": {
    "card":   { "$type": "dimension", "$value": { "value": 20, "unit": "px" } },
    "button": { "$type": "dimension", "$value": { "value": 999, "unit": "px" } }
  },
  "font": {
    "body":    { "$type": "fontFamily", "$value": ["DM Sans", "sans-serif"] },
    "display": { "$type": "fontFamily", "$value": ["Playfair Display", "serif"] }
  }
}
```

**card.json** (card templates)
```json
{
  "cardType": "popup",
  "size": { "widthMm": 127, "heightMm": 178, "preset": "5x7" },
  "panels": ["front", "inside", "back"],
  "elements": [
    { "id": "bg", "type": "image", "panel": "inside", "src": "assets/backgrounds/red.webp", "locked": true },
    { "id": "heart", "type": "image", "panel": "inside", "src": "assets/layers/heart.png", "depth": 2, "fold": "center" },
    { "id": "msg", "type": "text", "panel": "inside", "text": "Happy Valentine's, {{recipient}}", "font": "display", "x": 0.5, "y": 0.8 }
  ],
  "animations": [
    { "trigger": "onOpen", "target": "heart", "effect": "pop", "delayMs": 200 },
    { "trigger": "onOpen", "effect": "confetti", "delayMs": 600, "src": "assets/lottie/confetti.json" }
  ],
  "sound": "assets/sounds/chime.m4a",
  "placeholders": ["recipient", "sender", "date"]
}
```

**Validation rules (client and server):**
- Validate `manifest.json`, `tokens.json` and `card.json` against published JSON Schemas; reject unknown `schemaVersion` values newer than the app supports, and migrate older ones.
- No executable or markup content: no JavaScript, HTML, or remote URLs; assets must be inside the package.
- Allowed file types only (see tree); package ≤ 25 MB; images ≤ 4096 px on the longest side; sounds ≤ 10 s.
- Sanitise SVG (strip scripts, external references and event handlers).
- Fonts must carry an open licence; reject others.
- Verify every file's SHA-256 against the manifest.
- Server-side scan and review queue before anything is published publicly.

**Ways to import:** Discover / card gallery; opening a `.dayora` file from Files, WhatsApp or email (registered iOS document type and Android intent filter); a `dayora://import?id=…` link; scanning a QR code; uploading on the website's Theme Creator page.

## Appendix B — Monetisation (proposed tiers, prices not set)

| Plan | Functions |
|---|---|
| Free | Events, calendar, basic countdown, basic themes, a few card templates |
| Plus | Advanced customisation, more memories, additional widgets, more card templates |
| Couple | Shared calendar, relationship timeline, shared albums and planning |
| Family | Multiple members, family calendar and shared planning |
| Premium | AI features, advanced exports, premium themes and templates, pop-up card effects, more storage |
| Creator | Publish themes and card templates, creator profile, marketplace analytics, payouts (later) |

Validate storage and AI costs before setting prices.

## Appendix C — Website sitemap

| Page | Purpose |
|---|---|
| Home | Main product introduction |
| Features | Complete feature showcase |
| Themes | Theme customisation introduction |
| Theme Marketplace | Browse community themes |
| Theme Creator | Create and upload themes |
| Cards | Card Studio showcase and template gallery |
| Card viewer `/c/[id]` | Opens a shared card with its animation |
| Couple Mode | Relationship features |
| Family Mode | Family features |
| Memories | Diary and memory features |
| AI Assistant | AI event and memory features |
| Travel Planner | Map and itinerary features |
| Pricing | Free and premium plans |
| Download | iOS and Android downloads |
| Login / Register | Account access |
| User Dashboard | Web companion application |
| Documentation | `.dayora` format and creator guides |

## Appendix D — Monorepo folder structure

```text
dayora/
├── apps/
│   ├── mobile/          (Expo: app/, components/, features/, widgets/, hooks/, services/)
│   └── website/         (Next.js: app/, components/, animations/, public/)
├── backend/             (api, auth, events, calendar, relationships, shared_spaces, memories,
│                         theme_engine, cards, marketplace, gifts, budgets, travel,
│                         synchronization, exports, ai)
├── packages/
│   ├── shared-types/
│   ├── theme-schema/
│   ├── theme-renderer/
│   ├── card-schema/
│   ├── card-renderer/
│   ├── widget-schema/
│   ├── ui-components/
│   └── validation/
├── infrastructure/      (database, storage, deployment, monitoring)
└── documentation/       (PRD, DATABASE, API, DAYORA_PACKAGE_FORMAT, WIDGET_SYSTEM, ROADMAP)
```

Keep the schema and renderer packages shared so the website previews themes and cards with exactly the configuration the mobile app installs. The current repository (`dayora-website/` and `dayora-app/` side by side) can move into `apps/website` and `apps/mobile` when the backend work starts.

## Appendix E — Research sources

- Canva Creators program: https://www.canva.com/help/article/canva-creators-program
- Figma — Publish Community files: https://help.figma.com/hc/en-us/articles/360040035974-Publish-Community-files
- VS Code — Color theme guide: https://code.visualstudio.com/api/extension-guides/color-theme ; Publishing extensions: https://code.visualstudio.com/api/working-with-extensions/publishing-extension
- Samsung Galaxy Themes Studio: https://developer.samsung.com/galaxy-themes/overview.html
- LINE Creators Market theme guidelines: https://creator.line.me/en/guideline/theme/
- Polotno design format: https://polotno.com/docs/schema
- W3C Design Tokens Format Module 2025.10: https://www.designtokens.org/tr/2025.10/
- Apple — Configuring alternate app icons: https://developer.apple.com/documentation/xcode/configuring-your-app-to-use-alternate-app-icons
- Android dynamic icons with activity-alias (community article): https://blog.famapp.in/blog/change-app-icon-dynamically-in-android
- Expo — React Native Skia: https://docs.expo.dev/versions/latest/sdk/skia/
- expo-alternate-app-icons: https://github.com/pchalupa/expo-alternate-app-icons
- React Bits components: https://www.reactbits.dev/components/bounce-cards · /counter · /glass-surface · /stack · /morph-slider · /holo-card · /circular-carousel · /flex-carousel · /depth-carousel (licence MIT + Commons Clause: https://github.com/DavidHDev/react-bits)
- Expo — BlurView: https://docs.expo.dev/versions/latest/sdk/blur-view/ ; GlassEffect (iOS Liquid Glass): https://docs.expo.dev/versions/latest/sdk/glass-effect/

*Planning note: this is a proposed blueprint. Validate current vendor capabilities, pricing, platform policies, security requirements and applicable legal obligations before implementation.*
