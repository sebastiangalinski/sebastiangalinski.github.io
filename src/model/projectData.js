export const projects = [
  {
    id: "life-memo",
    year: 2026,
    month: 9,
    title: "LifeMemo",
    duration: "2 months",
    collaborators: "Pearl Dawar, Hugo Fridén, Mimmi Svensson",
    keywords: ["UX Design", "Interaction Design", "User-centered Design", "Prototyping"],
    tools: ["React", "Figma", "Github"],
    preview: {
      type: "image",
      src: "/images/lifememo-preview.png",
      alt: "LifeMemo home screen showing memory prompts and activity ideas"
    },
    description:
      "A design project focused on capturing and revisiting meaningful moments through a simple, personal web experience. Developed in a team of four, with an emphasis on user-centered design and iterative prototyping to create an intuitive and engaging interface.",
    links: []
  },
  {
    id: "drivr",
    year: 2026,
    month: 6,
    title: "driVR: A Driving Simulation in VR",
    duration: "6 months",
    collaborators: "Lauren Endler, Einar Harri, Elvira Lundin, Noor Fouad Raheem",
    keywords: ["Virtual Reality (VR)", "XR Development", "3D Simulation", "Interaction Design", "User Experience Evaluation"],
    tools: ["Godot", "GDScript", "OpenXR", "Meta Quest 2, Github"],
    preview: {
      type: "image",
      src: "/images/drivr-preview.png",
      alt: "Inside the VR driving simulation, showing a car dashboard and road"
    },
    description:
      "A VR driving simulation developed in a group of five to investigate how Virtual Reality can complement traditional driving-theory education. The project compared user experiences across VR and traditional learning methods, with my contributions focused on developing driving scenarios and implementing features to enhance the user experience.",
    links: [
      {
        label: "View Repository",
        href: "https://github.com/einhar1/driVR"
      },
      {
        label: "Project report",
        disabled: true
      },
      {
        label: "Demo",
        href: "/videos/drivr-demo.mp4",
        video: true,
        videoTitle: "driVR demo"
      }
    ]
  },
  {
    id: "interpolation-perception-investigation",
    year: 2026,
    month: 5,
    title: "Interpolation Perception Investigation",
    duration: "2 months",
    keywords: ["Real-time 3D", "Movement Interpolation", "Game Feel", "User Study"],
    tools: ["Unity", "C#", "Github"],
    preview: {
      type: "video",
      src: "/videos/interpolation-preview.mp4",
      title: "Interpolation project preview"
    },
    description:
      "An investigation into how different movement-smoothing and interpolation techniques affect perceived responsiveness and game feel. Implemented and compared techniques across turret rotation, tank movement, and camera control.",
    links: [
      {
        label: "View Repository",
        href: "https://github.com/sebastiangalinski/DH2323-Interpolation"
      }
    ]
  },
  {
    id: "caustics",
    year: 2026,
    month: 3,
    title: "Caustics Simulation in Blender",
    duration: "3 months",
    collaborators: "Emil Embretsén",
    keywords: ["Computer Graphics", "Procedural Geometry", "Light Simulation", "Refraction, Rendering"],
    tools: ["Blender"],
    preview: {
      type: "video",
      src: "/videos/caustics.mp4",
      title: "Caustics simulation preview"
    },
    description:
      "A computer graphics project simulating caustics: light patterns formed by reflection and refraction. Developed in a team of two, using Blender Geometry Nodes to simulate light refraction through a procedural water surface, with a focus on evaluating the accuracy and performance of the simulation.",
    links: [
      {
        label: "Project Blog",
        href: "https://sebastiangalinski.github.io/DD1354-project/"
      },
      {
        label: "Demo",
        href: "/videos/caustics.mp4",
        video: true,
        videoTitle: "Caustics result"
      }
    ]
  },
  {
    id: "countryguessr",
    year: 2025,
    month: 12,
    title: "CountryGuessr: A Geography-based Web Game",
    duration: "2 months",
    collaborators: "Lauren Endler, Noor Fouad Raheem",
    keywords: ["Web Development", "Software Architecture", "Model-View-Presenter (MVP)", "UI Development", "Usability", "Game Development"],
    tools: ["JavaScript", "HTML", "CSS", "Firebase", "Github"],
    preview: {
      type: "image",
      src: "/images/countryguessr-preview.png",
      alt: "CountryGuessr game landing page"
    },
    description:
      "An interactive browser-based game designed to test and improve geographical knowledge. Built in a team of three, with responsibility for maintaining a Model-View-Presenter architecture and improving usability through features such as smarter sorting based on relevant letters.",
    links: [
      {
        label: "View Repository",
        href: "https://gits-15.sys.kth.se/iprog-students/endler-maim-nfraheem-sebgal-HT25-Project"
      }
    ]
  },
  {
    id: "waste-classification",
    year: 2025,
    month: 6,
    title: "Real Waste Classification",
    duration: "2 months",
    collaborators:
      "Mehmet Kücükler, Noor Fouad Raheem, Jacklyn Spencer",
    keywords: ["Machine Learning", "Supervised Learning", "Classification", "Random Forest", "Model Evaluation"],
    tools: ["Python", "Numpy", "Scikit-learn", "Github"],
    preview: {
      type: "image",
      src: "/images/waste-classification-preview.png",
      alt: "Confusion matrices comparing waste classification models with 512 and 15 dimensions"
    },
    description:
      "A machine learning project using a real-waste dataset to classify waste into different categories. Developed in a team of four, with a focus on building and evaluating a Random Forest classifier through performance analysis and model validation.",
    links: []
  },
    {
    id: "asteroids",
    year: 2025,
    month: 3,
    title: "Asteroids",
    duration: "3 months",
    collaborators: "Oscar Nordén",
    keywords: ["Physical Computing", "Tangible Interaction", "Sensor Integration", "Interactive Prototyping"],
    tools: ["Arduino", "Processing", "Sensors"],
    preview: {
      type: "image",
      src: "/images/asteroids-preview.gif",
      alt: "Asteroids game running beside its physical sensor controller"
    },
    description:
      "An interactive game controlled through a physical box, allowing everyday objects to become inputs for dodging obstacles on screen. Built using Arduino, Processing, and a variety of sensors.",
    links: [
      {
        label: "Demo",
        href: "/videos/asteroids-demo.mp4",
        video: true,
        videoTitle: "Asteroids demo"
      }
    ]
  },
  {
    id: "nordic-gambit",
    year: 2024,
    month: 3,
    title: "The Nordic Gambit: An Interactive Documentary",
    duration: "6 months",
    collaborators:
      "Gustav Berg von Linde, Judy Florence, Viktor Järnström, Vincent Kumar, Ridwan Olaleye Ibrahim, Refia Sargin",
    keywords: ["Interaction Design", "Interactive Storytelling", "Branching Narratives", "Narrative Design"],
    tools: ["Stornaway"],
    preview: {
      type: "image",
      src: "/images/nordic-gambit-preview.png",
      alt: "The Nordic Gambit interactive documentary title screen"
    },
    description:
      'As part of a seven-person team, we created an interactive documentary exploring Sweden during World War II through alternative "what if" scenarios. As the interaction designer, I connected the different narrative paths and helped ensure a coherent storyline throughout the experience.',
    links: [],
    interactive: true,
    interactiveLabel: "interactive documentary"
  }
];

export function sortProjectsByDate(projectList) {
  return [...projectList].sort((first, second) =>
    second.year - first.year ||
    second.month - first.month ||
    first.title.localeCompare(second.title)
  );
}