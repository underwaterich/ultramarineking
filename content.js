/* =====================================================================
   EDIT THIS FILE TO UPDATE THE SITE
   You don't need to touch index.html to add albums, artworks or videos.
   Copy one { ... } block, paste it below the last one, and change the details.
   Keep the commas between blocks. Words go "inside quote marks".
   ===================================================================== */

/* ---------------- RELEASED MUSIC ----------------
   Cover images go in assets/albums/, song files in assets/audio/.
   Leave a link as "" if it doesn't exist. Its button just won't show.
   A track with file: "" is listed but not playable. */
var ALBUMS = [
  {
    title: "Wake The Children",
    year: "2026",
    type: "EP",
    cover: "assets/albums/wake-the-children.jpg",
    blurb: "",
    links: {
      everywhere: "https://distrokid.com/hyperfollow/ultramarineking/wake-the-children",
      spotify: "https://open.spotify.com/album/0aQdAxSqHBbZp9XC624hUz",
      apple: "https://music.apple.com/us/album/wake-the-children-ep/6840070830",
      bandcamp: "",
      youtube: ""
    },
    tracks: [
      { title: "Salt Water Shores", file: "assets/audio/01-salt-water-shores.m4a" },
      { title: "Let The Demons Out", file: "assets/audio/02-let-the-demons-out.m4a" },
      { title: "The Wastelands", file: "assets/audio/03-the-wastelands.m4a" },
      { title: "More Than A Girl", file: "assets/audio/04-more-than-a-girl.m4a" },
      { title: "My Hat Is Bigger Than Your Hat", file: "assets/audio/05-my-hat-is-bigger-than-your-hat.m4a" },
      { title: "Don't Forget Me When I'm Gone", file: "assets/audio/06-dont-forget-me-when-im-gone.m4a" }
    ]
  }
];

/* ---------------- ARTWORK ----------------
   Images go in assets/art/.
   status can be:  "available"  "sold"  or  "not for sale"
   price and size are optional. Leave them as "" to hide them. */
var ARTWORKS = [
  { title: "Smith and The Pups", image: "assets/art/smith-and-the-pups.jpg", medium: "Oil on canvas", size: "", year: "2020", status: "not for sale", price: "" },
  { title: "Smith and Dad", image: "assets/art/smith-and-dad.jpg", medium: "Oil on canvas", size: "", year: "2020", status: "not for sale", price: "" },
  { title: "You're All I Need", image: "assets/art/youre-all-i-need.jpg", medium: "Oil on canvas", size: "", year: "2025", status: "not for sale", price: "" },
  { title: "Robert Smith", image: "assets/art/robert-smith.jpg", medium: "Oil on canvas", size: "", year: "2025", status: "not for sale", price: "" },
  { title: "George Clinton", image: "assets/art/george-clinton.jpg", medium: "Oil on canvas", size: "", year: "2023", status: "not for sale", price: "" }
];

/* ---------------- LIVE & VIDEO ----------------
   Three kinds of entry:
   - your own video file:  video: "assets/media/name.mp4", poster: "assets/media/name.jpg"
   - a YouTube video:      youtube: "the code after v= in the link"
   - just a photo:         photo: "assets/media/name.jpg"
   Keep video files under about 20 MB. For longer videos, YouTube is better. */
var MEDIA = [
  {
    title: "Mirrors, on a piano in a park",
    date: "",
    video: "assets/media/piano-in-a-park.mp4",
    poster: "assets/media/piano-in-a-park.jpg",
    note: "Found a piano in a park and played Mirrors on it, even though I can't really play piano."
  },
  {
    title: "Golden Beach (live)",
    date: "",
    video: "assets/media/golden-beach.mp4",
    poster: "assets/media/golden-beach.jpg",
    note: "A taste of a song from Stand Strong."
  },
  {
    title: "Too Far Away (live)",
    date: "",
    video: "assets/media/too-far-away.mp4",
    poster: "assets/media/too-far-away.jpg",
    note: "A taste of a song from Stand Strong."
  }
];

/* Your contact email. Used for the contact link and the Enquire/Commission buttons. */
var EMAIL = "ultramarinekingpb29@gmail.com";
