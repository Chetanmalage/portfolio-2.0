export const personal = {
    name: 'Chetan Malage',
    role: 'Java Full-Stack Developer',
    tagline: 'MCA student building full-stack web applications with Java, Spring Boot, React and the MERN stack.',
    location: 'Solapur, Maharashtra, India',
    email: 'chetanmalage234@gmail.com',
    phone: '+91 8888656234',
    linkedin: 'https://www.linkedin.com/in/chetanmalage/',
    github: 'https://github.com/Chetanmalage',
    leetcode: 'https://leetcode.com/u/chetanmalage234/',
    formspree: 'https://formspree.io/f/xkjwjnpk',
    profileImage: '/images/chet.jpeg',
}

export const about = {
    paragraphs: [
        "I'm pursuing an MCA (expected graduation in 2027) at V.V.P. Institute of Engineering & Technology, Solapur. My focus is Java full-stack development with Spring Boot, React and MongoDB, alongside MERN applications with Node.js and Express.",
        "I delivered MemoryCraftsOnline, a full-stack personalized-gifting platform, and developed PawBridge, a MERN-based pet adoption and rescue application with role-based access. I also built a real-time audience voting and analytics web app.",
        "I practice data structures and algorithms in Java and enjoy building practical, secure web applications. I'm interested in full-stack software development internships and entry-level developer opportunities.",
    ],
    education: [
        { degree: 'Master of Computer Applications (MCA)', school: 'V.V.P. Institute of Engineering & Technology', period: '2025 – 2027 (expected)', location: 'Solapur, Maharashtra' },
        { degree: 'Bachelor of Computer Applications (BCA)', school: 'Abhijit Kadam Institute of Management and Technology', period: '2022 – 2025', location: 'Solapur, Maharashtra' },
    ],
    skills: [
        { category: 'Backend', items: ['Spring Boot', 'Spring Security', 'Spring Data MongoDB', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'OAuth 2.0'] },
        { category: 'Frontend', items: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'Bootstrap', 'Axios'] },
        { category: 'Databases', items: ['MongoDB Atlas', 'MySQL', 'Firebase Realtime Database'] },
        { category: 'Languages', items: ['Java', 'JavaScript', 'Python', 'SQL', 'HTML5', 'CSS3'] },
        { category: 'Tools', items: ['Docker', 'Git', 'GitHub', 'Render', 'Vercel', 'Postman', 'Maven', 'VS Code', 'IntelliJ'] },
        { category: 'Core CS', items: ['Data Structures', 'Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
    ],
    certifications: [
        { title: 'Fundamentals of Deep Learning', issuer: 'NVIDIA' },
        { title: 'CS50’s Introduction to Programming with Python', issuer: 'Harvard University', date: 'June 2025' },
    ],
    achievements: [
        'Solved 88+ algorithmic coding problems on LeetCode.',
        'Completed a 10-day campus recruitment training program covering DSA, DBMS, operating systems and quantitative aptitude.',
    ],
}

export const projects = [
    {
        id: 'memorycrafts', title: 'MemoryCraftsOnline', subtitle: 'Full-Stack Ecommerce Platform',
        description: 'Complete ecommerce platform built for a personalized-gifting business. Customers can browse products, customize gifts with photo uploads, choose tier-based pricing, apply coupons, and checkout via Razorpay or COD. Includes an admin dashboard with product CRUD, order management, revenue charts, review moderation, and inventory tracking.',
        tech: ['Spring Boot', 'React', 'MongoDB', 'Docker', 'JWT', 'Razorpay'],
        liveUrl: 'https://memorycrafts-backend.onrender.com', githubUrl: 'https://github.com/Chetanmalage/MemoryCraftsOnline', image: '/projects/memorycrafts.png', featured: true,
    },
    {
        id: 'pawbridge', title: 'PawBridge', subtitle: 'Pet Adoption & Rescue Platform',
        description: 'Full-stack MERN platform with dedicated workflows for adopters, shelters, rescuers and administrators. Implemented JWT authentication, password hashing, role-based access and REST APIs for pet listings, adoption requests and rescue reporting, with Helmet, CORS and API rate limiting.',
        tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT'], featured: true,
    },
    {
        id: 'voting-app', title: 'Real-Time Audience Voting App', subtitle: 'Live Analytics & Voting Platform',
        description: 'Live audience voting web app using Firebase Realtime Database for instant state sync. Dynamic score aggregation with Chart.js visualizations. Password-protected admin poll controls and browser-based duplicate vote prevention.',
        tech: ['JavaScript', 'Firebase', 'Chart.js', 'Vercel'], liveUrl: 'https://rampwalk-event-rating-app.vercel.app/', githubUrl: 'https://github.com/Chetanmalage/rampwalk-event-rating-app', image: '/projects/voting.png', featured: true,
    },
    {
        id: 'youtube-clone', title: 'YouTube Clone', subtitle: 'Responsive UI Study',
        description: 'HTML and CSS layout practice focused on responsive design and Flexbox.', tech: ['HTML', 'CSS', 'Flexbox'], liveUrl: 'https://chetanmalage.github.io/Youtube-clone/', githubUrl: 'https://github.com/Chetanmalage/Youtube-clone', image: '/projects/youtube-ss.png', featured: false,
    },
    {
        id: 'myntra-clone', title: 'Myntra Clone', subtitle: 'E-commerce Homepage',
        description: 'Responsive e-commerce homepage inspired by Myntra, built with HTML and CSS. Focused on modern layouts and responsive user interfaces.', tech: ['HTML', 'CSS', 'Responsive Design'], liveUrl: 'https://chetanmalage.github.io/Myntra-Clone/', githubUrl: 'https://github.com/Chetanmalage/Myntra-Clone', image: '/projects/myntra-ss.png', featured: false,
    },
    {
        id: 'rock-paper-scissors', title: 'Rock Paper Scissors', subtitle: 'Interactive Game',
        description: 'Interactive Rock Paper Scissors game built with vanilla JavaScript. Features random computer moves, score tracking, and local storage to save player progress.', tech: ['HTML', 'CSS', 'JavaScript', 'Local Storage'], liveUrl: 'https://chetanmalage.github.io/Rock-Paper-Scissors/', githubUrl: 'https://github.com/Chetanmalage/Rock-Paper-Scissors', image: '/projects/RPS_ss.png', featured: false,
    },
]

export const experience = [
    {
        role: 'Freelance Full-Stack Developer', company: 'MemoryCraftsOnline', period: 'Aug 2026 – Sept 2026', location: 'Solapur, India · Remote',
        bullets: [
            'Designed, built and deployed an ecommerce platform for a client, from requirements to deployment.',
            'Developed Spring Boot REST APIs with JWT authentication, Google OAuth2 and MongoDB Atlas.',
            'Built a React interface with cart, multi-photo customization and tier-based pricing.',
            'Integrated Razorpay in test mode and COD; automated transactional emails via Gmail SMTP.',
            'Packaged the application with multi-stage Docker builds and deployed it on Render.',
        ],
    },
]
