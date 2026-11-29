const MASTERWORKS = [
  // Domain 1: Fine Art & Folk Paintings
  { id: "PL-01", domain: "folk", title: "Traditional Madhubani Surya", medium: "Fine-Line Ink & Folk Pigment", lens: "Symmetrical solar rays, concentric lotus borders, and rhythmic dot work celebrating Mithila heritage.", file: "images/WhatsApp Image 2026-11-29 at 16.59.59.jpeg" },
  { id: "PL-02", domain: "folk", title: "Crimson Madhubani Ganesha", medium: "Folk Linework & Acrylic", lens: "Bold vermilion curves balanced against sacred leaf borders and festive hanging bells.", file: "images/WhatsApp Image 2026-11-29 at 17.07.11.jpeg" },
  { id: "PL-03", domain: "folk", title: "Ganesha in Sunset Gradient", medium: "Acrylic & Fine Ink on Canvas", lens: "Warm ochre-to-crimson blending framing tranquil monochrome linework and a scarlet hibiscus.", file: "images/WhatsApp Image 2026-11-29 at 17.02.38 (1).jpeg" },
  { id: "PL-04", domain: "folk", title: "Flute-Playing Krishna in Gold", medium: "Acrylic & Gold Accents", lens: "Luminous golden halo, delicate floral garlands, and serene facial expression in soft washes.", file: "images/WhatsApp Image 2026-11-29 at 17.02.39.jpeg" },
  { id: "PL-05", domain: "folk", title: "Sparrow on Blue Pottery Urn", medium: "Acrylic & Gold Leaf on Canvas", lens: "Crisp Jaipur cobalt motifs contrasted against warm saffron light and delicate feather strokes.", file: "images/WhatsApp Image 2026-11-29 at 17.00.03.jpeg" },
  { id: "PL-06", domain: "folk", title: "Mason Jar of Glass Marbles", medium: "Realism & Glass Reflection Study", lens: "Layered light refraction through curved glass and vivid swirling spheres.", file: "images/WhatsApp Image 2026-11-29 at 17.02.51 (1).jpeg" },
  { id: "PL-07", domain: "folk", title: "Trio of Roses in Glow", medium: "Impressionist Acrylic on Canvas", lens: "Soft pastel atmospheric backdrop letting warm coral and ivory petals breathe.", file: "images/WhatsApp Image 2026-11-29 at 17.02.50.jpeg" },
  { id: "PL-08", domain: "folk", title: "Vibrant Tulip Garden", medium: "Gouache Botanical Brushwork", lens: "Fluid directional brushstrokes capturing upward botanical movement and petal volume.", file: "images/WhatsApp Image 2026-11-29 at 17.02.41 (1).jpeg" },
  { id: "PL-09", domain: "folk", title: "Alpine Chalet & Wildflowers", medium: "Textured Acrylic Landscape", lens: "Atmospheric mountain perspective paired with stippled wildflower foreground textures.", file: "images/WhatsApp Image 2026-11-29 at 17.00.02 (1).jpeg" },
  { id: "PL-10", domain: "folk", title: "Pastel Roller Bird Study", medium: "Layered Acrylic on Canvas", lens: "Soft plumage transitions and deep forest bokeh highlighting alert focal expression.", file: "images/WhatsApp Image 2026-11-29 at 17.02.31.jpeg" },
  { id: "PL-11", domain: "folk", title: "Roses in Cobalt Blue Vase", medium: "Still-Life Floral Painting", lens: "Classic warm-and-cool color harmony anchoring crimson and golden blooms.", file: "images/WhatsApp Image 2026-11-29 at 17.02.32 (1).jpeg" },
  { id: "PL-12", domain: "folk", title: "Moored Boat & Rippling Canal", medium: "Gouache Water Reflection Study", lens: "Organic liquid reflections and an overhead perspective of quiet stillness.", file: "images/WhatsApp Image 2026-11-29 at 17.07.06 (1).jpeg" },
  { id: "PL-13", domain: "folk", title: "Sunlit Corner & Broom Study", medium: "Interior Perspective in Gouache", lens: "Diagonal shafts of afternoon light transforming an everyday corner into geometry.", file: "images/WhatsApp Image 2026-11-29 at 17.07.06.jpeg" },
  { id: "PL-14", domain: "folk", title: "Morning Sink & Tile Reflections", medium: "Everyday Still-Life in Gouache", lens: "Translucent running water and tiled grid perspective observed with quiet charm.", file: "images/WhatsApp Image 2026-11-29 at 17.07.11 (1).jpeg" },
  { id: "PL-15", domain: "folk", title: "Geode & Agate Mineral Slices", medium: "Concentric Banding on Canvas", lens: "Rhythmic earth-toned striations and crystalline rings celebrating natural geology.", file: "images/WhatsApp Image 2026-11-29 at 17.02.38.jpeg" },

  // Domain 2: Pastels & Color Blending
  { id: "PL-16", domain: "pastels", title: "Cobblestone Courtyard & Steps", medium: "Textured Oil Pastel Landscape", lens: "Sun-drenched Mediterranean stonework, climbing bougainvillea, and warm shadow play.", file: "images/WhatsApp Image 2026-11-29 at 17.07.10.jpeg" },
  { id: "PL-17", domain: "pastels", title: "Blue Canal & Archway Bridge", medium: "Color Pencil & Pastel Perspective", lens: "Cool cobalt reflections mirrored beneath a classic European stone arch.", file: "images/WhatsApp Image 2026-11-29 at 17.07.07.jpeg" },
  { id: "PL-18", domain: "pastels", title: "Dew-Drop Red Apples Study", medium: "Layered Color-Pencil Shading", lens: "Burnished crimson gradients and crisp specular highlights bringing water droplets to life.", file: "images/WhatsApp Image 2026-11-29 at 17.02.41.jpeg" },
  { id: "PL-19", domain: "pastels", title: "Veer Hanuman on Black Sheet", medium: "Oil Pastels on Black Paper", lens: "Fiery saffron and gold strokes emerging dramatically from deep negative space.", file: "images/WhatsApp Image 2026-11-29 at 17.02.43.jpeg" },
  { id: "PL-20", domain: "pastels", title: "Graceful Flamingo in Pastels", medium: "Blended Soft & Oil Pastels", lens: "Sweeping S-curve neck posture and layered coral-ochre feather strokes.", file: "images/WhatsApp Image 2026-11-29 at 17.02.44.jpeg" },
  { id: "PL-21", domain: "pastels", title: "Winding Valley & Misty Peaks", medium: "Atmospheric Pastel Shading", lens: "Soft aerial perspective fading emerald hillsides into pale mountain mist.", file: "images/WhatsApp Image 2026-11-29 at 17.02.46.jpeg" },
  { id: "PL-22", domain: "pastels", title: "Colorful Glass Marbles Study", medium: "Sphere Highlights & Color Blending", lens: "Playful study of overlapping spherical volume, shadow depth, and gloss.", file: "images/WhatsApp Image 2026-11-29 at 17.02.39 (1).jpeg" },
  { id: "PL-23", domain: "pastels", title: "Woman with Earthen Pot", medium: "Figurative Oil Pastel Blending", lens: "Flowing rainbow drapery lines and expressive figurative grace.", file: "images/WhatsApp Image 2026-11-29 at 17.02.40.jpeg" },

  // Domain 3: Graphite, Stippling & Line Art
  { id: "PL-24", domain: "graphite", title: "Moonlit Trees & Lake Reflection", medium: "Monochrome Wash & Linework", lens: "Delicate brush foliage mirrored across still silver water beneath a quiet moon.", file: "images/WhatsApp Image 2026-11-29 at 17.07.10 (1).jpeg" },
  { id: "PL-25", domain: "graphite", title: "Stippled Macaw Parrot Study", medium: "Fine-Liner Ink Stippling", lens: "Thousands of hand-placed ink dots sculpting layered plumage without a single blended stroke.", file: "images/WhatsApp Image 2026-11-29 at 17.02.41 (2).jpeg" },
  { id: "PL-26", domain: "graphite", title: "Refraction Portrait in Glass", medium: "Graphite & Ink Optical Study", lens: "Surreal visual distortion exploring how water bends facial proportion and light.", file: "images/WhatsApp Image 2026-11-29 at 17.02.44 (1).jpeg" },
  { id: "PL-27", domain: "graphite", title: "Vintage Bicycle Monochrome", medium: "Ink Wash & Perspective Linework", lens: "Crisp spoke geometry set against weathered tonal ink washes.", file: "images/WhatsApp Image 2026-11-29 at 17.02.49.jpeg" },
  { id: "PL-28", domain: "graphite", title: "Heritage Haveli Doorway", medium: "Architectural Pen Cross-Hatching", lens: "Intricate scalloped arches and weathered wood grain built through directional hatching.", file: "images/WhatsApp Image 2026-11-29 at 17.02.32.jpeg" },
  { id: "PL-29", domain: "graphite", title: "Block-Printed Sparrow Kraft Bag", medium: "Hand-Carved Linocut Printmaking", lens: "High-contrast carved relief textures printed directly onto raw eco-kraft paper.", file: "images/WhatsApp Image 2026-11-29 at 17.00.19.jpeg" },

  // Domain 4: 3D Clay, Mirrors & Tactile Crafts
  { id: "PL-30", domain: "crafts", title: "Kingfisher & Butterfly Mirror", medium: "Hand-Sculpted 3D Clay Relief", lens: "Tactile botanical blooms and sculpted songbirds framing a reflective circular mirror.", file: "images/WhatsApp Image 2026-11-29 at 17.00.01 (1).jpeg" },
  { id: "PL-31", domain: "crafts", title: "Abstract Face Sculpted Planter", medium: "Molded Clay Relief on Planter", lens: "Playful cubist facial contours and vivid color-blocked ceramic sculpture.", file: "images/WhatsApp Image 2026-11-29 at 16.59.59 (1).jpeg" },
  { id: "PL-32", domain: "crafts", title: "Floral Relief Clay Planter", medium: "3D Botanical Clay on Ceramic", lens: "Hand-carved petals and beaded relief bands bringing folk craft into living spaces.", file: "images/WhatsApp Image 2026-11-29 at 17.00.00.jpeg" },
  { id: "PL-33", domain: "crafts", title: "Rainbow Meadow Stitched Frame", medium: "Mixed-Media Acrylic & Embroidery", lens: "Painted landscape woven with tactile French-knot blossoms and stitched geometric borders.", file: "images/WhatsApp Image 2026-11-29 at 17.00.00 (1).jpeg" },
  { id: "PL-34", domain: "crafts", title: "Woodland Deer & Bluebirds", medium: "Layered Textured Relief Craft", lens: "Multi-layered forest silhouettes and shimmering autumn foliage textures.", file: "images/WhatsApp Image 2026-11-29 at 17.00.01.jpeg" }
];

