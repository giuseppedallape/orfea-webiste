// The privacy policy. It says what the app's code does: if that changes, this does too,
// with its date.
import { page } from "../parts.mjs";
import { site } from "../config.mjs";

const list = (items) => `<dl>${items.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join("")}</dl>`;

export default () => page({
  file: "privacy/",
  up: "../",
  home: "../index.html",
  title: "Privacy policy for Orfea",
  description: "Orfea collects nothing about you: no account, no analytics, no tracking. What the app connects to, what stays on your device and how to delete it.",
  body: `<main id="content" class="all">
<section class="wrap all-top" id="top">
  <h1>Privacy policy</h1>
  <p class="lead">Orfea collects nothing about you. There’s no Orfea account, no analytics, no tracking and no advertising, and the app never sends anything to its developer.</p>
</section>
<div class="wrap doc">
  <p class="dated">Last changed on 27 December 2026. It covers Orfea for iPhone, iPad, Mac and Apple Watch, made by Giuseppe Dallapé, and this website.</p>

  <h2>What the app connects to</h2>
  ${list([
    ["Your music server", "The Plex, Jellyfin, Navidrome or other Subsonic server you choose. Orfea signs in to it, plays your music from it and tells it what you play and which songs are your favourites. As with any app, the server can see your device’s address and which device and app it is. What happens to that is up to whoever runs the server."],
    ["plex.tv, only if you use Plex", `Orfea signs in through plex.tv and asks it where your servers are. Plex receives an identifier made for this installation, the version of the app and of the system, and your device’s model and name. When your server can’t be reached directly, your music may pass through Plex’s relay. <a href="https://www.plex.tv/about/privacy-legal/">Plex’s own privacy policy</a> applies there.`],
    ["Apple, for its own services", "If you let Orfea use Siri, it gives Siri the names of your artists and playlists, so that they’re understood. Translations are made on your device, with languages downloaded from Apple. Purchases go through the App Store: your name and payment details never reach the developer. If your device is set to share analytics with app developers, Apple may pass on crash reports that don’t say who you are."],
  ])}

  <h2>What stays on your device</h2>
  ${list([
    ["Sign-ins", "Passwords are never saved. Orfea keeps only a token or an API key, in the Keychain. The Apple Watch gets its own from the iPhone."],
    ["Music and settings", "Downloads, covers, lyrics, translations, the queue, recent searches, your equalizers and your preferences are kept on the device, so that Orfea is quick and works offline."],
    ["What Orfea works out", "Loudness and waveforms are measured on the device and stay there."],
    ["Photos", "To save a wallpaper, Orfea asks only to add to Photos. It can’t see the pictures you have."],
  ])}

  <h2>How to delete it</h2>
  <p>Sign out in Orfea’s settings to remove its tokens, then delete the app to remove everything else, downloads included. Sign out first: the system can keep Keychain items after an app is gone. You can also take away Orfea’s access from your server, or from the list of devices in your Plex account.</p>
  <p>Play counts and favourites live on your server, and that’s where they can be deleted.</p>

  <h2>Children</h2>
  <p>Orfea collects no data from anyone, children included.</p>

  <h2>This website</h2>
  <p>It uses no cookies and no statistics, and loads nothing from other sites. Like any website, the server it runs on receives your IP address in order to answer, and may keep it for a while in its technical logs.</p>

  <h2>Changes and questions</h2>
  <p>If this policy changes, the new version will be here with its date. For questions, write to <a href="mailto:${site.email}">${site.email}</a>: your address and what you write are used only to answer you. You can also <a href="${site.github}/issues">open an issue on GitHub</a>, keeping in mind that issues are public. And there’s no need to take any of this on trust: <a href="${site.github}">the source code</a> is there to check.</p>
</div>
</main>`,
});
