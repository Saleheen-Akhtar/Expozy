export type Photo = {
  file: string;
  alt: string;
  position?: string;
};

export const media = (file: string) => `/expozy-media/${file}.webp`;

export const photos = {
  camel: { file: "camel-suit", alt: "Camel blazer and ivory trousers in a panelled room", position: "52% 44%" },
  shirt: { file: "shirt", alt: "White dress shirt with a pointed collar and wine-coloured tie" },
  sherwani: { file: "wedding-portrait", alt: "Groom in a peach sherwani and matching turban on a white horse", position: "50% 24%" },
  kurta: { file: "ivory-kurta", alt: "Ivory occasionwear styled with a deep green embroidered stole", position: "50% 29%" },
  navy: { file: "navy-suit", alt: "Navy suit with a white open-collar shirt in the Expozy boutique", position: "50% 25%" },
  chocolate: { file: "chocolate-suit", alt: "Chocolate brown double-breasted suit worn with a black shirt", position: "50% 26%" },
  ivory: { file: "ivory-suit", alt: "Cream suit and yellow tie displayed on a mannequin at Expozy", position: "50% 23%" },
  tuxedo: { file: "black-tuxedo", alt: "Black tuxedo, white dress shirt and bow tie worn at a reception", position: "50% 25%" },
  detail: { file: "suit-detail", alt: "Close study of a camel jacket lapel and wine-coloured tie", position: "50% 45%" },
  cloth: { file: "cloth-detail", alt: "Close study of the weave and stitching on a camel jacket", position: "55% 50%" },
  cuff: { file: "cuff-detail", alt: "A tailored jacket cuff with four dark buttons", position: "52% 53%" },
  room: { file: "fabric-room", alt: "The Expozy fitting room with fabric shelves and traditional wood panelling" },
  lapel: { file: "lapel-fitting", alt: "A tailor holds a measuring tape against the lapel of a black jacket", position: "57% 45%" },
} satisfies Record<string, Photo>;

