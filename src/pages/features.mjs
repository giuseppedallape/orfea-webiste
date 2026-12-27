import { page, icon } from "../parts.mjs";

const all = "iPhone, iPad, Mac";
// Every feature: [name, what it does, where (left out when it's everywhere it makes sense)].
const groups = [
  ["Servers and sign-in", 155, [
    ["Plex", "You approve Orfea on plex.tv, so the password never goes through the app. It finds your server by itself and picks the best address: home network first, then remote, the relay last."],
    ["Jellyfin", "Quick Connect, with a code to approve, or user name and password."],
    ["Navidrome and Subsonic", "User name and password, or an API key (Navidrome 0.65 or later)."],
    ["Single sign-on", "OpenID Connect on Navidrome 0.66 with the OIDC plugin. It opens the browser’s secure window, so passkeys work too."],
    ["Several servers", "Orfea remembers each one. Settings ▸ Change Server moves between them without signing in again."],
    ["Kept apart", "Downloads, queue, recent searches and widgets belong to one server and don’t mix with another’s."],
    ["Shared with your other apps", "Playlists, lyrics and favourites are the server’s own: what you do in Orfea turns up in the other apps you connect to it."],
    ["Plays reported", "Your listening is reported back to the server, as scrobbles on Navidrome and Subsonic."],
  ]],
  ["Audio engine", 70, [
    ["Its own engine", "Built on AVAudioEngine, with a FLAC reader written for it."],
    ["FLAC up to 24-bit / 192 kHz", "Played as it is."],
    ["Other formats, untouched", "ALAC, WAV, AIFF, MP3, AAC and Opus play as they are too."],
    ["Everything else, converted", "WavPack, WMA, surround files and the like are converted by the server: to FLAC if lossless, to MP3 if not."],
    ["Gapless", "The next song is ready before the current one ends."],
    ["Crossfade", "From 2 to 12 seconds, never between two songs of the same album."],
    ["Exact seeking", "Jump to any point precisely, in streams and downloaded files."],
    ["Picks up again", "If the connection drops, it tries again from where it was. When you reopen the app, queue and position are back."],
  ]],
  ["Quality", 45, [
    ["Streaming quality", "Original, 320, 192 or 128 kbps, set apart for Wi-Fi and cellular. It starts at Original on Wi-Fi and 320 kbps on cellular."],
    ["Adapt to Audio Output", "With Original quality, the server sends FLAC at the highest rate the output can use: 48 kHz over Bluetooth, AirPlay, HDMI, in the car and on the speakers of iPhone and iPad. On Navidrome and Subsonic it needs OpenSubsonic’s transcoding extension. Off at first."],
    ["Cables and USB", "Orfea finds out how far the device goes and adapts. The Mac follows the output that’s set."],
    ["Left alone", "Files at 48 kHz or less, and downloads, aren’t touched."],
    ["Signal Path", "The file, how it arrives, what’s done to it and the rate it really plays at, with a verdict in plain words: “Bit-perfect”, “Lossless up to Bluetooth”, “Lossless, equalized” or “Optimized for this output”.", all],
    ["Quality labels", "Lossless and Hi-Res Lossless on albums and in the player."],
    ["Normalize Volume", "Brings songs to the same level with the server’s data: Plex or Jellyfin analysis, or ReplayGain.", all],
    ["Measured by Orfea", "Where the server has no data, Orfea measures the songs itself with the ITU-R BS.1770 standard, on Wi-Fi while others play, and remembers the result.", all],
    ["Albums keep their balance", "The songs of an album played in order all get the same correction.", all],
  ]],
  ["Equalizer and devices", 15, [
    ["Ten bands", "From 32 Hz to 16 kHz, 12 dB up or down, dragged over the live spectrum of the music.", all],
    ["The real curve", "The line drawn is the one the engine plays.", all],
    ["Twenty profiles", "Flat, Bass Boost, Deep Bass, Less Bass, Treble Boost, Less Treble, Vocals, Loudness, Acoustic, Classical, Electronic, Hip-Hop, Jazz, Pop, R&amp;B, Rock, Small Speakers, In the Car, Late Night, Spoken Word.", all],
    ["Your own profiles", "Touch up any profile, reset it, or save it with a name.", all],
    ["No distortion", "The level goes down only by what a boost needs. Off, the equalizer doesn’t change a single sample.", all],
    ["Every device remembered", "Headphones, speakers, screens, the car and the device itself each keep a profile, a name and a symbol.", all],
    ["How it switches", "Silently, with a brief notice, asking first, or one sound for all.", all],
    ["Combined devices", "The same headphones over Bluetooth and on the cable can be one device.", all],
    ["Recognised by name", "AirPods, AirPods Pro, AirPods Max, HomePod, Beats and others show their own symbol.", all],
  ]],
  ["Player", 345, [
    ["Opens from the mini player", "It zooms out of it, and closes when you drag it down."],
    ["Colours of the cover", "The background moves, in the cover’s own colours."],
    ["Waveform seek bar", "Drawn from the song’s real loudness: from Plex’s analysis, or worked out on the device."],
    ["Visualizers", "Spectrum, Wave, and Halo, which makes the cover glow with the bass."],
    ["Up Next", "Drag to reorder, remove, clear, shuffle, repeat all or one. Play Next and Add to Queue are in every menu."],
    ["Shuffle that can be undone", "Turn it off and the original order is back."],
    ["Shortcuts to the source", "Touch the title for the album, the artist for their page."],
    ["Favourites", "A star beside the title, which you can hide."],
    ["Everywhere on the system", "Lock Screen, Dynamic Island, Control Center, AirPlay and headphone controls."],
  ]],
  ["Lyrics and translation", 262, [
    ["Synced lyrics", "The line being sung is bright, the others fade, and the text scrolls by itself."],
    ["Touch to jump", "Touch a line and the song goes there."],
    ["Translation under each line", "Made on the device with Apple’s Translation framework."],
    ["Ready in advance", "While a song plays, the next one is already being translated."],
    ["Saved", "Lyrics and translations are there at once the next time. Lyrics also offline."],
    ["Three text sizes", "Small, medium and large."],
    ["Biographies too", "Artist biographies can be translated as well."],
  ]],
  ["Home", 190, [
    ["Made of components", "Add, order, hide and rename them. The same kind can be used more than once."],
    ["13 kinds", "Featured, Recently Played, Recently Added, Most Played, Favorite Songs, Your Top Artists, Album of the Day, On This Day, Genre, Decade, Rediscover, Never Played, Your Playlists."],
    ["8 styles", "Carousel, Cover Flow, Grid, Mosaic, Ranked List, Vinyl, Large, Spotlight. Not every style suits every kind."],
    ["Size and number", "Three sizes, and 6, 12 or 24 items."],
    ["Ready at once", "Orfea remembers the last connection, keeps covers on the device and has Home ready before the network answers."],
  ]],
  ["Library", 120, [
    ["Album pages", "In the colours of the cover, split by disc, with genre, year, quality and length."],
    ["Artist pages", "A large photo, best-known songs, latest release, full discography and biography. Singles, EPs and live albums have their own sections where the server tells them apart."],
    ["Expose", "The whole discography on one page, with each album’s songs one below the other."],
    ["List, grid or wall", "In three densities and three sizes."],
    ["Sorting", "By title, artist, album, year, recently added, recently played, most played, or at random."],
    ["Filters", "Favourites, played, never played."],
    ["Quick to cross", "An alphabet down the side, genres and decades."],
    ["Search", "Results as you type, all together or only artists, albums, songs or playlists. Recent searches are kept for each server."],
    ["Playlists", "Create, rename, reorder and delete them, on the server. Add songs, whole albums or other playlists from any menu."],
  ]],
  ["Wallpaper Studio", 285, [
    ["From any song or album", "Create Wallpaper… is in their menu."],
    ["Drawn from the sound", "Spectrum, Ridges, Grooves, Bars and Waves."],
    ["Drawn from the cover", "Aura, Dots and Poster."],
    ["Drawn from the lyrics", "Verse, a line of the song."],
    ["Four palettes", "From the Cover, Night, Paper, Black &amp; White."],
    ["Five formats, in PNG", "iPhone 1320 × 2868, iPad 2064 × 2752, Mac 3840 × 2160, Ultrawide 3440 × 1440, Square 2160 × 2160."],
    ["Roll the dice", "For a new variation, in the styles that have them."],
    ["Lock Screen preview", "Shows where the date and time will fall."],
    ["Save, share, set", "To Photos or shared from iPhone and iPad; saved or set as the wallpaper right away on the Mac."],
    ["Fast", "It listens to a light stream: an album takes seconds, not minutes."],
  ]],
  ["Personalization", 325, [
    ["Six player themes", "Classic, UltraBlur, Vinyl, Club, Night and Editorial, with a live preview.", all],
    ["Or your own mix", "Background: Gradient, UltraBlur, Aurora, Solid, Black. Cover: Rounded, Square, Circle, Vinyl. Seek bar: Bar, Waveform, Line. Visualizer: Off, Spectrum, Wave, Halo. Controls: Classic, Glass, Minimal. Type: Default, Round, Serif, Mono. Title: left or centred.", all],
    ["Eleven accent colours", "Orfea’s own, Red, Orange, Yellow, Green, Mint, Teal, Blue, Indigo, Purple and Graphite."],
    ["Tab bar", "One to four tabs out of seven, filled or outlined icons, with or without names. Its colour can follow the cover that’s playing.", "iPhone"],
    ["Library page", "Tiles, Tabs or Wall.", "iPhone"],
    ["Sidebar", "Sections, order, size and four styles of icon.", "iPad, Mac"],
  ]],
  ["Downloads and offline", 215, [
    ["What you can download", "Albums, playlists or single songs."],
    ["A quality of its own", "Original, 320, 192 or 128 kbps, apart from streaming."],
    ["Always in view", "You see when a download starts, how far it is and whether it failed, and you can stop it."],
    ["Cellular only if you say so", "Downloads use the cellular network only when you allow it."],
    ["Offline", "Without a connection, Orfea shows the downloaded music, with the full player."],
  ]],
  ["iPhone", 28, [
    ["Mini player in the tab bar", "Always at hand, out of the way.", "iPhone"],
    ["Landscape player", "Only the player turns, the rest of the app stays upright. You can switch it off.", "iPhone"],
  ]],
  ["iPad", 28, [
    ["Sidebar", "Search, library, recent items and playlists beside the page.", "iPad"],
    ["Colour from the top", "The cover’s colour washes down over the whole page, sidebar included.", "iPad"],
    ["Floating player", "At the bottom, with lyrics and Up Next in a glass card beside the page.", "iPad"],
    ["Full-screen player", "With lyrics or Up Next next to the cover.", "iPad"],
    ["Side by side", "Artists next to their albums, genres, and a songs table.", "iPad"],
    ["Narrow windows", "The app switches to the iPhone’s tabs.", "iPad"],
  ]],
  ["Mac", 28, [
    ["Your own sidebar", "Pin albums, artists and playlists.", "Mac"],
    ["Floating player", "With lyrics and Up Next beside the page.", "Mac"],
    ["Now Playing", "Fills the whole window.", "Mac"],
    ["MiniPlayer", "The cover in a small window, with lyrics or Up Next below if you want them.", "Mac"],
    ["Menu bar player", "Within reach from any app.", "Mac"],
    ["Dock", "Controls from the icon.", "Mac"],
    ["Songs table", "With columns to sort, year and plays included.", "Mac"],
    ["Keyboard", "Walk through artists and genres. Space plays and pauses, ⌘F searches, ⌘1–9 goes to a section, ⌘→ and ⌘← change song, ⌘L goes to the song playing, ⌥⌘L lyrics, ⌥⌘U Up Next, ⌥⌘E equalizer, ⇧⌘F Now Playing.", "Mac"],
  ]],
  ["Apple Watch", 205, [
    ["Plays by itself", "Streaming over Wi-Fi or cellular, or from downloads, to Bluetooth headphones.", "Watch"],
    ["Or as a remote", "For the iPhone. Change device and the queue and position move with the music.", "Watch"],
    ["Nothing to sign in to", "It follows the server open on the iPhone. For Plex there’s also a code, without the iPhone.", "Watch"],
    ["The whole library", "Home, artists, albums, playlists, downloads, and search by scribble, keyboard or dictation.", "Watch"],
    ["Letters with the Digital Crown", "Turn it quickly and the list jumps from letter to letter.", "Watch"],
    ["Volume with the Digital Crown", "In the player, in the cover’s colours.", "Watch"],
    ["Albums from the iPhone", "Download to Apple Watch sends them over, or download them straight from the Watch.", "Watch"],
    ["Its own quality", "320 kbps at first, Original if you ask.", "Watch"],
    ["Complications", "Rectangular, circular, corner and inline, also in the Smart Stack.", "Watch"],
  ]],
  ["Widgets, Control Center and Siri", 320, [
    ["Now Playing", "With play, pause and skip. Small, medium and large on the Home Screen, three shapes on the Lock Screen.", "iPhone, iPad"],
    ["Album of the Day", "Small, medium and large, and on the Lock Screen.", "iPhone, iPad"],
    ["Recently Played", "Small, medium and large.", "iPhone, iPad"],
    ["Top This Month", "Medium and large.", "iPhone, iPad"],
    ["Shuffle Favorites", "Small, and on the Lock Screen.", "iPhone, iPad"],
    ["Control Center", "Play or Pause, and Shuffle Favorites.", "iPhone, iPad"],
    ["Shortcuts", "Play or pause, next song, previous song, shuffle favourites.", "iPhone, iPad"],
    ["Siri", "Ask for a song, an album or an artist “on Orfea”: it looks on your server and plays it.", "iPhone, iPad"],
    ["Siri, your way", "When a name is both, choose the album, the song or to be asked. For an artist, the best-known songs or all of them shuffled. Studio versions come before live ones, demos and remixes, and the original album before compilations.", "iPhone, iPad"],
  ]],
  ["Privacy and languages", 0, [
    ["Nothing collected", "No account, no analytics, no tracking. The privacy manifest declares zero data collected."],
    ["Two addresses", "Orfea talks only to your server, and to plex.tv to sign in to Plex."],
    ["No passwords saved", "Only tokens or API keys, in the Keychain."],
    ["On the device", "Translations, volume measurement and waveforms."],
    ["Photos", "Orfea asks only to add to Photos, and can’t read them."],
    ["Open source", "Free software under the GNU GPLv3."],
    ["14 languages", "English, Italian, Spanish, French, German, Portuguese (Brazil), Dutch, Polish, Swedish, Turkish, Russian, Japanese, Korean and Simplified Chinese, in the app, the widgets and on the Watch."],
  ]],
];
const slug = (name) => name.toLowerCase().replace(/[^a-z]+/g, "-");
const count = groups.reduce((sum, [, , items]) => sum + items.length, 0);

export default () => page({
  file: "features.html",
  home: "index.html",
  title: "Every feature in Orfea",
  description: "The complete list of what Orfea does on iPhone, iPad, Mac and Apple Watch, with a filter to find what you need.",
  body: `<main id="content" class="all">
<section class="wrap all-top" id="top">
  <h1>Every feature</h1>
  <p class="lead">All ${count} of them, as of version 1.0. Looking for something? Type it.</p>
  <label class="filter">${icon("search")}<span class="hidden">Filter the features</span><input id="filter" type="search" placeholder="Lyrics, FLAC, Watch…" autocomplete="off" enterkeyhint="search"></label>
  <p id="filter-count" role="status"></p>
</section>
<div class="wrap">
${groups.map(([name, hue, items]) => `<section class="group" id="${slug(name)}" data-group="${name}" style="--h:${hue}">
  <h2>${name}</h2>
  <dl>${items.map(([title, text, where]) => `<div data-item><dt>${title}${where ? ` <small>${where}</small>` : ""}</dt><dd>${text}</dd></div>`).join("")}</dl>
</section>`).join("\n")}
</div>
</main>`,
});
