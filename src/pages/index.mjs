import { page, shot, icon, cover } from "../parts.mjs";
import { covers } from "../covers.mjs";
import { site } from "../config.mjs";
import { presets } from "../presets.mjs";

const github = (label = "Source code on GitHub") => `<a class="button" href="${site.github}">${icon("github")}${label}</a>`;
const facts = (items) => `<dl class="facts">${items.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join("")}</dl>`;
const choices = (name, items, chosen) => items.map(([value, label, extra = ""]) =>
  `<label class="chip"><input type="radio" name="${name}" value="${value}"${value === chosen ? " checked" : ""}${extra}><span>${label}</span></label>`).join("");
const toggle = (name, label, note, on) => `<label class="toggle"><span><b>${label}</b><small>${note}</small></span><input type="checkbox" name="${name}" value="1"${on ? " checked" : ""}><i aria-hidden="true"></i></label>`;

// MARK: First screen

const hero = `
<section class="hero" id="top">
  <div class="turntable" aria-hidden="true"><canvas class="record"></canvas></div>
  <div class="wrap hero-grid">
    <div class="hero-words">
      <h1>A native music player for <span>Plex, Jellyfin &amp;&nbsp;Navidrome</span></h1>
      <p class="lead">You spent years ripping, tagging and sorting your music. Orfea plays it from your own server, in full quality, on iPhone, iPad, Mac and Apple Watch.</p>
      <div class="actions">${github()}<a class="button quiet" href="features.html">See every feature</a></div>
      <p class="status">${site.status}</p>
    </div>
    <div class="hero-phones">
      ${shot("01", { sizes: "(min-width: 1000px) 270px, 46vw", eager: true })}
      ${shot("02", { sizes: "(min-width: 1000px) 300px, 52vw", eager: true })}
    </div>
  </div>
</section>`;

// MARK: At a glance

const glance = `
<section class="wrap glance" aria-labelledby="glance-title">
  <div class="intro">
    <h2 id="glance-title">Built for people who kept their music</h2>
    <p class="lead">The short version. Everything here has its own section further down.</p>
  </div>
  <div class="bento">
    <article class="tile t-optimized" style="--h:18">
      <h3>The right file for where you listen</h3>
      <p>Bluetooth headphones can’t use a 192&nbsp;kHz file. Orfea can ask your server for the same song at 48&nbsp;kHz: still lossless, with about 70% less data.</p>
      <div class="compare" aria-hidden="true">
        <span style="--share:1"><i></i>Original, 192 kHz</span>
        <span style="--share:.3" class="is-chosen"><i></i>Optimized, 48 kHz</span>
      </div>
    </article>
    <article class="tile t-hires" style="--h:75">
      <p class="figure">192<small>kHz</small></p>
      <h3>24-bit FLAC, as it is</h3>
      <p>Gapless, through Orfea’s own audio engine.</p>
    </article>
    <article class="tile t-servers" style="--h:150">
      <h3>Three servers, one app</h3>
      <ul><li>Plex</li><li>Jellyfin</li><li>Navidrome</li><li>Others that speak Subsonic</li></ul>
      <p>Switch between them without signing in again.</p>
    </article>
    <article class="tile t-lyrics" style="--h:265">
      <h3>Lyrics, translated line by line</h3>
      <div class="lyrics" data-lyrics aria-hidden="true">
        <p>The last boat has gone<small>L’ultima barca è partita</small></p>
        <p>and I’m still on the pier<small>e io sono ancora sul molo</small></p>
        <p>counting the lights<small>a contare le luci</small></p>
        <p>until one of them is yours<small>finché una non è la tua</small></p>
      </div>
      <p>On your device, with Apple’s Translation framework.</p>
    </article>
    <article class="tile t-home" style="--h:48">
      <div class="flow" aria-hidden="true">${["peak", "field", "peel", "ferry", "rings"].map((id) => cover(id, 160)).join("")}</div>
      <h3>A Home you put together</h3>
      <p>13 kinds of component in 8 styles, each one where you want it.</p>
    </article>
    <article class="tile t-watch" style="--h:205">
      <svg viewBox="0 0 190 200" aria-hidden="true">
        <path d="M46 34l8-34h78l8 34zM46 166l8 34h78l8-34z" fill="#0b2a31"/>
        <rect x="160" y="64" width="13" height="30" rx="5" fill="#7fb6bf"/><rect x="161" y="112" width="6" height="30" rx="3" fill="#4d8792"/>
        <rect x="24" y="22" width="140" height="156" rx="42" fill="#05090a" stroke="#6aa5af" stroke-width="2.500"/>
        <rect x="34" y="32" width="120" height="136" rx="33" fill="#0d5560"/>
        <g fill="none" stroke-width="7" stroke-linecap="round"><path d="M94 52a40 40 0 1 1-.1 0" stroke="#0a3b44"/><path d="M94 52a40 40 0 1 1-37 55" stroke="#e9c46a"/></g>
        <path d="M84 76v32M104 76v32" stroke="#f3ead3" stroke-width="10" stroke-linecap="round"/>
        <path d="M66 150h56" stroke="#8fd0da" stroke-width="5" stroke-linecap="round"/>
      </svg>
      <h3>A Watch that plays alone</h3>
      <p>Streaming or from downloads, straight to your headphones, with the iPhone at home. Or as a remote for it.</p>
    </article>
    <article class="tile t-studio" style="--h:290">
      <div class="strip" aria-hidden="true">
        <canvas data-art="ridges" data-cover="dots"></canvas><canvas data-art="grooves" data-cover="ferry"></canvas><canvas data-art="waves" data-cover="rings"></canvas><canvas data-art="bars" data-cover="tape"></canvas>
      </div>
      <h3>Wallpapers drawn from the sound</h3>
      <p>Choose a song or an album. Orfea listens to it and draws it.</p>
    </article>
    <article class="tile t-private" style="--h:0">
      <h3>No account, no analytics, no tracking</h3>
      <p>Orfea talks to your server, and to plex.tv to sign in to Plex. Its code is open for anyone to check.</p>
    </article>
  </div>
</section>`;