export const services = [
  {
    slug: "sherwanis", name: "Sherwanis", photo: photos.sherwani,
    summary: "Custom wedding sherwanis for grooms and wedding parties, cut to your measurements in Bengaluru.",
    detail: "Choose the silhouette, colour and embroidery with the team. Explore jacquard, brocade and silk blends for everything from a restrained ceremony look to a richly detailed wedding outfit.",
    choices: ["Silhouette and length", "Jacquard, brocade or silk blends", "Embroidery and finishing"],
  },
  {
    slug: "tuxedos", name: "Tuxedos", photo: photos.tuxedo,
    summary: "A custom tuxedo for your reception, a black-tie evening or a formal celebration.",
    detail: "Start with the right cloth and use the fittings to refine the line of the jacket and trousers. Talk through lapels, linings, buttons and pockets with the team.",
    choices: ["Classic black or statement eveningwear", "Wool, velvet and formal suiting", "Lapels, pockets and lining"],
  },
  {
    slug: "bandhgalas", name: "Bandhgalas", photo: { file: "bandhgala", alt: "Garment study of a dark bandhgala with a stand collar" },
    summary: "A structured, high-collared jacket for ceremonies, receptions and formal occasions.",
    detail: "Build the look around the fabric and collar, then refine the shoulders, buttons and overall proportion at your fittings.",
    choices: ["Collar and jacket length", "Texture and colour", "Buttons and pocket choices"],
  },
  {
    slug: "kurtas", name: "Kurtas", photo: photos.kurta,
    summary: "Made-to-measure kurtas for weddings, festivals and everyday ethnic wear.",
    detail: "Work with the team on length, neckline, sleeves and the weight of the fabric. Bring a reference for a particular occasion or use the consultation to explore combinations.",
    choices: ["Length and neckline", "Fabric weight and colour", "Finishing and styling"],
  },
  {
    slug: "nehru-jackets", name: "Nehru jackets", photo: { file: "nehru-jacket", alt: "Expozy line drawing of a sleeveless Nehru jacket" },
    summary: "A custom Nehru jacket to wear with a kurta, shirt or tailored trousers.",
    detail: "Use the fitting to settle the silhouette, collar and length, and choose a cloth that works with the pieces you already own or plan to have made.",
    choices: ["Jacket length and shape", "Textured or plain fabrics", "Buttons and finishing"],
  },
  {
    slug: "two-piece-suits", name: "Two-piece suits", photo: photos.navy,
    summary: "Jacket and trousers tailored together for work, weddings or formal events.",
    detail: "Choose from wool, linen, velvet and other suiting, then decide on a lapel, lining, buttons and pockets. The trial fitting is where the balance and comfort come together.",
    choices: ["Single- or double-breasted styles", "Fabric, lining and lapel", "Jacket and trouser fit"],
  },
  {
    slug: "three-piece-suits", name: "Three-piece suits", photo: photos.ivory,
    summary: "A coordinated jacket, trousers and waistcoat for weddings, receptions or business.",
    detail: "Expozy fits all three pieces together so the proportions work as a set. Choose the cloth and personalise the buttons, lining, pockets and lapels.",
    choices: ["Jacket, waistcoat and trousers", "Wool, linen blends and imported suiting", "Personalised finishing"],
  },
  {
    slug: "custom-blazers", name: "Custom blazers", photo: photos.detail,
    summary: "A made-to-measure blazer for smart-casual and formal dressing.",
    detail: "Bring the trousers or shirts you plan to wear it with. Expozy can help you choose cloth, structure and details to suit the way you dress.",
    choices: ["Fabric weight and texture", "Structure and lapel", "Buttons, lining and pockets"],
  },
  {
    slug: "bespoke-shirts", name: "Bespoke shirts", photo: photos.shirt,
    summary: "Shirts cut to your measurements for work, celebrations and everyday wear.",
    detail: "Choose the cloth and shape, then refine the collar, cuffs and length. The team can fit the shirt around how you plan to wear it, including under a jacket.",
    choices: ["Collar and cuffs", "Cloth and sleeve length", "Fit and finishing"],
  },
  {
    slug: "custom-trousers", name: "Custom trousers", photo: { file: "trousers", alt: "Garment study of pleated camel trousers" },
    summary: "Trousers shaped around your measurements, posture and preferred fit.",
    detail: "Discuss where you like the waistband to sit, the amount of room through the leg and how the hem should fall with your shoes.",
    choices: ["Rise and waistband", "Leg shape and fabric", "Hem and finishing"],
  },
  {
    slug: "alterations-and-fittings", name: "Alterations & fittings", photo: photos.lapel,
    summary: "Professional fittings and alterations for clothes you already own.",
    detail: "Bring the garment to the team for an assessment. They can check where it pulls, sits or falls and tell you what changes the construction allows.",
    choices: ["Jacket and trouser fit", "Length adjustments", "Fit assessment at the shop"],
  },
  {
    slug: "accessories", name: "Accessories", photo: photos.cuff,
    summary: "Finishing touches for suits, tuxedos, sherwanis and other occasionwear.",
    detail: "Explore ties, bow ties, cufflinks, pocket squares, brooches, pagdis and custom footwear. The team can help coordinate accessories with the garment and the occasion.",
    choices: ["Formal and suiting accessories", "Wedding and ethnic accessories", "Custom footwear enquiries"],
  },
] as const;

export const collections = [
  {
    id: "suiting", name: "Bespoke suiting", tab: "Suiting", title: "A suit of your own.",
    description: "From the first cloth sample to the last fitting, choose how your jacket, trousers and waistcoat work together.",
    image: photos.camel, detailImage: photos.cloth, caption: "Camel blazer, ivory trousers", featured: "custom-blazers",
    services: ["two-piece-suits", "three-piece-suits", "custom-blazers"], booking: "two-piece-suits",
  },
  {
    id: "weddings", name: "Wedding & festive", tab: "Wedding", title: "For the big day.",
    description: "Sherwanis, tuxedos and Indian occasionwear, fitted around you and the way you want to show up.",
    image: photos.sherwani, detailImage: photos.kurta, caption: "The wedding sherwani", featured: "sherwanis",
    services: ["sherwanis", "tuxedos", "bandhgalas", "kurtas", "nehru-jackets"], booking: "sherwanis",
  },
  {
    id: "separates", name: "Shirts & separates", tab: "Separates", title: "Better every day.",
    description: "Build a wardrobe around shirts and trousers cut to your measurements, with the details that matter to you.",
    image: photos.shirt, detailImage: photos.cuff, caption: "White shirt, pointed collar", featured: "bespoke-shirts",
    services: ["bespoke-shirts", "custom-trousers"], booking: "bespoke-shirts",
  },
  {
    id: "alterations", name: "Alterations & accessories", tab: "Finishing", title: "The finishing touches.",
    description: "Refine the fit of a piece you already own or bring an outfit together with the right accessories.",
    image: photos.lapel, detailImage: photos.detail, caption: "Measuring the jacket front", featured: "alterations-and-fittings",
    services: ["alterations-and-fittings", "accessories"], booking: "alterations-and-fittings",
  },
] as const;

