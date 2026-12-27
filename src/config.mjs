// The few things that will change when Orfea comes out: all in one place.
export const site = {
  // The site's address, once there's a domain (e.g. "https://orfea.app"). While it's
  // empty, the tags that need a full address (canonical, share image) are left out.
  // SITE_URL sets it from outside, as the container does.
  url: (process.env.SITE_URL ?? "").replace(/\/+$/, ""),
  github: "https://github.com/giuseppedallape/orfea",
  // An address people can write to. While it's empty, the pages only point to GitHub.
  email: "",
  // The line under the main buttons.
  status: "Not on the App Store yet. Coming soon for iOS, iPadOS, macOS and watchOS 26.",
};