const STUDENT_WORKS = [
  { id: "ST-01", title: "Incredible India Cultural Montage", medium: "Fine-Line & Color Pencils", lens: "Harmonious storytelling weaving monuments, classical dance, and swirling motifs.", file: "images/WhatsApp Image 2026-11-29 at 17.04.05.jpeg" },
  { id: "ST-02", title: "Flight to Freedom — Hrishi", medium: "Oil Pastel & Charcoal Silhouette", lens: "Expressive tricolour sky blending paired with bold silhouette contrast.", file: "images/WhatsApp Image 2026-11-29 at 17.04.06.jpeg" },
  { id: "ST-03", title: "Flight to Freedom — Vaishali", medium: "Smooth Oil Pastel Blending", lens: "Soft luminous halo around an open cage celebrating creative liberation.", file: "images/WhatsApp Image 2026-11-29 at 17.04.07.jpeg" },
  { id: "ST-04", title: "Flight to Freedom — Vanshika", medium: "Freehand Linework & Pastels", lens: "Confident freehand curves and smooth horizon color transitions.", file: "images/WhatsApp Image 2026-11-29 at 17.04.08.jpeg" },
  { id: "ST-05", title: "Air Force Flypast — Hrishi", medium: "Monument Perspective & Pastels", lens: "Dynamic diagonal motion trails balanced by architectural monument sketching.", file: "images/WhatsApp Image 2026-11-29 at 17.04.11.jpeg" },
  { id: "ST-06", title: "Sunrise & Ashoka Chakra — Vanshika", medium: "Warm Sunset Pastel Blending", lens: "Rich saffron-to-gold sky gradient framing a spirited human silhouette.", file: "images/WhatsApp Image 2026-11-29 at 17.04.12 (1).jpeg" },
  { id: "ST-07", title: "Blowing Rainbow Bubbles", medium: "Straw Blow-Painting & Silhouette", lens: "Spontaneous watercolor dispersion contrasted against a crisp dark silhouette.", file: "images/WhatsApp Image 2026-11-29 at 17.04.03.jpeg" },
  { id: "ST-08", title: "Doves Carrying the Tricolour", medium: "Symmetrical Bird Sketch & Pastels", lens: "Balanced wing symmetry and gentle pastel shading.", file: "images/WhatsApp Image 2026-11-29 at 17.04.05 (1).jpeg" },
  { id: "ST-09", title: "Peace Doves & National Flag", medium: "Oil Pastel & Dot Highlights", lens: "Playful diagonal composition accented with rhythmic white dot textures.", file: "images/WhatsApp Image 2026-11-29 at 17.04.05 (2).jpeg" },
  { id: "ST-10", title: "Winter Elf & Apple Orchard", medium: "Color Pencil Shading Study", lens: "Imaginative storybook character framing and layered color-pencil foliage.", file: "images/WhatsApp Image 2026-11-29 at 17.04.02.jpeg" }
];

