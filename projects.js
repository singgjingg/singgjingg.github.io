// Every project on the site. Copy a block to add one: id must be unique, type is animation, game, 3d, web or lab.
// Each picture needs two files in img/: name.webp (large) and name-s.webp (800px wide).
const PROJECTS = [
  {
    "id": "giant-house",
    "type": "3d",
    "title": "The Giant House",
    "km": "",
    "year": 2026,
    "status": "Prototype",
    "summary": "A two-floor house map for a first-person shooter where players are the size of toys.",
    "details": "The map has 10 rooms, two balconies and 65 modelled pieces, and is made for waves of insects coming out of the walls. Python scripts plan the layout, paint the textures and build the models in Blender, then make a Roblox map file. It is a map only and is not in a released game yet. Built with help from Claude, an AI assistant.",
    "tech": [
      "Blender",
      "Python",
      "Roblox Studio",
      "Rojo"
    ],
    "images": [
      "img/giant-house-living-room.webp",
      "img/giant-house-overview.webp",
      "img/giant-house-kitchen.webp"
    ]
  },
  {
    "id": "five-minute-krama",
    "type": "animation",
    "title": "Five Minute Krama",
    "km": "ក្រមាប្រាំនាទី",
    "year": 2026,
    "status": "In progress",
    "summary": "A comedy about a boy who thinks weaving a Khmer krama scarf takes only five minutes.",
    "details": "Grandmother takes him through five steps: picking cotton, spinning, dyeing, weaving and tying the tassels. The Khmer voices are not recorded yet. Built with help from Claude, an AI assistant.",
    "tech": [
      "JavaScript",
      "HTML",
      "CSS",
      "Python",
      "Canvas",
      "Web Audio"
    ],
    "images": [
      "img/krama-title.webp",
      "img/krama-weaving.webp",
      "img/krama-dyeing.webp"
    ],
    "video": "video/five-minute-krama.mp4"
  },
  {
    "id": "kmeng-steav",
    "type": "animation",
    "title": "Kmeng Steav",
    "km": "ក្មេងស្ទាវ",
    "year": 2026,
    "status": "In progress",
    "summary": "A boy tries to be the toughest rider on the street until his grandmother takes the motorbike.",
    "details": "A 57-second comedy set on a street of old shophouses, ending with a wheelie and a pile of dishes. The Khmer voices are not recorded yet. Built with help from Claude, an AI assistant.",
    "tech": [
      "JavaScript",
      "HTML",
      "CSS",
      "Python",
      "Canvas",
      "Web Audio"
    ],
    "images": [
      "img/kmeng-steav-wheelie.webp",
      "img/kmeng-steav-street.webp",
      "img/kmeng-steav-grandma.webp"
    ],
    "video": "video/kmeng-steav.mp4"
  },
  {
    "id": "forest-map",
    "type": "3d",
    "title": "Forest Map",
    "km": "",
    "year": 2026,
    "status": "In progress",
    "summary": "A logging-camp map for 6v6 team matches, with hand-painted-style textures and tested with bots.",
    "details": "The layout began as a gray box with checks for route width, spawns and sightlines. The art was then built in Blender and placed in Roblox Studio as 1,208 pieces. A bot match on the finished map ran at 60 frames per second on a desktop. Built with help from Claude, an AI assistant.",
    "tech": [
      "Blender",
      "Python",
      "Roblox Studio",
      "Luau"
    ],
    "images": [
      "img/forest-map-cabin.webp",
      "img/forest-map-overview.webp",
      "img/forest-map-stone-wall.webp"
    ]
  },
  {
    "id": "river-that-forgot",
    "type": "animation",
    "title": "The River That Forgot",
    "km": "",
    "year": 2026,
    "status": "Finished",
    "summary": "A five-minute AI-assisted anime episode about a boat mechanic on a Cambodian lake that has dried up.",
    "details": "The episode was planned as 20 clips with a style guide, character sheets and written prompts. Pictures and motion were generated with AI tools: two clips are fully animated, some have animated moments, and the rest are drawings with camera moves.",
    "tech": [
      "Higgsfield",
      "AI video generation",
      "Kokoro text to speech",
      "Prompt design"
    ],
    "images": [
      "img/river-forgot-village.webp",
      "img/river-forgot-night.webp",
      "img/river-forgot-dusk.webp"
    ],
    "video": "video/river-that-forgot.mp4"
  },
  {
    "id": "library-management",
    "type": "web",
    "title": "Library Management System",
    "km": "",
    "year": 2026,
    "status": "Course project, team project",
    "summary": "A library backend split into seven Node.js microservices and deployed to a local Kubernetes cluster.",
    "details": "Handles accounts, library memberships, fee records, the book catalog and book loans, with every request going through one API gateway. Built with Express and MongoDB, packaged in Docker, first laid out for three AWS EC2 servers and then moved to Minikube with NGINX Ingress, two membership replicas and a shared log volume. A two-person final project for the Cloud Native Development course at AUPP.",
    "tech": [
      "Node.js",
      "Express",
      "MongoDB",
      "Docker",
      "Kubernetes",
      "Minikube",
      "NGINX",
      "JWT"
    ],
    "images": [
      "img/library-minikube-dashboard.webp",
      "img/library-architecture.webp"
    ],
    "url": "https://github.com/shen-jia-sing/cnamidtermandfinal",
    "urlText": "See the code on GitHub"
  },
  {
    "id": "buffalo-homework",
    "type": "animation",
    "title": "Buffalo Homework",
    "km": "ក្របីសិស្សពូកែ",
    "year": 2026,
    "status": "In progress",
    "summary": "The first cartoon: a student says his buffalo ate his homework, and the buffalo comes to class.",
    "details": "A 36-second short made to test the animation engine, with three characters drawn in code. The video has Khmer subtitles. Built with help from Claude, an AI assistant.",
    "tech": [
      "JavaScript",
      "HTML",
      "CSS",
      "Python",
      "Canvas",
      "Web Audio"
    ],
    "images": [
      "img/buffalo-homework-class.webp",
      "img/buffalo-homework-buffalo.webp"
    ],
    "video": "video/buffalo-homework.mp4"
  },
  {
    "id": "mnist-digits",
    "type": "lab",
    "title": "Handwritten Digit Recognition",
    "km": "",
    "year": 2026,
    "status": "Course project",
    "summary": "A PyTorch model that reads handwritten digits, with 92.61% accuracy on 10,000 test images.",
    "details": "This course assignment adapts a Fashion-MNIST example to the MNIST digit dataset, using multiclass logistic regression with a single linear layer. Separate scripts prepare the data, train and evaluate the model, and predict a digit from an image file with the saved model.",
    "tech": [
      "Python",
      "PyTorch",
      "MNIST"
    ],
    "images": [
      "img/mnist-predictions.webp",
      "img/mnist-confusion-matrix.webp"
    ],
    "url": "https://github.com/shen-jia-sing/mnist-logistic-regression",
    "urlText": "See the code on GitHub"
  },
  {
    "id": "click-button-incremental",
    "type": "game",
    "title": "Click Button Incremental",
    "km": "",
    "year": 2026,
    "status": "Playable on Roblox",
    "summary": "A public Roblox clicker game where one button grows through nine ranks, from Rust to Black Hole.",
    "details": "Players press a giant button for Clicks, collect coins from chests, buy upgrades and hire helpers. The systems are written in Luau, with server scripts for presses, chests and ranks and data-driven settings for upgrades. Its Roblox page also lists pets, a research lab, rebirths and daily quests.",
    "tech": [
      "Roblox Studio",
      "Luau"
    ],
    "images": [
      "img/click-button-incremental.webp"
    ],
    "url": "https://www.roblox.com/games/116133475829733",
    "urlText": "Play on Roblox"
  },
  {
    "id": "jarvis",
    "type": "web",
    "title": "Jarvis",
    "km": "",
    "year": null,
    "status": "In progress",
    "summary": "A personal voice assistant that carries out tasks on my computer when I speak to it.",
    "details": "It runs as a local web page and uses Claude Code to do the tasks I ask for.",
    "tech": [
      "JavaScript",
      "Claude Code"
    ],
    "images": [
      "img/jarvis.webp"
    ]
  },
  {
    "id": "gesture-robot",
    "type": "lab",
    "title": "Hand Gesture Controlled Robot",
    "km": "",
    "year": 2026,
    "status": "Course project",
    "summary": "A four-wheel robot you drive with hand signs, using a camera, a Raspberry Pi and an ESP32.",
    "details": "A Raspberry Pi reads a USB camera, finds the hand with MediaPipe and turns five gestures into forward, backward, left, right and stop commands. The commands go over serial to an ESP32 that drives four motors, while Flask streams the annotated video to a browser. A gesture must hold for five frames before it counts, and the robot is told to stop as soon as no hand is seen.",
    "tech": [
      "Python",
      "MediaPipe",
      "OpenCV",
      "Flask",
      "Raspberry Pi",
      "ESP32",
      "Arduino C++"
    ],
    "images": [
      "img/gesture-robot.webp",
      "img/gesture-robot-flowchart.webp"
    ]
  },
  {
    "id": "cartoon-studio",
    "type": "animation",
    "title": "Cartoon Studio",
    "km": "",
    "year": 2026,
    "status": "Finished",
    "summary": "A browser tool that plays 2D cartoons, records a voice for each line and exports the finished video.",
    "details": "One person can voice every role, because each character has its own pitch setting. Shot lengths and mouth movement follow the recordings, and the page exports an MP4. All my cartoons were made with it. Built with help from Claude, an AI assistant.",
    "tech": [
      "JavaScript",
      "HTML",
      "CSS",
      "Python",
      "Canvas",
      "Web Audio"
    ],
    "images": [
      "img/cartoon-studio.webp"
    ]
  },
  {
    "id": "robotics-labs",
    "type": "lab",
    "title": "ESP32 Robot Car Labs",
    "km": "",
    "year": 2026,
    "status": "Course project, team project",
    "summary": "Group lab work that gives one robot car remote control, obstacle avoidance and camera line following.",
    "details": "The labs drive a four-wheel ESP32 car by infrared remote, then by a Bluetooth gamepad with an automatic mode that sweeps an ultrasonic sensor on a servo to steer around obstacles. A later lab follows a black line with a camera and OpenCV, slowing the inner wheels in bends and searching in a zigzag when the line is lost.",
    "tech": [
      "ESP32",
      "Arduino C++",
      "Python",
      "OpenCV",
      "Flask",
      "Ultrasonic sensor",
      "Servo"
    ],
    "images": [
      "img/robotics-labs.webp",
      "img/obstacle-avoidance-flowchart.webp",
      "img/ir-remote-flowchart.webp"
    ]
  },
  {
    "id": "central-identity-platform",
    "type": "web",
    "title": "Central Identity Platform",
    "km": "",
    "year": 2026,
    "status": "Course project",
    "summary": "A sign-in and user management backend that gives admins and normal users different access.",
    "details": "Five small Express services handle registration, login, admin actions and user profiles behind one API gateway. The gateway checks the login token and role before passing a request on. Admins can list, search and delete users, while users can view and update their own profile. Built for a course lab on AWS Academy.",
    "tech": [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Postman"
    ],
    "images": [
      "img/central-identity-platform.webp"
    ],
    "url": "https://github.com/shen-jia-sing/CIP-singgjingg",
    "urlText": "See the code on GitHub"
  },
  {
    "id": "student-management-k8s",
    "type": "web",
    "title": "Student Management System",
    "km": "",
    "year": 2026,
    "status": "Course project",
    "summary": "A REST API for storing, updating, finding and deleting student records, run on Kubernetes.",
    "details": "Three Node.js services run in two Kubernetes pods: a gateway and registration service together, and a separate delete service. Records are stored in MongoDB Atlas with hashed passwords, and the database address is kept in a Kubernetes Secret. Built as a course lab exam.",
    "tech": [
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Docker",
      "Kubernetes",
      "Minikube"
    ],
    "images": [
      "img/student-management-k8s.webp"
    ],
    "url": "https://github.com/shen-jia-sing/lab1exam",
    "urlText": "See the code on GitHub"
  },
  {
    "id": "sing-portfolio",
    "type": "web",
    "title": "My previous portfolio",
    "km": "",
    "year": 2025,
    "status": "Finished",
    "summary": "My earlier personal website with home, about, projects and contact pages.",
    "details": "A static site in HTML, CSS and JavaScript, hosted on GitHub Pages. It is adapted from the free \"Monica\" template by StyleShout, with my own text, logo and photo.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "GitHub Pages"
    ],
    "images": [
      "img/sing-portfolio-home.webp"
    ]
  },
  {
    "id": "jg-nham-ey",
    "type": "web",
    "title": "Jg Nham Ey",
    "km": "",
    "year": 2024,
    "status": "Prototype",
    "summary": "A food ordering website where customers pick dishes from a menu and place a delivery order.",
    "details": "Built with Python and Django. The menu is split into appetizers, main dishes, desserts and drinks, and the code includes saving orders, a confirmation email and a confirmation page. A second-year project that I left unfinished.",
    "tech": [
      "Python",
      "Django",
      "SQLite",
      "HTML"
    ],
    "images": [
      "img/jg-nham-ey.webp"
    ]
  },
  {
    "id": "balloon-animation",
    "type": "web",
    "title": "Flutter Balloon Animation",
    "km": "",
    "year": 2026,
    "status": "Course project",
    "summary": "A Flutter practice app with falling balloons you can drag, moving clouds and sound effects.",
    "details": "Each balloon falls, pulses and tilts using Flutter animations, and plays inflate and burst sounds. A mobile course exercise; the same folder was later reused for a scrolling-layout exercise.",
    "tech": [
      "Flutter",
      "Dart"
    ],
    "images": [
      "img/balloon-animation.webp"
    ]
  },
  {
    "id": "image-classification-practice",
    "type": "lab",
    "title": "Image Classification Practice",
    "km": "",
    "year": 2025,
    "status": "Course project",
    "summary": "Python scripts that compare classic and deep learning ways of sorting images into classes.",
    "details": "One script classifies pet facial expressions from colour histograms and edge features, comparing an SVM with a random forest. Another sets up transfer learning on a frozen VGG19 network with a new four-class output.",
    "tech": [
      "Python",
      "OpenCV",
      "scikit-learn",
      "TensorFlow",
      "Keras"
    ],
    "images": [
      "img/image-classification-practice.webp"
    ]
  },
  {
    "id": "rpg-game",
    "type": "game",
    "title": "RPG Game",
    "km": "",
    "year": 2024,
    "status": "Tutorial project",
    "summary": "A top-down action RPG in Pygame with weapons, magic, enemies and an upgrade menu.",
    "details": "Made while learning Pygame from a course, using its ready-made graphics and sounds. The map loads from CSV files, and separate classes handle the player, enemies, magic and interface.",
    "tech": [
      "Python",
      "Pygame"
    ],
    "images": [
      "img/rpg-game-1.webp",
      "img/rpg-game-2.webp"
    ]
  },
  {
    "id": "bobblehead-wars",
    "type": "game",
    "title": "Bobblehead Wars",
    "km": "",
    "year": 2023,
    "status": "Tutorial project",
    "summary": "A Unity practice project from a beginner tutorial about a space marine fighting aliens.",
    "details": "Made by following the Bobblehead Wars getting-started tutorial, with its supplied models and sounds. The project has the arena scene, spawn points and character prefabs, but only two small scripts, so it is not a full game. The picture is a Blender render of the project's models, not a game screenshot.",
    "tech": [
      "Unity",
      "C#"
    ],
    "images": [
      "img/bobblehead-wars.webp"
    ]
  }
];
