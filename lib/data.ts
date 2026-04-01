import { faker } from "@faker-js/faker"
import { format } from "date-fns"
import type { MediaItem } from "@/types/search"

const seedItems: MediaItem[] = [
  {
    suchtext:
      "J.Morris, Manchester Utd inside right 7th January 1948 UnitedArchives00421716 PUBLICATIONxINxGERxSUIxAUTxONLY",
    bildnummer: "0059987730",
    fotografen: "IMAGO / United Archives International",
    datum: "01.01.1900",
    hoehe: "2460",
    breite: "3643",
  },
  {
    suchtext:
      "Michael Jackson 11 95 her Mann Musik Gesang Pop USA Hemd leger Studio hoch ganz stehend Bühne...",
    bildnummer: "0056821849",
    fotografen: "IMAGO / teutopress",
    datum: "01.11.1995",
    hoehe: "948",
    breite: "1440",
  },
]

const credits = [
  "IMAGO / United Archives International",
  "IMAGO / teutopress",
]

const restrictionGroups = [
  [],
  ["GER"],
  ["GER", "SUI", "AUT"],
  ["FRA", "ESP"],
  ["USA", "CAN"],
]

// generate tokens strings
const formatRestrictionToken = (restrictions: string[]) => {
  if (restrictions.length === 0) {
    return ""
  }

  return `PUBLICATIONxINx${restrictions.join("x")}xONLY`
}

// generate a fake mock item
const createFakeItem = (index: number): MediaItem => {
  const date = faker.date.between({
    from: new Date("01-01-1900"),
    to: new Date("12-31-2027"),
  })

  const suchtext = [
    faker.person.fullName(),
    faker.lorem.words({ min: 4, max: 8 }),
    format(date, "MMMM yyyy"),
    formatRestrictionToken(faker.helpers.arrayElement(restrictionGroups)),
  ]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()

  return {
    suchtext,
    bildnummer: String(5000000000 + index).padStart(10, "0"),
    fotografen: faker.helpers.arrayElement(credits),
    datum: format(date, "dd.MM.yyyy"),
    hoehe: String(faker.number.int({ min: 800, max: 3200 })),
    breite: String(faker.number.int({ min: 1200, max: 4800 })),
  }
}

// generate all media items
export const generateMediaItems = (totalItems = 10000): MediaItem[] => {
  faker.seed(42)

  return [
    ...seedItems,
    ...Array.from(
      { length: Math.max(totalItems - seedItems.length, 0) },
      (_, index) => createFakeItem(index + seedItems.length),
    ),
  ]
}