// MARK: Why. Giuseppe's own words: change them only if they do.

const why = `
<section class="sheet" id="why" style="--h:18" aria-labelledby="why-title">
  <div class="wrap why">
    <h2 id="why-title">Why Orfea exists</h2>
    <div class="story">
      <p>Open-source music clients on Apple platforms often feel like an afterthought. If you self-host your library on Plex, Jellyfin, or Navidrome, you usually have to pick between rough interfaces, unstable playback, or closed-source apps locked behind subscriptions.</p>
      <p class="heart">Orfea started from a simple frustration: wanting a native Apple player built with the same care for design, speed, and stability that you expect from Apple’s own apps, without giving up control over your music.</p>
      <p>That means taking the audio side seriously. Bit-perfect playback when your hardware allows it, and a transparent signal path that tells you clearly when something in the chain is resampling or limiting your output. True gapless playback for albums meant to flow from track to track. Optional volume normalization that respects album dynamics instead of flattening a record.</p>
      <p>You will also actually be heard. Every GitHub issue and App Store review is read and evaluated carefully. When something makes sense to fix or improve, it gets addressed, and when a request doesn’t fit the direction of the app, you will always get a clear explanation of why.</p>
      <p>One more thing, in the spirit of honesty: Orfea was built side by side by me and Claude. Not blindly vibe-coded and shipped as-is, though. Every feature, architectural choice, and edge case has been reviewed, tested, and refined obsessively, and the whole codebase is <a href="${site.github}">open on GitHub</a> so you can judge the quality for yourself.</p>
      <p>Orfea is a one-time purchase on the App Store, with no subscriptions and no in-app purchases. The price helps cover the Apple Developer Program fee and the time spent maintaining it properly. At the same time, the full source code is open on GitHub: if you prefer not to pay, or simply want to inspect it, you can always <a href="${site.github}#getting-started">build it yourself from source</a>.</p>
    </div>
  </div>
</section>`;

// MARK: Coloured by the covers

const colours = `
<section class="sheet colours" style="--h:35" aria-labelledby="colours-title">
  <div class="wrap intro">
    <h2 id="colours-title">Every page takes its colour from the cover</h2>
    <p class="lead">Touch a sleeve and it opens into its album. Artist pages have a large photo, the best-known songs, the latest release, the whole discography and a biography. With Expose you read all of it, each album’s songs one after the other.</p>
  </div>
  <div class="rail" tabindex="0" role="group" aria-label="Screens from the iPhone app">
    ${shot("03", { sizes: "270px", caption: "An album" })}
    ${shot("04", { sizes: "270px", caption: "An artist" })}
    ${shot("05", { sizes: "270px", caption: "The library as a wall" })}
    ${shot("10", { sizes: "270px", caption: "A Home of your own" })}
    ${shot("09", { sizes: "270px", caption: "Lyrics with translation" })}
  </div>
</section>`;

