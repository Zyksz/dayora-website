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
| 12 | Personalisation & Settings | Themes, dark mode, profile card, friends, widgets, privacy and account | §3 (Me tab), §4.5, §4.6, §4.16 |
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
| **Home** | **Signature** greeting at the top (the user's own text, font and animation, §4.17; by default "Good morning / afternoon / evening / night"). **Milestone stack**: the next three milestones as a fanned stack of cards that bounce in. Swipe the stack or tap a card behind to bring it forward; the countdown rolls like an odometer. Also: **Search** (everything, §4.18), "Up next", Ask Dayora bar, On This Day card and the **"1 year ago today" pop-up** (§4.4), quick actions. The space switcher shows the user's profile picture |
| **Calendar** | Header: Search (opens §4.18 already set to **Events**) and ＋ (opens Create with the selected day). Views: **Year · Month · Week · Day · Events**, swiping between periods, a picture or GIF for any day → **Event workspace** (Checklist · Gifts · Budget · Places · People · Memories · Card) |
| **Assets** | **Timeline · Albums · Diary · Cards · Places** (§4.4) and the one **Share** button (§4.9). On this day strip, album folders, diary notebooks and the diary editor, cards (My cards · Received · Templates), and a world map of memories |
| **Map** | Event planning on real streets: saved places, **City Walk planner** with numbered stops (§4.7) |
| **Me** | Profile cover & **holo friend card**, **Add friends**, People, Spaces & roles, **Dark mode**, **Themes** (Discover · Mine · Create), widgets, sync, export, privacy & permissions, subscription |

There are exactly **five** tabs, in this order: **Calendar · Assets · Home · Map · Me**, so Home sits in the middle. The tab is called **Assets** because it holds everything the user has made (memories, albums, diaries, cards and places); the items themselves are still called memories. Pages such as a space's relationship timeline (**Me → Us**) are sub-pages. They keep the dock with their parent tab highlighted and add a back button.

### The Me header
- **Cover:** a full-width background picture runs from the very top of the screen (behind the status bar) down about 300 pt, like a social profile cover. It moves slightly slower than the page while scrolling. The user's rounded-square profile picture overlaps its bottom-right edge, with name, @handle and city below.
- **Buttons on the cover:** *Scan* (top left) opens **Add friends**; *Edit* (top right) opens **Edit profile & card** (name, picture, background, card design).
- **Tap the cover:** the **holo friend card** (§4.16) grows out of the cover until it fills the screen. It has a back button (top left, also the system back gesture and Esc), **Save PNG**, **Share** and **Scan a friend**.
- **Rows:** Themes, Home-screen widgets, Calendar sync and Export & backup show only an icon, a name and a chevron. Status details live inside each screen, not on the row.
- **Dark mode** is a row in Personalise with the Squish switch (§4.5).

### The floating dock
The bottom navigation is a **floating dock**, not a full-width bar, so screens get more room.
- **Position:** 12 pt from each side, height 60 pt, as low as possible: on iPhone, just above the home indicator using safe-area insets (`react-native-safe-area-context`). Content scrolls underneath it.
- **Layout:** inactive tabs show the icon only. The active tab grows into a pill showing icon and label, which springs open when the tab is selected.
- **Icon animations:** each icon animates its own parts when its tab becomes active, and again when the active tab is pressed:

  | Tab | Animation |
  |---|---|
  | Home | The roof drops and bounces, and the door lights up |
  | Calendar | The top page flips like a tear-off calendar, and the rings wiggle |
  | Assets | A folder with a photo in front: the sun pops up and the mountain line draws itself |
  | Map | The map unfolds and a pin drops in |
  | Me | Shows the user's **profile picture** instead of a line icon (see below) |

  Every tab shrinks slightly when pressed and springs back.
- **Me tab = your avatar**, like Instagram's profile tab:
  - **At rest:** a 26 pt circle with the profile picture (or initials in the chosen style) and a 1.5 pt ring in the dock's inactive colour, so it still reads as a tab. A small rose dot shows waiting friend requests.
  - **Becoming active (≈0.6 s):** squeeze and pop (scale 1 → 0.82 → 1.14 → 1 on the dock spring); a rose ring draws clockwise around the avatar (`strokeDashoffset`); one holo glint sweeps across the picture, echoing the friend card; the pill grows and "Me" slides out.
  - **Tapping Me while on Me:** a coin flip (rotateY 0 → 180 → 360°, 0.7 s) that shows the card's foil colours halfway, and the page scrolls to the top.
  - **Long press (V1):** opens the holo card from any tab, with a light haptic.
  - **Leaving Me:** the ring fades back and the avatar settles 1 → 0.96 → 1, without the glint.
  - **Reduce Motion:** only the ring colour changes.
  - The ring uses the dock's own active and inactive colours, so it fits Soft, Ink and Liquid Glass docks.
  - **Build:** `expo-image` with a cached 64 px thumbnail; Reanimated `withSequence`/`withSpring` for the pop and flip; an SVG circle with `strokeDashoffset` for the ring; a `LinearGradient` mask for the glint; `Haptics.impactAsync(Light)` for the long press.
- **Haptics:** a light `expo-haptics` selection tap on each switch.
- **Reduce Motion:** when the system setting is on, the animations are replaced by a plain colour change.
- **Dock style** is part of the theme: Soft, Ink or Liquid Glass (§4.5).
- **Build:** a custom `tabBar` for Expo Router / React Navigation bottom tabs. The icons are `react-native-svg` paths animated with Reanimated (`useAnimatedProps` for stroke-dashoffset, transforms for drop/flip/unfold). The pill width and label use a `withSpring` layout transition.

### Global elements
- **Space switcher** (top of Home, Calendar, Assets and Map): Personal · Us · Family · Friends. It filters what you see and sets where new items are saved.
- **＋ Create** (floating button): event, memory, diary (opens the New diary sheet: blank or template), card, walk, gift idea, expense, `.ics` import ("Copy events from a calendar file", §4.8), or "type it in plain words". Opened from Calendar, a new event starts on the day being viewed.
- **Search** (Home and Calendar): one search screen for everything, grouped by type (§4.18).
- **Ask Dayora** (AI): appears inside the screens where it helps; it is not a tab and only produces drafts the user approves.
- **Bottom sheets** (filter, new album, new diary, share, trip card, layers, stickers, text, colour picker, the Map place sheet) all **close by dragging down**: the sheet follows the finger and closes past 110 pt or on a quick flick, otherwise it springs back. The backdrop and Esc (web) close it too. Build: `@gorhom/bottom-sheet`, or a `react-native-gesture-handler` pan with Reanimated. Reduce Motion: no slide.
- **Colour picker** (album folder, text, Draw, shapes, card background): a saturation/brightness square, a hue slider, R G B sliders, a hex field, the 8 brand presets and recent colours.
- **Calendar pop-up** (share dates and ranges): a month grid with ‹ ›, past days greyed out, today ringed, and Morning 9:00 / Noon / Evening 8 pm; it replaces the phone's own date input.
- **Outside the app:** widgets, notifications, shared card links, the website and the web companion dashboard.

### Core screens
Onboarding, sign-in, Home, Calendar, Event workspace, Event editor, Planning (Gifts/Budget), Assets (Timeline · Albums · Diary · Cards · Places), the Share flow, Diary editor, On this day recap, Search & Saved, Signature, Memory composer (display effects), Relationship timeline, Map, City Walk, Create sheet, Ask Dayora, Themes (Discover/Mine/Create), Card templates gallery (from Assets › Cards), Card Studio, Card opening (receiver), People, Spaces & roles, integrations, settings and privacy.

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

### 4.4 Assets: memories, diary, cards & places
Support photos/videos (within storage limits), **voice notes**, captions, **mood**, event-linked memories, private/shared diary entries (daily diary, letter to someone, gratitude, trip journal), **On This Day** resurfacing, albums, places, search, favourites, archive, download, delete and export.

**The five views, and what each one is for** (a row of five with a sliding highlight):

| View | Answers | What it shows |
|---|---|---|
| **Timeline** | "What happened, and when?" | Everything in date order, mixed: memories (multi-photo ones use their display effect, e.g. Stack), diary entries, milestones and event recaps, each with a type icon. **On this day** strip at the top (1, 2, 3… years ago). Space filter chips, sticky month headers, and a year scrubber on the right edge. A place filter chip appears when the user comes from Places |
| **Albums** | "Show me all of these together" | Collections the user curates, not tied to dates ("Our cats", "Mum's 60th", "Food in Penang"). **Smart albums** are made automatically from metadata: People, Places, Trips, Videos, Favourites |
| **Diary** | "What did I think and feel?" | **My diaries** scrolls sideways (cover, paper size, template) with **View all** at the top right: an all-diaries page that slides in, covers popping in one after another in two columns, with ‹ Back. Then the latest entries. ＋ New diary opens the diary editor |
| **Cards** | "What have I sent and received?" | Three inner tabs without counts: **My cards** (＋ New card, then each card with Draft / Saved / Sent / Scheduled), **Received** (sealed cards first) and **Templates** (a short row and **See all templates**, the full gallery with back to Assets). Card Studio's back and Delete return here |
| **Places** | "Where have we been?" | A **world map** of memories and trips (§4.7). Nearby pins merge into count bubbles when zoomed out; with nothing selected each memory or trip name sits **where the user placed its label** when creating it, joined to its pin by a thin line. Selecting a trip (the map or the list below) **flies** to it and draws a soft, irregular **outline around all its places**, numbers the pins, dims other trips and shows a trip card (drag down to close) with **Open recap** (the Timeline filtered to that place). Tapping empty map clears it. Places is about memories; the Map tab is about planning |

**Albums as folders:**
- **Look:** each album is a folder in its colour (picked, or taken from the cover photo): a back panel with a tab, a front flap, and up to 3 of its photos peeking out as "papers". Name and count sit underneath, plus member avatars when shared. Smart albums carry an "Auto" badge. **＋ New album** is a dashed empty folder. The design follows the React Bits **Folder** component (`npx shadcn@latest add @react-bits/Folder-TS-TW` on the website); the app rebuilds it with Reanimated.
- **Opening:** on press the papers lift slightly; on tap the flap skews open (≈0.35 s), the papers fan up and out, and the folder zooms into the album. Reduce Motion: a simple fade.
- **Inside an album:** cover, name, "24 photos · 3 videos", who it is shared with; **＋ Add from phone** (`expo-image-picker` with `allowsMultipleSelection`, photos and videos), **Slideshow** (plays with a display effect from §4.15), **Select** (move, download, delete).
- **Storage:** albums hold Dayora's own copies of the media, so users never have to dig through the phone gallery. The originals stay in the phone gallery. Uploads are resized for display and the original is kept only if the user chooses "Keep originals" (counts towards the storage plan). Optional imports from iCloud Photos / Google Photos albums are V1.5.
- **Sharing an album** goes through the one Share flow in the Assets header (§4.9); an open album shows who it is shared with instead of its own Share button. The model is unchanged:
  - **Who:** Only me · a space (Us / Family / Friends) · **Choose people** (pick friends, with avatars).
  - **Per person:** Can view · Can add · Can edit; remove a person.
  - **Link:** only when sharing to Other apps: an expiry (24 hours / 7 days / never) and an optional password. People already connected in Dayora never need a link.
  - Stored in `album_members` (album_id, user_id or space_id, role view/add/edit).

**Filtering (no year buttons):**
- The header is **Filter · Search · Share**. Export moved into Share → Other apps → **Export file**. Search already covers most needs, so there is no year rail.
- **Filter** opens a bottom sheet with chip groups: **Year** (All, then each year that has entries), **Type** (All, Memories, Diary, Milestones, Recaps) and **Place** (All, then each city). The space switch stays on the page.
- The sheet's main button shows a live count ("Show 12 results") and is disabled at 0; **Reset** clears it. A badge on Filter shows how many filters are on, and each active filter appears as a removable chip under the tabs.
- Places → a city sets the Place filter, so it can be removed the same way.

**＋ New album (sheet):**
- **Live preview:** the folder redraws as the user types; it wiggles when the colour changes and opens on **Create**.
- **Name** (required, ≤ 40 characters), **folder colour** (8 swatches plus **Custom**, which opens the colour picker; the preview folder updates live), **cover** (Auto from the first photos, or upload), **who can see** (Only me / Us / Family / Friends, the same choices as the Share sheet) and **add photos now** (optional, several at once).
- **Create** adds the folder to the grid with a zoom-in and opens the album. An empty album shows a large "Add photos or videos" drop zone.
- Stored in `albums` (colour, visibility through `album_members`), items in `album_items`.

**On this day and the recap:**
- **When it appears:** a daily job runs at 08:00 in the user's time zone. It looks for events and memories **with photos** on today's date in earlier years (1, 2, 3… years ago). When it finds one, Home shows a **"1 year ago today" pop-up** the next time the app opens, once per day. A notification is optional and off by default.
- **The pop-up** springs up from the bottom over a dim backdrop, like Instagram's memories card: a fanned photo stack, "1 year ago today", the title and date ("Penang weekend · Tue 9 Dec 2025"), where (Batu Ferringhi), who ("with Mei"), the photo count, and a two-line summary.
- **Buttons:** **Relive it** (opens the recap) · **Later** · **Don't show this one**. Hide and snooze are remembered per memory in `on_this_day_prompts`.
- **Sensitive dates:** anything the user marks hidden (a breakup, a death date) is never resurfaced, and memories from a space the user has left are skipped.
- **Recap (story player):** full screen, Instagram-style progress bars; tap right/left to move, hold to pause, swipe down or × to close; arrow keys on the web. Six slides: title ("One year ago…"), photos with a slow zoom, where (mini map with the route), who (avatars), what you did (an AI summary **drafted only from that event's own memories**, labelled "AI draft · edit"), and an end card with **Save as a memory card** (Card Studio), **Share**, and **Plan it again** (City Walk). The old "Your year as a story" banner is removed.

**Diary editor:**
- **New diary sheet:** (1) **Blank** or **From a template**; (2) **paper size**; (3) the template, if chosen; (4) a name and cover colour.

  | Paper | Size (pt, 72 per inch) |
  |---|---|
  | A4 | 595 × 842 |
  | A5 | 420 × 595 |
  | US Letter | 612 × 792 |
  | Square | 567 × 567 (20 cm) |
  | Phone | 9 : 16, the screen width |
  | **Infinite canvas** | No edges (Freeform-style) |

  Templates: Daily, Gratitude, Travel, Date night, Week planner, Baby milestones, Scrapbook, Lined, Dotted, Grid. A template is a background (lines, dots, grid or artwork) plus starter items (prompts, stickers, frames). Templates ship as `.dayora` packages with `kind: "diary-template"` (Appendix A), so creators can publish them later.
- **Page mode:** the page at its true proportions on a desk background. **Pinch to zoom** (50–300%, also Ctrl/⌘ + wheel), drag to pan when zoomed, double-tap to fit, with a % badge while zooming. Page thumbnails **1, 2, ＋** sit at the right end of the edit row (the current page has a rose border; the row scrolls sideways when there are many). There is no "Page 1 of 2" text.
- **Infinite mode:** drag the canvas to move around, pinch or ± to zoom (25–300%), and **Scenes**: saved views the user can jump back to (as in Apple Freeform).
- **Tools:** Select · **Draw** · Text · Sticky note · Media (photo or video) · Sticker · Shape. Undo, Redo, Layers and the page thumbnails sit in the edit row above the tools.
  - **Draw:** a **Pencil / Eraser** switch. Pencil: colour (presets or the colour picker) and sizes. Eraser: sizes; it **removes only the part of a stroke it touches** (the stroke is split into pieces), not whole strokes. The highlighter is removed; old highlighter strokes still display.
  - **Text, Sticker and Shape** add their item to the centre of the visible page **at once**, selected, and use the shared sheets in §4.19.
  - **A selected item** shows a frame and three handles: **✕** (top right) deletes, **↻** (bottom right) rotates and resizes as you drag, **+1** (bottom left) duplicates 16 pt away. Dragging the body moves it; tapping a selected text box opens the text editor.
- **Editor layout (as in Meitu):**
  - **Top bar:** ‹ back, the diary name only (no paper size) with a status line ("Draft saved · just now", "Not saved yet"), **Save**, and **⋮**.
  - **⋮ menu** (scales open from the corner, items stagger in): **Save as My Template** (asks for a name; stores the page background and non-photo items so the New diary sheet lists it first under My templates) and an **Auto-save** switch in the same squish style as the Dark mode switch.
  - **Auto-save** (on by default): 1.5 s after any change the page is written as a draft (`journal_pages.status = draft`) and also when leaving. Off: the status says "Not saved yet".
  - **Leaving:** ‹ dims the screen and drops in three buttons with Dayora's own animated icons: **Save as draft** (a page sliding into a folder with a bookmark ribbon; the entry shows as "Draft" in Assets → Diary), **Exit only** (a door swinging open) and **Cancel** (a pencil with a return arrow).
  - **Edit row** above the tools: **Undo**, **Redo** (a redo stack; any new change clears it) and **Layers**.
  - **Layers sheet:** every item, top-most first, with a type icon and a name (text preview, "Photo", "Video", "Pen stroke"), **hide**, **lock** (can't be selected or moved), **▲ ▼** to reorder and delete. Tapping a row selects the item. Stored as `canvas_items.hidden`, `canvas_items.locked` and `z`.
  - **Glass tool bar:** labelled tools on a frosted bar (`expo-blur` `BlurView`, translucent fill, hairline light border). A highlight pill slides to the chosen tool on a spring and the icon gives a small bounce; the options bar above is also glass and slides up. Reduce Motion turns the slide and bounce off.
- **Media tool:** images and videos. Videos (≤ 60 s, ≤ 100 MB, stored as `media_assets`) play muted on a loop for as long as the diary is open (`expo-video` `VideoView`, `loop`, `muted`, paused when off screen to save battery); when one is selected, a sound button turns its audio on.
- **Entry details** (⋮ → Entry details): date, mood, weather and place. The header has no details row, so it is about 100 pt tall. Who can see an entry is set with Assets › Share.
- **Build:**
  - Drawing and rendering with `@shopify/react-native-skia`: strokes are stored as point lists and smoothed into paths; Apple Pencil pressure is used when available. PencilKit on iOS is an option for later.
  - Pan, pinch and item drags with `react-native-gesture-handler` + Reanimated, on the UI thread.
  - Infinite canvas: items stored in world coordinates; a quadtree decides which items are on screen, so only those are drawn; images use thumbnails until zoomed in.
  - Export pages to PDF (`expo-print`) or PNG.
  - Shared diaries edited by two people at once sync with a CRDT (Yjs) in V2; until then, the last saved version wins with a conflict copy (§4.9).
  - Stored in `journals`, `journal_pages` and `canvas_items` (§7).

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
- **Opening the composer:** Assets → **New memory**, ＋ Create → Memory, or Card Studio → **Photos**.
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

#### Light, dark and system mode
- **Setting:** Me → Personalise → **Dark mode**, a Squish switch, plus a "Match my phone's setting" option. The value is `light | dark | system`, stored per device (`AsyncStorage`; synced to the profile only as a preference default for new devices).
- **Instant apply:** the `ThemeProvider` holds two token sets per theme and swaps them with no restart. `system` follows `Appearance` / `useColorScheme()` and updates live when the phone changes. Set `userInterfaceStyle: "automatic"` in `app.json` so system UI (keyboard, alerts, date pickers) matches.
- **Every theme defines both modes.** A theme package may supply `modes.dark` tokens. If it does not, Dayora generates them (darken surfaces, raise text contrast, keep the accent hue) and the Studio shows both previews. Photos and user covers are never inverted.
- **Default dark tokens:**

  | Token | Light | Dark |
  |---|---|---|
  | page | #fffaf7 | #16141a |
  | surface | #ffffff | #221f27 |
  | ink (text) | #28242c | #f3eef4 |
  | muted text | #6f6873 | #a9a1ad |
  | line | #eee8e4 | #34303a |
  | soft fill | #f3ece8 | #2b2731 |
  | rose tint / accent | #f8e5e8 / #8f3c55 | #3a2530 / #f4a4b7 |
  | lavender tint / accent | #ece6fb / #5a3f9e | #2c2640 / #c5b6f5 |
  | link | #b4536f | #f39ab0 |

  All text pairs must pass WCAG AA (4.5:1) in both modes; this is a CI check on the token files.
- **The switch:** based on React Bits **Squish Switch** (a 76×38 track and a 30 pt thumb). The thumb stretches sideways and squashes vertically, up to ~36 % depending on speed. It springs into place (stiffness 170, damping 21.5, mass 0.9) and the track colour fades over 320 ms. It can be tapped or dragged, and a drag flips the switch once it passes the midpoint. Dayora adds a sun and moon in the thumb that rotate and cross-fade. The new mode spreads from the switch as a circular wash (~0.7 s) before the page colours settle.
  - Website: `npx shadcn@latest add @react-bits/SquishSwitch-TS-TW` (needs `motion`).
  - App: rebuilt with Reanimated (`withSpring`, gesture-driven scale from velocity) and `accessibilityRole="switch"`.
  - Reduce Motion: no squash or wash; colours change instantly.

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

**Two maps, two jobs:**
- **Assets › Places (memories):** a world map. Pan, pinch, Ctrl/⌘ + wheel, + / − and double-tap to zoom; detail increases with zoom while lines keep a constant width. Pins sit at each memory's real latitude and longitude; nearby pins merge into count bubbles at world zoom. Each label sits where the user dragged it when creating the memory (`places.label_lat`, `label_lng`), with a leader line; when the map is zoomed out the label keeps the same direction at a minimum distance, and it flips side when it would leave the screen.
- **Trip outline:** the convex hull of the trip's places in screen space, padded about 30 pt (rounded corners), sampled every 12 pt, given a gentle periodic wobble so it reads as hand-drawn, and smoothed with a closed Catmull-Rom spline into Bézier curves. It is drawn in the trip's colour: a dashed edge that draws itself in, then a fill that fades in. The map flies to fit the trip, leaving room for the trip card.
- **New memory:** a **Place** button in the header opens a sheet with place search, suggestions and a mini map with the pin; the user **drags the name label** to where it should sit. Saved to `places` with the memory.
- **Map tab (planning):** real streets, parks, rivers, rail and buildings, tilted in 3D, with the walking route drawn along real roads and numbered stops. The place sheet drags down to close.

**Map service (recommended):**

| Need | Recommended | Notes |
|---|---|---|
| Map in the app | `@maplibre/maplibre-react-native` (needs an Expo dev build), `maplibre-gl` on the web | Open source; works with any vector tile source; 3D buildings and pitch for the Map tab |
| Tiles while building | **OpenFreeMap** (no key, no sign-up, OpenStreetMap data) | A free public service that can change; keep the style URL in one config value |
| Tiles at launch | **MapTiler** or **Stadia Maps** (paid plans), or a self-hosted **Protomaps** PMTiles file | Their free plans are for testing or non-commercial use only |
| Not to use | `tile.openstreetmap.org` | Its tile usage policy forbids heavy use by apps |
| Place search | **Photon** (Komoot) or **Nominatim** | Nominatim allows at most 1 request per second; cache results and self-host for scale |
| Walking routes | **OpenRouteService** (free key), or OSRM / Valhalla self-hosted | Walking, cycling and driving profiles; stop-order optimisation with ORS `optimization` (VROOM) |
| Alternative | Google Maps Platform or Mapbox | Per-SKU free monthly caps then paid; ties the app to one provider |

**Attribution:** always show "© OpenStreetMap contributors" (plus the tile provider and Natural Earth where used) on every map, as the ODbL requires.

**Methods:** store coordinates, place name, address and provider place ID where permitted; distinguish walking/driving/cycling/transit; label estimates as estimates; request location only when needed; allow manual address entry; keep tile, search and routing URLs in server config so providers can be swapped.

**Prototype note:** the clickable prototype cannot load map tiles or call map services (its host blocks other servers), so it draws **real geography baked in once**: Natural Earth countries and coastlines, OpenStreetMap islands, central-KL streets from the Overpass API and a City Walk route computed once by OSRM (3.2 km).

**Prerequisites:** confirm the tile plan, quotas, attribution and coverage before launch; restrict API keys; define a fallback when directions or search fail.

### 4.8 Calendar import & export
**What `.ics` is:** the standard calendar file format that Google Calendar, Apple Calendar and Outlook all read and write. People get them for school terms, public holidays, flight or concert bookings, or an event someone emailed. **Import .ics** (in ＋ Create, "Copy events from a calendar file") is a **one-time copy**: Dayora reads the file, shows a preview, flags duplicates, and adds the chosen events. Later changes to the file are not followed. **Calendar sync** (Me → Calendar sync) is different: an ongoing connection to Google, Apple or Outlook that keeps both sides up to date.

Support `.ics` and **CSV** import/export, duplicate detection, import preview and optional **Google, Apple and Outlook/Microsoft** integrations. Use iCalendar-compatible parsing, OAuth minimum scopes, provider IDs/sync tokens, timezone handling and retry-safe sync. File import/export is not the same as continuous two-way provider synchronisation.

### 4.9 Sharing, sync & data portability
**One Share flow (Assets header):** the only Share button in the app (Card Studio's ⋮ and open albums no longer have one). A bottom sheet with step dots, ‹ to go back, and drag down to close:
1. **What:** Timeline · Albums · Diary · Cards · Places, then the item: Timeline = last 7 days / this month / a custom range (calendar pop-up); Albums = any album; Diary = a whole diary or one entry; Cards = saved cards only (a draft must be saved in Card Studio first); Places = a trip or one place.
2. **How:** **In Dayora** or **Other apps**.
3. **Who can see it:** In Dayora = a space (Us · Family · Friends) or **Choose people** from connected friends, each with a permission (albums: Can view / Can add / Can edit; diary: Can view / Can comment; places: Can view / Can add; cards and Timeline: Can view). **No link** for connected people. Other apps = anyone with the link, link expiry (24 h / 7 d / Never) and an optional password.
4. **When:** **Deliver now** or **Pick a date** (calendar pop-up with a time). For Other apps, a date means **the link opens on that date** (a time capsule).

A summary and **Share** finish it with a success animation. Albums keep the new share setting, a card becomes Sent or Scheduled, a diary entry shows "Shared with …". Other apps then lists WhatsApp, Telegram, Messenger, WeChat (copies the link), Email, Copy link and **Export file** (PDF or ZIP), using the native share sheet where available. Stored as `share_grants` (§7).

**Sharing:** share selected events, memories, walks and cards through secure links or the device share sheet (Android Sharesheet, iOS share sheet, Web Share API with download/copy-link fallback), so WhatsApp, Telegram, WeChat, email and others appear when installed. Confirm third-party API support before promising direct publishing or automated messaging.

**Privacy levels for anything shared:** Private · Only me and my partner · Selected family members · Anyone with the link · **Password-protected link** · Public. Links can expire and can be revoked at any time. Never expose permanent public storage URLs for private media.

**Exports:** JSON (structured backup), CSV (tabular data), ICS (calendar), ZIP (media bundle) plus the memory formats in §4.4.

**Offline-first multi-device sync (V1.5):** local SQLite on the device, a sync queue, UUID identifiers, updated timestamps, change tracking, conflict detection, soft deletion and version history; changes upload when connectivity returns and other devices are notified. Avoid blanket last-write-wins: checklist items use independent completion records, while conflicting diary edits produce a conflict copy for the user to resolve.

### 4.10 AI Event Assistant
Use cases: checklist suggestions; gift brainstorming; itinerary and date-plan drafts; restaurant and budget suggestions; finding a free date that suits everyone in a space; writing a message or card text; preparation timelines; converting natural-language requests into draft events/tasks.

**Workflow:** (1) user submits prompt and selects context (the screen shows what the AI can see, e.g. "Us space · saved places · budget — not your diary"); (2) backend authenticates and checks access; (3) send minimum relevant context to model; (4) receive structured JSON; (5) validate schema and permissions; (6) show preview and require user confirmation before writes.

AI suggestions are drafts, not automatic actions. Add rate/token limits, cost controls, provider error handling, generated-content labels and manual alternatives. Never expose another member's private content.

### 4.11 AI Memory Summary
User selects date range and source memories; app shows included records; backend checks permissions and minimises data; AI creates a draft (an **event recap** for On this day (§4.4), a monthly recap, or a **memory book**) with source links; user edits, saves, exports or discards. Make this opt-in. Do not present inferred details as facts. Allow deletion of generated summaries.

### 4.12 Card Studio *(new)*
Design and send cards for special days — Christmas, Valentine's, birthdays, anniversaries, Lunar New Year, Raya, Deepavali — inside the app.

**Entry points:** ＋ Create → Card; the Card section of an event; Assets → Cards; "Reply with a card" when receiving one.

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
- Three views: **2D** (edit each panel flat; folded and pop-up cards show Front / Inside / Pop-up tabs), **3D** (drag with one finger to spin the card a full 360° on both axes with no tilt limit, so the back and underside show too; the back reads "Made with Dayora" and the date; faces turned away are hidden; double-tap resets; Closed/Half/Open sets how far it opens; arrow keys rotate it for keyboard users; the receiver can spin the card the same way after it opens), **▶ Play** (the receiver's full opening experience).
- An animation timeline: each step has a trigger (`onOpen`, `onTap`, `onShake`, `afterMs`) and an effect (pop, fly-in, write-on, confetti, hearts, snow, sparkle, fade, sound).
- Placeholders such as `{{recipient}}`, `{{sender}}`, `{{date}}` and `{{days_together}}` are filled automatically.
- **Photos with effects:** the **Photos** tool opens the memory composer in card mode ("Add to card"). A card can hold a photo group shown with any display effect from §4.4: a Holo photo on the front, a Circular ring inside a pop-up, Morph between two photos as the card opens. It is stored as a `photo_group` layer with `photo_effect`.

**Editor layout (Meitu-style, phone first):**
- **Top bar:** ‹ back, a pill switch **2D · 3D · Play** in the centre, **Save** and **⋮**. Under it: the card name only (the state shows in Assets › Cards).
- **Stage** fills the screen behind the controls. **Pinch** to zoom (50–300%; trackpad pinch, Ctrl/⌘ + wheel, scroll or + / − on the web), drag to pan when zoomed, **double-tap** to reset. A badge shows the zoom level while it changes. In 3D one finger spins the card and two fingers zoom.
- **Edit row** over the stage: **Undo · Redo · Layers** on the left, **hold to compare** with the version that was opened on the right.
- **Bottom panel, fixed to the bottom of the screen:** a frosted, sideways-scrolling tool bar (**Animation · Format · Message · Text · Photos · Sticker · Pop-up · Effects · Background**) with a sliding highlight. The chosen tool's settings sit just above it: **Animation** = the opening timeline (each step can be turned off) plus sound and vibration; **Format** = card type and size; **Message** = the To and note fields; **Text** and **Sticker** add items to the Front or Inside face (stored in the card with the face they are on, edited in 2D with the shared handles, shown in place in 3D and Play; §4.19); **Pop-up** includes the cover icon; **Background** = presets plus the colour picker.
- **⋮ menu:** **Publish as template**, **Duplicate**, **Delete draft**. Sharing happens in **Assets › Share** (§4.9); saving shows "Saved. Share it from Assets › Share."
- **Leaving with unsaved changes:** the same **Save as draft · Exit only · Cancel** menu as the diary.

**Sharing (always after saving, from Assets › Share):**
- Only saved cards can be picked in the Share flow; a draft must be saved in Card Studio first.
- The two choices:
  1. **In Dayora:** pick people or spaces, then **Now** or a delivery date (the occasion's date is offered, e.g. 14 Feb). Creates `card_sends`; the card's status becomes *sent*.
  2. **Other apps:** a private link (`/c/[id]`, §4.9 `share_links`). The app uses the native share sheet (`expo-sharing` / React Native `Share`), which lists WhatsApp, Telegram, WeChat and every other installed app. On the web, `navigator.share` where available, otherwise direct links: WhatsApp `https://wa.me/?text=`, Telegram `https://t.me/share/url?url=`, Messenger, Email `mailto:`, and **Copy link** (WeChat has no web share URL, so it copies the link).

**Assets → Cards:** three tabs without counts. **Templates** (type and occasion chips scroll sideways), **My cards** (a ＋ New card tile, then every card the user made with its status: Draft, Saved or Sent; tapping one reopens it in Card Studio) and **Received** (sealed cards first, then opened ones).

**How the 3D pop-up works:** every element has a `depth` (layer) and a `fold` (which crease it is attached to). The opening angle (0–180°) drives each layer's rotation and rise using Reanimated 3D transforms (`perspective`, `rotateX`, `translateZ`). Layers are flat images moved in 3D, so no game engine is needed and it runs smoothly on mid-range phones. Effects use Lottie, `expo-haptics` and built-in sounds; `expo-sensors` adds tilt parallax. The optional full 3D object would use `@react-three/fiber` with `expo-gl`.

**Rendering stack:** `@shopify/react-native-skia` (included in Expo) for the canvas, `react-native-gesture-handler` + `react-native-reanimated` for drag/pinch/rotate, Skia snapshots for PNG export.

**Sending and receiving:**
- In the app to a person in a shared space, with optional **scheduled send** on the special day.
- As a private web link opened on the website at `/c/[id]` with the same opening animation (expiring and revocable, optional password).
- Export as PNG or PDF (print) or MP4 (the opening animation).
- The receiver can **Save to Assets** and **Reply with a card**.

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

### 4.16 Profile card, friends & permissions *(new)*
**Profile card (holo friend card).** Every user has one portrait card (≈330×500 pt). It shows:
- their cover picture
- their profile picture
- name and @handle
- "On Dayora since…"
- a QR friend code

Design options are edited in **Me → Edit**:
- foil: Rainbow, Rose gold, Silver, Midnight
- pattern: Glitter, Stars, Lines, None
- QR layout: QR right or QR bottom (front only; the back has no QR, so the option is hidden while editing the back)

A foil, pattern and glare layer follows a finger drag. On a phone it follows the gyroscope (`expo-sensors` `DeviceMotion`, throttled to 30 Hz, off when Reduce Motion is on). The layers are drawn with Skia, using the same approach as the Holo memory effect in §4.15.

**Tilt with phone:** touch already works (a finger is a pointer: swipe sideways to flip, drag to tilt). The card overlay also has **Tilt with phone**:
- **App:** `expo-sensors` `DeviceMotion` (rotation beta/gamma), no permission prompt needed.
- **Web:** `DeviceOrientationEvent`. iOS Safari needs `DeviceOrientationEvent.requestPermission()` called from the tap; Android needs nothing. When the page runs inside an iframe (e.g. an embedded preview) the frame needs `allow="accelerometer; gyroscope"`, otherwise no events arrive.
- **Mapping:** the angle when turned on is "level". Changes map to ±18° of tilt (beta → rotateX, gamma → rotateY), smoothed (lerp 0.15 per frame), and the glare and foil follow.
- **Fallbacks:** if permission is refused or no events arrive within 1.5 s, the switch turns off with "Motion isn't available here. Drag the card instead." Reduce Motion disables it.

**Two sides with a flip** (React Bits **Flip Card** style):
- **Front:** what is described above. **Back:** a second picture the user chooses (upload, one of 6 presets, or "Same as cover"), full-bleed, with an optional caption (≤ 60 characters), the @handle and a small Dayora mark. The foil and glare cover both sides.
- **Flipping:** tap the card, press **Flip**, or drag sideways. The card follows the finger (≈0.6° per pt); past 90° it commits, and a fast flick (> 0.45 pt/ms) commits too. It settles on a spring (rotateY 0 ↔ 180°, perspective 1000, slight overshoot). Vertical drags still tilt the card. Reduce Motion: a cross-fade.
- Friends' cards (Add friends) flip the same way.
- **Build:** website: `npx shadcn@latest add @react-bits/FlipCard-TS-TW`. App: two faces with `backfaceVisibility: 'hidden'`, Reanimated `rotateY` driven by a Pan gesture, `withSpring` to settle.
- **Edit profile & card:** name (the handle can't be changed here), profile picture (photo or 4 initials styles), background (photo/GIF or built-in covers), foil, pattern and layout, all with a live preview. **Card front / Card back** tabs flip the preview to the side being edited. Uploads are resized on the device (avatar ≤ 400 px, cover and card back ≤ 1600 px) before upload.
- **Save PNG:**
  - The user picks **Front**, **Back** or **Both** (one side-by-side image).
  - `react-native-view-shot` `captureRef` at 3× scale (≈990×1500 px) captures the card without tilt.
  - `expo-media-library` `saveToLibraryAsync` saves it, asking only for add-only photo permission (`writeOnly`).
  - On the website, the card is drawn on a canvas and downloaded.
- **Share:** `expo-sharing` / the native share sheet with the PNG and the invite link. Recipients without the app open the link on the website, which shows the card and store buttons.

**What the QR holds.** Only an invite URL such as `https://dayora.app/f/<token>`:
- The token is random, at least 128 bits, stored hashed, expires after 30 days, and is rotated by **Reset code**.
- It never encodes the user id, phone number or email.
- The URL opens the app through universal links / Android App Links (`expo-router` handles `/f/[token]`), or the website if the app is not installed.
- Generated with `react-native-qrcode-svg`, error correction level M, with a quiet zone, dark modules on a white panel so any camera can read it.

**Ways to add a friend** (the Add friends screen: *Scan · My code · Nearby*, plus search):
1. **Scan a card:**
   - `expo-camera` `CameraView` with `barcodeScannerSettings={{ barcodeTypes: ["qr"] }}`.
   - Or **upload a picture of a code**: `expo-image-picker` + `Camera.scanFromURLAsync`.
   - The phone's own camera app also works because the code is a normal URL.
2. **My code:** shows your card large with the QR, **Share invite link** and **Reset code**.
3. **Nearby** *(V1.5)*: both people open Nearby. Each phone sends an approximate location (≈100 m) and a short-lived session id to the server, which matches phones open at the same time within ~50 m. Later versions can add Bluetooth LE (`react-native-ble-plx`) for indoor accuracy. Nothing is kept once the screen closes.
4. **Find by @handle or phone number:** phone search finds only people who turned on *"Let people find me by phone number"* (off by default).
5. **Contacts matching** *(optional, V1.5)*:
   - `expo-contacts` reads numbers on the device, normalises them to E.164, hashes them with a server pepper, and sends only the hashes.
   - Results show "Friends on Dayora". Address books are never stored.
6. **Invite link** sent through any app.

**Friend requests:**
- Adding someone sends a **request** they must accept; nothing is shared before that.
- The sender picks which space the friend goes into (Friends / Us / Family) and the location-sharing choice.
- Recipients can accept, decline silently, or **block and report**.
- Abuse limits:
  - ≤ 30 requests per day
  - ≤ 5 to the same person per month
  - code scans rate-limited per token
  - reset codes invalidate pending scans

**Location sharing with friends:**

| Setting | Options | Default |
|---|---|---|
| Who | Per person, set while adding a friend or later from their profile | — |
| When | **Off** · **During shared events** (from 1 h before until the event ends) · **Until I stop** | **Off** |
| Precision | **Approximate** (rounded to ~1 km, shown as a circle) · **Precise** | Approximate |

- **Where it shows:** the Map's **Friends** layer, with "sharing until 9 pm · updated 2 min ago · approximate".
- **What is stored:** `last_locations` holds only the latest position, deleted when it expires (≤ 24 h). There is no location history.
- **Pausing and visibility:**
  - Users can pause all sharing from one switch.
  - The app shows who can currently see them.
- **Tracking:** foreground updates use `expo-location` `watchPositionAsync`. "Until I stop" needs background updates (`expo-task-manager` + `Location.startLocationUpdatesAsync`). These are requested **separately and only when that option is chosen**:
  - **iOS:** "Always" permission and the `location` background mode. Show the blue indicator.
  - **Android:** `ACCESS_BACKGROUND_LOCATION` and a foreground service with a persistent notification. Android 11+ sends the user to Settings for "Allow all the time".
  - Both stores need a written justification for background location.

**Permission matrix:**

| Permission | Used for | Library | iOS | Android | When it is asked |
|---|---|---|---|---|---|
| Camera | Scan friend codes, take a profile picture | `expo-camera` | `NSCameraUsageDescription` | `CAMERA` | First tap on **Scan** |
| Photos (read) | Profile picture, cover, code from a picture | `expo-image-picker` | The system picker needs no permission; limited library access is supported | Android 13+ photo picker needs none | Only when picking |
| Photos (save) | Save card PNG | `expo-media-library` | Add-only: `NSPhotoLibraryAddUsageDescription` | Not needed on Android 10+ (MediaStore) | First **Save PNG** |
| Location (while using) | Map, Nearby, sharing during events | `expo-location` | `NSLocationWhenInUseUsageDescription` | `ACCESS_COARSE_LOCATION` first; `ACCESS_FINE_LOCATION` only for Precise | First use of Nearby, Map location or sharing |
| Location (background) | "Until I stop" sharing | `expo-location` + `expo-task-manager` | `NSLocationAlwaysAndWhenInUseUsageDescription` | `ACCESS_BACKGROUND_LOCATION` + foreground service | Only when that option is chosen |
| Contacts | Find friends already on Dayora | `expo-contacts` | `NSContactsUsageDescription` | `READ_CONTACTS` | Only from "Find from contacts" |
| Notifications | Friend requests, reminders | `expo-notifications` | Standard prompt | `POST_NOTIFICATIONS` (13+) | After the first event reminder or sent request |
| Bluetooth *(V2)* | Nearby indoors | `react-native-ble-plx` | `NSBluetoothAlwaysUsageDescription` | `BLUETOOTH_SCAN` / `BLUETOOTH_ADVERTISE` | Only from Nearby |

**Permission UX rules:**
- **Never ask at launch.** Ask at the moment of use, after an in-app explanation sheet that says what is used and what is not ("Nothing is recorded"). The system prompt appears only after the user taps **Allow** on that sheet.
- **If the user says no:** the feature shows a friendly off state with **Open Settings** (`Linking.openSettings()`) and an alternative (upload a picture, search, invite link).
- Re-check permission status when the app returns to the foreground (`AppState`), because users change it in Settings.
- **Everything works with every permission declined.**
- **Me → Privacy & permissions** lists each permission, what uses it, and its current state, with a link to Settings and "Who can see my location".
- **Purpose strings** are written in plain language, translated, and match the store privacy labels (App Store privacy details, Play Data safety).

### 4.17 Signature: the Home greeting *(new)*
The greeting at the top of Home ("Good morning, sunshine.") is the user's **Signature**, edited in **Me → Personalise → Signature** with a live preview of the Home header.

**Default (Automatic):** greets by the time of day in the user's time zone: **Good morning** 05:00–11:59, **Good afternoon** 12:00–16:59, **Good evening** 17:00–20:59, **Good night** 21:00–04:59. The time zone comes from the device (`expo-localization` / `Intl.DateTimeFormat().resolvedOptions().timeZone`), or the profile's home time zone if the user chooses it while travelling. The preview has Now / Morning / Afternoon / Evening / Night chips to try each.

| Option | Choices |
|---|---|
| **Text** | Automatic, or **My own text**. Insert tokens: `{greeting}` `{name}` `{weekday}` `{days to next special day}`. Accent words (the coloured part, like "sunshine.") are separated with `|`; several phrases can rotate |
| **Style for** | Main text or Accent words, each with its own settings |
| **Font** | DM Sans, Playfair Display Italic, Fraunces, Caveat, Dancing Script, Pacifico, Space Grotesk, Nunito (all SIL Open Font Licence, bundled with `expo-font`) |
| **Colour** | Brand swatches, a custom colour, or a gradient (e.g. rose → lavender) |
| **Size, weight, spacing** | 22–40 pt, regular to bold, letter spacing |
| **Highlight** (accent words) | None · Marker · Squiggle underline · Pill · Outline · Glow |
| **Animation** | None · Type on · Shine · Gradient flow · Wave · Blur in · Rotating word (Dayora rebuilds of the React Bits text effects) |
| **When it's too long** | **Scroll** (marquee that pauses 1.5 s at each end, with faded edges) · Shrink to fit · Wrap to 2 lines; scroll speed |
| **Layout** | Left or centre; show or hide on Home; Reset to default |

- **Overflow:** Home measures the text against the space available (`onLayout`) and only starts the marquee when it really overflows.
- **Reduce Motion:** animations and the marquee stop; long text wraps instead.
- **Build:** text effects with Reanimated (per-character shared values for Wave, Type on and Blur in; an animated `LinearGradient` mask for Shine and Gradient flow; `MaskedView` for gradient text). Highlights are drawn behind the accent words with `react-native-svg`.
- **Stored** in `user_preferences.signature_json` and synced across devices.

### 4.18 Search & Saved *(new)*
**One search for everything**, opened from Home (all types) or Calendar (starts on **Events**).
- **Opening animation (≈0.45 s, springy):** the round search button grows into a full-width bar; the magnifier slides left inside it; **‹ back** fades in on the left and **Saved** (bookmark) pops in on the right; the content below rises in and the keyboard opens. Back plays it in reverse and returns to the screen that opened it.
- **Before typing:** recent searches (with Clear), a **Browse** grid (Events, Memories, Diary, Albums, People, Places, Cards, Gifts & budget), then suggestions: the next special days, On this day, people you see often.
- **While typing:** a sticky row of scope chips: **All · Events · Memories · Diary · Albums · People · Places · Cards**. Results are **grouped by type**, not by screen: Timeline is a way of viewing memories, so memories, diary entries and milestones each land in their own group. On **All**: Top results (best 3 of any type), then Events (upcoming first), Memories, Diary, Albums, People, Places, Cards & gifts (newest first), 3 per group with **See all**. Matches are highlighted. Filters: space and date range.
- **No results:** "Create an event called '…'" and "Find places named '…' on the Map".
- **Saved:** anything can be bookmarked from its own screen (events, memories, places, cards, gift ideas), and searches can be pinned. Saved opens as a tabbed list (All · Events · Memories · Places · Cards).
- **Build:** a local SQLite **FTS5** index on the device gives instant, offline results for the user's own data. For shared spaces, the server uses PostgreSQL full-text search (`tsvector` with `unaccent`, plus `pg_trgm` for typos). **Every result passes the same visibility checks as the item itself**: private diary entries never appear in another member's search. Recent searches stay on the device; saved items are stored in `saved_items`.

### 4.19 Stickers, text & shapes (Diary and Card Studio) *(new)*
Both editors share one set of sheets, modelled on Meitu, Canva, LINE and Instagram.

**Sticker sheet:** covers the edit row and tools (about half the screen), glass or dark to suit the mode.
- **Top row:** ✕ · **For You** · **Live** · ✓. **Second row:** search (by tag), then chips: Recents · Popular · New · Seasonal (Lunar New Year, Hari Raya, Deepavali, Christmas, Mid-Autumn) · Birthday · Love · Emoji · Food · Travel · Animals · Words · Doodles · Frames & tape · Weather · Nature.
- **Grid** of 4 columns. The first tile is **＋ Custom**: pick a picture from the gallery, choose Original / Circle / Rounded / Die-cut (white outline); it is resized to 320 px and kept in the user's sticker library (stored as `stickers` with a `media_assets` image). Background removal is V1.5 (on-device segmentation).
- **Tapping a sticker adds it at once** in the centre, selected; the sheet stays open and Recents updates. **✓** (or dragging the sheet down) keeps everything; **✕** removes what was added while the sheet was open, as one undo step.
- **Live stickers** animate on the page (bounce, twinkle, heartbeat, wiggle, float, snow) and stop with Reduce Motion. Ship as Lottie or Skia animations.

**Text:** the Text tool puts an "Add text" box in the centre at once and opens the text sheet: ✕ · **Art · Live · Styles · Fonts** · ✓, with search, Recents, Trending, Daily, Travel, Love, Food and Birthday.
- **Art:** about 16 text-art presets (pill, serif caption, bubble outline, ribbon, neon glow, handwritten underline, stamp, tape label, speech bubble, gradient fill, shadow pop, ticket, polaroid caption…). **Live:** typewriter, bounce, wave, glow pulse, shake, fade-in. **Styles:** colour (colour picker), outline, background (none / pill / box / tape), shadow, align, size, letter spacing, opacity. **Fonts:** about 10 Google Fonts (OFL), including Noto Sans SC for Chinese.
- **Tapping the selected text box** opens the full-screen **text editor**: the page blurs, the text shows large in the centre, and the input sits at the bottom with random style, clear and ✓. Tabs: **Phrases** (ready-made lines by category) · **Keyboard** (Text / Emoji / Kaomoji / Symbols pickers that insert at the cursor) · **Styles** · **Fonts**. An empty box is removed on ✓.

**Shapes:** about 30 shapes in groups: Basic (square, rounded square, circle, oval, triangles, diamond, pentagon, hexagon, octagon), Stars & badges, Lines & arrows (line, dashed, arrow, double, curved, squiggle), Callouts (speech bubbles, thought cloud) and Fun (heart, cloud, moon, lightning, drop, flower, ribbon, tag, check, cross, plus). Options: Outline / Fill / Both, colour, line width, solid or dashed. Tapping a shape adds it at once.

**Items:** every sticker, text box and shape is a `canvas_items` row with `rotation`, `scale` and `style_json`; cards keep the same item shape inside `card_json` with the face it belongs to.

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
| Maps | MapLibre (`@maplibre/maplibre-react-native`, `maplibre-gl` on web) with OpenFreeMap during development and MapTiler / Stadia / Protomaps at launch; Photon or Nominatim search; OpenRouteService or OSRM routing — see §4.7 | Vector maps, 3D tilt, search, walking routes, stop optimisation |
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
| places | id, owner_id, event_id, memory_id, trip_id, name, address, latitude, longitude, label_lat, label_lng (where the user placed the name), provider_place_id |
| trips | id, owner_id, space_id, name, colour, start_date, end_date, cover_asset_id — groups places for the Places outline |
| walks | id, space_id, event_id, title, date, preference (fastest/shortest/relaxed), total_distance_m, total_minutes |
| walk_stops | id, walk_id, place_id, position, stay_minutes, leg_minutes |
| memories | id, owner_id, event_id, space_id, visibility, type, mood, caption, cover_asset_id, display_effect (stack/bounce/morph/holo/circular/flex/depth), created_at |
| media_assets | id, memory_id, storage_key, mime_type, size |
| day_covers | id, owner_id, space_id, date, media_asset_id, visibility — the picture/GIF shown behind a calendar day |
| themes | id, creator_id, name, kind, visibility, licence, status (draft/in_review/published/removed) |
| theme_versions | id, theme_id, version, package_key, schema_version, checksum |
| theme_installs | user_id, theme_version_id, applied_at, icon_id |
| card_templates | id, creator_id, name, card_type, size, occasion, licence, status, package_key, use_count |
| cards | id, owner_id, template_id, event_id, name, status (draft/saved/sent), card_json (photo_group layers carry asset ids + photo_effect), created_at, updated_at |
| card_sends | id, card_id, recipient_user_id, share_link_id, scheduled_at, opened_at |
| creator_profiles | user_id, handle, bio, followers, payout_status |
| content_reports | id, reporter_id, resource_type, resource_id, reason, status |
| invitations | id, space_id, token_hash, expires_at, status |
| albums | id, owner_id, space_id, title, colour, cover_asset_id, kind (manual/smart), smart_rule_json, created_at |
| album_items | album_id, media_asset_id, position, added_by, added_at |
| album_members | album_id, user_id or space_id, role (view/add/edit), invited_by, created_at |
| on_this_day_prompts | id, user_id, source_type (event/memory), source_id, shown_on, status (shown/snoozed/hidden/opened) |
| journals | id, owner_id, space_id, name, cover, paper (a4/a5/letter/square/phone/infinite), template_id, visibility |
| journal_pages | id, journal_id, position, entry_date, mood, weather, place_id, visibility, template_bg, status (draft/saved), updated_at |
| diary_templates | id, owner_id, name, paper, background, items_json (no photos or videos), created_at |
| canvas_items | id, page_id, kind (stroke/text/sticky/photo/video/sticker/shape), x, y, w, h, rotation, scale, z, hidden, locked, style_json (font, colour, outline, background, art preset, live effect, fill mode, dash), data_json (points, text, shape id, sticker id, asset id, sound on/off), updated_at |
| stickers | id, owner_id (null for built-in), pack, tags, kind (static/live/emoji/custom), shape (original/circle/rounded/diecut), media_asset_id, created_at |
| saved_items | user_id, resource_type, resource_id, created_at (bookmarks for Search → Saved) |
| profiles | user_id, handle (unique), avatar_asset_id, cover_asset_id, card_design_json (foil, pattern, layout), card_back_json (kind preset/image/cover, asset id, caption), findable_by_phone, phone_hash |
| friend_invites | id, owner_id, token_hash, expires_at, revoked_at, scan_count |
| friendships | id, requester_id, addressee_id, status (pending/accepted/declined/blocked), space_id, created_at, responded_at |
| location_shares | id, owner_id, viewer_id, mode (off/events/always), precision (approximate/precise), expires_at, paused |
| last_locations | user_id, lat, lng, accuracy_m, updated_at, expires_at — latest position only, no history |
| user_preferences | user_id, appearance (light/dark/system), dock_style, locale, signature_json (text mode, custom text, accent words, fonts, colours, size, highlight, animation, overflow, alignment, show) |
| share_links | id, resource_type, resource_id, permissions, password_hash, expires_at, revoked_at |
| share_grants | id, owner_id, item_type (timeline/album/diary/journal_page/card/trip/place), item_id, range_start, range_end, channel (in_app/link), grantee_user_id or grantee_space_id, permission (view/add/edit/comment), deliver_at, link_token (hashed), expires_at, password_hash, created_at, revoked_at |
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
- **Activities:** spaces and invitations; membership roles; space switcher; shared calendars/events; task assignment; shared memories; people profiles; relationship timeline; member management; audit events; **holo friend card with QR invite, scan and upload a code, friend requests, block/report, permission explanation sheets**. Nearby, contacts matching and live location sharing follow in V1.5 (Phase 7).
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
- **Activities:** checklist suggestions; gift brainstorming; itinerary drafts; message/card text writer; free-date finder; memory summary and On this day event recaps; usage limits; cost tracking; feedback and quality evaluation.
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
- [ ] Permissions asked only at the moment of use after an explanation sheet; every feature has a no-permission path; Settings deep link on denial.
- [ ] Friend QR/invite tokens: random ≥128-bit, hashed at rest, expiring, revocable with Reset code; never encode user id, phone or email.
- [ ] Friend requests need acceptance; block and report; rate limits on requests, scans and handle/phone lookups (anti-enumeration).
- [ ] Location sharing off by default, per person, time-limited, approximate by default; only the last position is stored and it expires; one-tap pause; background location requested separately with store justifications.
- [ ] Contact matching uses peppered hashes of normalised numbers; address books are never uploaded or stored.
- [ ] Saved/shared card images contain no hidden metadata (strip EXIF/location).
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
| Dark / light / system mode | High | Low-medium | MVP |
| Me cover + holo friend card (save PNG, share) | High | Medium | V1 |
| Add friends: QR scan, my code, handle search, requests | High | Medium | V1 |
| Nearby + contacts matching | Medium | Medium-high | V1.5 |
| Live location sharing with friends | Medium-high | High | V1.5 |
| Signature greeting | Medium-high | Low-medium | MVP |
| Global search + Saved | High | Medium | MVP |
| Albums as folders, sharing per person | High | Medium | MVP |
| Smart albums | Medium-high | Medium | V1 |
| On this day pop-up + recap story | High | Medium | V1 |
| Diary editor: templates & page sizes | High | Medium-high | V1 |
| Diary infinite canvas + Scenes | Medium-high | High | V1.5 |
| Holo card back side + flip | Medium | Low-medium | V1 |
| Holo card tilt with phone (motion sensors) | Medium | Low | V1 |
| Assets filter sheet + ＋ New album sheet | High | Low-medium | MVP |
| Diary redo, layers, auto-save drafts, leave menu, My templates | High | Medium | V1 |
| Diary video items (muted loop) | Medium | Medium | V1.5 |
| Card Studio editor layout (pinch zoom, bottom tool panel) | High | Medium | V1 |
| One Share flow in Assets (what → how → who → when, scheduled delivery, time-capsule links) | High | Medium | V1 |
| Assets tab (Cards inside, tab order Calendar · Assets · Home · Map · Me) | High | Low | MVP |
| Drag-to-close sheets, colour picker, calendar pop-up | Medium-high | Low | MVP |
| Places world map, trip outlines, placed labels | High | Medium | V1 |
| MapLibre map + OpenFreeMap/MapTiler tiles, Photon search, ORS routing | Medium-high | Medium-high | V1.5 |
| Sticker sheet, custom stickers, Live stickers | High | Medium | V1 |
| Text boxes + text editor (art, live, phrases, fonts) | High | Medium-high | V1 |
| Draw (pencil + partial eraser), 30 shapes, item rotate/scale/duplicate | High | Medium | V1 |
| Card Studio full 360° view with items on the faces | Medium | Medium | V1 |
| Sticker background removal | Medium | Medium-high | V1.5 |
| Shared live diary (two people at once) | Medium | High | V2 |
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
7. **Map provider and budget:** `Dayora.docx` says Google Maps only. *Recommendation: MapLibre with OpenFreeMap tiles while building, a paid MapTiler or Stadia plan (or self-hosted Protomaps) at launch, Photon for search and OpenRouteService for walking routes (§4.7). Google Maps or Mapbox remain the fallback if their place data is needed.* *Open.*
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

One container for themes, card templates and diary templates: a ZIP file with the `.dayora` extension and a `kind` field in its manifest.

```text
my-package.dayora
├─ manifest.json
├─ tokens.json        (kind = theme)
├─ card.json          (kind = card-template)
├─ diary.json         (kind = diary-template: paper size, background, starter items)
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
- React Bits — Squish Switch: https://www.reactbits.dev/micro/squish-switch
- React Native — Appearance / useColorScheme: https://reactnative.dev/docs/appearance
- Expo — Camera (barcode scanning): https://docs.expo.dev/versions/latest/sdk/camera/ ; Location & background location: https://docs.expo.dev/versions/latest/sdk/location/ ; MediaLibrary: https://docs.expo.dev/versions/latest/sdk/media-library/ ; Sharing: https://docs.expo.dev/versions/latest/sdk/sharing/ ; ImagePicker: https://docs.expo.dev/versions/latest/sdk/imagepicker/ ; Contacts: https://docs.expo.dev/versions/latest/sdk/contacts/ ; Permissions guide: https://docs.expo.dev/guides/permissions/
- react-native-view-shot: https://github.com/gre/react-native-view-shot ; react-native-qrcode-svg: https://github.com/awesomejerry/react-native-qrcode-svg
- Apple HIG — Requesting permission: https://developer.apple.com/design/human-interface-guidelines/privacy ; Android — Request location permissions: https://developer.android.com/develop/sensors-and-location/location/permissions
- Apple Freeform (infinite canvas): https://www.apple.com/newsroom/2022/12/apple-launches-freeform-a-powerful-new-app-designed-for-creative-collaboration/ ; App Store: https://apps.apple.com/us/app/freeform/id6443742539 ; Scenes: https://www.macrumors.com/2024/03/11/ios-18-macos-15-freeform-app-scenes/
- Day One journal (templates, On This Day): https://apps.apple.com/us/app/day-one/id1055511498
- React Bits — Flip Card: https://www.reactbits.dev/micro/flip-card ; Folder: https://www.reactbits.dev/components/folder ; text animations: https://www.reactbits.dev/text-animations/split-text · /blur-text · /shiny-text · /gradient-text · /text-type · /rotating-text · /scroll-velocity
- React Native Skia: https://shopify.github.io/react-native-skia/ ; react-native-gesture-handler: https://docs.swmansion.com/react-native-gesture-handler/
- SQLite FTS5: https://www.sqlite.org/fts5.html ; PostgreSQL full-text search: https://www.postgresql.org/docs/current/textsearch.html
- Expo — Localization: https://docs.expo.dev/versions/latest/sdk/localization/ ; Print (PDF): https://docs.expo.dev/versions/latest/sdk/print/ ; Font: https://docs.expo.dev/versions/latest/sdk/font/
- Yjs (CRDT for shared live diaries): https://docs.yjs.dev/

*Planning note: this is a proposed blueprint. Validate current vendor capabilities, pricing, platform policies, security requirements and applicable legal obligations before implementation.*
