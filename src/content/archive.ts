/**
 * The graphic archive, kept like a record shop: each collection is a record in the crate.
 * cover: the image on the sleeve. Images live in /graphic-archive, with 720px copies in /thumbs.
 */
export type Record = {id: string; title: string; category: string; description: string; cover: string; images: string[]}

/** The small copy of an image, for sleeves and the contact sheet */
export const thumb = (src: string) => src.replace('graphic-archive/', 'graphic-archive/thumbs/')

export const records: Record[] = [
  {
    "id": "kkanmaneul",
    "title": "Kkanmaneul",
    "category": "Music / Event Visuals",
    "description": "A visual world for live music, from bold lettering and performance posters to setlists and character art.",
    "images": [
      "graphic-archive/kkanmaneul-logo.webp",
      "graphic-archive/kkanmaneul-01.webp",
      "graphic-archive/kkanmaneul-02.webp",
      "graphic-archive/kkanmaneul-03.webp",
      "graphic-archive/kkanmaneul-04.webp",
      "graphic-archive/kkanmaneul-05.webp",
      "graphic-archive/kkanmaneul-06.webp",
      "graphic-archive/kkanmaneul-07.webp",
      "graphic-archive/kkanmaneul-08.webp",
      "graphic-archive/kkanmaneul-09.webp",
      "graphic-archive/kkanmaneul-10.webp",
      "graphic-archive/kkanmaneul-11.webp"
    ],
    "cover": "graphic-archive/kkanmaneul-11.webp"
  },
  {
    "id": "cherrybomb",
    "title": "Cherrybomb",
    "category": "Band / Graphic Identity",
    "description": "A playful collision of vintage pop references, rock energy, and bold illustrative lettering.",
    "images": [
      "graphic-archive/cherrybomb-01.webp",
      "graphic-archive/cherrybomb-02.webp"
    ],
    "cover": "graphic-archive/cherrybomb-01.webp"
  },
  {
    "id": "domecracker",
    "title": "Domecracker",
    "category": "Identity / Illustration",
    "description": "High-contrast graphic identity with punchy linework, skull imagery, and a distorted print feel.",
    "images": [
      "graphic-archive/domecracker-01.webp"
    ],
    "cover": "graphic-archive/domecracker-01.webp"
  },
  {
    "id": "character",
    "title": "SARP & Character Graphics",
    "category": "Illustration / Emblems",
    "description": "Expressive character marks, playful graphic experiments, and illustrated patch concepts.",
    "images": [
      "graphic-archive/character-01.webp",
      "graphic-archive/character-02.webp",
      "graphic-archive/character-03.webp",
      "graphic-archive/character-04.webp",
      "graphic-archive/character-05.webp"
    ],
    "cover": "graphic-archive/character-01.webp"
  },
  {
    "id": "ksea",
    "title": "KSEA Seattle",
    "category": "Community / Promotional Design",
    "description": "Promotional graphics for research, mentorship, and community events, balancing information and atmosphere.",
    "images": [
      "graphic-archive/ksea-01.webp",
      "graphic-archive/ksea-02.webp",
      "graphic-archive/ksea-03.webp",
      "graphic-archive/ksea-04.webp",
      "graphic-archive/ksea-05.webp"
    ],
    "cover": "graphic-archive/ksea-03.webp"
  },
  {
    "id": "fox",
    "title": "Fox Emoticons",
    "category": "Character / Emoticon Concept",
    "description": "An expressive orange fox imagined for everyday digital conversations. A personal KakaoTalk emoticon concept, not a released set.",
    "images": [
      "graphic-archive/fox-01.webp",
      "graphic-archive/fox-02.webp",
      "graphic-archive/fox-03.webp",
      "graphic-archive/fox-04.webp",
      "graphic-archive/fox-05.webp",
      "graphic-archive/fox-06.webp",
      "graphic-archive/fox-07.webp",
      "graphic-archive/fox-08.webp",
      "graphic-archive/fox-09.webp",
      "graphic-archive/fox-10.webp",
      "graphic-archive/fox-11.webp",
      "graphic-archive/fox-12.webp",
      "graphic-archive/fox-13.webp",
      "graphic-archive/fox-14.webp",
      "graphic-archive/fox-15.webp",
      "graphic-archive/fox-16.webp",
      "graphic-archive/fox-17.webp",
      "graphic-archive/fox-18.webp",
      "graphic-archive/fox-19.webp",
      "graphic-archive/fox-20.webp",
      "graphic-archive/fox-21.webp",
      "graphic-archive/fox-22.webp",
      "graphic-archive/fox-23.webp",
      "graphic-archive/fox-24.webp",
      "graphic-archive/fox-25.webp",
      "graphic-archive/fox-26.webp",
      "graphic-archive/fox-27.webp",
      "graphic-archive/fox-28.webp",
      "graphic-archive/fox-29.webp",
      "graphic-archive/fox-30.webp",
      "graphic-archive/fox-31.webp",
      "graphic-archive/fox-32.webp"
    ],
    "cover": "graphic-archive/fox-02.webp"
  },
  {
    "id": "independent",
    "title": "Independent Graphics",
    "category": "Lettering / Experiment",
    "description": "Selected graphic marks and typography explorations beyond recurring visual identities.",
    "images": [
      "graphic-archive/independent-01.webp"
    ],
    "cover": "graphic-archive/independent-01.webp"
  }
]