// MARK: Sound

const sound = `
<section class="sheet" id="sound" style="--h:70" aria-labelledby="sound-title">
  <div class="wrap">
    <div class="intro">
      <h2 id="sound-title">See what happens to your music on the way</h2>
      <p class="lead">Tap the quality label in the player to open the Signal Path: the file, how it reaches you, what is done to it, and the rate it really plays at. Then a verdict in plain words. Try it here.</p>
    </div>
    <div class="signal" data-signal>
      <form>
        <fieldset><legend>The file</legend>${choices("file", [["hires", "Hi-res, 24 bit · 192 kHz"], ["cd", "CD rip, 16 bit · 44.1 kHz"]], "hires")}</fieldset>
        <fieldset><legend>You listen on</legend>${choices("output", [["bluetooth", "Bluetooth headphones"], ["usb", "USB audio device"], ["speaker", "iPhone speakers"]], "bluetooth")}</fieldset>
        <fieldset class="toggles"><legend>In Settings</legend>
          ${toggle("adapt", "Adapt to Audio Output", "Lossless, at the rate the output can use. Off until you turn it on.", true)}
          ${toggle("normalize", "Normalize Volume", "Every song at the same level. On from the start.", false)}
          ${toggle("equalizer", "Equalizer", "Off, it doesn’t touch a single sample.", false)}
        </fieldset>
      </form>
      <div class="path" aria-live="polite">
        <div class="verdict"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg><div><b></b><p></p></div></div>
        <ol></ol>
        <div class="data"><i aria-hidden="true"></i><span></span></div>
      </div>
      ${shot("06", { sizes: "270px" })}
    </div>
    <p class="note">The 70% is an estimate, and changes from song to song. Bluetooth always compresses the sound again: that’s why Orfea says “Lossless up to Bluetooth”, and no more than that.</p>
    <h3 class="sub">An audio engine of its own</h3>
    ${facts([
      ["FLAC up to 24-bit / 192 kHz", "As it is, through a FLAC reader written for Orfea. ALAC, WAV, AIFF, MP3, AAC and Opus play untouched too. What it can’t read, like WavPack or surround files, your server converts: to FLAC if it’s lossless, to MP3 if it isn’t."],
      ["Gapless and crossfade", "The next song is ready before this one ends, so live albums and mixes run on without a break. Or crossfade from 2 to 12 seconds, never between two songs of the same album."],
      ["One volume for everything", "Orfea uses your server’s loudness data. Where there’s none, it measures the songs itself, with the ITU-R BS.1770 standard. An album played in order gets one correction for all its songs, so it keeps its balance."],
      ["The exact second", "Jump to any point with precision, in a stream and in a downloaded file alike. If the connection drops, Orfea picks up where it was. Open it again tomorrow and the queue is still there."],
      ["Quality for each network", "Original, 320, 192 or 128 kbps, set apart for Wi-Fi and cellular. It starts at Original on Wi-Fi and 320 kbps on cellular."],
      ["A cable is a cable", "Over a wire or USB, Orfea finds out how far the device goes and adapts to it. On the Mac it follows the output you’ve set."],
    ])}
  </div>
</section>`;

// MARK: Equalizer