function renderArtCards(list, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = list
    .map(
      (item) => `
      <article class="art-card" data-file="${item.file}" data-id="${item.id}" data-title="${item.title}" data-medium="${item.medium}" data-lens="${item.lens}">
        <div>
          <div class="art-mat">
            <img src="${item.file}" alt="${item.title}" loading="lazy" />
          </div>
          <div class="art-plaque">
            <h3>${item.title}</h3>
            <span>${item.id}</span>
          </div>
          <p class="art-medium">${item.medium}</p>
          <p class="art-lens">${item.lens}</p>
        </div>
      </article>
    `
    )
    .join("");
}

document.addEventListener("click", (e) => {
  const card = e.target.closest(".art-card");
  const lb = document.getElementById("lightbox");
  if (card && lb) {
    document.getElementById("lbImg").src = card.dataset.file;
    document.getElementById("lbId").textContent = card.dataset.id;
    document.getElementById("lbTitle").textContent = card.dataset.title;
    document.getElementById("lbMedium").textContent = card.dataset.medium;
    const lbLens = document.getElementById("lbLens");
    if (lbLens) lbLens.textContent = card.dataset.lens;
    lb.hidden = false;
  }
  if (e.target.id === "lbClose" || e.target.id === "lightbox") {
    if (lb) lb.hidden = true;
  }
});

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => navMenu.classList.toggle("open"));
}