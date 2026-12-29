export type ProjectSection = {
  id: string;
  index?: number;
  title: string;
  paragraphs?: string[];
  subsections?: { title: string; body: string[]; bullets?: string[] }[];
  bullets?: string[];
  steps?: { title: string; description: string }[];
};

export type ProjectFAQ = { question: string; answer: string };

export type ProjectCaseStudy = {
  slug: string;
  category: string;
  title: string;
  description: string;
  projectName: string;
  dateLabel?: string;
  coverImage: string;
  coverAlt: string;
  liveUrl?: string;
  githubUrl?: string;
  tldr: string;
  sections: ProjectSection[];
  techStack: { category: string; technologies: string[] }[];
  faqs: ProjectFAQ[];
  closingTitle: string;
  closingText: string;
};

export const projects: Record<string, ProjectCaseStudy> = {
  agritech: {
    slug: "agritech",
    category: "Artificial Intelligence · Machine Learning · AgriTech",
    title: "AgriTech: AI-Powered Smart Agriculture & Precision Farming Platform",
    description:
      "An AI-powered smart agriculture platform designed to help farmers make better farming decisions through artificial intelligence, machine learning, predictive analytics, and digital collaboration.",
    projectName: "AgriTech — Smart Farming Solutions",
    coverImage: "/assets/work/project/agritech.webp",
    coverAlt: "AgriTech smart farming platform",
    liveUrl: "https://agri-tech-6rs5.vercel.app/",
    githubUrl: "https://github.com/omroy07/AgriTech",
    tldr:
      "AgriTech is an intelligent farming platform that connects AI-powered agricultural recommendations, predictive models, disease detection, and farmer collaboration in one place. The platform helps farmers identify suitable crops, make fertilizer decisions, estimate crop yields, detect potential plant diseases, access agricultural guidance, and connect with farming communities.",
    sections: [
      {
        id: "problem-statement",
        title: "Problem Statement",
        subsections: [
          { title: "Uncertain Crop Selection", body: ["Choosing the right crop depends on soil nutrients, temperature, rainfall, humidity, and environmental conditions. Selecting unsuitable crops can negatively affect productivity and farming income."] },
          { title: "Inefficient Fertilizer Usage", body: ["Farmers may struggle to identify the appropriate fertilizer for their soil and crops. Incorrect fertilizer selection can increase costs and affect soil health."] },
          { title: "Unpredictable Crop Yield", body: ["Estimating crop production in advance is difficult without proper data analysis. This creates challenges in planning resources, managing expenses, and preparing for harvesting."] },
          { title: "Late Plant Disease Identification", body: ["Plant diseases can spread rapidly when symptoms are not identified early. Limited access to diagnostic tools makes timely identification and intervention difficult."] },
          { title: "Limited Access to Agricultural Guidance", body: ["Farmers may not always have immediate access to reliable agricultural information, technical guidance, or answers to farming-related questions."] },
          { title: "Fragmented Agricultural Ecosystem", body: ["Farmers, agricultural suppliers, buyers, and other stakeholders often operate independently, making information sharing and collaboration difficult."] },
        ],
        paragraphs: ["Without accessible digital solutions, these challenges can lead to inefficient resource utilization, financial uncertainty, and reduced agricultural productivity."],
      },
      {
        id: "our-approach",
        title: "Our Approach",
        paragraphs: ["To address these challenges, AgriTech was developed as an integrated AI-powered agricultural ecosystem. Instead of building separate tools for individual farming problems, the platform brings multiple agricultural capabilities together through a unified digital experience."],
        subsections: [
          { title: "Intelligent Crop Recommendation", body: ["Machine learning models analyze agricultural input parameters such as nitrogen, phosphorus, potassium, temperature, humidity, pH, and rainfall to recommend suitable crops."] },
          { title: "Smart Fertilizer Recommendation", body: ["The platform provides fertilizer-related recommendations using agricultural input data to support better nutrient management decisions."] },
          { title: "Predictive Crop Yield Analysis", body: ["Machine learning-based forecasting helps estimate potential crop production using relevant agricultural parameters."] },
          { title: "AI-Based Plant Disease Detection", body: ["Computer vision and image-processing techniques help identify potential plant diseases from uploaded plant images."] },
          { title: "AI Agricultural Assistant", body: ["An AI-powered chatbot provides agricultural guidance, platform assistance, and answers to common farming questions."] },
          { title: "Farmer Collaboration Ecosystem", body: ["Community features, forums, shopkeeper listings, and agricultural resources help bring farmers and other stakeholders closer together."] },
        ],
      },
      {
        id: "core-capabilities",
        title: "Core Features & Capabilities",
        subsections: [
          { title: "AI Crop Recommendation", body: ["AgriTech uses machine learning to analyze soil and environmental parameters and suggest suitable crops."], bullets: ["Soil nutrient analysis (NPK).", "Soil pH evaluation.", "Temperature and humidity consideration.", "Rainfall-based recommendations.", "Data-driven crop selection."] },
          { title: "Smart Fertilizer Recommendation", body: ["Helps farmers make more informed fertilizer decisions based on agricultural requirements."], bullets: ["Fertilizer recommendation.", "Nutrient-related analysis.", "Support for efficient fertilizer utilization.", "Improved agricultural resource planning."] },
          { title: "Crop Yield Prediction", body: ["Uses machine learning models to estimate potential crop production based on available agricultural data."], bullets: ["Predictive crop yield analysis.", "Data-driven agricultural planning.", "Production estimation.", "Support for resource management and harvesting decisions."] },
          { title: "AI Plant Disease Detection", body: ["The disease detection module uses computer vision and deep learning techniques to analyze plant images."], bullets: ["Upload plant images.", "Analyze visible plant symptoms.", "Identify potential plant diseases.", "Provide disease-related information.", "Support early identification and timely intervention."] },
          { title: "AI Agricultural Chatbot", body: ["An intelligent assistant that helps users access agricultural information and navigate the platform."], bullets: ["Agricultural question answering.", "Crop and farming guidance.", "Pest and disease-related information.", "Platform navigation assistance.", "Image-assisted disease analysis.", "Gemini-powered responses with rule-based fallback."] },
          { title: "Farmer Community & Collaboration", body: ["AgriTech provides a collaborative environment where farmers and agricultural stakeholders can share information and connect."], bullets: ["Farmer community discussions.", "Agricultural forums.", "Information sharing.", "Shopkeeper listings.", "Farmer-to-consumer collaboration opportunities."] },
          { title: "Smart Farming & Sustainable Agriculture", body: ["The broader AgriTech ecosystem supports modern agricultural practices, including organic farming, hydroponics, and improved resource utilization. The objective is to encourage sustainable farming practices while making technology more accessible to agricultural communities."] },
        ],
      },
      {
        id: "how-it-works",
        title: "How AgriTech Works",
        paragraphs: ["The platform follows a structured workflow:"],
        steps: [
          { title: "Data Input", description: "Farmers provide relevant agricultural information, such as soil parameters, environmental conditions, or plant images." },
          { title: "Backend Processing", description: "The Flask backend receives user inputs and routes requests to the appropriate processing modules." },
          { title: "AI & ML Analysis", description: "Machine learning and deep learning models process the submitted information." },
          { title: "Intelligent Results", description: "The system generates crop recommendations, fertilizer suggestions, yield estimates, or potential disease identification results." },
          { title: "Guidance & Collaboration", description: "Users can access agricultural assistance, interact with the chatbot, and explore community-based resources." },
        ],
      },
      {
        id: "ai-architecture",
        title: "AI & Machine Learning Architecture",
        subsections: [
          { title: "Crop Recommendation", body: ["Classification-based machine learning.", "Random Forest and XGBoost approaches.", "Soil and environmental parameter analysis."] },
          { title: "Crop Yield Prediction", body: ["Regression-based machine learning.", "Agricultural input analysis.", "Predictive production estimation."] },
          { title: "Plant Disease Detection", body: ["Convolutional Neural Networks (CNNs).", "Deep learning-based image classification.", "OpenCV-based image processing."] },
          { title: "Fertilizer Recommendation", body: ["Agricultural parameter analysis.", "Machine learning-based recommendation workflows."] },
          { title: "AI Chatbot", body: ["Google Gemini integration.", "Rule-based response fallback.", "Keyword matching and fuzzy search.", "JSON-based responses for offline fallback functionality."] },
        ],
        paragraphs: ["High-level system workflow: User Input → Frontend Interface → Flask Backend → ML Model Processing → Prediction & Analysis → Results Dashboard.", "For chatbot functionality: User Query / Image → Chatbot Server → Gemini AI / Rule-Based Engine → Agricultural Guidance."],
      },
      {
        id: "outcome-impact",
        title: "Outcome & Impact",
        subsections: [
          { title: "Better Farming Decisions", body: ["Provides data-driven recommendations to support crop selection and fertilizer planning."] },
          { title: "Improved Disease Awareness", body: ["Makes plant disease identification more accessible through image-based analysis."] },
          { title: "Smarter Agricultural Planning", body: ["Helps farmers understand potential crop yields and make informed production decisions."] },
          { title: "Accessible Agricultural Guidance", body: ["Provides an AI-powered assistant for farming-related questions and platform support."] },
          { title: "Connected Agricultural Communities", body: ["Encourages information sharing and collaboration between farmers and agricultural stakeholders."] },
          { title: "Sustainable Farming Practices", body: ["Promotes awareness of organic farming, hydroponics, and efficient agricultural resource utilization."] },
        ],
        paragraphs: ["The broader objective is to bridge the gap between traditional farming practices and modern AI-powered agricultural solutions."],
      },
      {
        id: "security-reliability",
        title: "Security & Reliability",
        paragraphs: ["AgriTech incorporates security and reliability practices to support a dependable application environment."],
        bullets: ["Environment-based API key management.", "Backend and frontend input validation.", "Image sanitization using OpenCV.", "Registration validation at frontend and backend levels.", "Separation of application modules.", "Backend health-check endpoint.", "Testing and maintenance workflows.", "Production deployment considerations."],
      },
      {
        id: "future-roadmap",
        title: "Future Roadmap",
        paragraphs: ["AgriTech is designed to evolve into a more comprehensive agricultural technology ecosystem."],
        bullets: ["Real-time weather API integration.", "Expanded multilingual support.", "Mobile application development.", "Improved regional crop recommendations.", "Enhanced agricultural analytics.", "More advanced disease detection models.", "Expanded farmer and buyer collaboration.", "Improved agricultural resource and marketplace connectivity."],
      },
    ],
    techStack: [
      { category: "Frontend Development", technologies: ["HTML5", "CSS3", "JavaScript (ES6)", "Responsive web interfaces"] },
      { category: "Backend Development", technologies: ["Python", "Flask", "Node.js (additional chatbot services)"] },
      { category: "Artificial Intelligence & Machine Learning", technologies: ["TensorFlow", "Scikit-learn", "OpenCV", "Random Forest", "XGBoost", "CNN architectures", "Regression models"] },
      { category: "AI Integration", technologies: ["Google Gemini API", "Rule-based chatbot engine", "Image processing"] },
      { category: "Database & Cloud Infrastructure", technologies: ["MySQL", "MongoDB", "Firebase", "Vercel"] },
      { category: "Development & Deployment", technologies: ["Git", "GitHub", "Docker", "GitHub Actions"] },
    ],
    faqs: [
      { question: "What is AgriTech?", answer: "AgriTech is an AI-powered smart farming platform that provides crop recommendations, fertilizer suggestions, yield prediction, plant disease detection, and agricultural collaboration tools." },
      { question: "How does AgriTech recommend crops?", answer: "The platform analyzes soil and environmental parameters, including NPK values, pH, temperature, humidity, and rainfall, to recommend suitable crops using machine learning." },
      { question: "Can AgriTech detect plant diseases?", answer: "Yes. Its disease detection module uses computer vision and deep learning techniques to analyze uploaded plant images and identify potential diseases." },
      { question: "Does AgriTech provide fertilizer recommendations?", answer: "Yes. The platform includes a fertilizer recommendation module to support agricultural nutrient management." },
      { question: "Does AgriTech predict crop yields?", answer: "Yes. It includes machine learning-based yield prediction capabilities to estimate potential agricultural production." },
      { question: "Does AgriTech include an AI chatbot?", answer: "Yes. The chatbot integrates Google Gemini with a rule-based fallback system to provide agricultural guidance and platform assistance." },
      { question: "Who can use AgriTech?", answer: "The platform is designed for farmers, agricultural students, researchers, agricultural stakeholders, and individuals interested in smart farming." },
      { question: "What technologies power AgriTech?", answer: "The platform uses Python, Flask, HTML, CSS, JavaScript, TensorFlow, Scikit-learn, OpenCV, and supporting database and cloud technologies." },
      { question: "Does AgriTech support sustainable agriculture?", answer: "Yes. The platform's broader vision includes promoting organic farming, hydroponics, and efficient agricultural resource utilization." },
      { question: "Is AgriTech available online?", answer: "Yes. The application is accessible through its live deployment." },
    ],
    closingTitle: "From Sowing to Harvesting.",
    closingText: "Discover how artificial intelligence and machine learning can contribute to smarter, more sustainable agricultural practices.",
  },
  visionstra: {
    slug: "visionstra",
    category: "Artificial Intelligence · Machine Learning · Computer Vision",
    title: "VISIONSTRA — AI-Powered Road Safety Assistant",
    description: "An AI-powered road safety assistant designed to support people with visual impairments by providing real-time awareness of their surroundings.",
    projectName: "VISIONSTRA",
    coverImage: "/assets/work/project/visionstra.webp",
    coverAlt: "VISIONSTRA AI-powered road safety assistant",
    liveUrl: "https://visionstra.vercel.app/",
    githubUrl: "https://github.com/omroy07/VISIONSTRA",
    tldr: "VISIONSTRA combines computer vision, object tracking, and intelligent risk assessment to provide a browser-based road safety assistance experience. It identifies road-relevant objects and prioritises potential hazards, communicating warnings through voice, visual, and vibration-based alerts.",
    sections: [
      { id: "project-overview", title: "Project Overview", paragraphs: ["VISIONSTRA is an AI-powered road safety assistant designed to support people with visual impairments by providing real-time awareness of their surroundings.", "Using computer vision and intelligent hazard detection, VISIONSTRA identifies important road elements such as vehicles, pedestrians, obstacles, and traffic signals. It then prioritises potential hazards and communicates warnings through voice, visual, and vibration-based alerts.", "The goal is simple: use technology to make everyday navigation more accessible, informed, and independent."] },
      { id: "the-problem", title: "The Problem", paragraphs: ["Navigating roads and crowded environments can be challenging for people with visual impairments. Some common challenges include:"], bullets: ["Identifying approaching vehicles and moving objects.", "Detecting obstacles along walking paths.", "Understanding nearby traffic conditions.", "Recognising potentially dangerous situations in time.", "Accessing affordable and easy-to-use assistive technology."], subsections: [{ title: "An Opportunity for Real-Time Awareness", body: ["Traditional navigation aids are valuable, but there is an opportunity to complement them with intelligent, real-time environmental awareness."] }] },
      { id: "our-solution", title: "Our Solution", paragraphs: ["VISIONSTRA combines computer vision, object tracking, and intelligent risk assessment to provide a browser-based road safety assistance experience. Instead of simply detecting objects, the system attempts to understand which detected objects deserve immediate attention."], bullets: ["Real-time road-object detection.", "Movement tracking and hazard analysis.", "Risk-score-based prioritisation.", "Time-to-contact estimation.", "Voice announcements and visual alerts.", "Vibration-based feedback.", "Browser-first accessibility."] },
      { id: "key-features", title: "Key Features", subsections: [
        { title: "Real-Time Object Detection", body: ["Identifies road-relevant objects, including vehicles, pedestrians, obstacles, and traffic signals."] },
        { title: "Intelligent Hazard Prioritisation", body: ["VISIONSTRA evaluates detected objects using factors such as object category, estimated distance, position in the camera frame, movement direction, detection confidence, and estimated time-to-contact. This helps the system prioritise potentially important hazards."] },
        { title: "Voice Alerts", body: ["Provides spoken warnings to communicate important hazards in understandable language."] },
        { title: "Visual and Vibration Alerts", body: ["Supports multiple feedback methods to make the experience more accessible."] },
        { title: "Movement Tracking", body: ["Tracks detected objects across frames to understand their movement and identify approaching or receding objects."] },
        { title: "Privacy-Conscious Processing", body: ["The project emphasises browser-based, local camera processing to reduce the need to upload camera footage to external servers."] },
        { title: "Browser-Based Accessibility", body: ["Designed to be accessed through a supported web browser, reducing the need for a separate application installation."] },
      ] },
      { id: "how-it-works", title: "How VISIONSTRA Works", paragraphs: ["The system follows a structured workflow:"], steps: [
        { title: "Camera Access", description: "The user opens VISIONSTRA and grants camera permission." },
        { title: "Object Detection", description: "The computer vision pipeline identifies relevant objects." },
        { title: "Object Tracking", description: "Detected objects are tracked across video frames." },
        { title: "Movement Analysis", description: "The system evaluates movement and estimates distance trends." },
        { title: "Risk Assessment", description: "Each detection receives a risk score based on relevant factors." },
        { title: "Hazard Prioritisation", description: "The system ranks detected hazards by priority." },
        { title: "Alert Generation", description: "Important warnings are communicated through voice and other feedback mechanisms." },
      ] },
      { id: "risk-assessment", title: "Intelligent Risk Assessment", subsections: [
        { title: "LOW — Below 40", body: ["Lower immediate priority."] },
        { title: "MEDIUM — 40–69", body: ["Requires attention."] },
        { title: "HIGH — 70–100", body: ["Higher-priority hazard."] },
      ], bullets: ["Object type.", "Estimated distance.", "Position.", "Movement.", "Detection confidence."], paragraphs: ["One of VISIONSTRA's important components is its risk-scoring mechanism. The documented system assigns each detected object a score between 0 and 100.", "An additional time-to-contact rule can increase the priority of an approaching object when it is estimated to be very close to the user's path.", "Note: These are system-defined risk categories, not independently validated measures of real-world collision probability."] },
      { id: "engineering-approach", title: "Engineering Approach", paragraphs: ["VISIONSTRA focuses on making its detection and hazard-prioritisation pipeline modular and testable. The system separates important components such as:"], bullets: ["Risk scoring.", "Object tracking.", "Motion estimation.", "Distance estimation.", "Alert prioritisation.", "Configuration management."], subsections: [{ title: "Testing & Evaluation", body: ["The repository also includes testing and evaluation utilities to support development and validation."] }] },
      { id: "what-makes-different", title: "What Makes VISIONSTRA Different?", paragraphs: ["VISIONSTRA is not intended to be just another object-detection project. Its focus is on connecting computer vision with practical accessibility."], bullets: ["Hazard prioritisation instead of simply displaying detected objects.", "Multiple alert mechanisms.", "Movement-aware risk assessment.", "Browser-first accessibility.", "Privacy-conscious camera processing.", "Focus on practical real-world challenges."] },
      { id: "future-scope", title: "Future Scope", paragraphs: ["The project has opportunities for further development, including:"], bullets: ["Improved directional and distance-based alerts.", "Better offline performance and optimisation.", "Integration with wearable assistive devices.", "Collaboration with NGOs and accessibility organisations.", "Real-world pilot programmes.", "Improved detection and tracking in different lighting and weather conditions.", "Broader accessibility testing with people with visual impairments."] },
      { id: "safety-reliability", title: "Safety and Reliability", paragraphs: ["VISIONSTRA is an assistive technology prototype. It should not be considered a certified mobility aid or a replacement for a white cane, guide dog, traffic signals, orientation-and-mobility training, or established safe-travel practices.", "Real-world reliability must be evaluated through controlled testing and user trials before the system can be relied upon for safety-critical navigation."] },
      { id: "project-impact", title: "Project Impact", paragraphs: ["VISIONSTRA explores how artificial intelligence can address a meaningful accessibility challenge. By combining computer vision, intelligent risk assessment, and accessible feedback, the project aims to support greater environmental awareness and more independent navigation.", "Its broader vision is to make useful AI technology accessible to people who can benefit from it most."] },
    ],
    techStack: [
      { category: "Frontend", technologies: ["HTML", "JavaScript", "Tailwind CSS"] },
      { category: "Backend", technologies: ["Python", "Flask"] },
      { category: "AI & Machine Learning", technologies: ["Computer Vision", "YOLOv8-based detection pipeline"] },
      { category: "Object Tracking", technologies: ["Movement and tracking algorithms"] },
      { category: "Browser Integration", technologies: ["Camera APIs"] },
      { category: "Accessibility", technologies: ["Web Audio", "Vibration feedback"] },
      { category: "Deployment & Testing", technologies: ["Vercel", "Python unit tests", "Evaluation utilities"] },
    ],
    faqs: [
      { question: "What is VISIONSTRA?", answer: "VISIONSTRA is an AI-powered road safety assistant designed to support people with visual impairments through real-time awareness of their surroundings." },
      { question: "What objects can VISIONSTRA detect?", answer: "The documented system identifies road-relevant objects including vehicles, pedestrians, obstacles, and traffic signals." },
      { question: "How does VISIONSTRA prioritise hazards?", answer: "It considers object category, estimated distance, camera-frame position, movement direction, detection confidence, and estimated time-to-contact." },
      { question: "What types of alerts does it provide?", answer: "The project supports voice announcements, visual alerts, and vibration-based feedback." },
      { question: "Does VISIONSTRA process camera footage in the browser?", answer: "The project emphasises browser-based, local camera processing to reduce the need to upload camera footage to external servers." },
      { question: "Is VISIONSTRA a certified mobility aid?", answer: "No. It is an assistive technology prototype and is not a replacement for a white cane, guide dog, traffic signals, orientation-and-mobility training, or established safe-travel practices." },
    ],
    closingTitle: "Making road awareness smarter, safer, and more accessible through AI.",
    closingText: "Building intelligent solutions. Solving real problems.",
  },
};
