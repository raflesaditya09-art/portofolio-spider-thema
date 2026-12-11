// Data cadangan: dipakai kalau Supabase belum dikonfigurasi atau gagal dimuat.
const NESTED = [
  [
    "Web Development",
    "fa-solid fa-code",
    [
      ["HTML", "MARKUP LANGUAGE", "fa-brands fa-html5", 90],
      ["CSS", "STYLE SHEET", "fa-brands fa-css3-alt", 85],
      ["JavaScript", "PROGRAMMING", "fa-brands fa-js", 75],
      ["Bootstrap", "CSS FRAMEWORK", "fa-brands fa-bootstrap", 80],
      ["Figma", "UI/UX DESIGN", "fa-brands fa-figma", 80],
    ],
  ],
  [
    "IoT & Embedded Systems",
    "fa-solid fa-microchip",
    [
      ["Arduino", "MICROCONTROLLER", "fa-solid fa-microchip", 70],
      ["C/C++", "PROGRAMMING", "fa-solid fa-terminal", 60],
      ["IoT", "INTERNET OF THINGS", "fa-solid fa-wifi", 65],
      [
        "Sensor Integration",
        "SENSOR & HARDWARE",
        "fa-solid fa-tower-broadcast",
        65,
      ],
    ],
  ],
  [
    "Programming & Computer Vision",
    "fa-solid fa-brain",
    [
      ["Python", "PROGRAMMING", "fa-brands fa-python", 70],
      ["OpenCV", "COMPUTER VISION", "fa-solid fa-eye", 60],
      ["MediaPipe", "AI FRAMEWORK", "fa-solid fa-hand", 55],
    ],
  ],
  [
    "Tools & Environment",
    "fa-solid fa-toolbox",
    [
      ["Git & GitHub", "VERSION CONTROL", "fa-brands fa-git-alt", 75],
      ["VS Code", "CODE EDITOR", "fa-solid fa-laptop-code", 90],
      ["Arduino IDE", "DEVELOPMENT TOOL", "fa-solid fa-microchip", 70],
      ["Laragon", "LOCAL SERVER", "fa-solid fa-server", 70],
      [
        "Cisco Packet Tracer",
        "NETWORK SIMULATOR",
        "fa-solid fa-network-wired",
        65,
      ],
      ["Vercel", "DEPLOYMENT", "fa-solid fa-cloud", 70],
      ["InfinityFree", "FREE HOSTING", "fa-solid fa-globe", 65],
      ["Antigravity", "AI CODE EDITOR", "fa-solid fa-wand-magic-sparkles", 60],
      ["React Bits", "UI COMPONENTS", "fa-brands fa-react", 55],
      ["Bizagi Modeler", "BPMN MODELING", "fa-solid fa-diagram-project", 60],
      ["draw.io", "DIAGRAM TOOL", "fa-solid fa-shapes", 70],
    ],
  ],
];

export const FALLBACK_SKILL_CATEGORIES = NESTED.map(([heading, icon], i) => ({
  id: `c${i}`,
  heading,
  icon,
  sort_order: i + 1,
}));

export const FALLBACK_SKILLS = NESTED.flatMap(([, , items], i) =>
  items.map(([name, description, icon, level], j) => ({
    id: `c${i}-s${j}`,
    category_id: `c${i}`,
    name,
    description,
    icon,
    level,
    sort_order: j + 1,
  })),
);
