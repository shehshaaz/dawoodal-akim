export const DATA = {
  name: "Dawoodal Akim", role: "Interior & Architecture Designer", email: "dawoodalakm@gmail.com", phone: "9605338711",
  intro: "Civil engineering diploma holder turned interior and architecture designer. I plan spaces from structure to finish, and I have managed freelance projects for two years.",
  education: [["2026", "Master Diploma in Interior & Architecture Design", "CADD Centre, Kasargod"], ["2025", "Diploma in Civil Engineering", "PA Polytechnic"], ["2021", "PUC", "GHSS Uppala"], ["2019", "SSLC", "GHSS Uppala"]],
  certs: [["2022", "Digital Marketing", "Avodha, Kochi"], ["", "Digital Marketing, Google Certification", ""], ["", "Desktop Publishing", ""]]
};

export const NAV = [["top", "Home"], ["about", "About"], ["education", "Education"], ["skills", "Skills"], ["experience", "Experience"], ["projects", "Projects"], ["contact", "Contact"]];

// [name, letter, light colour, dark colour] for the 3D software icons
export const SOFT = [["AutoCAD", "A", "#f0524a", "#8c1612"], ["SketchUp", "S", "#4d9be8", "#17427a"], ["3ds Max", "3", "#35c8cf", "#0c6a72"], ["V-Ray", "V", "#f8b13a", "#a65a05"], ["Photoshop", "Ps", "#3bb0ff", "#06284a"], ["Illustrator", "Ai", "#ffa51f", "#5a2200"], ["Excel", "X", "#2fb574", "#0a5a34"], ["STAAD Pro", "St", "#7d8bea", "#222d7c"]];

// Each project: title, meta, text, chips, pages [[imageKey, caption]], optional palette.
// Optional panoramaImage: exact JPEG filename in src/assets/panoramas/.
// Optional panoramaYaw and panoramaPitch: starting angles in degrees.
// No panorama assets were supplied, so tours stay hidden until genuine exports are added.
export const PROJECTS = [
  { title: "Bedroom design, SketchUp to render", meta: "3D modelling and visualisation", text: "A timber-panelled bedroom with a sage green textured wall, a fluted dark headboard wall, twin pendant lights, full-height curtains and a tall wardrobe. The sheets show the finished render, the SketchUp model and the side, back, top and front views.",
    chips: ["SketchUp", "3D render", "Wall panelling", "Pendant lighting"], pages: [["r1", "Final render"], ["sk1", "SketchUp model"], ["sk2", "Side, back, top and front views"]] },
  { title: "Minimal bedroom render", meta: "3D visualisation", text: "A calm bedroom with white wall mouldings, an upholstered bed, floating bedside units, roman blinds, cove lighting and a veined marble floor.",
    chips: ["Wall mouldings", "Cove lighting", "Roman blinds", "Marble flooring"], pages: [["r2", "Bedroom render"]] },
  { title: "Kitchen design", meta: "3D visualisation", text: "An L-shaped kitchen with textured timber cabinets, taupe base units, a dark marble backsplash, black appliances and an LED strip ceiling detail.",
    chips: ["Textured timber", "Marble backsplash", "LED strip ceiling", "Built-in appliances"], pages: [["k1", "Front view"], ["k2", "Corner view"]] },
  { title: "Bedroom interior drawings", meta: "Client Ashwin · 27/11/2026 · Dreamzone IAD batch", text: "Two layout options, Plan A and Plan B, for a 534 × 467 cm bedroom, with elevations of the wardrobe wall (295 × 280 cm) and the window wall (267 × 200 cm). All dimensions in cm.",
    chips: ["AutoCAD", "Plans", "Elevations"], pages: [["b1", "Plan A, Plan B, elevations AA and BB"]] },
  { title: "Cafe renovation", meta: "HFC MIO Pastry Cafe · 07/09/2026 · Dreamzone IAD batch", text: "Renovation of a narrow pastry cafe, about 604 × 988 cm. The set covers the existing plan, the proposed furniture layout with banquette seating, 3, 4 and 2 seater tables and a high-top table, flooring, ceiling lighting, elevations and a cabinet section. All dimensions in cm.",
    chips: ["Statuario marble tables", "Solid wood mahogany chairs", "PU fabric sofa", "Marine plywood counters", "60×60 matt ceramic tile", "COB spot, LED strip and pendant lights"],
    pages: [["c1", "Existing plan"], ["c2", "Existing dimension plan"], ["c3", "Proposed furniture plan"], ["c4", "Furniture dimension plan"], ["c5", "Flooring layout"], ["c6", "Ceiling and lighting layout"], ["c7", "Elevation AA"], ["c8", "Elevation BB"], ["c9", "Detailed section drawing"]] },
  { title: "Residential project, plans and layouts", meta: "Dreamzone IAD batch · 27/11/2026 to 12/12/2026", text: "A ground plus first floor house on a plot reached by a 3 m wide road, about 1282 × 1365 cm overall. The set has the site plan, ground and first floor plans (centre hall, living, family living, kitchen, prayer room, bedrooms, sit-outs, open courtyard and terrace), a furniture layout and an electrical layout with lighting, fans, switches and AC points. All dimensions in cm.",
    chips: ["Site plan", "Floor plans", "Furniture layout", "Electrical layout", "Mahogany chairs", "Statuario marble tables", "PU fabric sofa", "Italian marble counters"],
    pages: [["p1", "Site plan"], ["p2", "Ground and first floor plans"], ["p3", "Furniture layout"], ["p4", "Electrical layout"]] },
  { title: "Living & natural area mood board", meta: "Concept and material selection", text: "Lush, organic textures with sun-drenched hues, blending natural outdoor elements with comfortable modern living.",
    chips: ["Vitrified tile flooring", "Linen finish sofa", "Wooden wall panel", "Velvet fabric sofa", "Wooden finish veneer"],
    palette: ["6C462A", "966741", "661A0F", "AEA59B", "414826", "717B4E", "DBD2C8"], pages: [["m1", "Mood board"]] },
  { title: "Hand drawing & sketching", meta: "Foundation studies", text: "Pencil work covering construction detailing, shading, rendering, sciography, lettering and site analysis.",
    chips: ["Staircase detail", "Pencil shading", "Pencil rendering", "Sciography", "Lettering", "Site analysis"],
    pages: [["d1", "Staircase"], ["d2", "Pencil shading"], ["d3", "Pencil rendering"], ["d4", "Sciography"], ["d5", "Lettering"], ["d6", "Site analysis"]] }
];

// Background render per project, and which projects are drawings (contained images on the dark background)
const BG = ["r1", "r2", "k1", "r2", "k2", "r1", "r2", "k2"];
PROJECTS.forEach((p, i) => { p.bg = BG[i]; p.draw = [3, 4, 5, 6, 7].includes(i); });