const devices = [["airpods", "AirPods Pro", "night"], ["living", "Living room", "flat"], ["car", "Car", "car"], ["wired", "Wired headphones", "rock"]];
const bands = ["32", "64", "125", "250", "500", "1K", "2K", "4K", "8K", "16K"];
const equalizer = `
<section class="sheet" id="equalizer" style="--h:15" aria-labelledby="equalizer-title">
  <div class="wrap">
    <div class="intro">
      <h2 id="equalizer-title">An equalizer that knows your headphones</h2>
      <p class="lead">Ten bands to drag over the live spectrum of the music. Orfea remembers everything you listen on, and gives each device back its own sound the moment you switch to it.</p>
    </div>
    <div class="eq" data-equalizer>
      <fieldset><legend>Change device: each has its own sound</legend><div class="scroller">${choices("device", devices.map(([value, name, preset]) => [value, name, ` data-preset="${preset}"`]), "airpods")}</div></fieldset>
      <div class="eq-stage">
        <canvas aria-hidden="true"></canvas>
        ${bands.map((band) => `<span class="handle" role="slider" tabindex="0" aria-orientation="vertical" aria-valuemin="-12" aria-valuemax="12" aria-valuenow="0" aria-label="${band} hertz"></span>`).join("")}
        <div class="eq-bands" aria-hidden="true">${bands.map((band) => `<span>${band}</span>`).join("")}</div>
      </div>
      <p class="eq-level" data-level aria-live="polite"></p>
      <fieldset data-presets><legend>Twenty profiles to start from</legend><div class="scroller">${choices("preset", presets.map(([value, name]) => [value, name]), "night")}</div></fieldset>
      <script type="application/json">${JSON.stringify(Object.fromEntries(presets.map(([value, , gains]) => [value, gains])))}</script>
    </div>
    <div class="split">
      <div class="pair">
        ${shot("07", { sizes: "(min-width: 700px) 250px, 42vw" })}
        ${shot("08", { sizes: "(min-width: 700px) 250px, 42vw" })}
      </div>
      ${facts([
        ["The curve you hear", "The line drawn is the engine’s real response. Boost a band and the level goes down by just what it takes, so nothing distorts."],
        ["Profiles of your own", "Touch up any profile, put it back as it was, or save it under a name you choose."],
        ["A name and a symbol for each device", "Headphones, speakers, screens, the car. Orfea recognises AirPods, HomePod, Beats and others by name, and has dozens of symbols to choose from."],
        ["You decide how it switches", "Silently, with a brief notice, asking first, or with one sound for everything."],
        ["Always one tap away", "It opens from the player. If you never use it, hide it from Settings."],
        ["One pair, counted once", "The same headphones over Bluetooth and on the cable can be combined into a single device."],
      ])}
    </div>
  </div>
</section>`;

// MARK: Player

const looks = [["Background", "Gradient, UltraBlur, Aurora, Solid, Black"], ["Cover", "Rounded, Square, Circle, or a Vinyl that really turns"], ["Seek bar", "Bar, Waveform, Line"], ["Visualizer", "Spectrum, Wave, Halo, or none"], ["Controls", "Classic, Glass, Minimal"], ["Type", "Default, Round, Serif, Mono"], ["Title", "On the left or centred"]];
const player = `
<section class="sheet" id="player" style="--h:345" aria-labelledby="player-title">
  <div class="wrap intro">
    <h2 id="player-title">Six players, or the one you make</h2>
    <p class="lead">Each theme is one tap away, on iPhone, iPad and Mac. The accent colour is yours too, from eleven.</p>
  </div>
  <div class="rail" tabindex="0" role="group" aria-label="The six player themes">
    ${["11", "12", "13", "14", "15", "16"].map((id, i) => shot(id, { sizes: "270px", caption: ["Classic", "UltraBlur", "Vinyl", "Club", "Night", "Editorial"][i] })).join("")}
  </div>
  <div class="wrap">
    <h3 class="sub">Or mix the parts</h3>
    <dl class="mix">${looks.map(([part, options]) => `<div><dt>${part}</dt><dd>${options}</dd></div>`).join("")}</dl>
    <h3 class="sub">What’s in every player</h3>
    ${facts([
      ["Lyrics that follow the song", "The line being sung is lit, the others wait. Touch a line to jump there. The translation sits under each one, made on your device, and the next song’s is ready before it starts. Lyrics and translations are saved, and the lyrics work offline too."],
      ["The shape of the song", "The seek bar can be a waveform drawn from the song’s real loudness, on every server."],
      ["Light that moves with the music", "Spectrum, Wave, and Halo, which makes the cover glow with the bass."],
      ["Up Next, in your hands", "Drag to reorder, remove, clear, shuffle, repeat. “Play Next” and “Add to Queue” are in every menu. Turn shuffle off and the original order comes back."],
      ["Where you expect it", "Lock Screen, Dynamic Island, Control Center, AirPlay and the buttons on your headphones."],
      ["A closer look", "Touch the title to open the album, or the artist to open their page."],
    ])}
  </div>
</section>`;

// MARK: Home and library

