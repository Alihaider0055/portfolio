const STORE_SECTIONS = [
  {
    id: "clothing",
    title: "Clothing",
    subtitle: "Premium streetwear & classic fits — rotate the 3D ring to shift theme color.",
    items: [
      {
        id: "cloth-1",
        name: "Royal Indigo Hoodie",
        price: 4200,
        badge: "Trending",
        themeColor: "#6366f1",
        colorName: "Royal Indigo",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=85",
        description: "Heavyweight brushed fleece hoodie with relaxed drop-shoulder modern fit."
      },
      {
        id: "cloth-2",
        name: "Crimson Oversized Tee",
        price: 2100,
        badge: "New",
        themeColor: "#ef4444",
        colorName: "Crimson Red",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
        description: "Breathable 240 GSM combed cotton oversized t-shirt built for daily wear."
      },
      {
        id: "cloth-3",
        name: "Emerald Satin Shirt",
        price: 3600,
        badge: "Limited",
        themeColor: "#10b981",
        colorName: "Emerald Green",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80",
        description: "Smooth satin-finish button-down with a crisp tailored collar."
      },
      {
        id: "cloth-4",
        name: "Amber Varsity Jacket",
        price: 6800,
        badge: "Hot",
        themeColor: "#f59e0b",
        colorName: "Solar Amber",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85",
        description: "Classic leather & wool varsity jacket with ribbed cuffs and lining."
      },
      {
        id: "cloth-5",
        name: "Cyan Tech Windbreaker",
        price: 5400,
        badge: "Premium",
        themeColor: "#06b6d4",
        colorName: "Arctic Cyan",
        image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85",
        description: "Lightweight water-resistant jacket crafted for clean street layering."
      },
      {
        id: "cloth-6",
        name: "Charcoal Wool Coat",
        price: 8900,
        badge: "Luxury",
        themeColor: "#818cf8",
        colorName: "Charcoal",
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1000&q=85",
        description: "Tailored winter overcoat with double-breasted front and soft lining."
      },
      {
        id: "cloth-7",
        name: "Ivory Knit Sweater",
        price: 4100,
        badge: "Soft Knit",
        themeColor: "#a855f7",
        colorName: "Ivory",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80",
        description: "Warm textured crewneck sweater made with breathable cotton-wool blend."
      },
      {
        id: "cloth-8",
        name: "Midnight Denim Jacket",
        price: 5900,
        badge: "Classic",
        themeColor: "#3b82f6",
        colorName: "Midnight Blue",
        image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=1000&q=85",
        description: "Washed selvedge denim trucker jacket with metallic shank buttons."
      },
      {
        id: "cloth-9",
        name: "Rose Linen Blazer",
        price: 7600,
        badge: "Smart",
        themeColor: "#ec4899",
        colorName: "Dusty Rose",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80",
        description: "Slim-fit tailored blazer ideal for evening events and smart casual looks."
      },
      {
        id: "cloth-10",
        name: "Olive Utility Overshirt",
        price: 3800,
        badge: "Essential",
        themeColor: "#22c55e",
        colorName: "Olive",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80",
        description: "Heavy cotton twill overshirt featuring twin chest flap pockets."
      }
    ]
  },
  {
    id: "bags",
    title: "Bags",
    subtitle: "Luxury leather totes, backpacks & travel duffels in 3D motion.",
    items: [
      {
        id: "bag-1",
        name: "Violet Urban Backpack",
        price: 4900,
        badge: "Best Seller",
        themeColor: "#8b5cf6",
        colorName: "Electric Violet",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
        description: "Padded 16-inch laptop compartment with anti-theft rear zipper pocket."
      },
      {
        id: "bag-2",
        name: "Rose Leather Handbag",
        price: 5600,
        badge: "Luxury",
        themeColor: "#ec4899",
        colorName: "Velvet Rose",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
        description: "Structured vegan leather tote with gold-tone hardware and detachable strap."
      },
      {
        id: "bag-3",
        name: "Teal Weekender Duffel",
        price: 6200,
        badge: "Travel",
        themeColor: "#14b8a6",
        colorName: "Deep Teal",
        image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=700&q=80",
        description: "Spacious cabin-friendly duffel with dedicated shoe tunnel compartment."
      },
      {
        id: "bag-4",
        name: "Copper Executive Brief",
        price: 5900,
        badge: "Office",
        themeColor: "#f97316",
        colorName: "Burnt Copper",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80",
        description: "Slim professional leather bag with reinforced handles and organizer slots."
      },
      {
        id: "bag-5",
        name: "Sky Crossbody Sling",
        price: 2900,
        badge: "Compact",
        themeColor: "#38bdf8",
        colorName: "Sky Blue",
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=700&q=80",
        description: "Hands-free compact sling pouch ideal for phone, wallet, and keys."
      },
      {
        id: "bag-6",
        name: "Classic Tan Tote",
        price: 5200,
        badge: "Daily",
        themeColor: "#f59e0b",
        colorName: "Warm Tan",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80",
        description: "Roomy everyday shoulder tote with magnetic clasp and inner zip pouch."
      },
      {
        id: "bag-7",
        name: "Noir Chain Shoulder Bag",
        price: 6400,
        badge: "Evening",
        themeColor: "#6366f1",
        colorName: "Noir Black",
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=80",
        description: "Quilted luxury shoulder bag accented with brushed metallic chain strap."
      },
      {
        id: "bag-8",
        name: "Minimalist Daypack",
        price: 4300,
        badge: "New",
        themeColor: "#0ea5e9",
        colorName: "Slate Blue",
        image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=700&q=80",
        description: "Water-repellent commuter backpack with minimalist matte finish."
      },
      {
        id: "bag-9",
        name: "Cognac Satchel Bag",
        price: 5700,
        badge: "Crafted",
        themeColor: "#ea580c",
        colorName: "Cognac",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80",
        description: "Heritage-inspired crossbody satchel with brass buckles and soft lining."
      },
      {
        id: "bag-10",
        name: "Pearl Mini Handbag",
        price: 4600,
        badge: "Glam",
        themeColor: "#d946ef",
        colorName: "Pearl",
        image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=700&q=80",
        description: "Compact statement handbag with sculpted top handle."
      }
    ]
  },
  {
    id: "shoes",
    title: "Shoes",
    subtitle: "High-energy sneakers, runners & classic boots on a 3D ring.",
    items: [
      {
        id: "shoe-1",
        name: "Scarlet Air Runners",
        price: 7500,
        badge: "Pro",
        themeColor: "#f43f5e",
        colorName: "Scarlet Pulse",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
        description: "Responsive foam midsole paired with breathable engineered mesh upper."
      },
      {
        id: "shoe-2",
        name: "Lime Street Sneakers",
        price: 6400,
        badge: "Drop",
        themeColor: "#84cc16",
        colorName: "Neon Lime",
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=700&q=80",
        description: "Chunky street-inspired sole with grippy rubber outsole tread."
      },
      {
        id: "shoe-3",
        name: "Cobalt Court High-Tops",
        price: 8200,
        badge: "Limited",
        themeColor: "#3b82f6",
        colorName: "Cobalt Blue",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
        description: "Ankle-supporting high-top silhouette crafted with supple faux leather."
      },
      {
        id: "shoe-4",
        name: "Gold Formal Loafers",
        price: 6900,
        badge: "Classic",
        themeColor: "#eab308",
        colorName: "Warm Gold",
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=700&q=80",
        description: "Polished slip-on dress loafers with memory-foam cushioned insole."
      },
      {
        id: "shoe-5",
        name: "Orchid Heel Edition",
        price: 7100,
        badge: "Glam",
        themeColor: "#d946ef",
        colorName: "Orchid Magenta",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80",
        description: "Statement evening heels designed for balanced posture and shine."
      },
      {
        id: "shoe-6",
        name: "Retro White Trainers",
        price: 5900,
        badge: "Essential",
        themeColor: "#06b6d4",
        colorName: "Cloud White",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80",
        description: "Clean low-top canvas & leather trainers built for everyday outfits."
      },
      {
        id: "shoe-7",
        name: "Crimson Skate Kicks",
        price: 6200,
        badge: "Trending",
        themeColor: "#ef4444",
        colorName: "Crimson",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=700&q=80",
        description: "Color-blocked street sneakers with padded ankle collar."
      },
      {
        id: "shoe-8",
        name: "Chelsea Leather Boots",
        price: 9200,
        badge: "Premium",
        themeColor: "#f97316",
        colorName: "Espresso",
        image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=700&q=80",
        description: "Full-grain leather Chelsea boots with elasticated side gussets."
      },
      {
        id: "shoe-9",
        name: "Aero Mesh Joggers",
        price: 5600,
        badge: "Active",
        themeColor: "#10b981",
        colorName: "Mint Steel",
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=700&q=80",
        description: "Ultra-lightweight jogging shoes with shock-absorbing heel pod."
      },
      {
        id: "shoe-10",
        name: "Velvet Oxford Dress",
        price: 8400,
        badge: "Formal",
        themeColor: "#8b5cf6",
        colorName: "Midnight",
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=700&q=80",
        description: "Hand-finished lace-up Oxford shoes for weddings and executive wear."
      }
    ]
  },
  {
    id: "pants",
    title: "Pants",
    subtitle: "Tailored chinos, cargo joggers & denim with interactive 3D spin.",
    items: [
      {
        id: "pant-1",
        name: "Ocean Relaxed Denim",
        price: 3900,
        badge: "Essential",
        themeColor: "#0ea5e9",
        colorName: "Ocean Blue",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
        description: "Mid-weight selvedge-inspired denim with a relaxed straight leg."
      },
      {
        id: "pant-2",
        name: "Forest Cargo Joggers",
        price: 3400,
        badge: "Utility",
        themeColor: "#22c55e",
        colorName: "Forest Green",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=700&q=80",
        description: "Multi-pocket stretch twill cargos with elasticated ankle cuffs."
      },
      {
        id: "pant-3",
        name: "Coral Pleated Trousers",
        price: 4400,
        badge: "Smart",
        themeColor: "#fb7185",
        colorName: "Soft Coral",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=80",
        description: "Tailored double-pleat trousers that transition easily from work to dinner."
      },
      {
        id: "pant-4",
        name: "Indigo Track Pants",
        price: 2800,
        badge: "Active",
        themeColor: "#6366f1",
        colorName: "Deep Indigo",
        image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80",
        description: "Sweat-wicking athletic track pants with tapered zip hems."
      },
      {
        id: "pant-5",
        name: "Bronze Chinos",
        price: 3700,
        badge: "Timeless",
        themeColor: "#f59e0b",
        colorName: "Desert Bronze",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80",
        description: "Soft-washed stretch cotton chinos in a versatile slim-tapered cut."
      },
      {
        id: "pant-6",
        name: "Vintage Straight Jeans",
        price: 4200,
        badge: "Drop",
        themeColor: "#3b82f6",
        colorName: "Faded Blue",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80",
        description: "90s inspired straight-leg denim with authentic stonewashed finish."
      },
      {
        id: "pant-7",
        name: "Black Slim Denim",
        price: 4000,
        badge: "Classic",
        themeColor: "#818cf8",
        colorName: "Jet Black",
        image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=700&q=80",
        description: "Stretch-comfort jet black jeans designed to hold shape all day."
      },
      {
        id: "pant-8",
        name: "Sand Linen Pants",
        price: 3600,
        badge: "Summer",
        themeColor: "#eab308",
        colorName: "Sand Beige",
        image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=700&q=80",
        description: "Airy drawstring linen trousers ideal for warm weather styling."
      },
      {
        id: "pant-9",
        name: "Charcoal Dress Pants",
        price: 4800,
        badge: "Formal",
        themeColor: "#a855f7",
        colorName: "Charcoal",
        image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=700&q=80",
        description: "Crease-resistant slim formal trousers with clean side adjusters."
      },
      {
        id: "pant-10",
        name: "Urban Fleece Sweatpants",
        price: 3100,
        badge: "Cozy",
        themeColor: "#14b8a6",
        colorName: "Heather Grey",
        image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=700&q=80",
        description: "Plush brushed-back fleece joggers with deep zippered pockets."
      }
    ]
  }
];
