<p align="center">
  <img src="docs/img/promo-marquee-1400x560.png" alt="Startiles - Speed Dial X Bookmarks Tile" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-2fd06a.svg"></a>
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Chromium browsers" src="https://img.shields.io/badge/Chrome%20%C2%B7%20Edge%20%C2%B7%20Brave%20%C2%B7%20Vivaldi%20%C2%B7%20Opera-supported-5b6cff">
  <img alt="Data stays in your browser" src="https://img.shields.io/badge/data-stays%20in%20your%20browser-38bdf8">
  <a href="https://dimmoff.github.io/Startiles/donate/"><img alt="Donate" src="https://img.shields.io/badge/%E2%99%A5%20Donate-support%20the%20project-e0457b"></a>
</p>

<p align="center">
  <b>A Speed Dial new tab for Chromium browsers.</b><br>
  Groups, thumbnail tiles, folders, themes and instant bookmark search.<br>
  Your dials are stored as ordinary bookmarks.
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/startiles-speed-dial-x-bo/pjnkboombbeajiakdfghhpgonlcliknm"><img alt="Get it from the Chrome Web Store" src="https://img.shields.io/badge/Chrome%20Web%20Store-Add%20to%20Chrome-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white"></a>
</p>

<p align="center">
  <a href="#-whats-new">What's new</a> ·
  <a href="#-install">Install</a> ·
  <a href="#-two-modes">Two modes</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-screenshots">Screenshots</a> ·
  <a href="#-keyboard">Keyboard</a> ·
  <a href="#-settings">Settings</a> ·
  <a href="#-backup--reset">Backup & reset</a> ·
  <a href="#-data--privacy">Data & privacy</a> ·
  <a href="#-support">Support</a>
</p>

## ✨ Highlights

<table>
  <tr>
    <td width="33%" valign="top"><b>🗂️ Groups & folders</b><br>Switch groups with a trackpad swipe, Shift+wheel, mouse Back/Forward or Ctrl+Alt+←/→; nest folders as deep as you like, reorder everything by drag & drop.</td>
    <td width="33%" valign="top"><b>🔎 Instant bookmark search</b><br>Type and the tiles of all groups and folders are filtered by title and address.</td>
    <td width="33%" valign="top"><b>🎨 Themes</b><br>Auto, Light, Dark, Midnight, Sand &ndash; or build and save your own.</td>
  </tr>
  <tr>
    <td valign="top"><b>🖼️ Smart thumbnails</b><br>Site icon, logo, page preview, your own image or file, with hi-res icons and automatic refresh.</td>
    <td valign="top"><b>✨ Smooth animations</b><br>Folders grow from the tile, tiles slide into place, seven deletion effects. All can be switched off.</td>
    <td valign="top"><b>💾 Yours to keep</b><br>Dials are ordinary bookmarks, so your browser's own sync can carry them along. Selective Export / Import and Reset, Undo after deleting, and import from HTML bookmarks and other speed dial extensions.</td>
  </tr>
</table>

## 🆕 What's new

Changes after release 1.3.80:

