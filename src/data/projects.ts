import type { Project } from "@/types";

export const projectCategories = [
  "Web Development",
  "Mobile Development",
  "Artificial Intelligence",
  "Algorithms",
] as const;

export const projects: Project[] = [
  {
    id: "unieclear",
    slug: "unieclear",
    name: "UniEClear",
    description:
      "UniEClear is an independent web-based Student Clearance Management System developed as my assigned OJT project at BISU Clarin Campus.",
    longDescription:
      "UniEClear is an independent web-based Student Clearance Management System developed as my assigned project during my On-the-Job Training (OJT) at BISU Clarin Campus. The system was designed to digitize and simplify the semester-based student clearance process. It provides a centralized platform where students can monitor their clearance requirements, while authorized campus personnel can verify and update clearance statuses before students proceed with enrollment for the next semester.",
    thumbnail: "/images/projects/unieclear.png",
    gallery: [],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Supabase Authentication",
      "Supabase PostgreSQL Database",
      "Supabase Storage",
      "Row Level Security (RLS)",
    ],
    category: ["Web Development"],
    githubUrl: "https://github.com/raidenei6/unieclear",
    liveUrl: "https://unieclear.vercel.app",
    featured: true,
    role: "Independent OJT Project – BISU Clarin Campus",
    objectives: [
      "Develop a web-based platform to digitize the student clearance process.",
      "Provide students with an accessible way to monitor their clearance requirements.",
      "Allow campus offices to manage and verify student clearance records.",
      "Organize clearance requirements according to school year and semester.",
      "Help ensure students complete their required clearances before the next enrollment period.",
    ],
    features: [
      "Role-Based Access: Separate dashboards and permissions for Super Admin, Registrar, Office Personnel, and Students.",
      "Account Management: Allows the Super Admin to create and manage user accounts.",
      "Academic Period Management: Allows the Registrar to manage school years, semesters, and campus assignments.",
      "Office Clearance Management: Enables office personnel to search students using their School ID, update clearance statuses, and provide remarks.",
      "Student Dashboard: Allows students to monitor their clearance progress and identify pending requirements.",
      "Final Clearance Verification: Includes Student Development Services (SDS) as the final office in the clearance workflow.",
      "Database Security: Implements Supabase Row Level Security (RLS) to protect student records and restrict unauthorized access.",
    ],
    developmentProcess: [
      {
        title: "Requirements Analysis",
        description:
          "Identified the clearance workflow and requirements of students, the Registrar, and campus offices.",
      },
      {
        title: "System Design",
        description:
          "Planned the database structure, user roles, permissions, and clearance workflow.",
      },
      {
        title: "Frontend Development",
        description:
          "Built the user interface using Next.js, TypeScript, and Tailwind CSS.",
      },
      {
        title: "Backend Development",
        description:
          "Integrated Supabase for authentication, database management, and storage.",
      },
      {
        title: "Feature Implementation",
        description:
          "Developed account management, academic period management, office clearance processing, and student monitoring.",
      },
      {
        title: "Security Implementation",
        description:
          "Configured Row Level Security (RLS) to protect records and enforce user permissions.",
      },
      {
        title: "System Testing",
        description:
          "Tested user roles, clearance processing, database operations, and system functionality.",
      },
    ],
    challenges: [
      "Designing a clearance workflow that accommodates multiple offices and different user roles.",
      "Organizing student clearance records based on academic periods and semesters.",
      "Implementing appropriate access permissions for each user role.",
      "Ensuring that student information and clearance records remain secure.",
    ],
    solutions: [
      "Designed a centralized clearance management system with role-based dashboards.",
      "Organized clearance records according to school year, semester, and campus.",
      "Implemented School ID-based student searching and clearance status management.",
      "Used Supabase Row Level Security (RLS) to enforce data access restrictions.",
      "Developed a student dashboard for monitoring clearance progress.",
    ],
  },
  {
    id: "mango-sense-ai",
    slug: "mango-sense-ai",
    name: "Mangoriqsa — Mango Sense AI",
    description:
      "An Android thesis application using EfficientNet-B0 and image processing to identify mango varieties, classify ripeness, grade quality, and estimate fruit dimensions.",
    longDescription:
      "Mangoriqsa is an Android-based thesis application that uses deep learning and image processing to analyze mangoes. It uses an EfficientNet-B0 model to identify mango varieties, classify ripeness, grade fruit quality, and estimate fruit dimensions (length and width) from images. The application supports three local mango varieties: Carabao, Indian (Katchamita), and Pajo.",
    thumbnail: "/images/projects/mango-sense-ai.jpg",
    gallery: [],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Python",
      "TensorFlow/Keras",
      "EfficientNet-B0",
      "FastAPI",
      "Image Processing",
      "Cloudinary",
      "Firebase Firestore",
    ],
    category: ["Mobile Development", "Artificial Intelligence"],
    githubUrl: "https://github.com/raidenei6/mango-sense-ai",
    liveUrl: null,
    featured: true,
    role: "Academic Thesis Project",
    objectives: [
      "Develop an image-based system for identifying mango varieties.",
      "Classify mango ripeness into different maturity stages.",
      "Evaluate mango quality based on predefined grading categories.",
      "Estimate mango size by predicting its length and width in centimeters.",
      "Provide users with an accessible Android application for mango analysis.",
    ],
    features: [
      "Mango Variety Identification: Identifies whether the mango is Carabao, Indian, or Pajo.",
      "Ripeness Classification: Determines whether a mango is unripe, partially ripe, ripe, or overripe.",
      "Quality Grading: Classifies mango quality into Extra Class, Class I, Class II, or Reject.",
      "Size Estimation: Predicts mango size category and estimates its length and width in centimeters.",
      "Mobile Application: Provides an Android interface for uploading or capturing mango images and viewing analysis results.",
    ],
    developmentProcess: [
      {
        title: "Dataset Preparation",
        description:
          "Collected, labeled, and organized a dataset of 1,728 mango images according to variety, ripeness, quality grade, and physical dimensions.",
      },
      {
        title: "Model Development",
        description:
          "Developed and trained CNN models using transfer learning, evaluating EfficientNet-B0 and MobileNetV3-Large.",
      },
      {
        title: "Model Evaluation",
        description:
          "Used classification metrics, F1-score, and Mean Absolute Error (MAE) to assess model performance.",
      },
      {
        title: "Backend Development",
        description:
          "Integrated the trained models into a Python FastAPI backend to process images and return predictions.",
      },
      {
        title: "Android Development",
        description:
          "Built the mobile application using Kotlin and Jetpack Compose.",
      },
      {
        title: "System Integration",
        description:
          "Connected the Android application to the FastAPI backend and integrated Cloudinary for image storage and Firebase Firestore for database management.",
      },
      {
        title: "Testing",
        description:
          "Tested the integrated application, prediction results, image processing, and overall system functionality.",
      },
    ],
    challenges: [
      "Collecting and organizing a labeled dataset for three different mango varieties.",
      "Handling differences in mango appearance, lighting conditions, orientation, and image backgrounds.",
      "Improving classification performance, particularly for quality grading.",
      "Developing a model capable of handling multiple classification and regression tasks.",
    ],
    solutions: [
      "Collected and organized a dataset containing 1,728 mango images with corresponding labels.",
      "Applied image preprocessing and data augmentation to improve model generalization.",
      "Used group-based data splitting and 5-fold cross-validation to reduce data leakage during model evaluation.",
      "Compared EfficientNet-B0 and MobileNetV3-Large before selecting EfficientNet-B0 based on the overall evaluation results.",
      "Implemented a multi-task CNN architecture with separate output heads for classification and dimensional estimation.",
    ],
  },
  {
    id: "shortest-path",
    slug: "shortest-path",
    name: "Shortest Path Visualizer",
    description:
      "A Python/Tkinter desktop application for exploring map routes with Greedy Best-First Search, A*, and Uniform Cost Search.",
    longDescription:
      "Shortest Path Visualizer is a Python-based desktop application developed using Tkinter for visualizing and exploring graph-based pathfinding algorithms on a map. It allows users to create nodes and edges, assign starting and destination points, and find routes using algorithms such as Greedy Best-First Search, A*, and Uniform Cost Search.",
    thumbnail: "/images/projects/shortest-path.jpg",
    gallery: [],
    technologies: [
      "Python",
      "Tkinter",
      "Graph Data Structures",
      "Greedy Best-First Search",
      "A*",
      "Uniform Cost Search",
    ],
    category: ["Algorithms"],
    githubUrl: "https://github.com/raidenei6/shortest-path",
    liveUrl: null,
    featured: true,
    role: null,
    objectives: [
      "Demonstrate how graph-based pathfinding algorithms work through visual representation.",
      "Find the shortest or most suitable route between selected locations.",
      "Provide an interactive environment for creating and editing graph networks.",
      "Compare different pathfinding algorithms based on their route costs.",
    ],
    features: [
      "Interactive Map Visualization: Displays a map with connected nodes and edges representing possible routes.",
      "Node Creation: Allows users to add locations or points to the graph.",
      "Edge Creation: Allows users to connect nodes and assign costs or distances to connections.",
      "Start and Goal Selection: Allows users to define the starting point and destination.",
      "Multiple Pathfinding Algorithms: Supports Greedy Best-First Search, A*, and Uniform Cost Search.",
      "Path Visualization: Highlights the selected route on the map.",
      "Route Cost Calculation: Displays the total cost of the calculated path.",
      "Map Import and Export: Allows users to import and export graph maps for reuse.",
    ],
    developmentProcess: [
      {
        title: "Graph Design",
        description:
          "Designed a graph structure using nodes, weighted edges, and connections to represent map routes.",
      },
      {
        title: "Algorithm Implementation",
        description:
          "Implemented Greedy Best-First Search, A*, and Uniform Cost Search.",
      },
      {
        title: "GUI Development",
        description:
          "Built the desktop interface using Python and Tkinter.",
      },
      {
        title: "Map Visualization",
        description:
          "Integrated a map background and graph elements to represent locations and routes visually.",
      },
      {
        title: "Interactive Features",
        description:
          "Implemented node creation, edge creation, start and goal selection, and map import/export.",
      },
      {
        title: "Pathfinding Integration",
        description:
          "Connected the algorithms to the graphical interface to calculate and display routes.",
      },
      {
        title: "Testing",
        description:
          "Tested route calculations and algorithm behavior using different graph configurations.",
      },
    ],
    challenges: [
      "Representing real-world map locations as a graph structure consisting of nodes and weighted edges.",
      "Implementing different pathfinding algorithms while maintaining a consistent graph representation.",
      "Calculating route costs and determining valid paths between selected locations.",
      "Integrating graph visualization and user interactions within a desktop GUI.",
    ],
    solutions: [
      "Used graph data structures to represent locations and their connections.",
      "Implemented Greedy Best-First Search, A*, and Uniform Cost Search as separate pathfinding algorithms.",
      "Assigned weights to edges to calculate the cost of traveling between connected nodes.",
      "Used Tkinter to build an interactive desktop interface for creating graphs and visualizing calculated routes.",
      "Added map import and export functionality to support reusable graph configurations.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
