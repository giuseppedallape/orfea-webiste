// Support: the address given to the App Store, and where the footer sends people.
import { page } from "../parts.mjs";
import { site } from "../config.mjs";

const answers = [
  ["Orfea can’t find my server", "Check that the server is on and that it opens in a browser on the same device. At home, Orfea needs permission to use the local network: on iPhone and iPad it’s in Settings, Privacy &amp; Security, Local Network. Away from home, the server has to be reachable from outside."],
  ["The label says Optimized instead of Lossless", "It’s still lossless. Adapt to Audio Output is on, so your server sends the song at the highest rate your headphones or speakers can use. Touch the label to see the Signal Path, or turn it off in Settings to always get the original file."],
  ["The Signal Path doesn’t say bit-perfect", "It takes an output that plays the file’s own rate, with the equalizer and Normalize Volume off. Normalize Volume is on at first: it’s in Settings, under Playback."],
  ["A song is converted by the server", "Orfea plays FLAC, ALAC, WAV, AIFF, MP3, AAC and Opus as they are. Anything else, such as WavPack, WMA or surround files, is converted by the server: to FLAC if it’s lossless, otherwise to MP3."],
  ["I’d like a refund, or to install it again", `Apple handles payments and refunds: ask at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Orfea is bought once: on a new device, download it again with the same Apple Account.`],
];

export default () => page({
  file: "support/",
  up: "../",
  home: "../index.html",
  title: "Support for Orfea",
  description: "Get help with Orfea: how to report a problem or suggest something, and answers to the most common questions.",
  body: `<main id="content" class="all">
<section class="wrap all-top" id="top">
  <h1>Support</h1>
  <p class="lead">Something isn’t right, or something’s missing? Write on GitHub. Every issue is read, and you’ll get an answer.</p>
</section>
<div class="wrap doc">
  <div class="actions"><a class="button" href="${site.github}/issues/new">Report a problem or an idea</a><a class="button quiet" href="${site.github}/issues">See what’s been reported</a></div>
  ${site.email ? `<p>No GitHub account? Write to <a href="mailto:${site.email}">${site.email}</a>.</p>` : ""}

  <h2>What helps to know</h2>
  <ul>
    <li>Your device, its system version and the version of Orfea.</li>
    <li>Which server you use, and its version.</li>
    <li>What you did, what you expected and what happened instead.</li>
    <li>If it’s about the sound, a picture of the Signal Path.</li>
  </ul>
  <p>Issues are public: leave out your server’s address, your user name and anything that looks like a token.</p>

  <h2>Common questions</h2>
  <div class="answers">${answers.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("")}</div>
  <p>There are more on the <a href="../index.html#questions">home page</a>, and what happens to your data is in the <a href="../privacy/">privacy policy</a>.</p>
</div>
</main>`,
});