- **Languages**: the interface is available in **English, German, Spanish, French, Russian, Ukrainian, Portuguese (Brazil), Polish, Italian, Turkish, Japanese, Simplified Chinese and Korean**. By default Startiles follows the language of the browser (English when it is not one of these); to pick another one go to *Advanced Settings → General → Language*. The name and the short description of the extension are translated too.
- **Swipe between groups**: a horizontal trackpad swipe drags the tiles after your fingers while the neighbouring group comes in from the side, then snaps to it with a short spring; the active tab in the Groups Bar switches halfway through the slide. The mouse Back/Forward buttons (and Alt+Left/Right) work the same way, and mouse users can use `Shift` + wheel or `Ctrl+Alt+←` / `Ctrl+Alt+→`. Can be switched off in *Advanced Settings → Appearance → Layout → Groups Bar → Swipe between groups with the trackpad*.
- **Undo after deleting**: deleting a tile, a folder or a selection shows a small bar with **Undo** (or press `Ctrl+Z` / `Cmd+Z`). The bookmarks come back at their old places, a folder with everything in it. Whether the bar is shown, where, for how long and how far from the edge is set in *Advanced Settings → Appearance → Layout → Undo Bar*.
- **Import from other programs**: besides Startiles backups, **Import** reads bookmarks exported as **HTML** (Chrome, Edge, Firefox, Opera, Brave, Safari) and the JSON exports of other speed dial extensions (Speed Dial 2, FVD Speed Dial, YASD, `.spd` files, also Chrome's *Bookmarks* file and Firefox backups). Groups, folders and shortcuts are imported, and you choose whether to bring the tile pictures from the file or let Startiles make its own previews. See [Import from other programs](#import-from-other-programs).
- **Reduce motion**: in *Animations → Auto* the animations are switched off when the operating system asks to reduce motion; *ON* overrides it.
- **Backspace closes a folder**: at the top level of an open folder `Backspace` now closes it (inside an inner folder it still goes one level back), like the mouse Back button.
- **Keyboard shortcut for opening Startiles**: assign a key to *Open Startiles in a new tab* in *Advanced Settings → General → Shortcuts*.
- **Sliders** show the filled part in the accent colour.

## 🚀 Install

**From the Chrome Web Store (recommended):** open the [Startiles page in the Chrome Web Store](https://chromewebstore.google.com/detail/startiles-speed-dial-x-bo/pjnkboombbeajiakdfghhpgonlcliknm) and click **Add to Chrome**. Edge, Brave, Vivaldi, Opera and other Chromium browsers can install it from the same page. Updates arrive automatically.

**From source (for developers):**

1. Download or clone this repository.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select this folder.

`edge://extensions`, `brave://extensions` and the like work the same way. After updating the files press **Reload** on the extension card.

## 🧭 Two modes

On the very first start (and again after *Reset to Default → Settings*) a window asks where your tiles should live. You can change it any time with the **Mode** list in Quick Settings or in **Advanced Settings → Mode**. The window for choosing the root bookmarks folder appears when you switch to Bookmarks for the first time (or when the folder chosen earlier no longer exists); afterwards the mode just switches back, and **Choose root folder…** changes the folder.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/img/welcome.png" alt="The Welcome window: Speed Dials or Bookmarks" width="100%">
    </td>
    <td width="50%" valign="top">

|  | ⏱️ **Speed Dials** | 🔖 **Bookmarks** |
|---|---|---|
| Tiles live in | their own folder, *Startiles Speed Dial* | a bookmarks folder you choose |
| Groups are | sub-folders of that folder | sub-folders of your folder |
| Your bookmarks | never touched | shown as the start page; renaming, deleting and moving change them |
| Search field | web search with the browser's default search engine | set to **Bookmarks** (change it any time) |

</td>
  </tr>
</table>

> [!NOTE]
> The window cannot be dismissed and nothing is created in your bookmarks before you answer.

## 🧩 Features

### Browse & organise
- **Groups bar** on top: switch groups (the tiles swipe left or right depending on the direction), drag to reorder, right-click or double-click to rename or delete, `+` to add. Many groups wrap into several rows; the maximum width is configurable.
- **Switching groups**: a two-finger horizontal trackpad swipe drags the grid interactively and brings the neighbouring group in from the side; release and it settles with a quick spring. Mouse users can use `Shift` + wheel, the mouse Back/Forward buttons or `Ctrl+Alt+←` / `Ctrl+Alt+→`. A vertical wheel scroll still scrolls the page. Trackpad swipes can be turned off in *Groups Bar* settings.
- **Tiles**: link tiles and folders. A folder thumbnail is a 2×2 grid of its first four tiles. Hover a tile for the edit (✎) and delete buttons.
- **Drag & drop**: reorder tiles; drop a tile on another one to create a folder, on a folder to move it inside, on a group tab to move it to that group.
- **Folders** open as an animated window that grows from the tile and collapses back, and can contain folders. Enter with a click or `Enter`, leave with the back arrow, `Backspace`, the mouse Back button or the browser Back. Close with a click outside, `Esc` or ×. Dragging a tile onto the dimmed area moves it out to the current group.
- **Undo**: after you delete a tile, a folder or several selected tiles, a bar offers **Undo** for a few seconds (4 by default; the countdown pauses while the mouse is over the bar). `Ctrl+Z` / `Cmd+Z` does the same. The bookmarks are created again at the same places, a folder with all its content. The bar can be hidden, moved to the bottom centre or bottom right, timed and offset in *Appearance → Layout → Undo Bar*.
- **Toolbar button**: a left click on the extension icon opens the Speed Dial in a new tab of the current window.
- **Keyboard shortcut**: *Open Startiles in a new tab* can be given a key that works in any tab of the browser (*Advanced Settings → General → Shortcuts*; the key is set on the browser's own shortcuts page, none is assigned by default).

### Search
- A web search is run by the browser itself with **your browser's default search engine** (through the Chrome Search API, `search` permission): Startiles has no search engines of its own and never changes the one you chose. Typing an address opens it directly. While you type, matching bookmarks, history sites and popular sites are suggested locally (optional; nothing is sent anywhere).
- The **Bookmarks** source is not a web search: while you type, the tiles of all groups (and their folders) are filtered by title and address. `Enter` opens the first match, `Esc` or the **×** in the field clears it, a click on a group tab leaves the results.

### Thumbnails
The **Add / Edit** dialog has an address with autocomplete (bookmarks, history, popular sites), a title, and the thumbnail:

| Mode | What you get |
|---|---|
| **Automatic → Icon** | The site icon on a coloured background. If the site has several square icons they appear as a picker with pixel sizes. |
| **Automatic → Logo** | A wide (rectangular) logo of the site, found automatically: the wide Windows tile image (`msapplication-wide310x150logo` and `browserconfig.xml`), the `logo` of the site's JSON-LD markup, `og:logo`, the logo image in the page header, and the wide icons the page declares. Every candidate is downloaded and must really be wide (at least 1.5:1). A picker lists all the wide variants that were found; if the site has none, the regular icon is shown. It is shown 1.6 times as wide as a square icon and follows the Icon Size setting. When the site has no suitable logo, **Search online** looks on Wikidata and Wikimedia Commons (only when you press the button; the site name is sent to those services), and **Google Images ↗** opens an image search for wide, transparent logos: copy an image there and press `Ctrl+V` in the dialog (an image address pasted outside the text fields works too) and it is used as a wide icon. |
| **Automatic → Pageview** | A screenshot taken when you visit the page, otherwise the page's `og:image`, otherwise the icon. |
| **Image URL** / **Local file** | Your own picture. Fit: *Fill*, *Fit inside*, *Icon size* (shown at the same size as site icons, following the Icon Size setting) or *Logo size* (like a wide site logo). The Fit you used last is preselected next time. |

Uploaded images are scaled down so that their shorter side is at most 420 px (smaller ones are kept as they are). Long titles get a caption with the full text when they do not fit into the tile (can be switched off).

### Look & motion
- **Themes**: Auto (follows the browser's light / dark mode), Light, Dark, Midnight (deep navy, cyan accent), Sand (warm paper, terracotta accent) and your own custom themes. The colours are grouped as Page, Tiles, Text & Accent, Panels & Controls, and the folder window colour follows the page colour by default.
- **Tile deletion** plays an animation of your choice, with a live preview: *Fade and shrink, Pop, Dissolve, TV off, Shatter, Disintegrate* (default) *and Poof*.
- **Tile shift**: after a deletion or a move the other tiles slide smoothly into their new places.
- **Settings → Animations**: *Auto* (default) shows animations only when the browser's hardware acceleration is on, *ON* always, *OFF* never. In *Auto* a line tells whether acceleration is ON or OFF. In *Auto* the animations are also off when your system asks to reduce motion (the accessibility setting of the operating system); *ON* overrides it. Each animation also has its own switch.

## 📸 Screenshots

<img src="docs/img/screenshot-midnight.png" alt="Startiles: groups bar, search field and a grid of icon tiles with two folders" width="100%">

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/img/folder.png" alt="An open folder" width="100%"><br><sub><b>Folders</b> open as a window that grows from the tile.</sub></td>
    <td width="50%" valign="top"><img src="docs/img/search.png" alt="Bookmark search" width="100%"><br><sub><b>Bookmark search</b> filters all groups while you type.</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/img/theme-midnight.png" alt="Midnight theme" width="100%"><br><sub><b>Midnight</b></sub></td>
    <td width="50%" valign="top"><img src="docs/img/theme-dark.png" alt="Dark theme" width="100%"><br><sub><b>Dark</b></sub></td>
  </tr>
  <tr>
    <td valign="top"><img src="docs/img/theme-light.png" alt="Light theme" width="100%"><br><sub><b>Light</b></sub></td>
    <td valign="top"><img src="docs/img/theme-sand.png" alt="Sand theme" width="100%"><br><sub><b>Sand</b></sub></td>
  </tr>
</table>

<img src="docs/img/delete.png" alt="The Disintegrate deletion animation" width="100%">
<sub><b>Disintegrate</b> &ndash; one of seven deletion animations; the neighbours then slide into place.</sub>

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/img/settings-theme.png" alt="Advanced Settings, Theme" width="100%"><br><sub><b>Theme</b> editor in Advanced Settings.</sub></td>
    <td width="50%" valign="top"><img src="docs/img/settings-behavior.png" alt="Advanced Settings, Animations" width="100%"><br><sub><b>Animations</b>: animations with a live preview.</sub></td>
  </tr>
</table>

## 🎹 Keyboard

**Tab order** (cyclic): Group bar → Search field → Dials → + Shortcut → Settings → Group bar. `Shift+Tab` goes the other way. After opening a new tab the focus is in the address bar; the first `Tab` moves it to the Group bar. Empty or hidden parts are skipped. While a folder is open, `Tab` cycles inside its window: back arrow → tiles → + Shortcut → ×. An arrow key pressed while a button (for example **+ Shortcut**) has the focus moves the highlight to the tiles, and `Tab` / `Shift+Tab` continue from there.

<details>
<summary><b>All keys</b></summary>

| Where | Key | Action |
|---|---|---|
| Group bar | `←` `→` | Previous / next group (selects it, the tiles swipe); `Home` / `End` – first / last |
| Group bar | `↑` `↓` | Row above / below when the groups wrap into several rows |
| Group bar | `Enter` / `Space` on `+` | Create a group |
| Dials | `←` `→` `↑` `↓` | Move the highlight over the tiles (of the page, or of the open folder) |
| Dials | `Home` / `End` | First / last tile |
| Dials | `Enter` / `Space` | Open the highlighted folder or follow the highlighted link (`Ctrl`/`Cmd`/`Shift` + `Enter`/`Space` behave like clicking with that key) |
| Folder | `Backspace` | Leave the inner folder (one level back); at the top level of the folder it closes the folder |
| Folder | `Esc` | Close the folder |
| Settings | `Enter` / `Space` | Open Quick Settings (the focus moves into it); `Esc` closes it and returns to the gear |
| Anywhere | `Ctrl+Alt+←` / `Ctrl+Alt+→` | Previous / next group |
| Anywhere | `Ctrl+Z` / `Cmd+Z` | Undo the last deletion while the Undo bar is shown |

The highlighted group, field and buttons get a focus ring, the highlighted tile an accent frame. Using the mouse hides the tile highlight; arrow keys do nothing while you type in a field or a dialog is open.

</details>

## 🔧 Settings

**Quick Settings** (the gear icon): mode (Speed Dials / Bookmarks), theme, search source (web search / Bookmarks), tile size, ratio, maximum columns, icon size, and the **Advanced Settings…** button.

**Advanced Settings** is a movable window with four tabs: **General**, **Appearance** (Layout / Theme), **Animations** and **About**. It closes on a click outside or `Esc`.

<details>
<summary><b>Every option</b></summary>

| Category | Options |
|---|---|
| Mode | Speed Dials / Bookmarks; **Choose root folder…** (Bookmarks mode); path of the root folder. Each mode remembers its own search source and brings it back when you switch (in Bookmarks mode it starts as *Bookmarks*) |
| Start Page | Theme; search in (browser's web search / Bookmarks); suggestions from bookmarks and history; page background Color / URL / Image |
| Icons & Previews | Try to fetch hi-res icons & previews; **Auto-refresh** icons & previews once a day / week / month (default) / year, refresh site icons now |
| Language | Interface language: *Auto* (the language of the browser; English when it is not supported), English, Deutsch, Español, Français, Русский, Українська, Português (Brasil), Polski, Italiano, Türkçe, 日本語, 简体中文, 한국어. The page reloads after a change |
| Shortcuts | The keys of the keyboard shortcuts that work in any tab (*Open Startiles in a new tab*) and the **Change shortcuts…** button, which opens the browser's shortcuts page |
| Groups Bar | Top offset; max width in px and in % of the window; pin to the top; **Swipe between groups with the trackpad** (default on) |
| Search Field | Show / hide; top offset |
| Speed Dial Grid | Top offset, max columns, horizontal and vertical gaps |
| + Shortcut Button | Show / hide; anchor (bottom of page / below tiles); offset |
| Undo Bar | Show / hide (with the bar hidden `Ctrl+Z` still works for the same time); position (bottom right, default / bottom centre); display time (2-20 s, default 4); offset from the bottom and right edges (default 44 px) |
| Tiles | Tile size, W:H ratio (1-1.8), tile corner size, icon size in %, tile titles, long-title caption, delete button |
| Folder Window | Size in % of the page |
| Settings Icon | **Auto hide** (hide the icon until the mouse comes within the **Appearance distance**, default 150 px), anchor (top / bottom), size (default 50, min 32), one offset (default 12; the same distance from the right edge and from the top or bottom edge); Quick Settings opens from the bottom-right corner when the icon is anchored to the bottom |
| About | App icon and version, links to the GitHub repository, releases, issue tracker, privacy policy and donation page, **Copy debug info** (version, browser, mode) for bug reports |
| Animations | Auto (follows hardware acceleration and the system's reduce-motion setting) / ON / OFF; and switch off individually: tile deletion, tile shift (after delete / move), group switching, folder transitions |

</details>

The footer has **Export**, **Import**, **Reset to Default** and **Donate**.

## 💾 Backup & reset

### Export / Import
**Export** and **Import** open a window with check boxes: **Settings** (incl. the background image), **Themes**, **Speed Dials** (groups, folders, shortcuts, order) and, under it, **User previews** and **Cached previews**.

- **Export** writes one JSON file with what is ticked.
- **Import** reads the file (choose it, or just **drag and drop** it anywhere onto the Advanced Settings window), greys out what it does not contain, and offers **Add** or **Replace** for Themes and for Speed Dials. The previews follow the Speed Dials choice; Settings are always replaced.
  - *Add* merges: themes are appended (renamed on a name clash), groups and folders with the same name are merged and links with the same address are skipped, existing previews win.
  - *Replace* deletes the current themes / groups and tiles first.
- The page reloads afterwards. Backups from older versions can still be imported.
- Export / Import always covers the *Startiles Speed Dial* folder, even when the Bookmarks source is shown.

#### Import from other programs
**Import** also reads files that were not made by Startiles. The kind of file is recognised by its content, so just choose it or drop it onto the window.

| File | Where it comes from |
|---|---|
| Bookmarks as **HTML** | *Export bookmarks* in Chrome, Edge, Firefox, Opera, Brave, Safari |
| **JSON export** of a speed dial extension | Speed Dial 2, FVD Speed Dial, YASD, `.spd` files |
| Browser bookmark files | Chrome's *Bookmarks* file, Firefox bookmark backups (JSON) |

- Only **Speed Dials** can be imported from such a file, into the *Startiles Speed Dial* folder (in the Bookmarks mode switch to Speed Dials to see them). **Add** merges, **Replace** replaces, as for a backup.
- Folders of a browser such as *Bookmarks bar* or *Other bookmarks* are opened: their sub-folders become groups, links lying directly in such a folder make a group named after it, and links at the top level go to the group *Imported*. Deeper folders stay folders. In YASD the default folder is called *Home*. A link that is repeated inside one folder is kept once, empty folders are skipped, and only `http`, `https`, `ftp` and `file` addresses are taken.
- **Pictures**: when the file contains tile pictures, an extra check box **Pictures from the file** is shown. Tick it to bring them over (they are scaled down like your own images; a picture that is only a link is downloaded once and kept in the browser), or leave it off to let Startiles make its own previews.
- The formats of other extensions are recognised by their structure (address, title, group, folder), not from official documentation. If a file is not recognised or comes out wrong, please attach it to an issue.

### Reset to Default
Advanced Settings → **Reset to Default** opens a window with check boxes:

| Option | What happens |
|---|---|
| **Settings** | All options except themes, incl. the background image. The mode question is asked again. |
| **Themes** | Custom themes are deleted, theme = Auto. |
| **Speed Dials** | The *Startiles Speed Dial* folder is emptied and gets one empty group. |
| ↳ **User previews** | Images, icons and Pageview choices you set for tiles. |
| ↳ **Cached previews** | Automatically fetched icons, page previews and screenshots. |

Ticking *Speed Dials* ticks both preview options; they can also be reset on their own. Nothing happens until you press **Confirm**.

> [!IMPORTANT]
> Your own bookmarks are never touched. When *Speed Dials* is ticked the window shows the path of the folder that is reset and the path of your bookmarks that is not.

## 🔒 Data & privacy

- **Privacy**: the developer collects no data; everything stays in your browser. After you uninstall the extension the browser opens a goodbye page with an optional feedback link; only the version number is part of its address. Details: <https://dimmoff.github.io/Startiles/privacy/>
- **Speed Dials** source: bookmarks folder `root\Startiles Speed Dial`. Chromium usually does not let extensions write to the bookmarks root; then the folder is kept in `Other bookmarks`. The real path is shown in Advanced Settings → Mode.
- **Bookmarks** source: a bookmarks folder you choose (the Bookmarks bar by default). Its sub-folders are the groups, what is inside them are tiles and folders. Renaming, deleting and moving change your real bookmarks.
- Structure: `<root folder>` → `<group>` → link or `<folder>` → (links, nested folders…).
- **Import** of a file from another program is done in your browser; only tile pictures that the file gives as links (for example Speed Dial 2 logos) are downloaded, once, and only if you tick **Pictures from the file**.
- Settings, thumbnail choices (keyed by the tile URL), custom images, background image, page screenshots and the icon cache (incl. the time each bookmark's icon was last checked) are kept in `chrome.storage.local` of the extension.

<details>
<summary><b>Permissions and network use</b></summary>

| Permission | Why |
|---|---|
| `bookmarks` | the dials are bookmarks |
| `storage`, `unlimitedStorage` | settings, thumbnails, screenshots, cache |
| `favicon` | the browser's own favicon cache |
| `history` | address autocomplete in the Add dialog |
| `search` | runs a web search typed in the search field with the browser's own default search engine (`chrome.search.query`); the extension reads nothing from it and changes no search setting |
| `tabs` + all sites (`<all_urls>`) | Pageview screenshots (background.js, only for tiles set to Pageview; a tile opened from the new tab is captured again at most every 30 min, other visits every 6 h; blank pages are skipped); reading the `<head>` of pages to find the best icon and `og:image` |

Requests made by the page: the **Search online** button of the Logo thumbnail asks wikidata.org and commons.wikimedia.org for logos (only when you press it, the site name is sent); icon services (Google favicon service, DuckDuckGo icons) for icons of sites; the tiles' own sites for icons and previews (switch **Try to fetch hi-res icons & previews** off to stop this; **Auto-refresh** controls how often they are re-checked).

</details>

<details>
<summary><b>Project files</b></summary>

`newtab.html/css` – page · `background.js` – screenshots · `js/app.js` – page logic · `js/model.js` – bookmarks storage · `js/settings*.js` – settings and their UI · `js/networker.js` (+ `js/net.js`) – a Web Worker that makes all requests to sites for icons and previews (so Chrome does not log CSP errors for the sites' preload headers) · `js/thumbs.js`, `js/icons.js` – thumbnails and icon search · `js/suggest.js` – address suggestions (bookmarks, history, popular sites) · `js/folder-picker.js` – root folder picker · `js/backup.js` – export / import · `js/import-foreign.js` – reading bookmarks HTML and the exports of other speed dial extensions · `js/range-fill.js` – the accent fill of sliders · `js/i18n.js` + `js/lang/<code>.js` – the interface languages (the English text is the key; a text missing in a language is shown in English; add a language with a new file and an entry in `i18n.js`) · `_locales/` – the translated name / description of the extension · `js/themes.js`, `js/theme-ui.js` – colour themes · `js/backup-ui.js` – Export / Import window · `js/delete-anims.js` – deletion animations (Fade, Pop, Dissolve, TV off, Shatter, Disintegrate, Poof) · `js/shatter.js` – the shatter effect.

</details>

## 💖 Support

Startiles is free and open source. If it is useful to you, you can support its development: **<https://dimmoff.github.io/Startiles/donate/>**
(card and cryptocurrency). Starring the repository, reporting bugs, sharing the extension and leaving a review in the [Chrome Web Store](https://chromewebstore.google.com/detail/startiles-speed-dial-x-bo/pjnkboombbeajiakdfghhpgonlcliknm) help just as much.

## 📄 License

MIT, see [`LICENSE`](LICENSE).