const styleArt = {
  Carousel: ["peel", "rings", "dots"], "Cover Flow": ["field", "ferry", "block"], Grid: ["peak", "tape", "rings", "peel"], Mosaic: ["ferry", "dots", "block"],
  "Ranked List": ["tape", "peak", "field"], Vinyl: ["block"], Large: ["rings"], Spotlight: ["dots"],
};
const kinds = [["Featured", "What you were listening to, what’s new, what to rediscover"], ["Recently Played", "The latest albums you listened to"], ["Recently Added", "What just arrived on your server"], ["Most Played", "Albums, artists or songs, by week, month, year or ever"], ["Favorite Songs", "The ones with a star"], ["Your Top Artists", "Who you listen to most"], ["Album of the Day", "A different album every day"], ["On This Day", "What you played on this date in past years"], ["Genre", "One you choose, or a new one each day"], ["Decade", "One you choose, or a new one each day"], ["Rediscover", "Albums you played once and then forgot"], ["Never Played", "Albums still waiting for their first time"], ["Your Playlists", "All of them, close at hand"]];
const home = `
<section class="sheet" id="home" style="--h:190" aria-labelledby="home-title">
  <div class="wrap">
    <div class="intro">
      <h2 id="home-title">A Home that remembers what you own</h2>
      <p class="lead">Most of a large library is music you forgot you had. Build your Home from 13 kinds of component; use the same one twice, rename it, move it, hide it. Then choose how each one looks.</p>
    </div>
    <ul class="styles">${Object.entries(styleArt).map(([name, ids]) => `<li><span class="look ${name.toLowerCase().replace(" ", "-")}" aria-hidden="true">${ids.map((id) => name === "Ranked List" ? `<span>${cover(id, 60)}<i></i></span>` : cover(id, 120)).join("")}</span>${name}</li>`).join("")}</ul>
    <dl class="kinds">${kinds.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join("")}</dl>
    <h3 class="sub">A library in the order you like</h3>
    ${facts([
      ["List, grid or wall of covers", "In three densities and three sizes, with the alphabet down the side. Albums are split by disc, with genre, year, quality and length."],
      ["Sort it, filter it", "By title, artist, album, year, recently added, recently played, most played, or at random. Then only favourites, only played, or only never played."],
      ["Search as you type", "Everything at once, or just artists, albums, songs or playlists. Recent searches are kept for each server."],
      ["Playlists that live on your server", "Create, rename, reorder and delete them here, and add songs, whole albums or other playlists from any menu. You’ll find them in your other apps too."],
      ["Music for when there’s no signal", "Download albums, playlists or single songs, at a quality of their own. Without a connection, Orfea shows what’s on the device, with the full player."],
      ["Open at once", "Covers are kept on the device and Home is ready before the network answers."],
    ])}
  </div>
</section>`;

// MARK: Studio

const studio = `
<section class="sheet" id="studio" style="--h:262" aria-labelledby="studio-title">
  <div class="wrap">
    <div class="intro">
      <h2 id="studio-title">Turn a song into a wallpaper</h2>
      <p class="lead">Choose Create Wallpaper… on any song or album. Orfea listens to it and draws what it hears, in seconds. This is the app’s own drawing code, redone for your browser. Make one and keep it.</p>
    </div>
    <div class="studio" data-studio>
      <div class="studio-stage"><div class="studio-frame" data-format="iphone"><canvas role="img" aria-label="A wallpaper drawn from the chosen song"></canvas><p class="clock" aria-hidden="true"><small>Sunday, December 27</small>9:41</p></div></div>
      <form>
        <fieldset class="songs"><legend>Song</legend>${covers.slice(0, 6).map((c, i) => `<label><input type="radio" name="song" value="${c.id}"${i === 0 ? " checked" : ""}><img src="img/cover-${c.id}.svg" width="60" height="60" alt="${c.title}"></label>`).join("")}</fieldset>
        <fieldset><legend>Style</legend>${choices("style", [["grooves", "Grooves"], ["ridges", "Ridges"], ["spectrum", "Spectrum"], ["bars", "Bars"], ["waves", "Waves"], ["aura", "Aura"], ["dots", "Dots"]], "grooves")}</fieldset>
        <fieldset><legend>Colors</legend>${choices("palette", [["cover", "From the Cover"], ["night", "Night"], ["paper", "Paper"], ["mono", "Black &amp; White"]], "cover")}</fieldset>
        <fieldset><legend>Format</legend>${choices("format", [["iphone", "iPhone"], ["ipad", "iPad"], ["mac", "Mac"], ["ultrawide", "Ultrawide"], ["square", "Square"]], "iphone")}</fieldset>
        <div class="actions"><button type="button" class="button" data-save>${icon("save")}Save it</button><button type="button" class="button quiet" data-dice>${icon("dice")}Another version</button></div>
        <p class="note"><span data-size></span>. The songs and sleeves here are made up; in the app they’re yours.</p>
      </form>
    </div>
    <div class="split narrow">
      ${shot("17", { sizes: "270px" })}
      ${facts([
        ["Nine styles", "The seven above, plus Poster, with the cover and the song’s shape, and Verse, a line of the lyrics as large as it fits."],
        ["Made for your screens", "Five formats in PNG, from iPhone to ultrawide. The preview shows where the date and time will fall on the Lock Screen."],
        ["Straight to the desktop", "On iPhone and iPad you save it to Photos or share it. The Mac can also set it as the wallpaper right away."],
        ["Light on your data", "To listen it uses a small, fast stream, so even a whole album takes seconds."],
      ])}
    </div>
  </div>
</section>`;

