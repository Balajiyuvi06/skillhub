import React, { useState, useEffect } from 'react';
import {
  BookOpen, Code, Cpu, Wrench, Building2, ChevronLeft, Search,
  Filter, Star, Users, DollarSign, Clock, Bookmark, BookmarkCheck,
  GitCompare, ExternalLink, CheckCircle, Sun, Moon, Trophy, Flame,
  Target, Calendar, Award, X, Eye, GraduationCap, TrendingUp,
  BarChart3, Upload, Download, Share2, Bell, ChevronRight, Zap,
  Medal, Crown, Heart, Play, FileText, Building, Briefcase
} from 'lucide-react';

// ==================== DATA ====================
const coursesData = {
  IT: [
    {
      id: 'it-1',
      title: 'Full Stack Web Development',
      shortDescription: 'Master frontend and backend technologies to build complete web applications from scratch.',
      fullDescription: 'This comprehensive course covers everything from HTML, CSS, and JavaScript to Node.js, Express, and databases. You will learn to build production-ready applications with modern frameworks and deployment strategies.',
      duration: '4 months',
      level: 'Intermediate',
      rating: 4.8,
      students: 67000,
      salaryRange: '₹8-18 LPA',
      companies: ['Google', 'Amazon', 'Microsoft'],
      prerequisites: ['Basic Programming', 'HTML Basics', 'Problem Solving'],
      roadmap: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
      careers: ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Web Architect'],
      allCompanies: ['Google', 'Amazon', 'Microsoft', 'Meta', 'Netflix', 'Uber'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['Introduction to Web', 'HTML5 Deep Dive', 'CSS3 & Flexbox', 'JavaScript ES6+', 'React Fundamentals', 'Backend with Node.js'],
      instructor: 'Dr. Sarah Johnson'
    },
    {
      id: 'it-2',
      title: 'Cloud Computing with AWS',
      shortDescription: 'Learn to design, deploy, and manage scalable cloud infrastructure on Amazon Web Services.',
      fullDescription: 'Gain hands-on experience with AWS services including EC2, S3, Lambda, and more. Learn cloud architecture patterns and best practices for enterprise applications.',
      duration: '3 months',
      level: 'Advanced',
      rating: 4.7,
      students: 45000,
      salaryRange: '₹12-25 LPA',
      companies: ['Amazon', 'Accenture', 'TCS'],
      prerequisites: ['Linux Basics', 'Networking', 'Basic Programming'],
      roadmap: ['Cloud Basics', 'EC2 & S3', 'Lambda', 'CloudFormation', 'DevOps'],
      careers: ['Cloud Architect', 'DevOps Engineer', 'Solutions Architect', 'Cloud Consultant'],
      allCompanies: ['Amazon', 'Accenture', 'TCS', 'Infosys', 'Wipro', 'Cognizant'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Cloud Fundamentals', 'AWS Core Services', 'Security & Compliance', 'Architecting Solutions', 'Cost Optimization'],
      instructor: 'Prof. Michael Chen'
    },
    {
      id: 'it-3',
      title: 'Cybersecurity Fundamentals',
      shortDescription: 'Protect systems and networks from cyber threats with essential security skills.',
      fullDescription: 'Learn ethical hacking, penetration testing, and security best practices. Understand vulnerabilities and how to defend against common attack vectors.',
      duration: '3 months',
      level: 'Beginner',
      rating: 4.6,
      students: 38000,
      salaryRange: '₹6-15 LPA',
      companies: ['IBM', 'Cisco', 'Palo Alto'],
      prerequisites: ['Computer Basics', 'Networking Fundamentals'],
      roadmap: ['Security Basics', 'Network Security', 'Ethical Hacking', 'Incident Response'],
      careers: ['Security Analyst', 'Penetration Tester', 'Security Engineer', 'SOC Analyst'],
      allCompanies: ['IBM', 'Cisco', 'Palo Alto', 'CrowdStrike', 'Fortinet', 'McAfee'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Security Principles', 'Cryptography', 'Network Defense', 'Malware Analysis', 'Security Operations'],
      instructor: 'Dr. Rajesh Kumar'
    },
    {
      id: 'it-4',
      title: 'DevOps Engineering',
      shortDescription: 'Bridge development and operations with CI/CD pipelines and automation tools.',
      fullDescription: 'Master Docker, Kubernetes, Jenkins, and infrastructure as code. Learn to automate deployment pipelines and manage containerized applications at scale.',
      duration: '4 months',
      level: 'Advanced',
      rating: 4.9,
      students: 52000,
      salaryRange: '₹10-22 LPA',
      companies: ['Netflix', 'Spotify', 'LinkedIn'],
      prerequisites: ['Linux', 'Git', 'Cloud Basics', 'Scripting'],
      roadmap: ['Git', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Monitoring'],
      careers: ['DevOps Engineer', 'SRE', 'Platform Engineer', 'Release Manager'],
      allCompanies: ['Netflix', 'Spotify', 'LinkedIn', 'Twitter', 'Slack', 'GitLab'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['Version Control', 'Containerization', 'Orchestration', 'CI/CD Pipelines', 'Infrastructure as Code'],
      instructor: 'Alex Thompson'
    },
    {
      id: 'it-5',
      title: 'Database Administration',
      shortDescription: 'Master SQL and NoSQL databases for enterprise data management.',
      fullDescription: 'Learn to design, implement, and optimize databases. Cover MySQL, PostgreSQL, MongoDB, and Redis with real-world scenarios.',
      duration: '2 months',
      level: 'Intermediate',
      rating: 4.5,
      students: 29000,
      salaryRange: '₹7-14 LPA',
      companies: ['Oracle', 'MongoDB', 'Redis Labs'],
      prerequisites: ['SQL Basics', 'Data Structures'],
      roadmap: ['SQL Fundamentals', 'Advanced SQL', 'NoSQL', 'Optimization', 'Backup & Recovery'],
      careers: ['Database Administrator', 'Data Engineer', 'Database Developer'],
      allCompanies: ['Oracle', 'MongoDB', 'Redis Labs', 'PostgreSQL', 'Couchbase'],
      platform: 'YouTube',
      platformUrl: 'https://youtube.com',
      syllabus: ['Relational Databases', 'Query Optimization', 'NoSQL Databases', 'Replication', 'Security'],
      instructor: 'Maria Garcia'
    },
    {
      id: 'it-6',
      title: 'IT Project Management',
      shortDescription: 'Lead technology projects with Agile and Scrum methodologies.',
      fullDescription: 'Develop project management skills specific to IT. Learn Agile, Scrum, Kanban, and tools like Jira for successful project delivery.',
      duration: '2 months',
      level: 'Beginner',
      rating: 4.4,
      students: 21000,
      salaryRange: '₹8-16 LPA',
      companies: ['Atlassian', 'Microsoft', 'Asana'],
      prerequisites: ['Basic IT Knowledge', 'Communication Skills'],
      roadmap: ['PM Basics', 'Agile', 'Scrum', 'Tools', 'Leadership'],
      careers: ['Project Manager', 'Scrum Master', 'Product Owner', 'Program Manager'],
      allCompanies: ['Atlassian', 'Microsoft', 'Asana', 'Monday.com', 'Trello'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Project Lifecycle', 'Agile Methodology', 'Scrum Framework', 'Risk Management', 'Stakeholder Communication'],
      instructor: 'David Wilson'
    },
    {
      id: 'it-7',
      title: 'Linux System Administration',
      shortDescription: 'Master Linux server management and shell scripting.',
      fullDescription: 'Comprehensive Linux training covering installation, configuration, user management, networking, and automation with bash scripting.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.6,
      students: 34000,
      salaryRange: '₹6-12 LPA',
      companies: ['Red Hat', 'Canonical', 'SUSE'],
      prerequisites: ['Computer Basics', 'Command Line Familiarity'],
      roadmap: ['Linux Basics', 'File System', 'User Management', 'Networking', 'Shell Scripting'],
      careers: ['Linux Administrator', 'System Engineer', 'IT Support Specialist'],
      allCompanies: ['Red Hat', 'Canonical', 'SUSE', 'IBM', 'Google'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Linux Installation', 'Command Line', 'System Administration', 'Network Configuration', 'Automation'],
      instructor: 'Prof. Linux Expert'
    },
    {
      id: 'it-8',
      title: 'API Development & Integration',
      shortDescription: 'Build and consume RESTful APIs and microservices.',
      fullDescription: 'Learn to design, build, and document APIs. Cover REST principles, GraphQL, authentication, and integration patterns.',
      duration: '2 months',
      level: 'Intermediate',
      rating: 4.7,
      students: 27000,
      salaryRange: '₹8-15 LPA',
      companies: ['Twilio', 'Stripe', 'Postman'],
      prerequisites: ['Programming Basics', 'HTTP Knowledge'],
      roadmap: ['REST Basics', 'API Design', 'Authentication', 'GraphQL', 'Documentation'],
      careers: ['API Developer', 'Integration Engineer', 'Backend Developer'],
      allCompanies: ['Twilio', 'Stripe', 'Postman', 'MuleSoft', 'Apigee'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['REST Principles', 'API Security', 'Rate Limiting', 'Versioning', 'Testing'],
      instructor: 'John API Master'
    },
    {
      id: 'it-9',
      title: 'Blockchain Technology',
      shortDescription: 'Understand distributed ledger technology and smart contracts.',
      fullDescription: 'Explore blockchain fundamentals, consensus mechanisms, Ethereum, and smart contract development with Solidity.',
      duration: '3 months',
      level: 'Advanced',
      rating: 4.5,
      students: 19000,
      salaryRange: '₹12-28 LPA',
      companies: ['Coinbase', 'Binance', 'ConsenSys'],
      prerequisites: ['Programming', 'Cryptography Basics', 'Networking'],
      roadmap: ['Blockchain Basics', 'Cryptography', 'Ethereum', 'Solidity', 'DApps'],
      careers: ['Blockchain Developer', 'Smart Contract Auditor', 'DeFi Developer'],
      allCompanies: ['Coinbase', 'Binance', 'ConsenSys', 'Chainlink', 'Polygon'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Distributed Systems', 'Consensus Algorithms', 'Smart Contracts', 'Token Economics', 'Security'],
      instructor: 'Satoshi Fan'
    },
    {
      id: 'it-10',
      title: 'IT Service Management',
      shortDescription: 'Learn ITIL framework for enterprise IT service delivery.',
      fullDescription: 'Master ITIL 4 practices for service management, incident handling, change management, and continuous improvement.',
      duration: '2 months',
      level: 'Beginner',
      rating: 4.3,
      students: 15000,
      salaryRange: '₹5-10 LPA',
      companies: ['ServiceNow', 'BMC', 'Ivanti'],
      prerequisites: ['Basic IT Knowledge'],
      roadmap: ['ITIL Basics', 'Service Strategy', 'Service Design', 'Service Transition', 'Continual Improvement'],
      careers: ['IT Service Manager', 'ITSM Consultant', 'Service Desk Manager'],
      allCompanies: ['ServiceNow', 'BMC', 'Ivanti', 'Freshworks', 'Zendesk'],
      platform: 'YouTube',
      platformUrl: 'https://youtube.com',
      syllabus: ['ITIL Foundation', 'Service Value System', 'Practices', 'Governance', 'Metrics'],
      instructor: 'ITIL Guru'
    }
  ],
  CSE: [
    {
      id: 'cse-1',
      title: 'Data Structures & Algorithms',
      shortDescription: 'Master fundamental DSA concepts essential for coding interviews and competitive programming.',
      fullDescription: 'Comprehensive coverage of arrays, linked lists, trees, graphs, dynamic programming, and algorithmic techniques used by top tech companies.',
      duration: '4 months',
      level: 'Intermediate',
      rating: 4.9,
      students: 89000,
      salaryRange: '₹10-25 LPA',
      companies: ['Google', 'Facebook', 'Amazon'],
      prerequisites: ['Programming Basics', 'Mathematics', 'Logic'],
      roadmap: ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'DP', 'Advanced Algorithms'],
      careers: ['Software Engineer', 'Algorithm Engineer', 'Research Scientist'],
      allCompanies: ['Google', 'Facebook', 'Amazon', 'Microsoft', 'Apple', 'Netflix'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Complexity Analysis', 'Linear Data Structures', 'Non-Linear Structures', 'Sorting & Searching', 'Graph Algorithms'],
      instructor: 'Prof. Algorithm Expert'
    },
    {
      id: 'cse-2',
      title: 'Machine Learning Fundamentals',
      shortDescription: 'Build intelligent systems that learn from data using Python and scikit-learn.',
      fullDescription: 'Learn supervised and unsupervised learning, neural networks basics, model evaluation, and real-world ML project implementation.',
      duration: '4 months',
      level: 'Intermediate',
      rating: 4.8,
      students: 72000,
      salaryRange: '₹12-28 LPA',
      companies: ['Google AI', 'OpenAI', 'DeepMind'],
      prerequisites: ['Python', 'Statistics', 'Linear Algebra'],
      roadmap: ['Python ML', 'Supervised Learning', 'Unsupervised Learning', 'Neural Networks', 'Deployment'],
      careers: ['ML Engineer', 'Data Scientist', 'AI Researcher', 'ML Ops Engineer'],
      allCompanies: ['Google AI', 'OpenAI', 'DeepMind', 'NVIDIA', 'Tesla', 'Meta AI'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['ML Fundamentals', 'Regression', 'Classification', 'Clustering', 'Deep Learning Intro'],
      instructor: 'Andrew Ng Style'
    },
    {
      id: 'cse-3',
      title: 'Operating Systems',
      shortDescription: 'Understand OS concepts including process management, memory, and file systems.',
      fullDescription: 'Deep dive into operating system internals, scheduling algorithms, synchronization, deadlocks, and virtualization concepts.',
      duration: '3 months',
      level: 'Advanced',
      rating: 4.6,
      students: 41000,
      salaryRange: '₹8-18 LPA',
      companies: ['Microsoft', 'Apple', 'VMware'],
      prerequisites: ['C Programming', 'Computer Architecture'],
      roadmap: ['Process Management', 'Memory Management', 'File Systems', 'I/O Systems', 'Virtualization'],
      careers: ['Systems Programmer', 'Kernel Developer', 'OS Engineer'],
      allCompanies: ['Microsoft', 'Apple', 'VMware', 'Red Hat', 'Intel'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['OS Structure', 'Processes & Threads', 'Scheduling', 'Synchronization', 'Memory & Storage'],
      instructor: 'Prof. OS Master'
    },
    {
      id: 'cse-4',
      title: 'Computer Networks',
      shortDescription: 'Learn networking protocols, architectures, and network security fundamentals.',
      fullDescription: 'Cover OSI model, TCP/IP, routing protocols, network security, and hands-on experience with network configuration.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.5,
      students: 38000,
      salaryRange: '₹6-14 LPA',
      companies: ['Cisco', 'Juniper', 'Arista'],
      prerequisites: ['Computer Basics', 'Binary Mathematics'],
      roadmap: ['Network Basics', 'OSI Model', 'TCP/IP', 'Routing', 'Security'],
      careers: ['Network Engineer', 'Network Administrator', 'Security Analyst'],
      allCompanies: ['Cisco', 'Juniper', 'Arista', 'Palo Alto', 'F5'],
      platform: 'YouTube',
      platformUrl: 'https://youtube.com',
      syllabus: ['Network Fundamentals', 'Data Link Layer', 'Network Layer', 'Transport Layer', 'Application Layer'],
      instructor: 'Network Ninja'
    },
    {
      id: 'cse-5',
      title: 'Deep Learning & Neural Networks',
      shortDescription: 'Build advanced AI models using TensorFlow and PyTorch frameworks.',
      fullDescription: 'Master CNNs, RNNs, transformers, GANs, and cutting-edge deep learning architectures for computer vision and NLP.',
      duration: '5 months',
      level: 'Advanced',
      rating: 4.9,
      students: 56000,
      salaryRange: '₹15-35 LPA',
      companies: ['NVIDIA', 'OpenAI', 'Google Brain'],
      prerequisites: ['Machine Learning', 'Python', 'Calculus', 'Linear Algebra'],
      roadmap: ['Neural Network Basics', 'CNNs', 'RNNs', 'Transformers', 'GANs', 'Deployment'],
      careers: ['Deep Learning Engineer', 'AI Researcher', 'Computer Vision Engineer', 'NLP Engineer'],
      allCompanies: ['NVIDIA', 'OpenAI', 'Google Brain', 'DeepMind', 'Meta FAIR', 'Anthropic'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Deep Learning Basics', 'Convolutional Networks', 'Sequence Models', 'Attention Mechanisms', 'Generative Models'],
      instructor: 'Deep Learning Specialist'
    },
    {
      id: 'cse-6',
      title: 'Software Engineering Practices',
      shortDescription: 'Learn industry-standard software development methodologies and practices.',
      fullDescription: 'Cover SDLC, design patterns, code review, testing strategies, and software architecture principles.',
      duration: '3 months',
      level: 'Beginner',
      rating: 4.4,
      students: 33000,
      salaryRange: '₹6-12 LPA',
      companies: ['ThoughtWorks', 'Pivotal', 'Atlassian'],
      prerequisites: ['Programming Basics'],
      roadmap: ['SDLC', 'Design Patterns', 'Testing', 'CI/CD', 'Architecture'],
      careers: ['Software Engineer', 'QA Engineer', 'Software Architect'],
      allCompanies: ['ThoughtWorks', 'Pivotal', 'Atlassian', 'JetBrains', 'GitHub'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['Software Lifecycle', 'Requirements Engineering', 'Design Principles', 'Testing Methodologies', 'Maintenance'],
      instructor: 'Clean Code Expert'
    },
    {
      id: 'cse-7',
      title: 'Compiler Design',
      shortDescription: 'Build compilers and understand language processing techniques.',
      fullDescription: 'Learn lexical analysis, parsing, semantic analysis, code generation, and optimization techniques for building compilers.',
      duration: '4 months',
      level: 'Advanced',
      rating: 4.5,
      students: 18000,
      salaryRange: '₹10-20 LPA',
      companies: ['Intel', 'AMD', 'LLVM Foundation'],
      prerequisites: ['Data Structures', 'Automata Theory', 'Assembly Language'],
      roadmap: ['Lexical Analysis', 'Parsing', 'Semantic Analysis', 'Code Generation', 'Optimization'],
      careers: ['Compiler Engineer', 'Language Designer', 'Toolchain Developer'],
      allCompanies: ['Intel', 'AMD', 'Apple', 'Google', 'NVIDIA'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Lexers & Scanners', 'Context-Free Grammars', 'Syntax Trees', 'Type Systems', 'Code Optimization'],
      instructor: 'Prof. Compiler Guru'
    },
    {
      id: 'cse-8',
      title: 'Natural Language Processing',
      shortDescription: 'Build applications that understand and generate human language.',
      fullDescription: 'Cover text processing, sentiment analysis, named entity recognition, machine translation, and large language models.',
      duration: '4 months',
      level: 'Advanced',
      rating: 4.8,
      students: 42000,
      salaryRange: '₹14-30 LPA',
      companies: ['OpenAI', 'Google', 'Anthropic'],
      prerequisites: ['Machine Learning', 'Python', 'Deep Learning Basics'],
      roadmap: ['Text Processing', 'Word Embeddings', 'RNNs for NLP', 'Transformers', 'LLMs'],
      careers: ['NLP Engineer', 'Conversational AI Developer', 'Research Scientist'],
      allCompanies: ['OpenAI', 'Google', 'Anthropic', 'Cohere', 'Hugging Face'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Text Preprocessing', 'Language Models', 'Sequence to Sequence', 'BERT & GPT', 'Applications'],
      instructor: 'NLP Researcher'
    },
    {
      id: 'cse-9',
      title: 'Mobile App Development',
      shortDescription: 'Build cross-platform mobile apps with React Native or Flutter.',
      fullDescription: 'Learn to create beautiful, performant mobile applications for iOS and Android using modern frameworks.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.7,
      students: 58000,
      salaryRange: '₹8-18 LPA',
      companies: ['Meta', 'Google', 'Uber'],
      prerequisites: ['JavaScript', 'React Basics'],
      roadmap: ['React Native Basics', 'Navigation', 'State Management', 'Native Modules', 'Deployment'],
      careers: ['Mobile Developer', 'React Native Developer', 'Flutter Developer'],
      allCompanies: ['Meta', 'Google', 'Uber', 'Airbnb', 'Instagram'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['Mobile Fundamentals', 'UI Components', 'Navigation', 'Data Persistence', 'Publishing'],
      instructor: 'Mobile Master'
    },
    {
      id: 'cse-10',
      title: 'Computer Graphics',
      shortDescription: 'Create visual content using mathematical and computational techniques.',
      fullDescription: 'Learn 2D/3D graphics, rendering pipelines, shaders, and game development fundamentals with OpenGL/WebGL.',
      duration: '4 months',
      level: 'Intermediate',
      rating: 4.6,
      students: 24000,
      salaryRange: '₹8-16 LPA',
      companies: ['NVIDIA', 'Unity', 'Epic Games'],
      prerequisites: ['Linear Algebra', 'C++/JavaScript', 'Mathematics'],
      roadmap: ['2D Graphics', '3D Transformations', 'Rendering', 'Shaders', 'Game Engines'],
      careers: ['Graphics Programmer', 'Game Developer', 'VR/AR Developer'],
      allCompanies: ['NVIDIA', 'Unity', 'Epic Games', 'Adobe', 'Pixar'],
      platform: 'YouTube',
      platformUrl: 'https://youtube.com',
      syllabus: ['Graphics Pipeline', 'Transformations', 'Lighting & Shading', 'Texturing', 'Ray Tracing'],
      instructor: 'Graphics Guru'
    },
    {
      id: 'cse-11',
      title: 'Distributed Systems',
      shortDescription: 'Design and build scalable distributed applications.',
      fullDescription: 'Learn distributed computing principles, consensus algorithms, replication, and building fault-tolerant systems.',
      duration: '4 months',
      level: 'Advanced',
      rating: 4.7,
      students: 31000,
      salaryRange: '₹15-30 LPA',
      companies: ['Google', 'Amazon', 'Uber'],
      prerequisites: ['Operating Systems', 'Networking', 'Databases'],
      roadmap: ['Distributed Basics', 'Consensus', 'Replication', 'Consistency', 'Case Studies'],
      careers: ['Distributed Systems Engineer', 'Backend Engineer', 'Site Reliability Engineer'],
      allCompanies: ['Google', 'Amazon', 'Uber', 'LinkedIn', 'Twitter'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Fundamentals', 'Time & Clocks', 'Consensus Protocols', 'Fault Tolerance', 'Real Systems'],
      instructor: 'Prof. Distributed Expert'
    }
  ],
  ECE: [
    {
      id: 'ece-1',
      title: 'Embedded Systems Design',
      shortDescription: 'Design and program microcontroller-based embedded systems for IoT applications.',
      fullDescription: 'Master ARM processors, real-time operating systems, sensor interfacing, and embedded C programming for industrial applications.',
      duration: '4 months',
      level: 'Intermediate',
      rating: 4.7,
      students: 34000,
      salaryRange: '₹6-15 LPA',
      companies: ['Texas Instruments', 'Intel', 'Qualcomm'],
      prerequisites: ['C Programming', 'Digital Electronics', 'Microprocessors'],
      roadmap: ['Microcontrollers', 'Embedded C', 'RTOS', 'Interfacing', 'IoT'],
      careers: ['Embedded Engineer', 'Firmware Developer', 'IoT Developer'],
      allCompanies: ['Texas Instruments', 'Intel', 'Qualcomm', 'NXP', 'STMicroelectronics'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Embedded Basics', 'ARM Architecture', 'Peripheral Interfacing', 'RTOS Concepts', 'Project Development'],
      instructor: 'Prof. Embedded Expert'
    },
    {
      id: 'ece-2',
      title: 'VLSI Design',
      shortDescription: 'Design integrated circuits using industry-standard EDA tools.',
      fullDescription: 'Learn digital design, Verilog/VHDL, synthesis, physical design, and verification methodologies for chip design.',
      duration: '5 months',
      level: 'Advanced',
      rating: 4.8,
      students: 28000,
      salaryRange: '₹10-25 LPA',
      companies: ['Intel', 'AMD', 'NVIDIA'],
      prerequisites: ['Digital Electronics', 'Logic Design', 'Programming'],
      roadmap: ['Digital Design', 'Verilog', 'Synthesis', 'Physical Design', 'Verification'],
      careers: ['VLSI Design Engineer', 'RTL Engineer', 'Physical Design Engineer', 'Verification Engineer'],
      allCompanies: ['Intel', 'AMD', 'NVIDIA', 'Qualcomm', 'Broadcom', 'Samsung'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['CMOS Basics', 'HDL Programming', 'Synthesis Flow', 'Timing Analysis', 'DFT'],
      instructor: 'VLSI Master'
    },
    {
      id: 'ece-3',
      title: 'Signal Processing',
      shortDescription: 'Analyze and manipulate signals using MATLAB and Python.',
      fullDescription: 'Cover continuous and discrete signal processing, Fourier transforms, filtering, and applications in communications and audio.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.5,
      students: 22000,
      salaryRange: '₹7-14 LPA',
      companies: ['Qualcomm', 'Analog Devices', 'DSP Group'],
      prerequisites: ['Mathematics', 'Basic Electronics', 'Programming'],
      roadmap: ['Signals & Systems', 'Fourier Analysis', 'Filtering', 'DSP', 'Applications'],
      careers: ['DSP Engineer', 'Algorithm Developer', 'Audio Engineer'],
      allCompanies: ['Qualcomm', 'Analog Devices', 'Texas Instruments', 'Dolby', 'Bose'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Signal Fundamentals', 'Transforms', 'Filter Design', 'Spectral Analysis', 'Real-time Processing'],
      instructor: 'Prof. Signal Expert'
    },
    {
      id: 'ece-4',
      title: 'Wireless Communications',
      shortDescription: 'Design and optimize wireless communication systems and protocols.',
      fullDescription: 'Learn wireless channel modeling, modulation techniques, MIMO, 5G technologies, and network planning.',
      duration: '4 months',
      level: 'Advanced',
      rating: 4.6,
      students: 25000,
      salaryRange: '₹8-18 LPA',
      companies: ['Ericsson', 'Nokia', 'Huawei'],
      prerequisites: ['Communication Systems', 'Signal Processing', 'Mathematics'],
      roadmap: ['Wireless Basics', 'Modulation', 'Channel Coding', 'MIMO', '5G/6G'],
      careers: ['RF Engineer', 'Wireless Engineer', 'Network Architect'],
      allCompanies: ['Ericsson', 'Nokia', 'Huawei', 'Samsung', 'Qualcomm'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Wireless Channels', 'Digital Modulation', 'OFDM', 'MIMO Systems', 'Cellular Networks'],
      instructor: 'Wireless Wizard'
    },
    {
      id: 'ece-5',
      title: 'PCB Design & Manufacturing',
      shortDescription: 'Design professional PCBs using Altium, Eagle, or KiCad.',
      fullDescription: 'Learn schematic capture, PCB layout, design rules, manufacturing processes, and EMC considerations.',
      duration: '2 months',
      level: 'Beginner',
      rating: 4.4,
      students: 19000,
      salaryRange: '₹5-10 LPA',
      companies: ['Bosch', 'Continental', 'Harman'],
      prerequisites: ['Basic Electronics', 'Circuit Theory'],
      roadmap: ['Schematic Design', 'PCB Layout', 'Design Rules', 'Manufacturing', 'Testing'],
      careers: ['PCB Designer', 'Hardware Engineer', 'Electronics Engineer'],
      allCompanies: ['Bosch', 'Continental', 'Harman', 'Delphi', 'Aptiv'],
      platform: 'YouTube',
      platformUrl: 'https://youtube.com',
      syllabus: ['PCB Fundamentals', 'Component Selection', 'Layout Techniques', 'DFM', 'Assembly'],
      instructor: 'PCB Pro'
    },
    {
      id: 'ece-6',
      title: 'IoT Systems Design',
      shortDescription: 'Build complete IoT solutions from sensors to cloud platforms.',
      fullDescription: 'Cover IoT architecture, sensor networks, communication protocols, cloud integration, and IoT security.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.7,
      students: 38000,
      salaryRange: '₹7-16 LPA',
      companies: ['Siemens', 'Bosch', 'GE'],
      prerequisites: ['Embedded Systems', 'Networking', 'Programming'],
      roadmap: ['IoT Basics', 'Sensors', 'Protocols', 'Cloud', 'Security'],
      careers: ['IoT Engineer', 'Solutions Architect', 'Smart Systems Developer'],
      allCompanies: ['Siemens', 'Bosch', 'GE', 'Honeywell', 'ABB'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['IoT Architecture', 'Sensor Integration', 'MQTT & CoAP', 'AWS IoT', 'Edge Computing'],
      instructor: 'IoT Innovator'
    },
    {
      id: 'ece-7',
      title: 'Robotics & Automation',
      shortDescription: 'Build and program robots using ROS and embedded systems.',
      fullDescription: 'Learn robot kinematics, control systems, ROS framework, computer vision for robotics, and autonomous navigation.',
      duration: '4 months',
      level: 'Advanced',
      rating: 4.8,
      students: 29000,
      salaryRange: '₹10-22 LPA',
      companies: ['Boston Dynamics', 'ABB', 'FANUC'],
      prerequisites: ['Programming', 'Control Systems', 'Linear Algebra'],
      roadmap: ['Robot Basics', 'Kinematics', 'Control', 'ROS', 'Perception'],
      careers: ['Robotics Engineer', 'Automation Engineer', 'Control Systems Engineer'],
      allCompanies: ['Boston Dynamics', 'ABB', 'FANUC', 'KUKA', 'Universal Robots'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Robotics Fundamentals', 'Motion Planning', 'Sensor Fusion', 'ROS Development', 'AI in Robotics'],
      instructor: 'Robotics Researcher'
    },
    {
      id: 'ece-8',
      title: 'Antenna Design',
      shortDescription: 'Design antennas for wireless communication systems.',
      fullDescription: 'Learn electromagnetic theory, antenna types, simulation using HFSS/CST, and optimization techniques.',
      duration: '3 months',
      level: 'Advanced',
      rating: 4.5,
      students: 15000,
      salaryRange: '₹8-16 LPA',
      companies: ['Qualcomm', 'Apple', 'Samsung'],
      prerequisites: ['Electromagnetics', 'RF Basics', 'Mathematics'],
      roadmap: ['EM Basics', 'Antenna Types', 'Simulation', 'Design', 'Measurement'],
      careers: ['Antenna Engineer', 'RF Engineer', 'Wireless Design Engineer'],
      allCompanies: ['Qualcomm', 'Apple', 'Samsung', 'Huawei', 'Ericsson'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['EM Fundamentals', 'Wire Antennas', 'Aperture Antennas', 'Array Design', 'Testing'],
      instructor: 'Prof. Antenna Expert'
    },
    {
      id: 'ece-9',
      title: 'Power Electronics',
      shortDescription: 'Design power conversion systems for renewable energy and EVs.',
      fullDescription: 'Cover power semiconductor devices, converter topologies, motor drives, and applications in electric vehicles.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.6,
      students: 21000,
      salaryRange: '₹7-14 LPA',
      companies: ['Tesla', 'ABB', 'Siemens'],
      prerequisites: ['Circuit Theory', 'Electronics', 'Control Systems'],
      roadmap: ['Power Devices', 'Converters', 'Inverters', 'Motor Drives', 'Applications'],
      careers: ['Power Electronics Engineer', 'EV Engineer', 'Renewable Energy Engineer'],
      allCompanies: ['Tesla', 'ABB', 'Siemens', 'Schneider', 'Infineon'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Power Semiconductors', 'DC-DC Converters', 'Inverters', 'PWM Techniques', 'Thermal Design'],
      instructor: 'Power Expert'
    },
    {
      id: 'ece-10',
      title: 'Control Systems Engineering',
      shortDescription: 'Design and analyze feedback control systems.',
      fullDescription: 'Learn classical and modern control theory, system modeling, stability analysis, and controller design.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.5,
      students: 24000,
      salaryRange: '₹6-13 LPA',
      companies: ['Honeywell', 'Emerson', 'Rockwell'],
      prerequisites: ['Mathematics', 'Signals & Systems'],
      roadmap: ['System Modeling', 'Transfer Functions', 'Stability', 'Controller Design', 'State Space'],
      careers: ['Control Engineer', 'Systems Engineer', 'Automation Engineer'],
      allCompanies: ['Honeywell', 'Emerson', 'Rockwell', 'ABB', 'Siemens'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Modeling', 'Time Response', 'Frequency Response', 'Stability Analysis', 'Controller Tuning'],
      instructor: 'Control Master'
    }
  ],
  Mechanical: [
    {
      id: 'mech-1',
      title: 'CAD/CAM with SolidWorks',
      shortDescription: 'Master 3D modeling and manufacturing processes using SolidWorks.',
      fullDescription: 'Learn part modeling, assembly design, drawings, simulation, and CAM programming for CNC machining.',
      duration: '3 months',
      level: 'Beginner',
      rating: 4.7,
      students: 45000,
      salaryRange: '₹5-12 LPA',
      companies: ['Dassault', 'Tata Motors', 'Mahindra'],
      prerequisites: ['Engineering Drawing', 'Manufacturing Basics'],
      roadmap: ['Sketching', 'Part Modeling', 'Assembly', 'Drawings', 'CAM'],
      careers: ['CAD Designer', 'Product Designer', 'CAM Programmer'],
      allCompanies: ['Dassault', 'Tata Motors', 'Mahindra', 'L&T', 'Bosch'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['Interface & Sketching', 'Features', 'Assemblies', 'Drawings', 'Simulation Basics'],
      instructor: 'CAD Expert'
    },
    {
      id: 'mech-2',
      title: 'Finite Element Analysis',
      shortDescription: 'Perform structural and thermal analysis using ANSYS.',
      fullDescription: 'Master FEA concepts, meshing, boundary conditions, and result interpretation for mechanical components.',
      duration: '4 months',
      level: 'Advanced',
      rating: 4.8,
      students: 32000,
      salaryRange: '₹8-18 LPA',
      companies: ['ANSYS', 'Siemens', 'Altair'],
      prerequisites: ['Mechanics of Materials', 'CAD', 'Mathematics'],
      roadmap: ['FEA Basics', 'Meshing', 'Static Analysis', 'Dynamic Analysis', 'Thermal Analysis'],
      careers: ['FEA Engineer', 'Simulation Engineer', 'Structural Analyst'],
      allCompanies: ['ANSYS', 'Siemens', 'Altair', 'MSC Software', 'Dassault'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['FEM Theory', 'Element Types', 'Meshing Techniques', 'Analysis Types', 'Post Processing'],
      instructor: 'Prof. FEA Guru'
    },
    {
      id: 'mech-3',
      title: 'CFD Analysis',
      shortDescription: 'Simulate fluid flow and heat transfer using computational methods.',
      fullDescription: 'Learn fluid dynamics fundamentals, CFD software operation, turbulence modeling, and result validation.',
      duration: '4 months',
      level: 'Advanced',
      rating: 4.6,
      students: 24000,
      salaryRange: '₹8-16 LPA',
      companies: ['ANSYS', 'CD-adapco', 'OpenFOAM'],
      prerequisites: ['Fluid Mechanics', 'Heat Transfer', 'Numerical Methods'],
      roadmap: ['CFD Basics', 'Geometry & Meshing', 'Solver Setup', 'Turbulence', 'Validation'],
      careers: ['CFD Engineer', 'Thermal Engineer', 'Aerodynamics Engineer'],
      allCompanies: ['ANSYS', 'Siemens', 'Dassault', 'Altair', 'Autodesk'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Governing Equations', 'Discretization', 'Meshing', 'Solver Settings', 'Post Processing'],
      instructor: 'CFD Master'
    },
    {
      id: 'mech-4',
      title: 'Automotive Engineering',
      shortDescription: 'Design and analyze automotive systems and components.',
      fullDescription: 'Cover vehicle dynamics, powertrain systems, chassis design, and automotive electronics fundamentals.',
      duration: '4 months',
      level: 'Intermediate',
      rating: 4.7,
      students: 38000,
      salaryRange: '₹7-15 LPA',
      companies: ['Tesla', 'BMW', 'Toyota'],
      prerequisites: ['Mechanics', 'Thermodynamics', 'CAD'],
      roadmap: ['Vehicle Basics', 'Powertrain', 'Chassis', 'Electronics', 'Testing'],
      careers: ['Automotive Engineer', 'Vehicle Dynamics Engineer', 'Powertrain Engineer'],
      allCompanies: ['Tesla', 'BMW', 'Toyota', 'Ford', 'General Motors', 'Tata Motors'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['Vehicle Architecture', 'Engine Systems', 'Transmission', 'Suspension', 'Safety Systems'],
      instructor: 'Auto Expert'
    },
    {
      id: 'mech-5',
      title: 'CNC Programming & Machining',
      shortDescription: 'Program and operate CNC machines for precision manufacturing.',
      fullDescription: 'Learn G-code programming, toolpath generation, fixture design, and quality control for CNC operations.',
      duration: '2 months',
      level: 'Beginner',
      rating: 4.5,
      students: 28000,
      salaryRange: '₹4-9 LPA',
      companies: ['Haas', 'DMG Mori', 'Fanuc'],
      prerequisites: ['Manufacturing Basics', 'Engineering Drawing'],
      roadmap: ['CNC Basics', 'G-Code', 'CAM Software', 'Machining', 'Quality Control'],
      careers: ['CNC Programmer', 'Manufacturing Engineer', 'Tool Designer'],
      allCompanies: ['Haas', 'DMG Mori', 'Fanuc', 'Mazak', 'Okuma'],
      platform: 'YouTube',
      platformUrl: 'https://youtube.com',
      syllabus: ['Machine Basics', 'Programming Fundamentals', 'Turning Operations', 'Milling Operations', 'Quality Inspection'],
      instructor: 'CNC Pro'
    },
    {
      id: 'mech-6',
      title: '3D Printing & Additive Manufacturing',
      shortDescription: 'Design for additive manufacturing and operate 3D printers.',
      fullDescription: 'Cover additive manufacturing technologies, design optimization, material selection, and post-processing.',
      duration: '2 months',
      level: 'Beginner',
      rating: 4.6,
      students: 35000,
      salaryRange: '₹5-11 LPA',
      companies: ['Stratasys', '3D Systems', 'HP'],
      prerequisites: ['CAD Basics', 'Materials Knowledge'],
      roadmap: ['AM Basics', 'Technologies', 'DfAM', 'Materials', 'Post Processing'],
      careers: ['Additive Manufacturing Engineer', '3D Printing Specialist', 'Product Developer'],
      allCompanies: ['Stratasys', '3D Systems', 'HP', 'EOS', 'Desktop Metal'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['AM Technologies', 'FDM & SLA', 'SLS & DMLS', 'Design Rules', 'Applications'],
      instructor: '3D Print Expert'
    },
    {
      id: 'mech-7',
      title: 'HVAC System Design',
      shortDescription: 'Design heating, ventilation, and air conditioning systems.',
      fullDescription: 'Learn psychrometrics, load calculations, equipment selection, duct design, and energy efficiency.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.4,
      students: 19000,
      salaryRange: '₹5-12 LPA',
      companies: ['Carrier', 'Daikin', 'Trane'],
      prerequisites: ['Thermodynamics', 'Heat Transfer', 'Fluid Mechanics'],
      roadmap: ['HVAC Basics', 'Load Calculation', 'Equipment', 'Duct Design', 'Controls'],
      careers: ['HVAC Engineer', 'MEP Engineer', 'Energy Consultant'],
      allCompanies: ['Carrier', 'Daikin', 'Trane', 'Johnson Controls', 'Honeywell'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Psychrometrics', 'Cooling Load', 'Heating Load', 'Air Distribution', 'System Design'],
      instructor: 'HVAC Master'
    },
    {
      id: 'mech-8',
      title: 'Electric Vehicle Design',
      shortDescription: 'Design electric vehicle powertrains and battery systems.',
      fullDescription: 'Cover EV architecture, battery management systems, motor design, charging infrastructure, and thermal management.',
      duration: '4 months',
      level: 'Advanced',
      rating: 4.9,
      students: 42000,
      salaryRange: '₹10-25 LPA',
      companies: ['Tesla', 'Rivian', 'Lucid'],
      prerequisites: ['Automotive Basics', 'Electronics', 'Thermodynamics'],
      roadmap: ['EV Basics', 'Battery Systems', 'Motors', 'Power Electronics', 'Thermal Management'],
      careers: ['EV Engineer', 'Battery Engineer', 'Powertrain Engineer'],
      allCompanies: ['Tesla', 'Rivian', 'Lucid', 'BYD', 'Tata Motors EV'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['EV Architecture', 'Battery Chemistry', 'BMS Design', 'Motor Selection', 'Range Optimization'],
      instructor: 'EV Pioneer'
    },
    {
      id: 'mech-9',
      title: 'Industrial Automation',
      shortDescription: 'Design and implement automated manufacturing systems.',
      fullDescription: 'Learn PLCs, SCADA, industrial robots, pneumatics, and Industry 4.0 concepts for smart manufacturing.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.6,
      students: 31000,
      salaryRange: '₹6-14 LPA',
      companies: ['Siemens', 'Rockwell', 'ABB'],
      prerequisites: ['Electronics Basics', 'Programming Basics'],
      roadmap: ['PLC Basics', 'Programming', 'SCADA', 'Robotics', 'Industry 4.0'],
      careers: ['Automation Engineer', 'PLC Programmer', 'Industrial Engineer'],
      allCompanies: ['Siemens', 'Rockwell', 'ABB', 'Schneider', 'Mitsubishi'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['Automation Fundamentals', 'PLC Programming', 'HMI Design', 'Industrial Networks', 'Troubleshooting'],
      instructor: 'Automation Pro'
    },
    {
      id: 'mech-10',
      title: 'Product Design & Development',
      shortDescription: 'Take products from concept to manufacturing.',
      fullDescription: 'Cover design thinking, prototyping, DFM/DFA, value engineering, and product lifecycle management.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.7,
      students: 27000,
      salaryRange: '₹7-15 LPA',
      companies: ['Apple', 'Dyson', 'IDEO'],
      prerequisites: ['CAD Skills', 'Manufacturing Knowledge'],
      roadmap: ['Design Thinking', 'Concept Development', 'Prototyping', 'DFM', 'PLM'],
      careers: ['Product Designer', 'Design Engineer', 'Product Manager'],
      allCompanies: ['Apple', 'Dyson', 'IDEO', 'Samsung', 'Philips'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Design Process', 'User Research', 'Concept Generation', 'Prototyping', 'Manufacturing Transition'],
      instructor: 'Product Design Guru'
    }
  ],
  Civil: [
    {
      id: 'civil-1',
      title: 'AutoCAD for Civil Engineers',
      shortDescription: 'Master 2D drafting and 3D modeling for civil engineering projects.',
      fullDescription: 'Learn AutoCAD commands, civil drawing conventions, annotation, layouts, and Civil 3D basics for infrastructure projects.',
      duration: '2 months',
      level: 'Beginner',
      rating: 4.6,
      students: 52000,
      salaryRange: '₹4-10 LPA',
      companies: ['Autodesk', 'L&T', 'Jacobs'],
      prerequisites: ['Engineering Drawing', 'Computer Basics'],
      roadmap: ['AutoCAD Basics', '2D Drafting', 'Civil Drawings', 'Annotations', 'Civil 3D Intro'],
      careers: ['CAD Draftsman', 'Civil Designer', 'BIM Modeler'],
      allCompanies: ['Autodesk', 'L&T', 'Jacobs', 'AECOM', 'Bentley'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['Interface', 'Drawing Commands', 'Modification Tools', 'Layers & Blocks', 'Plotting'],
      instructor: 'AutoCAD Master'
    },
    {
      id: 'civil-2',
      title: 'Structural Analysis with STAAD Pro',
      shortDescription: 'Analyze and design structures using STAAD Pro software.',
      fullDescription: 'Learn structural modeling, load application, code-based design, and result interpretation for buildings and bridges.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.7,
      students: 34000,
      salaryRange: '₹6-14 LPA',
      companies: ['Bentley', 'L&T', 'Tata Projects'],
      prerequisites: ['Structural Analysis', 'RCC Design', 'Steel Design'],
      roadmap: ['Modeling', 'Loads', 'Analysis', 'Design', 'Reports'],
      careers: ['Structural Engineer', 'Design Engineer', 'Structural Analyst'],
      allCompanies: ['Bentley', 'L&T', 'Tata Projects', 'Shapoorji', 'Godrej Construction'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Modeling Basics', 'Member Properties', 'Load Cases', 'Analysis Methods', 'Code Design'],
      instructor: 'Prof. Structural Expert'
    },
    {
      id: 'civil-3',
      title: 'Building Information Modeling (BIM)',
      shortDescription: 'Create intelligent 3D models for construction projects using Revit.',
      fullDescription: 'Master Revit Architecture, MEP coordination, clash detection, and 4D/5D BIM for project management.',
      duration: '4 months',
      level: 'Intermediate',
      rating: 4.8,
      students: 41000,
      salaryRange: '₹7-16 LPA',
      companies: ['Autodesk', 'AECOM', 'Arup'],
      prerequisites: ['CAD Basics', 'Construction Knowledge'],
      roadmap: ['Revit Basics', 'Modeling', 'Families', 'Coordination', '4D/5D BIM'],
      careers: ['BIM Engineer', 'BIM Coordinator', 'BIM Manager'],
      allCompanies: ['Autodesk', 'AECOM', 'Arup', 'WSP', 'Arcadis'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['BIM Concepts', 'Revit Fundamentals', 'Advanced Modeling', 'Collaboration', 'Implementation'],
      instructor: 'BIM Expert'
    },
    {
      id: 'civil-4',
      title: 'Geotechnical Engineering',
      shortDescription: 'Analyze soil properties and design foundations.',
      fullDescription: 'Cover soil mechanics, site investigation, foundation design, slope stability, and ground improvement techniques.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.5,
      students: 22000,
      salaryRange: '₹5-12 LPA',
      companies: ['Keller', 'Bauer', 'Fugro'],
      prerequisites: ['Soil Mechanics', 'Engineering Geology'],
      roadmap: ['Soil Properties', 'Site Investigation', 'Foundations', 'Slopes', 'Ground Improvement'],
      careers: ['Geotechnical Engineer', 'Foundation Engineer', 'Soil Engineer'],
      allCompanies: ['Keller', 'Bauer', 'Fugro', 'AECOM', 'Golder'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Soil Classification', 'Shear Strength', 'Settlement', 'Foundation Types', 'Retaining Structures'],
      instructor: 'Prof. Geo Expert'
    },
    {
      id: 'civil-5',
      title: 'Construction Project Management',
      shortDescription: 'Manage construction projects from planning to completion.',
      fullDescription: 'Learn project planning, scheduling with Primavera, cost control, quality management, and safety practices.',
      duration: '3 months',
      level: 'Beginner',
      rating: 4.6,
      students: 38000,
      salaryRange: '₹6-14 LPA',
      companies: ['L&T', 'DLF', 'Shapoorji Pallonji'],
      prerequisites: ['Construction Basics', 'Management Basics'],
      roadmap: ['PM Basics', 'Planning', 'Scheduling', 'Cost Control', 'Quality & Safety'],
      careers: ['Project Manager', 'Planning Engineer', 'Site Manager'],
      allCompanies: ['L&T', 'DLF', 'Shapoorji Pallonji', 'Tata Projects', 'Godrej'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['Project Lifecycle', 'WBS & Scheduling', 'Resource Management', 'Earned Value', 'Contracts'],
      instructor: 'PM Professional'
    },
    {
      id: 'civil-6',
      title: 'Highway Engineering',
      shortDescription: 'Design roads and highways meeting safety and efficiency standards.',
      fullDescription: 'Cover geometric design, pavement design, traffic engineering, and highway materials.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.5,
      students: 25000,
      salaryRange: '₹5-12 LPA',
      companies: ['NHAI', 'IRB', 'GMR'],
      prerequisites: ['Surveying', 'Transportation Basics'],
      roadmap: ['Geometric Design', 'Pavement Design', 'Materials', 'Traffic', 'Construction'],
      careers: ['Highway Engineer', 'Transportation Engineer', 'Pavement Engineer'],
      allCompanies: ['NHAI', 'IRB', 'GMR', 'L&T Roads', 'Dilip Buildcon'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Highway Planning', 'Alignment Design', 'Flexible Pavements', 'Rigid Pavements', 'Maintenance'],
      instructor: 'Highway Expert'
    },
    {
      id: 'civil-7',
      title: 'Water Resources Engineering',
      shortDescription: 'Design water supply and drainage systems.',
      fullDescription: 'Learn hydrology, hydraulics, dam design, irrigation systems, and flood management techniques.',
      duration: '3 months',
      level: 'Intermediate',
      rating: 4.4,
      students: 19000,
      salaryRange: '₹5-11 LPA',
      companies: ['Water Resources Dept', 'WAPCOS', 'AECOM'],
      prerequisites: ['Fluid Mechanics', 'Hydrology Basics'],
      roadmap: ['Hydrology', 'Hydraulics', 'Water Supply', 'Irrigation', 'Flood Management'],
      careers: ['Water Resources Engineer', 'Hydraulic Engineer', 'Irrigation Engineer'],
      allCompanies: ['WAPCOS', 'AECOM', 'Jacobs', 'Stantec', 'CDM Smith'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Hydrologic Cycle', 'Runoff Analysis', 'Channel Design', 'Dam Engineering', 'Water Quality'],
      instructor: 'Water Resources Master'
    },
    {
      id: 'civil-8',
      title: 'Green Building Design',
      shortDescription: 'Design sustainable buildings with LEED certification knowledge.',
      fullDescription: 'Cover sustainable design principles, energy efficiency, water conservation, materials, and LEED/GRIHA rating systems.',
      duration: '2 months',
      level: 'Beginner',
      rating: 4.7,
      students: 28000,
      salaryRange: '₹6-13 LPA',
      companies: ['USGBC', 'IGBC', 'Arup'],
      prerequisites: ['Building Design Basics', 'Environmental Awareness'],
      roadmap: ['Sustainability Basics', 'Energy', 'Water', 'Materials', 'Certification'],
      careers: ['Green Building Consultant', 'Sustainability Engineer', 'LEED AP'],
      allCompanies: ['USGBC', 'IGBC', 'Arup', 'WSP', 'Perkins&Will'],
      platform: 'Coursera',
      platformUrl: 'https://coursera.org',
      syllabus: ['Sustainable Design', 'Site Selection', 'Energy Systems', 'Water Systems', 'Rating Systems'],
      instructor: 'Green Building Expert'
    },
    {
      id: 'civil-9',
      title: 'Earthquake Resistant Design',
      shortDescription: 'Design structures to withstand seismic forces.',
      fullDescription: 'Learn seismology basics, IS code provisions, response spectrum analysis, and seismic detailing.',
      duration: '3 months',
      level: 'Advanced',
      rating: 4.6,
      students: 21000,
      salaryRange: '₹7-15 LPA',
      companies: ['IIT Consultants', 'Thornton Tomasetti', 'AECOM'],
      prerequisites: ['Structural Analysis', 'RCC Design', 'Dynamics'],
      roadmap: ['Seismology', 'IS Codes', 'Analysis Methods', 'Design', 'Detailing'],
      careers: ['Seismic Engineer', 'Structural Consultant', 'Research Engineer'],
      allCompanies: ['IIT Consultants', 'Thornton Tomasetti', 'AECOM', 'Arup', 'Buro Happold'],
      platform: 'NPTEL',
      platformUrl: 'https://nptel.ac.in',
      syllabus: ['Earthquake Basics', 'Code Provisions', 'Equivalent Static Method', 'Response Spectrum', 'Ductile Detailing'],
      instructor: 'Prof. Seismic Expert'
    },
    {
      id: 'civil-10',
      title: 'GIS for Civil Engineering',
      shortDescription: 'Use Geographic Information Systems for infrastructure planning.',
      fullDescription: 'Learn GIS fundamentals, spatial analysis, remote sensing, and applications in urban planning and infrastructure.',
      duration: '2 months',
      level: 'Beginner',
      rating: 4.5,
      students: 24000,
      salaryRange: '₹5-11 LPA',
      companies: ['ESRI', 'Google', 'Trimble'],
      prerequisites: ['Computer Basics', 'Geography Fundamentals'],
      roadmap: ['GIS Basics', 'Data Types', 'Analysis', 'Remote Sensing', 'Applications'],
      careers: ['GIS Analyst', 'Urban Planner', 'Surveyor'],
      allCompanies: ['ESRI', 'Google', 'Trimble', 'Hexagon', 'Bentley'],
      platform: 'Udemy',
      platformUrl: 'https://udemy.com',
      syllabus: ['GIS Fundamentals', 'Coordinate Systems', 'Spatial Analysis', 'Mapping', 'Field Applications'],
      instructor: 'GIS Professional'
    }
  ]
};

const departmentConfig = {
  IT: { icon: Code, color: 'from-blue-500 to-blue-700', bgColor: 'bg-blue-500' },
  CSE: { icon: Cpu, color: 'from-purple-500 to-purple-700', bgColor: 'bg-purple-500' },
  ECE: { icon: Zap, color: 'from-orange-500 to-orange-700', bgColor: 'bg-orange-500' },
  Mechanical: { icon: Wrench, color: 'from-green-500 to-green-700', bgColor: 'bg-green-500' },
  Civil: { icon: Building2, color: 'from-yellow-500 to-yellow-700', bgColor: 'bg-yellow-500' }
};

const badges = [
  { id: 'first-course', name: 'First Course', description: 'Completed your first course', icon: Trophy, requirement: 1 },
  { id: 'five-courses', name: 'High Achiever', description: 'Completed 5 courses', icon: Medal, requirement: 5 },
  { id: 'week-streak', name: 'Week Warrior', description: 'Maintained a 7-day streak', icon: Flame, requirement: 7 },
  { id: 'early-bird', name: 'Early Bird', description: 'Completed a course before deadline', icon: Zap, requirement: 1 },
  { id: 'explorer', name: 'Explorer', description: 'Explored all departments', icon: Crown, requirement: 5 }
];

// ==================== UTILITY FUNCTIONS ====================
const getFromStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage error:', e);
  }
};

// ==================== COMPONENTS ====================

// Header Component
const Header = ({ darkMode, setDarkMode, setCurrentPage, wishlistCount, compareCount }) => (
  <header className={`sticky top-0 z-50 ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b shadow-sm`}>
    <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => setCurrentPage({ type: 'home' })}
      >
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          SkillHub
        </span>
      </div>
      
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCurrentPage({ type: 'dashboard' })}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}
        >
          <BarChart3 className="w-5 h-5" />
          <span className="hidden sm:inline">Dashboard</span>
        </button>
        
        <button
          onClick={() => setCurrentPage({ type: 'wishlist' })}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 relative ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}
        >
          <Heart className="w-5 h-5" />
          <span className="hidden sm:inline">Wishlist</span>
          {wishlistCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {wishlistCount}
            </span>
          )}
        </button>
        
        {compareCount > 0 && (
          <button
            onClick={() => setCurrentPage({ type: 'compare' })}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg flex items-center gap-2"
          >
            <GitCompare className="w-5 h-5" />
            <span className="hidden sm:inline">Compare ({compareCount})</span>
          </button>
        )}
        
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </div>
  </header>
);

// Department Card Component
const DepartmentCard = ({ name, courses, darkMode, onClick }) => {
  const config = departmentConfig[name];
  const Icon = config.icon;
  
  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
        darkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:shadow-xl'
      } border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
    >
      <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${config.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-bold mb-2">{name}</h3>
      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
        {name === 'IT' && 'Information Technology'}
        {name === 'CSE' && 'Computer Science & Engineering'}
        {name === 'ECE' && 'Electronics & Communication'}
        {name === 'Mechanical' && 'Mechanical Engineering'}
        {name === 'Civil' && 'Civil Engineering'}
      </p>
      <div className="flex items-center justify-between">
        <span className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
          {courses.length} courses available
        </span>
        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
};

// Course Card Component
const CourseCard = ({ course, darkMode, isWishlisted, isComparing, onToggleWishlist, onToggleCompare, onViewDetails, onPreview }) => {
  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className={`rounded-xl p-5 transition-all duration-300 hover:shadow-lg ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    } border ${isComparing ? 'ring-2 ring-blue-500' : ''}`}>
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-bold flex-1 pr-2">{course.title}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
          {course.level}
        </span>
      </div>
      
      <p className={`text-sm mb-4 line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {course.shortDescription}
      </p>
      
      <div className="flex items-center gap-4 mb-3 text-sm">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4 text-gray-500" />
          <span>{course.duration}</span>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span>{course.rating}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4 text-gray-500" />
          <span>{(course.students / 1000).toFixed(0)}k</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2 mb-3">
        <DollarSign className="w-4 h-4 text-green-500" />
        <span className="font-semibold text-green-600">{course.salaryRange}</span>
      </div>
      
      <div className="flex flex-wrap gap-1 mb-4">
        {course.companies.map((company, idx) => (
          <span key={idx} className={`px-2 py-1 rounded text-xs ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            {company}
          </span>
        ))}
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleWishlist}
          className={`p-2 rounded-lg transition-colors ${
            isWishlisted 
              ? 'bg-red-100 text-red-600' 
              : darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          {isWishlisted ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
        </button>
        
        <button
          onClick={onToggleCompare}
          className={`p-2 rounded-lg transition-colors ${
            isComparing 
              ? 'bg-blue-100 text-blue-600' 
              : darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          <GitCompare className="w-5 h-5" />
        </button>
        
        <button
          onClick={onPreview}
          className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
        >
          <Eye className="w-5 h-5" />
        </button>
        
        <button
          onClick={onViewDetails}
          className="flex-1 py-2 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

// Filter Section Component
const FilterSection = ({ darkMode, searchQuery, setSearchQuery, levelFilter, setLevelFilter, durationFilter, setDurationFilter, showFilters, setShowFilters }) => (
  <div className="mb-6">
    <div className="flex flex-col sm:flex-row gap-3 mb-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'
          } focus:outline-none focus:ring-2 focus:ring-blue-500`}
        />
      </div>
      <button
        onClick={() => setShowFilters(!showFilters)}
        className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
          darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100'
        } border ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}
      >
        <Filter className="w-5 h-5" />
        Filters
      </button>
    </div>
    
    {showFilters && (
      <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} flex flex-wrap gap-4`}>
        <div>
          <label className="block text-sm font-medium mb-2">Level</label>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className={`px-3 py-2 rounded-lg border ${
              darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
            }`}
          >
            <option value="all">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Duration</label>
          <select
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
            className={`px-3 py-2 rounded-lg border ${
              darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
            }`}
          >
            <option value="all">All Durations</option>
            <option value="2 months">2 months</option>
            <option value="3 months">3 months</option>
            <option value="4 months">4 months</option>
            <option value="5 months">5 months</option>
          </select>
        </div>
      </div>
    )}
  </div>
);

// Course Detail Component
const CourseDetail = ({ course, darkMode, isWishlisted, isCompleted, onToggleWishlist, onMarkComplete, onBack }) => {
  const config = departmentConfig[course.id.split('-')[0].toUpperCase()] || departmentConfig.IT;
  
  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className={`flex items-center gap-2 mb-6 ${darkMode ? 'hover:text-gray-300' : 'hover:text-gray-600'} transition-colors`}
      >
        <ChevronLeft className="w-5 h-5" />
        Back to Courses
      </button>
      
      <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg mb-6`}>
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-2">{course.title}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-medium">{course.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-5 h-5 text-gray-500" />
                <span>{course.students.toLocaleString()} students</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(course.level)}`}>
                {course.level}
              </span>
            </div>
          </div>
          
          <div className={`px-4 py-2 rounded-lg ${darkMode ? 'bg-green-900/30' : 'bg-green-50'}`}>
            <div className="flex items-center gap-2">
              <DollarSign className="w-6 h-6 text-green-500" />
              <span className="text-xl font-bold text-green-600">{course.salaryRange}</span>
            </div>
            <span className="text-sm text-gray-500">Expected Salary</span>
          </div>
        </div>
        
        <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          {course.fullDescription}
        </p>
        
        <div className="flex items-center gap-4 mb-6">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <Clock className="w-5 h-5 text-blue-500" />
            <span className="font-medium">{course.duration}</span>
          </div>
          <div className={`px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <span className="font-medium">Platform: {course.platform}</span>
          </div>
        </div>
      </div>
      
      <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg mb-6`}>
        <h2 className="text-xl font-bold mb-4">Prerequisites</h2>
        <div className="flex flex-wrap gap-2">
          {course.prerequisites.map((prereq, idx) => (
            <span key={idx} className={`px-3 py-2 rounded-lg ${darkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-700'}`}>
              {prereq}
            </span>
          ))}
        </div>
      </div>
      
      <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg mb-6`}>
        <h2 className="text-xl font-bold mb-4">Learning Roadmap</h2>
        <div className="flex flex-wrap items-center gap-2">
          {course.roadmap.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className={`px-4 py-2 rounded-lg bg-gradient-to-r ${config.color} text-white font-medium`}>
                {step}
              </div>
              {idx < course.roadmap.length - 1 && (
                <ChevronRight className="w-5 h-5 text-gray-400" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg mb-6`}>
        <h2 className="text-xl font-bold mb-4">Career Opportunities</h2>
        <div className="mb-4">
          <h3 className="font-medium mb-2">Job Roles</h3>
          <div className="flex flex-wrap gap-2">
            {course.careers.map((career, idx) => (
              <span key={idx} className={`px-3 py-2 rounded-lg ${darkMode ? 'bg-purple-900/30 text-purple-300' : 'bg-purple-50 text-purple-700'}`}>
                <Briefcase className="w-4 h-4 inline mr-1" />
                {career}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-medium mb-2">Hiring Companies</h3>
          <div className="flex flex-wrap gap-2">
            {course.allCompanies.map((company, idx) => (
              <span key={idx} className={`px-3 py-2 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <Building className="w-4 h-4 inline mr-1" />
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-4">
        <a
          href={course.platformUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <ExternalLink className="w-5 h-5" />
          View on {course.platform}
        </a>
        
        <button
          onClick={onToggleWishlist}
          className={`py-3 px-6 rounded-xl font-medium flex items-center gap-2 ${
            isWishlisted
              ? 'bg-red-100 text-red-600'
              : darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          {isWishlisted ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
          {isWishlisted ? 'Saved' : 'Save'}
        </button>
        
        <button
          onClick={onMarkComplete}
          className={`py-3 px-6 rounded-xl font-medium flex items-center gap-2 ${
            isCompleted
              ? 'bg-green-100 text-green-600'
              : darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          <CheckCircle className="w-5 h-5" />
          {isCompleted ? 'Completed' : 'Mark Complete'}
        </button>
      </div>
    </div>
  );
};

// Dashboard Component
const Dashboard = ({ darkMode, completedCourses, wishlist, streak, learningHours, unlockedBadges, setCurrentPage }) => {
  const totalCourses = Object.values(coursesData).flat().length;
  const completionPercentage = Math.round((completedCourses.length / totalCourses) * 100);
  
  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={() => setCurrentPage({ type: 'home' })}
        className={`flex items-center gap-2 mb-6 ${darkMode ? 'hover:text-gray-300' : 'hover:text-gray-600'} transition-colors`}
      >
        <ChevronLeft className="w-5 h-5" />
        Back to Home
      </button>
      
      <h1 className="text-3xl font-bold mb-8">Learning Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Learning Streak</span>
            <Flame className="w-6 h-6 text-orange-500" />
          </div>
          <div className="text-3xl font-bold">{streak} days 🔥</div>
        </div>
        
        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Hours</span>
            <Clock className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-3xl font-bold">{learningHours}h</div>
        </div>
        
        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Completed</span>
            <CheckCircle className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-3xl font-bold">{completedCourses.length} 🎉</div>
        </div>
        
        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Wishlist</span>
            <Heart className="w-6 h-6 text-red-500" />
          </div>
          <div className="text-3xl font-bold">{wishlist.length}</div>
        </div>
      </div>
      
      <div className={`rounded-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg mb-8`}>
        <h2 className="text-xl font-bold mb-4">Progress Overview</h2>
        <div className="mb-4">
          <div className="flex justify-between mb-2">
            <span>Overall Progress</span>
            <span>{completionPercentage}%</span>
          </div>
          <div className={`w-full h-4 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {Object.entries(departmentConfig).map(([dept, config]) => {
            const deptCourses = coursesData[dept] || [];
            const deptCompleted = completedCourses.filter(id => id.toLowerCase().startsWith(dept.toLowerCase().substring(0, 3))).length;
            const deptPercentage = Math.round((deptCompleted / deptCourses.length) * 100) || 0;
            
            return (
              <div key={dept} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${config.color} flex items-center justify-center`}>
                  <config.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{dept}</span>
                    <span>{deptCompleted}/{deptCourses.length}</span>
                  </div>
                  <div className={`w-full h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                    <div 
                      className={`h-full bg-gradient-to-r ${config.color} rounded-full`}
                      style={{ width: `${deptPercentage}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className={`rounded-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
        <h2 className="text-xl font-bold mb-4">Badges</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {badges.map(badge => {
            const isUnlocked = unlockedBadges.includes(badge.id);
            return (
              <div 
                key={badge.id}
                className={`p-4 rounded-xl text-center transition-all ${
                  isUnlocked 
                    ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white'
                    : darkMode ? 'bg-gray-700 opacity-50' : 'bg-gray-100 opacity-50'
                }`}
              >
                <badge.icon className={`w-8 h-8 mx-auto mb-2 ${isUnlocked ? 'text-white' : 'text-gray-400'}`} />
                <div className="font-medium text-sm">{badge.name}</div>
                <div className="text-xs mt-1 opacity-80">{badge.description}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Wishlist Component
const Wishlist = ({ darkMode, wishlist, deadlines, setDeadlines, onRemove, onViewDetails, setCurrentPage }) => {
  const allCourses = Object.values(coursesData).flat();
  const wishlistCourses = allCourses.filter(course => wishlist.includes(course.id));
  
  const getDaysRemaining = (courseId) => {
    if (!deadlines[courseId]) return null;
    const deadline = new Date(deadlines[courseId]);
    const today = new Date();
    const diff = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
    return diff;
  };
  
  const getDeadlineColor = (days) => {
    if (days === null) return '';
    if (days < 0) return 'text-gray-500';
    if (days <= 3) return 'text-red-500';
    if (days <= 7) return 'text-yellow-500';
    return 'text-green-500';
  };
  
  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => setCurrentPage({ type: 'home' })}
        className={`flex items-center gap-2 mb-6 ${darkMode ? 'hover:text-gray-300' : 'hover:text-gray-600'} transition-colors`}
      >
        <ChevronLeft className="w-5 h-5" />
        Back to Home
      </button>
      
      <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Heart className="w-8 h-8 text-red-500" />
        My Wishlist
      </h1>
      
      {wishlistCourses.length === 0 ? (
        <div className={`text-center py-16 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <Bookmark className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <p className="text-xl font-medium mb-2">Your wishlist is empty</p>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Save courses to access them quickly later
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {wishlistCourses.map(course => {
            const daysRemaining = getDaysRemaining(course.id);
            return (
              <div key={course.id} className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold">{course.title}</h3>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {course.duration} • {course.level}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div>
                      <label className="block text-sm mb-1">Set Deadline</label>
                      <input
                        type="date"
                        value={deadlines[course.id] || ''}
                        onChange={(e) => setDeadlines({ ...deadlines, [course.id]: e.target.value })}
                        className={`px-3 py-1 rounded-lg border ${
                          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                        }`}
                      />
                    </div>
                    
                    {daysRemaining !== null && (
                      <div className={`px-3 py-2 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                        <span className={`font-medium ${getDeadlineColor(daysRemaining)}`}>
                          {daysRemaining < 0 ? 'Overdue' : daysRemaining === 0 ? 'Due Today' : `${daysRemaining} days left`}
                        </span>
                      </div>
                    )}
                    
                    <button
                      onClick={() => onViewDetails(course)}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg"
                    >
                      View
                    </button>
                    
                    <button
                      onClick={() => onRemove(course.id)}
                      className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                    >
                      <X className="w-5 h-5 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// Compare Modal Component
const CompareModal = ({ darkMode, compareList, onClose, onRemove }) => {
  const allCourses = Object.values(coursesData).flat();
  const coursesToCompare = allCourses.filter(course => compareList.includes(course.id));
  
  if (coursesToCompare.length < 2) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`max-w-5xl w-full max-h-[90vh] overflow-auto rounded-2xl ${darkMode ? 'bg-gray-900' : 'bg-white'} p-6`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Compare Courses</h2>
          <button onClick={onClose} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}>
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={darkMode ? 'border-gray-700' : 'border-gray-200'}>
                <th className="text-left p-3 border-b">Attribute</th>
                {coursesToCompare.map(course => (
                  <th key={course.id} className="text-left p-3 border-b">
                    <div className="flex items-center justify-between">
                      <span>{course.title}</span>
                      <button onClick={() => onRemove(course.id)} className="text-red-500 hover:text-red-700">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Duration', key: 'duration' },
                { label: 'Level', key: 'level' },
                { label: 'Rating', key: 'rating' },
                { label: 'Students', key: 'students', format: (v) => v.toLocaleString() },
                { label: 'Salary Range', key: 'salaryRange' },
                { label: 'Platform', key: 'platform' },
                { label: 'Prerequisites', key: 'prerequisites', format: (v) => v.join(', ') }
              ].map(row => (
                <tr key={row.key} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className="p-3 font-medium">{row.label}</td>
                  {coursesToCompare.map(course => (
                    <td key={course.id} className="p-3">
                      {row.format ? row.format(course[row.key]) : course[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Preview Modal Component
const PreviewModal = ({ darkMode, course, onClose, onStartCourse }) => {
  if (!course) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`max-w-2xl w-full max-h-[90vh] overflow-auto rounded-2xl ${darkMode ? 'bg-gray-900' : 'bg-white'} p-6`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Course Preview</h2>
          <button onClick={onClose} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}>
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className={`rounded-xl p-4 mb-6 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} flex items-center justify-center`}>
          <div className="text-center">
            <Play className="w-16 h-16 mx-auto mb-2 text-blue-500" />
            <span className="text-sm">Video Preview</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-2">{course.title}</h3>
        <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Instructor: {course.instructor}
        </p>
        
        <div className="mb-6">
          <h4 className="font-bold mb-2">What You'll Learn</h4>
          <ul className="space-y-2">
            {course.syllabus.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="mb-6">
          <h4 className="font-bold mb-2">Course Syllabus</h4>
          <div className="space-y-2">
            {course.syllabus.map((module, idx) => (
              <div key={idx} className={`p-3 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-500" />
                  <span>Module {idx + 1}: {module}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <button
          onClick={() => {
            window.open(course.platformUrl, '_blank');
            onClose();
          }}
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium flex items-center justify-center gap-2"
        >
          <Play className="w-5 h-5" />
          Start Course on {course.platform}
        </button>
      </div>
    </div>
  );
};

// Stats Section Component
const StatsSection = ({ darkMode }) => (
  <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-blue-50 to-purple-50'} mt-12`}>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
      <div>
        <div className="text-3xl font-bold text-blue-600">50+</div>
        <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Courses</div>
      </div>
      <div>
        <div className="text-3xl font-bold text-purple-600">100K+</div>
        <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Students Helped</div>
      </div>
      <div>
        <div className="text-3xl font-bold text-green-600">40%</div>
        <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Avg Salary Increase</div>
      </div>
      <div>
        <div className="text-3xl font-bold text-orange-600">85%</div>
        <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Completion Rate</div>
      </div>
    </div>
  </div>
);

// ==================== MAIN APP ====================
export default function App() {
  const [darkMode, setDarkMode] = useState(() => getFromStorage('darkMode', false));
  const [currentPage, setCurrentPage] = useState({ type: 'home' });
  const [wishlist, setWishlist] = useState(() => getFromStorage('wishlist', []));
  const [completedCourses, setCompletedCourses] = useState(() => getFromStorage('completedCourses', []));
  const [compareList, setCompareList] = useState([]);
  const [deadlines, setDeadlines] = useState(() => getFromStorage('deadlines', {}));
  const [streak, setStreak] = useState(() => getFromStorage('streak', 0));
  const [learningHours, setLearningHours] = useState(() => getFromStorage('learningHours', 0));
  const [unlockedBadges, setUnlockedBadges] = useState(() => getFromStorage('unlockedBadges', []));
  
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  
  const [showCompare, setShowCompare] = useState(false);
  const [previewCourse, setPreviewCourse] = useState(null);

  // Persist state changes
  useEffect(() => setToStorage('darkMode', darkMode), [darkMode]);
  useEffect(() => setToStorage('wishlist', wishlist), [wishlist]);
  useEffect(() => setToStorage('completedCourses', completedCourses), [completedCourses]);
  useEffect(() => setToStorage('deadlines', deadlines), [deadlines]);
  useEffect(() => setToStorage('streak', streak), [streak]);
  useEffect(() => setToStorage('learningHours', learningHours), [learningHours]);
  useEffect(() => setToStorage('unlockedBadges', unlockedBadges), [unlockedBadges]);

  // Check for new badges
  useEffect(() => {
    const newBadges = [...unlockedBadges];
    
    if (completedCourses.length >= 1 && !newBadges.includes('first-course')) {
      newBadges.push('first-course');
    }
    if (completedCourses.length >= 5 && !newBadges.includes('five-courses')) {
      newBadges.push('five-courses');
    }
    if (streak >= 7 && !newBadges.includes('week-streak')) {
      newBadges.push('week-streak');
    }
    
    if (newBadges.length !== unlockedBadges.length) {
      setUnlockedBadges(newBadges);
    }
  }, [completedCourses, streak, unlockedBadges]);

  const toggleWishlist = (courseId) => {
    setWishlist(prev => 
      prev.includes(courseId) 
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const toggleCompare = (courseId) => {
    setCompareList(prev => {
      if (prev.includes(courseId)) {
        return prev.filter(id => id !== courseId);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, courseId];
    });
  };

  const markComplete = (courseId) => {
    if (!completedCourses.includes(courseId)) {
      setCompletedCourses(prev => [...prev, courseId]);
      setLearningHours(prev => prev + Math.floor(Math.random() * 20) + 10);
      setStreak(prev => prev + 1);
    }
  };

  // Filter courses
  const getFilteredCourses = (department) => {
    let courses = coursesData[department] || [];
    
    if (searchQuery) {
      courses = courses.filter(course => 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (levelFilter !== 'all') {
      courses = courses.filter(course => course.level === levelFilter);
    }
    
    if (durationFilter !== 'all') {
      courses = courses.filter(course => course.duration === durationFilter);
    }
    
    return courses;
  };

  // Render content based on current page
  const renderContent = () => {
    switch (currentPage.type) {
      case 'home':
        return (
          <div>
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">
                Find Your Perfect{' '}
                <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Engineering Course
                </span>
              </h1>
              <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Discover skill-based courses tailored for your engineering department
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {Object.entries(coursesData).map(([dept, courses]) => (
                <DepartmentCard
                  key={dept}
                  name={dept}
                  courses={courses}
                  darkMode={darkMode}
                  onClick={() => setCurrentPage({ type: 'courses', department: dept })}
                />
              ))}
            </div>
            
            <StatsSection darkMode={darkMode} />
          </div>
        );
        
      case 'courses':
        const filteredCourses = getFilteredCourses(currentPage.department);
        const deptConfig = departmentConfig[currentPage.department];
        
        return (
          <div>
            <button
              onClick={() => setCurrentPage({ type: 'home' })}
              className={`flex items-center gap-2 mb-6 ${darkMode ? 'hover:text-gray-300' : 'hover:text-gray-600'} transition-colors`}
            >
              <ChevronLeft className="w-5 h-5" />
              Back to Departments
            </button>
            
            <div className="flex items-center gap-4 mb-8">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${deptConfig.color} flex items-center justify-center`}>
                <deptConfig.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{currentPage.department} Courses</h1>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {coursesData[currentPage.department].length} courses available
                </p>
              </div>
            </div>
            
            <FilterSection
              darkMode={darkMode}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              levelFilter={levelFilter}
              setLevelFilter={setLevelFilter}
              durationFilter={durationFilter}
              setDurationFilter={setDurationFilter}
              showFilters={showFilters}
              setShowFilters={setShowFilters}
            />
            
            {filteredCourses.length === 0 ? (
              <div className={`text-center py-16 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <Search className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-xl font-medium mb-2">No courses found</p>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Try adjusting your filters or search query
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map(course => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    darkMode={darkMode}
                    isWishlisted={wishlist.includes(course.id)}
                    isComparing={compareList.includes(course.id)}
                    onToggleWishlist={() => toggleWishlist(course.id)}
                    onToggleCompare={() => toggleCompare(course.id)}
                    onViewDetails={() => setCurrentPage({ type: 'detail', course })}
                    onPreview={() => setPreviewCourse(course)}
                  />
                ))}
              </div>
            )}
          </div>
        );
        
      case 'detail':
        return (
          <CourseDetail
            course={currentPage.course}
            darkMode={darkMode}
            isWishlisted={wishlist.includes(currentPage.course.id)}
            isCompleted={completedCourses.includes(currentPage.course.id)}
            onToggleWishlist={() => toggleWishlist(currentPage.course.id)}
            onMarkComplete={() => markComplete(currentPage.course.id)}
            onBack={() => setCurrentPage({ type: 'courses', department: currentPage.course.id.split('-')[0].toUpperCase() === 'IT' ? 'IT' : currentPage.course.id.split('-')[0].toUpperCase() === 'CSE' ? 'CSE' : currentPage.course.id.split('-')[0].toUpperCase() === 'ECE' ? 'ECE' : currentPage.course.id.includes('mech') ? 'Mechanical' : 'Civil' })}
          />
        );
        
      case 'dashboard':
        return (
          <Dashboard
            darkMode={darkMode}
            completedCourses={completedCourses}
            wishlist={wishlist}
            streak={streak}
            learningHours={learningHours}
            unlockedBadges={unlockedBadges}
            setCurrentPage={setCurrentPage}
          />
        );
        
      case 'wishlist':
        return (
          <Wishlist
            darkMode={darkMode}
            wishlist={wishlist}
            deadlines={deadlines}
            setDeadlines={(newDeadlines) => {
              setDeadlines(newDeadlines);
              setToStorage('deadlines', newDeadlines);
            }}
            onRemove={(courseId) => setWishlist(prev => prev.filter(id => id !== courseId))}
            onViewDetails={(course) => setCurrentPage({ type: 'detail', course })}
            setCurrentPage={setCurrentPage}
          />
        );
        
      case 'compare':
        setShowCompare(true);
        setCurrentPage({ type: 'home' });
        return null;
        
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        setCurrentPage={setCurrentPage}
        wishlistCount={wishlist.length}
        compareCount={compareList.length}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {renderContent()}
      </main>
      
      {showCompare && compareList.length >= 2 && (
        <CompareModal
          darkMode={darkMode}
          compareList={compareList}
          onClose={() => setShowCompare(false)}
          onRemove={(courseId) => setCompareList(prev => prev.filter(id => id !== courseId))}
        />
      )}
      
      {previewCourse && (
        <PreviewModal
          darkMode={darkMode}
          course={previewCourse}
          onClose={() => setPreviewCourse(null)}
          onStartCourse={() => window.open(previewCourse.platformUrl, '_blank')}
        />
      )}
      
      {compareList.length >= 2 && !showCompare && (
        <button
          onClick={() => setShowCompare(true)}
          className="fixed bottom-6 right-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-lg flex items-center gap-2 hover:shadow-xl transition-shadow"
        >
          <GitCompare className="w-5 h-5" />
          Compare ({compareList.length})
        </button>
      )}
    </div>
  );
}