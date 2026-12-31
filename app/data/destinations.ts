export type Attraction = { name: string; text: string };

export type Destination = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  summary: string;
  bestTime: string;
  duration: string;
  intro: string;
  attractions: Attraction[];
  closing: string;
};

// Edit contact details here. WhatsApp number: country code + number, digits only.
export const CONTACT = {
  whatsappNumber: "919496897798", // confirm which of the two numbers is the WhatsApp one
  whatsappDisplay: "+91 94968 97798",
  enquiryUrl: "https://script.google.com/macros/s/AKfycbwB7gcegFolKTDYrbcsTl6X0XmcRtUKFDZ6Do6X5ufAtlyQ8ATewy2MohZ66NgDDcH_/exec", // from Apps Script > Deploy
  email: "info@yanbutravel.com",
  address: "Mathilakam, Thrissur District, Kerala, India - 680685",
};

export const destinations: Destination[] = [
  {
    slug: "munnar",
    name: "Munnar",
    tagline: "The Emerald Crown of Kerala",
    image: "/images/munnar.jpg",
    summary:
      "Kerala's most iconic hill station: rolling tea plantations, mist-covered valleys and crisp mountain air at 6,000 feet in the Western Ghats.",
    bestTime: "September to May for cool misty mornings; June to August for monsoon greenery and full waterfalls.",
    duration: "2 to 3 nights",
    intro:
      "Perched at an altitude of 6,000 feet in the Western Ghats, Munnar is Kerala's most iconic hill station: a breathtaking expanse of rolling emerald tea plantations, mist-covered valleys, and crisp mountain air. Once the summer retreat of the erstwhile British administration, Munnar enchants honeymooners, families, and nature lovers alike with its winding scenic roads, cascading waterfalls, and rare wildlife. With YANBU Travel's curated hotel tie-ups and dedicated ground support across Munnar, you can experience every viewpoint and valley in complete comfort.",
    attractions: [
      { name: "Eravikulam National Park (Rajamala)", text: "Home to the endangered Nilgiri Tahr and framed by Anamudi Peak, South India's highest peak. Typically closed in February and March for the Tahr calving season." },
      { name: "Top Station", text: "The highest point on the Munnar–Kodaikanal road, with panoramic views above the clouds over the Western Ghats and the valleys of Tamil Nadu." },
      { name: "Mattupetty Dam & Echo Point", text: "Speed-boating or pedal-boating on the Mattupetty reservoir, followed by a stop at nearby Echo Point, where the hills bounce your voice back." },
      { name: "Kundala Lake", text: "A tranquil reservoir amid lush greenery, famous for Shikara boat rides and seasonal cherry blossoms." },
      { name: "KDHP Tea Museum (Nallathanni Estate)", text: "Munnar's colonial tea heritage, with live tea-processing demonstrations and freshly brewed highland teas to sample." },
      { name: "Kolukkumalai Tea Estate", text: "Reached by an early-morning off-road jeep safari, this is the world's highest organic tea plantation, known for sunrise views over a sea of clouds." },
      { name: "Waterfalls & viewpoints", text: "Cheeyappara (a seven-tiered cascade), Valara and Attukad waterfalls, plus sunset views from Pothamedu Viewpoint and Lockhart Gap." },
    ],
    closing:
      "Planning your Munnar getaway? Book a customized, hassle-free Munnar land package with YANBU Travel, backed by verified hilltop resorts, private chauffeur-driven transfers, and 24/7 customer support.",
  },
  {
    slug: "alleppey",
    name: "Alleppey",
    tagline: "The Venice of the East",
    image: "/images/alleppey.jpg",
    summary:
      "Palm-fringed canals, emerald paddy fields and iconic houseboat cruises: the soul of Kerala's backwater experience.",
    bestTime: "October to March for breezy backwater cruises and clear sunsets; June to September for monsoon greenery and snake boat races.",
    duration: "1 to 2 nights",
    intro:
      "Famous worldwide for its tranquil palm-fringed canals, emerald paddy fields, and iconic houseboat cruises, Alleppey (Alappuzha) is the soul of Kerala's backwater experience. Whether you are drifting past rustic riverside villages on a traditional Kettuvallam, paddling through narrow waterways at sunrise, or watching the sun dip into the Arabian Sea, Alleppey offers a slow, restorative rhythm unlike anywhere else. With YANBU Travel's trusted houseboat partners, lakeside resorts, and private ground transfers, every moment on the water and shore is seamless and worry-free.",
    attractions: [
      { name: "Backwaters & houseboat cruises", text: "Sail Vembanad Lake and Punnamada Lake aboard a traditional wooden houseboat, with freshly prepared Kerala cuisine on board." },
      { name: "Kuttanad", text: "The Rice Bowl of Kerala, where farming is done below sea level. A morning Shikara or canoe ride runs past paddy fields, duck farms and historic churches." },
      { name: "Alappuzha Beach & historic pier", text: "Golden sands framed by palm groves and the remnants of a 19th-century pier, ideal for evening walks and sunsets." },
      { name: "Alappuzha Lighthouse", text: "Built in 1862 just steps from the beach, with panoramic views of the coastline and town from the top." },
      { name: "Pathiramanal Island", text: "A 10-acre island reached only by boat across Vembanad Lake, a haven for birdwatchers." },
      { name: "Marari Beach", text: "A quieter, unspoiled shoreline north of town, good for peaceful stays, Ayurvedic wellness and watching fishermen bring in the morning catch." },
      { name: "Heritage & cultural landmarks", text: "Krishnapuram Palace with its Gajendramoksham mural, the Ambalappuzha Sri Krishna Temple known for its Palpayasam, and the Revi Karunakaran Memorial Museum." },
    ],
    closing:
      "Ready to drift through Kerala's iconic backwaters? Book your tailored Alleppey houseboat and land package with YANBU Travel, backed by verified houseboats, smooth private transfers, and 24/7 customer support.",
  },
  {
    slug: "wayanad",
    name: "Wayanad",
    tagline: "The Green Paradise of North Kerala",
    image: "/images/wayanad.jpg",
    summary:
      "Misty mountains, ancient history, wildlife sanctuaries and spice plantations in the Western Ghats of northern Kerala.",
    bestTime: "October to May for crisp weather, safaris and trekking; June to September for monsoon mist and full waterfalls.",
    duration: "2 to 3 nights",
    intro:
      "Nestled high in the Western Ghats of northern Kerala, Wayanad is an enchanting blend of misty mountains, ancient history, dense wildlife sanctuaries, and lush spice plantations. True to its name, derived from Vayal Nadu (\"Land of Paddy Fields\"), this tranquil highland district captivates families, adventure seekers, and nature lovers with its cool climate, roaring waterfalls, and rich tribal heritage. With YANBU Travel's trusted resort partnerships across Wayanad and dedicated chauffeur-driven ground transfers, you can explore every hidden valley and forest trail in complete safety and comfort.",
    attractions: [
      { name: "Edakkal Caves", text: "Ancient rock shelters atop Ambukuthi Hill with Neolithic petroglyphs and sweeping valley views." },
      { name: "Banasura Sagar Dam", text: "India's largest earthen dam, set against the Banasura Hills, with speed boating among small green islands." },
      { name: "Chembra Peak & Heart-Shaped Lake", text: "Wayanad's highest peak, with a guided trek to Hridaya Saras, a perennial heart-shaped lake surrounded by grasslands and mist." },
      { name: "Wayanad Wildlife Sanctuary (Muthanga & Tholpetty)", text: "Part of the Nilgiri Biosphere Reserve, with jeep safaris to spot elephants, spotted deer, gaur, peacocks and exotic birds." },
      { name: "Pookode Lake", text: "A freshwater lake ringed by evergreen forest, with pedal-boating, an aquarium and a nearby craft and spice market." },
      { name: "Soochipara & Meenmutty waterfalls", text: "Three-tiered cascades through dense jungle, with natural pools and forest walking trails." },
      { name: "Kuruva Island", text: "A protected 950-acre river delta on the Kabini River with bamboo groves, rare orchids and bamboo raft rides." },
      { name: "Lakkidi Viewpoint & Ghat Pass", text: "The Gateway to Wayanad, above nine hairpin bends, with sunrise and sunset views over mist-clad valleys." },
    ],
    closing:
      "Ready to escape into Wayanad's misty hills? Book your customized Wayanad land package with YANBU Travel, backed by verified hilltop resorts, private transfers, and 24/7 customer support.",
  },
];

export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}