// MARK: Devices

const keys = [["Space", "Play or pause"], ["⌘ F", "Search"], ["⌘ 1 – 9", "Go to a section"], ["⌘ →  ⌘ ←", "Next, previous"], ["⌘ L", "The song playing"], ["⌥ ⌘ L", "Lyrics"], ["⌥ ⌘ U", "Up Next"], ["⌥ ⌘ E", "Equalizer"], ["⇧ ⌘ F", "Now Playing"]];
const widgets = [["Now Playing", "with play, pause and skip"], ["Album of the Day", "tap it to open the album"], ["Recently Played", "your latest albums"], ["Top This Month", "what you play most"], ["Shuffle Favorites", "one tap and it starts"]];
const everywhere = `
<section class="sheet" id="devices" style="--h:28" aria-labelledby="devices-title">
  <div class="wrap">
    <div class="intro">
      <h2 id="devices-title">A real app on every screen</h2>
      <p class="lead">Written in Swift 6 and SwiftUI, with Liquid Glass throughout. The same library on each device, in an app made for that device.</p>
    </div>

    <article class="screen-block">
      ${shot("21", { sizes: "(min-width: 1240px) 1160px, 94vw" })}
      <div class="columns">
        <div><h3>Mac</h3><p>A window with a sidebar where you pin albums, artists and playlists, and a floating player with lyrics and Up Next beside the page. A songs table with columns to sort. Artists and genres to walk through with the keyboard.</p></div>
        <div><p>Shrink it to the MiniPlayer, reach it from the menu bar in any app, or let Now Playing fill the window. The Dock icon has the controls too.</p></div>
      </div>
      <div class="mac-extra">
        ${shot("22", { sizes: "(min-width: 900px) 640px, 94vw", caption: "Now Playing fills the window" })}
        ${shot("23", { sizes: "(min-width: 900px) 280px, 60vw", caption: "The MiniPlayer" })}
        <dl class="keys">${keys.map(([key, what]) => `<div><dt><kbd>${key}</kbd></dt><dd>${what}</dd></div>`).join("")}</dl>
      </div>
    </article>

    <article class="screen-block">
      <div class="two">${shot("24", { sizes: "(min-width: 900px) 560px, 94vw" })}${shot("25", { sizes: "(min-width: 900px) 560px, 94vw" })}</div>
      <div class="columns">
        <div><h3>iPad</h3><p>The sidebar stays beside the page, and the cover’s colour washes down across both. The player floats at the bottom, with lyrics and Up Next in a glass card.</p></div>
        <div><p>Full screen, the lyrics sit next to the cover. Artists open beside their albums, and songs have a table of their own. When the window gets narrow, you get the iPhone’s tabs.</p></div>
      </div>
    </article>

    <article class="screen-block">
      ${shot("18", { sizes: "(min-width: 900px) 860px, 94vw", className: "centre" })}
      <div class="columns">
        <div><h3>iPhone</h3><p>Turn it on its side and only the player turns; the rest of the app stays upright. You can switch that off.</p></div>
        <div><p>Choose one to four tabs out of seven, with filled or outlined icons, with or without names. The Library page comes as Tiles, Tabs or a Wall.</p></div>
      </div>
    </article>

    <article class="screen-block watch-block">
      <div class="watches">${shot("27", { sizes: "200px" })}${shot("26", { sizes: "200px" })}${shot("28", { sizes: "200px" })}</div>
      <div class="columns">
        <div><h3>Apple Watch</h3><p>It plays by itself, over Wi-Fi, cellular or from downloads, to your Bluetooth headphones. Or it’s the remote for your iPhone. Move the music from one to the other and the queue comes along, at the same second.</p></div>
        <div><p>There’s nothing to sign in to: it follows the server open on the iPhone. Turn the Digital Crown quickly and long lists jump from letter to letter. Complications come in four shapes, for the watch face and the Smart Stack.</p></div>
      </div>
    </article>
  </div>
</section>

<section class="sheet" id="widgets" style="--h:320" aria-labelledby="widgets-title">
  <div class="wrap split flip">
    <div class="pair">
      ${shot("19", { sizes: "(min-width: 700px) 250px, 42vw" })}
      ${shot("20", { sizes: "(min-width: 700px) 250px, 42vw" })}
    </div>
    <div>
      <h2 id="widgets-title">Music without opening the app</h2>
      <blockquote>Hey Siri, play “Off the Wall” by Michael Jackson on Orfea.</blockquote>
      <p>Siri looks on your server and plays it. If a name is both an album and a song, you choose which wins, or have it ask. Studio versions come before live ones, demos and remixes; the original album comes before a compilation.</p>
      <dl class="kinds one">${widgets.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join("")}</dl>
      <p>Widgets for the Home Screen and the Lock Screen of iPhone and iPad, two controls for Control Center, and actions for Shortcuts.</p>
    </div>
  </div>
</section>`;

