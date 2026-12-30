/* Single source of truth for project content. Plain text only; no HTML. */
window.PORTFOLIO_PROJECTS = [
  {
    "title": "Auto-Air Smart Fan",
    "slug": "autoair",
    "client": "South Dakota Mines",
    "category": "Academic",
    "shortDescription": "A first-place face-tracking fan that brought mechanical design, computer vision, and servo control into one working system.",
    "highlights": [
      {
        "label": "Role",
        "value": "Team lead"
      },
      {
        "label": "Result",
        "value": "First place"
      },
      {
        "label": "System",
        "value": "Mechanical + embedded"
      }
    ],
    "fullDescription": [
      {
        "heading": "The goal",
        "paragraphs": [
          "Auto-Air is a smart fan designed to follow a user automatically. Our goal was to build a complete working system rather than a disconnected set of mechanical and electrical parts."
        ],
        "items": []
      },
      {
        "heading": "How the system worked",
        "paragraphs": [
          "A camera mounted at the center of the fan supplied video to a Raspberry Pi running OpenCV. The Raspberry Pi detected a face and converted its position into direction data. An Arduino then used that data to command the servos and turn the fan toward the user.",
          "The finished prototype combined a 3D-printed housing, the camera and control hardware, servo-driven movement, and a web interface."
        ],
        "items": []
      },
      {
        "heading": "The main design challenge",
        "paragraphs": [
          "The fan could detect a face, but reacting to every small change made the mechanism oscillate. That movement made the experience less useful and could increase mechanical wear. Stabilizing the tracking required treating the software response and the physical mechanism as one system."
        ],
        "items": []
      },
      {
        "heading": "My role and result",
        "paragraphs": [
          "As team lead, I helped coordinate the mechanical design, embedded controls, and system integration needed to produce a working prototype. The project earned first place in the class.",
          "The project strengthened my ability to lead a small team and reinforced how closely mechanical behavior, controls, and software affect one another in a complete product."
        ],
        "items": []
      }
    ],
    "services": [
      "Team lead"
    ],
    "technologies": [
      "Raspberry Pi",
      "OpenCV",
      "Arduino",
      "3D printing"
    ],
    "completionDate": "Fall 2025",
    "featuredImage": "assets/images/autoair-1200.webp",
    "galleryImages": [],
    "websiteUrl": null,
    "role": "Team lead",
    "confidential": false,
    "video": null
  },
  {
    "title": "Single Flange Caster Redesign",
    "slug": "caster",
    "client": "Wilson Trailer Company",
    "category": "Internship",
    "shortDescription": "Reverse engineering, a smaller footprint, and a printed prototype to verify fit before machining.",
    "fullDescription": [
      {
        "heading": "Overview",
        "paragraphs": [
          "During my Summer 2025 internship at Wilson Trailer, I was tasked with redesigning an oversized single flange caster. The goal was to reduce overall size while preserving the functional flange and rolling surface geometry required for proper performance."
        ],
        "items": []
      },
      {
        "heading": "Engineering Process",
        "paragraphs": [
          "I began by reverse-engineering the existing component, extracting critical dimensions and recreating the design in CAD. After establishing a fully parametric model, the geometry was scaled down while maintaining the necessary functional surfaces and mounting constraints.",
          "To validate the updated design before committing to machining, I created a lightweight shell model for rapid prototyping. The 3D printed prototype allowed for dimensional verification and fit testing while production planning continued."
        ],
        "items": []
      },
      {
        "heading": "Manufacturing Outcome",
        "paragraphs": [
          "After confirming proper fit and geometry through prototyping, the final design was manufactured by a local machining company. This ensured precision production of the optimized component while minimizing development risk."
        ],
        "items": []
      },
      {
        "heading": "Tools Used",
        "paragraphs": [],
        "items": [
          "Autodesk Inventor",
          "Precision Measurement Tools",
          "3D Printing (Rapid Prototyping)",
          "Vendor Coordination for Machining"
        ]
      }
    ],
    "services": [
      "Mechanical engineering intern"
    ],
    "technologies": [
      "Autodesk Inventor",
      "3D printing",
      "Precision measurement"
    ],
    "completionDate": "Summer 2025",
    "featuredImage": "assets/images/caster-1200.webp",
    "galleryImages": [],
    "websiteUrl": null,
    "role": "Mechanical engineering intern",
    "confidential": false,
    "video": null
  },
  {
    "title": "Removable Arm Assembly for 45 Ton Brake Press",
    "slug": "brakepress",
    "client": "Wilson Trailer Company",
    "category": "Internship",
    "shortDescription": "A removable support assembly designed around tooling access, stability, and operator feedback.",
    "fullDescription": [
      {
        "heading": "Overview",
        "paragraphs": [
          "Designed and implemented a removable arm assembly for a 45-ton brake press to improve tooling access, maintain efficiency, and operator safety. Collaborated with the lead manufacturing engineer and machine operators to balance structural requirements with usability needs. Integrated a foldable support leg for stability and compact storage. Also utilized nylon ball transfers to prevent surface damage while enabling multi-axis material positioning."
        ],
        "items": []
      },
      {
        "heading": "Technical Contributions",
        "paragraphs": [],
        "items": [
          "Mechanical design and prototyping",
          "3D modeling and fit-up verification",
          "Manufacturing support",
          "Assembly and testing"
        ]
      },
      {
        "heading": "Challenges",
        "paragraphs": [
          "Balancing structural rigidity and removability while integrating into existing brake press geometry. The assembly required added support for stability, but the support system also had to fold or detach for storage. Additional constraints included preventing material surface damage and maintaining operator-friendly ergonomics."
        ],
        "items": []
      },
      {
        "heading": "What I Learned",
        "paragraphs": [
          "Strengthened my ability to design within real-world manufacturing constraints, while translating operator and engineer feedback into practical mechanical solutions. Gained experience designing for servicability, ergonomics, and structural stability in an industrial environment."
        ],
        "items": []
      }
    ],
    "services": [
      "Mechanical engineering intern"
    ],
    "technologies": [
      "CAD",
      "Prototyping",
      "Assembly and testing"
    ],
    "completionDate": "Summer 2025",
    "featuredImage": "",
    "galleryImages": [],
    "websiteUrl": null,
    "role": "Mechanical engineering intern",
    "confidential": true,
    "video": null
  },
  {
    "title": "Counterweight and Spring Force Fingers for Panel Machine",
    "slug": "panelmachine",
    "client": "Wilson Trailer Company",
    "category": "Internship",
    "shortDescription": "A spring-assisted mechanism designed to improve panel handling within tight space constraints.",
    "fullDescription": [
      {
        "heading": "Overview",
        "paragraphs": [
          "Designed counterweight and spring-assisted finger mechanisms to improve panel handling accuracy and reduce operator effort during forming operations. Replaced a counterweight system with a torsion spring to achieve a 50% increase in vertical height with strict machine space constraints."
        ],
        "items": []
      },
      {
        "heading": "Technical Contributions",
        "paragraphs": [],
        "items": [
          "Mechanism design and analysis",
          "Spring and counterweight selection",
          "Prototype fabrication",
          "System testing and adjustment"
        ]
      },
      {
        "heading": "Design Challenges",
        "paragraphs": [
          "Achieving increased vertical height for consistent panel engagement while working within machine spatial constraints."
        ],
        "items": []
      },
      {
        "heading": "What I Learned",
        "paragraphs": [
          "Improved understanding of mechanical balancing, force analysis, and industrial automation systems."
        ],
        "items": []
      }
    ],
    "services": [
      "Mechanical engineering intern"
    ],
    "technologies": [
      "Mechanism design",
      "Spring selection",
      "Prototype fabrication"
    ],
    "completionDate": "Summer 2025",
    "featuredImage": "",
    "galleryImages": [],
    "websiteUrl": null,
    "role": "Mechanical engineering intern",
    "confidential": true,
    "video": null
  },
  {
    "title": "Precision Screwdriver CAD Model",
    "slug": "screwdriver",
    "client": "Personal project",
    "category": "Personal",
    "shortDescription": "A detailed parametric model exploring small features, dimensional relationships, and design intent.",
    "fullDescription": [
      {
        "heading": "Overview",
        "paragraphs": [
          "This project was a precision CAD recreation of a real-world screwdriver. The objective was to accurately model small components while maintaining proper dimensional relationships and design intent."
        ],
        "items": []
      },
      {
        "heading": "Technical Focus",
        "paragraphs": [
          "The modeling process required careful dimensioning of small geometric features, fillet transitions, shaft profiles, and handle contours. Maintaining parametric relationships ensured that the design could be adjusted without breaking feature dependencies.",
          "The project emphasized accuracy, clean feature trees, and mechanical realism in part recreation."
        ],
        "items": []
      },
      {
        "heading": "Skills Demonstrated",
        "paragraphs": [],
        "items": [
          "Parametric CAD Modeling",
          "Feature-Based Design Strategy",
          "Dimensional Accuracy & Constraints",
          "Complex Fillet & Surface Control"
        ]
      }
    ],
    "services": [
      "Personal project"
    ],
    "technologies": [
      "Parametric CAD",
      "Feature-based modeling"
    ],
    "completionDate": "Fall 2025",
    "featuredImage": "assets/images/screwdriver-1200.webp",
    "galleryImages": [],
    "websiteUrl": null,
    "role": "Personal project",
    "confidential": false,
    "video": null
  },
  {
    "title": "Pill Reminder System",
    "slug": "pillreminder",
    "client": "South Dakota Mines",
    "category": "Academic",
    "shortDescription": "An Arduino reminder combining a countdown, LCD display, and vibration alerts.",
    "fullDescription": [
      {
        "heading": "Overview",
        "paragraphs": [
          "Developed an Arduino-based pill reminder system using an LCD display and vibration alerts. The system displayed the current date and time, and counted down to the scheduled medication time. When it was time to take the pill, the system activated the alarm and turned the LCD screen red to notify the user. After the medication was taken and the button was pressed, the screen went back to displaying the date and time with the normal color."
        ],
        "items": []
      },
      {
        "heading": "Technical Details",
        "paragraphs": [],
        "items": [
          "Arduino microcontroller",
          "LCD interface",
          "Vibration motor alerts",
          "Time-based scheduling"
        ]
      },
      {
        "heading": "Design Challenges",
        "paragraphs": [
          "Figuring out how to reliably display the date and time."
        ],
        "items": []
      },
      {
        "heading": "What I Learned",
        "paragraphs": [
          "Strengthened skills in microcontroller programming, hardware integration, and user-centered system design."
        ],
        "items": []
      }
    ],
    "services": [
      "Project developer"
    ],
    "technologies": [
      "Arduino",
      "LCD",
      "Vibration motor"
    ],
    "completionDate": "Fall 2025",
    "featuredImage": "assets/images/pillreminder-1200.webp",
    "galleryImages": [],
    "websiteUrl": null,
    "role": "Project developer",
    "confidential": false,
    "video": "images/pillremvid.mp4"
  },
  {
    "title": "3D Printed PLA Boat",
    "slug": "boat",
    "client": "South Dakota Mines",
    "category": "Academic",
    "shortDescription": "A lightweight printed hull tested for load capacity relative to its structural mass.",
    "fullDescription": [
      {
        "heading": "Overview",
        "paragraphs": [
          "Designed and manufactured a 3D printed boat using PLA under strict material and dimensional constraints. Performance was evaluated through a buoyancy competition based on load capacity relative to structural mass."
        ],
        "items": []
      },
      {
        "heading": "Technical Details",
        "paragraphs": [],
        "items": [
          "3D CAD modeling",
          "PLA material selection",
          "FDM printing optimization",
          "Buoyancy testing"
        ]
      },
      {
        "heading": "Design Challenges",
        "paragraphs": [
          "Balancing structural strength, watertight integrity, and mass minimization to maximize buoyancy ratio."
        ],
        "items": []
      },
      {
        "heading": "Results",
        "paragraphs": [
          "Achieved 4th place overall based on buoyancy ratio during class competition testing."
        ],
        "items": []
      },
      {
        "heading": "What I Learned",
        "paragraphs": [
          "Gained foundational experience in design for manufacturing, rapid prototyping, and experimental evaluation."
        ],
        "items": []
      }
    ],
    "services": [
      "Designer and fabricator"
    ],
    "technologies": [
      "CAD",
      "FDM printing",
      "PLA"
    ],
    "completionDate": "Fall 2024",
    "featuredImage": "assets/images/boat-1200.webp",
    "galleryImages": [],
    "websiteUrl": null,
    "role": "Designer and fabricator",
    "confidential": false,
    "video": null
  },
  {
    "title": "Restaurant Chooser Wheel",
    "slug": "restaurant",
    "client": "South Dakota Mines",
    "category": "Academic",
    "shortDescription": "A simple physical interface for choosing a restaurant, using an Arduino and LCD.",
    "fullDescription": [
      {
        "heading": "Overview",
        "paragraphs": [
          "This project was created to address the common problem of deciding where to eat by providing a simple but entertaining decision-making tool. The system uses an LCD display and a push-button interface to randomly select a restaurant for the user."
        ],
        "items": []
      },
      {
        "heading": "Technical Details",
        "paragraphs": [],
        "items": [
          "Arduino control system",
          "LCD interface",
          "Push-button activation",
          "Randomization algorithm"
        ]
      },
      {
        "heading": "Design Challenges",
        "paragraphs": [
          "Integrating the feel of a spinning motion on an LCD screen."
        ],
        "items": []
      },
      {
        "heading": "What I Learned",
        "paragraphs": [
          "Developed skills with an Arduino microcontroller and simple system design."
        ],
        "items": []
      }
    ],
    "services": [
      "Project developer"
    ],
    "technologies": [
      "Arduino",
      "LCD"
    ],
    "completionDate": "Fall 2025",
    "featuredImage": "assets/images/restaurant-1200.webp",
    "galleryImages": [],
    "websiteUrl": null,
    "role": "Project developer",
    "confidential": false,
    "video": "images/restvid.mp4"
  }
];
