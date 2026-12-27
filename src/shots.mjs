// Every screenshot the site shows. To deliver one, drop a file in screens/ whose name
// starts with its number: "02.png", "02 player.png", "02-iphone-player.heic"…
// A movie with the same number (.mp4 or .mov) plays in place of the picture.
//
// `retouch` covers a bit of the system that crept into one delivered file: `from` is the clean
// area to copy [left, top, width, height], `to` where it goes; `overlay` is a picture in
// src/retouch laid over the result. `bytes` ties it to that file.
export const shots = {
  "01": { device: "iphone", name: "Home", alt: "Orfea's Home on iPhone, with large cards for what to play next" },
  "02": { device: "iphone", name: "Now Playing", alt: "The Now Playing screen on iPhone, coloured by the album cover" },
  "03": { device: "iphone", name: "Album page", alt: "An album page on iPhone, tinted by its cover" },
  "04": { device: "iphone", name: "Artist page", alt: "An artist page on iPhone, with a large photo and top songs" },
  "05": { device: "iphone", name: "Library wall", alt: "The iPhone library as a wall of covers" },
  "06": { device: "iphone", name: "Signal Path", alt: "The Signal Path sheet, showing the file, its processing and the output" },
  "07": { device: "iphone", name: "Equalizer", alt: "The ten-band equalizer over the live spectrum" },
  "08": { device: "iphone", name: "Devices", alt: "The list of remembered headphones and speakers" },
  "09": { device: "iphone", name: "Lyrics", alt: "Synced lyrics with a translation under each line" },
  "10": { device: "iphone", name: "Your Home", alt: "A Home made of Cover Flow and vinyl components" },
  "11": { device: "iphone", name: "Classic", alt: "The Classic player theme" },
  "12": { device: "iphone", name: "UltraBlur", alt: "The UltraBlur player theme" },
  "13": { device: "iphone", name: "Vinyl", alt: "The Vinyl player theme, with a turning record" },
  "14": { device: "iphone", name: "Club", alt: "The Club player theme" },
  "15": { device: "iphone", name: "Night", alt: "The Night player theme" },
  "16": { device: "iphone", name: "Editorial", alt: "The Editorial player theme" },
  "17": { device: "iphone", name: "Wallpaper Studio", alt: "Wallpaper Studio on iPhone, with its styles and colours" },
  "18": { device: "iphone-landscape", name: "Landscape player", alt: "The player turned to landscape on iPhone, with Up Next beside the cover" },
  "19": { device: "iphone", name: "Widgets", alt: "Orfea's widgets on the iPhone Home Screen" },
  "20": { device: "iphone", name: "Lock Screen", alt: "Orfea on the iPhone Lock Screen, with the cover filling the screen",
    // Taken on a real iPhone, since the simulator has no such Lock Screen: the carrier and the
    // battery go, and the overlay puts 9:41, the date in English and full status icons.
    retouch: { bytes: 2106472, overlay: "20.png", copies: [
      { from: [60, 134, 300, 40], to: [60, 34], stretch: [300, 100] },
      { from: [830, 134, 300, 40], to: [830, 34], stretch: [300, 100] },
    ] } },
  "21": { device: "mac", name: "Main window", alt: "Orfea on the Mac: an album page, the sidebar and the floating player" },
  "22": { device: "mac", name: "Now Playing", alt: "Now Playing filling the Mac window, with lyrics beside the cover" },
  "23": { device: "mini", name: "MiniPlayer", alt: "The Mac MiniPlayer: the cover in a small window" },
  "24": { device: "ipad", name: "Home", alt: "Orfea on iPad, with the sidebar and the floating player",
    // The iPadOS window's resize handle.
    retouch: { bytes: 3897843, copies: [{ from: [2690, 2040, 4, 4], to: [2690, 2004], stretch: [62, 60] }] } },
  "25": { device: "ipad", name: "Now Playing", alt: "Now Playing on iPad, with lyrics beside the cover",
    retouch: { bytes: 5221688, copies: [{ from: [2620, 2000, 62, 64], to: [2690, 2000] }] } },
  "26": { device: "watch", name: "Player", alt: "The player on Apple Watch, coloured by the cover" },
  "27": { device: "watch", name: "Home", alt: "Orfea's Home on Apple Watch" },
  "28": { device: "watch", name: "Watch face", alt: "A watch face with an Orfea complication" },
};