export const branches = [
  {
    slug: "expozy-tailored-culture", name: "Tailored Culture", category: "Bespoke menswear",
    address: "109 Narayan Pillai Street, Bharati Nagar, Shivaji Nagar, Bengaluru 560001",
    phone: "919449906840", coordinates: "12.9878184,77.6094979",
    image: { file: "tailored-culture", alt: "Expozy Tailored Culture storefront on Narayan Pillai Street" },
    description: "The flagship for custom suits, tuxedos, sherwanis and groomwear. Visit to choose fabrics, discuss the design and have your measurements taken.",
    offerings: ["Bespoke suits and tuxedos", "Wedding sherwanis and bandhgalas", "Formal and ethnic menswear"],
  },
  {
    slug: "expozy-creations", name: "Creations", category: "Custom stitching",
    address: "Mackan Road, Bharati Nagar, Shivaji Nagar, Bengaluru 560001",
    phone: "917676938308", coordinates: "12.9875684,77.610211",
    image: { file: "creations", alt: "A tailor fits a garment at Expozy Creations" },
    description: "Custom stitching in Shivaji Nagar since 2002. Discuss a suit, tuxedo or ethnic garment and choose from a range of cloths and finishes.",
    offerings: ["Custom stitching across budgets", "Suits, tuxedos and formalwear", "Groomwear and traditional pieces"],
  },
  {
    slug: "expozy-house-of-fabric", name: "House of Fabric", category: "Ethnic & wedding textiles",
    address: "Narayan Pillai Street, Bharati Nagar, Shivaji Nagar, Bengaluru 560001",
    phone: "919449906840", coordinates: "12.9876396,77.6096117",
    image: { file: "house-of-fabric", alt: "Rows of embroidered and patterned fabric at the Expozy House of Fabric", position: "50% 46%" },
    description: "A shop dedicated to wedding and ethnic textiles. Browse embroidered fabrics and materials for sherwanis, kurtas, bandhgalas and ethnic jackets.",
    offerings: ["Wedding and ethnic fabrics", "Embroidered and textured textiles", "Cloth for sherwanis, kurtas and bandhgalas"],
  },
  {
    slug: "expozy-designer-boutique", name: "Designer Boutique", category: "Women’s occasionwear",
    address: "Shop 9, Balaji Complex, 214 Narayan Pillai Street, Bharati Nagar, Shivaji Nagar, Bengaluru 560001",
    phone: "917619614840", coordinates: "12.9875105,77.6095811",
    image: { file: "designer-boutique", alt: "Colourful garments and fabrics inside Expozy Designer Boutique" },
    description: "Women’s designer and ethnic wear for festive occasions and everyday dressing. Explore kurtis, Pakistani suits and co-ord sets in stitched, semi-stitched and unstitched options.",
    offerings: ["Designer kurtis and Pakistani suits", "Co-ord sets and festive wear", "Stitched, semi-stitched and unstitched options"],
  },
] as const;

export const textiles = [
  { id: "wool", name: "Wool", color: "#a17551", roughness: 0.9, image: photos.cloth, description: "A structured cloth for suiting, with enough drape to hold a clean line through the jacket and trousers." },
  { id: "linen", name: "Linen", color: "#d5b997", roughness: 0.99, image: photos.cuff, description: "A breathable, textured option for warm-weather tailoring and slightly more relaxed silhouettes." },
  { id: "velvet", name: "Velvet", color: "#823946", roughness: 0.75, image: photos.detail, description: "A deeper finish that catches the light across the nap. An option for tuxedos and other evening pieces." },
] as const;

