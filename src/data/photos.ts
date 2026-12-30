export type Photo = {
  // Served from /photos/<file>.jpg (1800px) and /photos/<file>-small.jpg (900px).
  file: string;
  title: string;
  alt: string;
  width: number;
  height: number;
};

export const INSTAGRAM_URL = "https://www.instagram.com/framesbysammy/";

// The gallery fills top to bottom, one column at a time.
export const PHOTOS: Photo[] = [
  {
    file: "nuttalls-woodpecker",
    title: "Nuttall's Woodpecker",
    alt: "A black-and-white woodpecker with a red crown clinging to a suet feeder",
    width: 1800,
    height: 1800,
  },
  {
    file: "townsends-warbler",
    title: "Townsend's Warbler",
    alt: "A yellow-and-black warbler on an alder branch against a deep blue sky",
    width: 1440,
    height: 1800,
  },
  {
    file: "clarks-grebe",
    title: "Clark's Grebe",
    alt: "A black-and-white grebe with a red eye swimming across rippled blue water",
    width: 1800,
    height: 1202,
  },
  {
    file: "says-phoebe",
    title: "Say's Phoebe",
    alt: "A small gray and peach bird perched on a dry stem against bright green foliage",
    width: 1800,
    height: 1202,
  },
  {
    file: "lesser-goldfinch",
    title: "Lesser Goldfinch",
    alt: "A yellow-green finch perched among red autumn leaves",
    width: 1012,
    height: 1800,
  },
  {
    file: "california-scrub-jay",
    title: "California Scrub-Jay",
    alt: "A blue and white jay looking up from a wooden post",
    width: 1800,
    height: 1202,
  },
  {
    file: "chestnut-backed-chickadee",
    title: "Chestnut-backed Chickadee",
    alt: "A small chestnut, black and white bird gripping a metal pole beside a feeder",
    width: 1800,
    height: 1800,
  },
  {
    file: "coopers-hawk",
    title: "Cooper's Hawk",
    alt: "A young hawk with a streaked breast on a sycamore branch, seen from below",
    width: 1800,
    height: 1800,
  },
  {
    file: "annas-hummingbird-back",
    title: "Anna's Hummingbird",
    alt: "A green hummingbird seen from behind, perched on a bare twig",
    width: 1800,
    height: 1202,
  },
  {
    file: "annas-hummingbird",
    title: "Anna's Hummingbird",
    alt: "A gray and green hummingbird with a dark head perched on a twig against a blue sky",
    width: 1800,
    height: 1800,
  },
  {
    file: "red-rock-cliffs",
    title: "Red rock cliffs",
    alt: "Layered red sandstone cliffs under heavy clouds, with green junipers in front",
    width: 1800,
    height: 1202,
  },
];