// MARK: Servers

const yes = (text = "Yes") => `${icon("tick")}<span>${text}</span>`;
const no = (text) => `<span class="no">${text}</span>`;
const rows = [
  ["Sign-in", "On plex.tv: the password never goes through the app", "Quick Connect, or user name and password", "User name and password, API key (Navidrome 0.65), or single sign-on with passkeys (0.66 with the OIDC plugin)"],
  ["Original files, lossless included", yes(), yes(), yes()],
  ["Adapt to Audio Output", yes(), yes(), yes("With OpenSubsonic’s transcoding extension (Navidrome 0.64 or later)")],
  ["Lower qualities", yes(), yes(), yes()],
  ["Downloads", yes(), yes(), yes()],
  ["Playlists, made and edited", yes(), yes(), yes()],
  ["Favourites", yes(), yes(), yes()],
  ["Synced lyrics", yes(), yes(), yes()],
  ["Even volume", yes(), yes(), yes()],
  ["Waveform seek bar", yes("From Plex’s analysis"), yes("Worked out on the device"), yes("Worked out on the device")],
  ["Artist biographies", yes(), yes("If the server has them"), yes("If the server has them")],
  ["Singles, EPs and live albums apart", yes(), no("No"), yes("If the server tells them apart")],
  ["Listening history", yes("From the server"), yes("Kept on the device"), yes("Kept on the device")],
  ["Plays reported to the server", yes(), yes(), yes("As scrobbles")],
  ["Apple Watch", yes(), yes(), yes()],
];
const servers = `
<section class="sheet" id="servers" style="--h:155" aria-labelledby="servers-title">
  <div class="wrap">
    <div class="intro">
      <h2 id="servers-title">Works with the server you already run</h2>
      <p class="lead">Orfea remembers each server you sign in to, and Change Server moves between them. Downloads, queue, recent searches and widgets stay apart for each one. On Plex it finds your server by itself and picks the best way in: home network first, then remote, the relay last.</p>
    </div>
    <div class="servers">
      <fieldset class="segments"><legend class="hidden">Server to show</legend>${choices("server", [["plex", "Plex"], ["jellyfin", "Jellyfin"], ["navidrome", "Navidrome"]], "plex")}</fieldset>
      <table>
        <thead><tr><th scope="col">What works</th><th scope="col">Plex</th><th scope="col">Jellyfin</th><th scope="col">Navidrome and Subsonic</th></tr></thead>
        <tbody>${rows.map(([name, ...cells]) => `<tr><th scope="row">${name}</th>${cells.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
  </div>
</section>`;

// MARK: Privacy, languages, questions

const languages = [["en", "English"], ["it", "Italiano"], ["es", "Español"], ["fr", "Français"], ["de", "Deutsch"], ["pt-BR", "Português (Brasil)"], ["nl", "Nederlands"], ["pl", "Polski"], ["sv", "Svenska"], ["tr", "Türkçe"], ["ru", "Русский"], ["ja", "日本語"], ["ko", "한국어"], ["zh-Hans", "简体中文"]];
const privacy = `
<section class="sheet" id="privacy" style="--h:0" aria-labelledby="privacy-title">
  <div class="wrap">
    <div class="intro">
      <h2 id="privacy-title">Your server, your music, your business</h2>
      <p class="lead">There’s no Orfea account, no analytics and no tracking. You don’t have to take our word for it: the code is all there, under the GPLv3.</p>
    </div>
    ${facts([
      ["Who it talks to", "Your server. And plex.tv, to sign in to Plex and find your server."],
      ["Passwords are never saved", "Only tokens or API keys, in the Keychain."],
      ["The work happens on your device", "Translations, loudness and waveforms are all worked out there."],
      ["Photos stay closed", "To save a wallpaper, Orfea only asks to add to Photos. It can’t look at the rest."],
      ["Open source", "Read it, build it, change it, share it. If you hand on a version of your own, its source has to come with it."],
      ["Fourteen languages", `In the app, the widgets and on the Watch. <span class="languages">${languages.map(([code, name]) => `<span lang="${code}">${name}</span>`).join(", ")}</span>`],
    ])}
    <div class="actions">${github("Read the code")}<a class="button quiet" href="privacy/">Privacy policy</a></div>
  </div>
</section>`;

const questions = [
  ["When can I get it?", `Orfea isn’t on the App Store or TestFlight yet. It’s on its way: to know when it’s out, follow the project on <a href="${site.github}">GitHub</a>.`],
  ["What does it cost?", `One purchase on the App Store, with no subscriptions and no in-app purchases. The source is open too, so you can <a href="${site.github}#getting-started">build it yourself</a> without paying.`],
  ["Does it come with music?", "No. Orfea plays the music that’s already on your own Plex, Jellyfin, Navidrome or Subsonic server. It contains none and sells none."],
  ["Which devices and systems do I need?", "An iPhone or iPad with version 26 of its system or later, a Mac with macOS 26 or later, an Apple Watch with watchOS 26 or later."],
  ["Is it lossless over Bluetooth?", "Nothing is lossless over Bluetooth: it compresses the sound again on its way. Orfea keeps the music lossless up to there, and tells you so. For the rest of the way, use a cable."],
  ["Is it always bit-perfect?", "No, and the Signal Path says when it is. It takes an output that plays the file’s own rate, with the equalizer and Normalize Volume off. Normalize Volume is on at first."],
  ["Can I use several servers?", "Yes, one at a time. Orfea remembers them all and you switch without signing in again. It doesn’t merge them into one library."],
  ["Does it work with CarPlay?", "There’s no CarPlay app yet. In the car, Orfea plays over Bluetooth or a cable like any other music app."],
  ["Is there a version for Android, Windows, the web or Apple TV?", "No. Orfea is made for iPhone, iPad, Mac and Apple Watch."],
  ["Does it have radio, automatic mixes or Last.fm?", "No. Orfea does report your plays to your server, and Navidrome can pass them on to Last.fm by itself."],
  ["Can I build it myself?", `Yes, with Xcode 26 or later. The steps are in the <a href="${site.github}#getting-started">README</a>.`],
];
const faq = `
<section class="sheet" id="questions" style="--h:18" aria-labelledby="questions-title">
  <div class="wrap faq">
    <h2 id="questions-title">Good questions</h2>
    <div>${questions.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("")}</div>
  </div>
</section>
<section class="wrap last">
  <h2>Your music has been waiting</h2>
  <p class="status">${site.status}</p>
  <div class="actions">${github()}<a class="button quiet" href="features.html">See every feature</a></div>
</section>`;

export default () => page({
  file: "index.html",
  title: "Orfea, a music player for Plex, Jellyfin and Navidrome",
  description: "Play your own music from your own server on iPhone, iPad, Mac and Apple Watch. Lossless up to 192 kHz, synced lyrics with translation, an equalizer for each device. Open source.",
  body: `<main id="content">${hero}${glance}${why}${colours}${sound}${equalizer}${player}${home}${studio}${everywhere}${servers}${privacy}${faq}</main>`,
});
