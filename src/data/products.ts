export type Product = {
  id: number
  name: string
  price: number
  image: string
  category:string
  lore?: string        // 🔹 made optional
  description?: string // 🔹 added optional
  badges?: string[]    // 🔹 added optional
}

// Magical categories
export const categories: string[] = [
  "Wands",
  "Spells",
  "Potions",
  "Artifacts",
  "Brooms",
]

// Magical product list
export const products: Product[] = [
  {
    id: 1,
    name: "Elder Wand",
    price: 199,
    image: "/images/elder-wand.jpg",
    category: "Wands",
    lore: "Forged in moonlight and shadow, the Elder Wand is whispered to choose only the most destined of wielders."
  },
  {
    id: 2,
    name: "Phoenix Feather Potion",
    price: 49,
    image: "/images/phoenix-potion.jpg",
    category: "Potions",
    lore: "This fiery elixir rekindles courage and hope — a single drop glows with eternal flame."
  },
  {
    id: 3,
    name: "Crystal Orb of Foresight",
    price: 89,
    image: "/images/crystal-orb.jpg",
    category: "Artifacts",
    lore: "Legends tell of seers who glimpsed the turning of empires within its glassy depths."
  },
  {
    id: 4,
    name: "Nimbus 3000",
    price: 299,
    image: "/images/nimbus-3000.jpg",
    category: "Brooms",
    lore: "A broom of unmatched swiftness, carrying riders as if the wind itself were beneath them."
  },
  {
    id: 5,
    name: "Book of Ancient Spells",
    price: 129,
    image: "/images/ancient-spells.jpg",
    category: "Spells",
    lore: "Its pages whisper incantations long forgotten, waiting for a true mage to awaken their power."
  }
]
