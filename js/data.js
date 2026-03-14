const JOB_DATA = [
    {
        id: 1,
        title: "Software Engineer I",
        company: "TechNova Solutions",
        location: "Remote",
        type: "Full-time",
        salary: "$80k - $110k",
        posted: "2 days ago",
        tags: ["React", "Node.js", "TypeScript"]
    },
    {
        id: 2,
        title: "Frontend Developer",
        company: "CreativFlow",
        location: "New York, NY",
        type: "Full-time",
        salary: "$90k - $130k",
        posted: "1 day ago",
        tags: ["Vue.js", "Tailwind", "UI/UX"]
    },
    {
        id: 3,
        title: "Backend Engineer",
        company: "DataSync Systems",
        location: "San Francisco, CA",
        type: "Contract",
        salary: "$120k - $160k",
        posted: "5 hours ago",
        tags: ["Go", "Kubernetes", "PostgreSQL"]
    },
    {
        id: 4,
        title: "Full Stack Intern",
        company: "BrightSpark",
        location: "Remote",
        type: "Internship",
        salary: "$30/hr",
        posted: "Just now",
        tags: ["JavaScript", "Python", "React"]
    }
];

const PREP_DATA = {
    aptitude: {
        title: "Aptitude Preparation",
        topics: [
            { name: "Quantitative Aptitude", problems: 250, notes: "Formulas & Shortcuts PDF" },
            { name: "Logical Reasoning", problems: 180, notes: "Pattern Identification Guide" },
            { name: "Verbal Ability", problems: 150, notes: "Grammar & Vocabulary Sheet" }
        ],
        description: "Master the foundation of every placement test with our curated aptitude modules."
    },
    dsa: {
        title: "DSA Foundation",
        topics: [
            { name: "Arrays & Strings", problems: 50, notes: "Two-pointer, Sliding Window" },
            { name: "Linked Lists", problems: 30, notes: "Fast & Slow Pointers" },
            { name: "Trees & Graphs", problems: 70, notes: "DFS, BFS, Dijkstra" }
        ],
        description: "Level up your problem-solving skills with core Data Structures and Algorithms."
    },
    technical: {
        title: "Technical Concepts",
        topics: [
            { name: "Operating Systems", problems: 100, notes: "CPU Scheduling, Memory Management" },
            { name: "DBMS", problems: 80, notes: "SQL Queries, Normalization" },
            { name: "OOPs", problems: 60, notes: "Inheritance, Polymorphism" }
        ],
        description: "Core CS fundamentals that are key to passing technical rounds."
    },
    hr: {
        title: "HR & Behavioral",
        topics: [
            { name: "Common Questions", problems: 50, notes: "STAR Method guide" },
            { name: "Mock Interviews", problems: 0, notes: "Self-recording checklist" },
            { name: "Portfolio Building", problems: 0, notes: "Personal Branding advice" }
        ],
        description: "Perfect your narrative and soft skills to clear the final hurdle."
    }
};

const COMPANY_DATA = [
    {
        name: "Google",
        pattern: "Online Test -> 3-4 Rounds Technical -> Googleyness Round",
        syllabus: "Heavy emphasis on DSA (Graphs, DP), System Design for seniors.",
        eligibility: "7.0+ CGPA, No active backlogs.",
        difficulty: "Hard"
    },
    {
        name: "Amazon",
        pattern: "OA (Debugger + Coding) -> 2 Technical -> Bar Raiser Round",
        syllabus: "DSA (Trees, Tries), Leadership Principles are crucial.",
        eligibility: "6.0+ CGPA, All branches welcome.",
        difficulty: "Medium-Hard"
    },
    {
        name: "Microsoft",
        pattern: "Coding Round -> 2 Technical -> HM Round",
        syllabus: "Linked Lists, Strings, OS & Memory Management.",
        eligibility: "6.5+ CGPA, B.Tech/M.Tech.",
        difficulty: "Medium"
    },
    {
        name: "TCS Ninja/Digital",
        pattern: "NQT (Aptitude + Coding) -> TR + MR + HR",
        syllabus: "Basic Aptitude, C/C++/Java basics, Data Structures.",
        eligibility: "60% throughout Academics.",
        difficulty: "Easy-Medium"
    }
];

const DSA_SHEET = [
    {
        topic: "Basics",
        problems: [
            { name: "Reverse a Number", link: "#", difficulty: "Easy" },
            { name: "Fibonacci Series", link: "#", difficulty: "Easy" },
            { name: "GCD/HCF", link: "#", difficulty: "Easy" }
        ]
    },
    {
        topic: "Arrays",
        problems: [
            { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/", difficulty: "Easy" },
            { name: "Best Time to Buy & Sell Stock", link: "#", difficulty: "Easy" },
            { name: "Maximum Subarray (Kadane's)", link: "#", difficulty: "Medium" },
            { name: "Container With Most Water", link: "#", difficulty: "Medium" }
        ]
    },
    {
        topic: "Recursion & Backtracking",
        problems: [
            { name: "N-Queens", link: "#", difficulty: "Hard" },
            { name: "Sudoku Solver", link: "#", difficulty: "Hard" },
            { name: "Subsets", link: "#", difficulty: "Medium" }
        ]
    }
];

window.appData = {
    jobs: JOB_DATA,
    prep: PREP_DATA,
    companies: COMPANY_DATA,
    dsaSheet: DSA_SHEET
};