export const fittingSteps = [
  { name: "Consultation", description: "Tell us what you’re dressing for, how you want to feel in it and when you need it.", image: photos.room },
  { name: "Fabric selection", description: "Compare weights, textures and colours in person, with guidance for your occasion and budget.", image: { file: "house-of-fabric", alt: "An assortment of patterned wedding textiles", position: "50% 47%" } },
  { name: "Design & customisation", description: "Decide on the silhouette, then make it yours with the lapels, buttons, pockets, lining or embroidery.", image: photos.detail },
  { name: "Measurements", description: "The tailor takes your measurements and checks your posture and proportions before the garment is cut.", image: { file: "measurements", alt: "A tailor measures a customer for a jacket", position: "48% 50%" } },
  { name: "Trial fitting", description: "Try the garment in progress. Check how it sits and moves so the tailor can refine the balance and fit.", image: { file: "trial", alt: "A tailor checks the back of a patterned jacket during a fitting", position: "47% 50%" } },
  { name: "Final production", description: "The team applies the fitting adjustments and completes the stitching and finishing.", image: photos.cuff },
  { name: "Final fitting & delivery", description: "Check the finished piece with the team, make any final adjustments and arrange collection or delivery.", image: { file: "handwork", alt: "A tailor checks a client’s finished outfit", position: "47% 48%" } },
] satisfies { name: string; description: string; image: Photo }[];

export const gallery = [
  { name: "A wedding in peach", image: photos.sherwani, service: "sherwanis" },
  { name: "Ivory and emerald", image: photos.kurta, service: "kurtas" },
  { name: "The navy suit", image: photos.navy, service: "two-piece-suits" },
  { name: "Double-breasted in chocolate", image: photos.chocolate, service: "two-piece-suits" },
  { name: "The reception tuxedo", image: photos.tuxedo, service: "tuxedos" },
  { name: "The ivory suit", image: photos.ivory, service: "three-piece-suits" },
] as const;

export const reviews = [
  { name: "Alok S", context: "Wedding reception suit", quote: "Their knowledge of fabrics, fit, and styling really stood out." },
  { name: "Shariq Khaleel", context: "Remote fitting", quote: "It fit like a dream, as if I had been right there at the shop." },
  { name: "Anup Mathew", context: "Business suits and shirts", quote: "I highly recommend Expozy to anyone looking for expertly tailored suits and shirts that combine quality, precision, and a personalized touch." },
  { name: "Mohammed Khan", context: "Custom suiting", quote: "They are true experts in their craft, paying attention to every detail and ensuring that the suit fit perfectly. The quality of the fabric and stitching was impeccable." },
  { name: "Nazim Asif", context: "Formal and festive wear", quote: "They offer a wide range of materials to choose from depending on your preference and budget, and everything is handled very politely and professionally." },
] as const;

export const visitGuide = [
  { title: "Planning a visit", questions: [
    ["How long does a garment take?", "Timing depends on the design and details. A suit may be ready in a few days, while heavily embroidered sherwanis take longer. Share your event date early so the team can confirm what’s possible."],
    ["Do I need an appointment?", "Walk-ins are welcome. Book ahead if you’d like dedicated time to select fabric, discuss a design or take measurements."],
    ["How much will it cost?", "The quote depends on the garment, cloth, embroidery and customisation. Share what you have in mind and the team can talk through options across price ranges."],
  ] },
  { title: "Cloth & occasion", questions: [
    ["Can you dress the groom and wedding party?", "Yes. Expozy makes custom sherwanis, tuxedos, three-piece suits, bandhgalas, bandis and Indo-western outfits. Bring your wedding palette or reference images to the consultation."],
    ["What fabrics can I choose?", "Expozy offers wool, linen, cotton, velvet, terry wool, Japanese fabrics for kurtas and a range of suiting and wedding textiles. The team can advise on the right weight and finish for your occasion."],
  ] },
  { title: "Fit & alterations", questions: [
    ["How does made-to-measure differ from ready-to-wear?", "Your garment is made around your measurements, posture and preferences. You choose the cloth and design details, then try the piece during fitting so the tailor can make adjustments."],
    ["Can you make adjustments after the fitting?", "Minor adjustments to a custom garment are typically included. Try it on as soon as it’s ready to leave time for any changes before your event. Expozy also assesses alterations on existing garments."],
  ] },
] as const;

export type BookingSelection = { garment?: string; branch?: string; fabric?: string; piece?: string };

export function fittingLink(selection: BookingSelection = {}) {
  const params = new URLSearchParams();
  if (selection.garment) params.set("garment", selection.garment);
  if (selection.branch) params.set("branch", selection.branch);
  if (selection.fabric) params.set("fabric", selection.fabric);
  if (selection.piece) params.set("piece", selection.piece);
  return params.size ? `/?${params}#book` : "/#book";
}

export const mapLink = (branch: (typeof branches)[number]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.coordinates)}`;

export const whatsappLink = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
