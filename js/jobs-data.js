// Job Notification Tracker - Realistic Indian Tech Jobs Dataset
const jobsData = [
  {
    id: 1,
    title: "SDE Intern",
    company: "Amazon",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Java", "Python", "DSA"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "₹20k–₹30k/month Internship",
    applyUrl: "https://www.linkedin.com/jobs/view/sde-intern-at-amazon/",
    description: "Join Amazon's internship program to work on cutting-edge technologies. You'll collaborate with experienced engineers to develop scalable solutions. This role offers hands-on experience with AWS services and cloud computing. Great opportunity for students pursuing computer science degrees."
  },
  {
    id: 2,
    title: "Graduate Engineer Trainee",
    company: "Infosys",
    location: "Chennai",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Java", "SQL", "Testing"],
    source: "Naukri",
    postedDaysAgo: 1,
    salaryRange: "3–5 LPA",
    applyUrl: "https://www.naukri.com/job-details-graduate-engineer-trainee-infosys-123456789",
    description: "Infosys Graduate Engineer Trainee program offers comprehensive training in software development. You'll work on diverse projects across various industries. Training includes agile methodologies, cloud technologies, and industry best practices. Ideal for fresh graduates looking to start their career in IT."
  },
  {
    id: 3,
    title: "Junior Backend Developer",
    company: "Swiggy",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "6–10 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/junior-backend-developer-at-swiggy/",
    description: "Develop and maintain Swiggy's backend services to ensure seamless food delivery experience. Work with microservices architecture and distributed systems. Collaborate with frontend teams to integrate APIs. Opportunity to work with high-traffic systems and learn from experienced engineers."
  },
  {
    id: 4,
    title: "Frontend Intern",
    company: "Flipkart",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["React", "JavaScript", "HTML", "CSS"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "₹25k–₹35k/month Internship",
    applyUrl: "https://www.linkedin.com/jobs/view/frontend-intern-at-flipkart/",
    description: "Internship opportunity to work on Flipkart's frontend team. Develop responsive user interfaces and improve customer experience. Work with modern JavaScript frameworks and tools. Learn about e-commerce platform challenges and solutions. Mentorship from senior developers."
  },
  {
    id: 5,
    title: "QA Intern",
    company: "TCS",
    location: "Pune",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Manual Testing", "Automation", "Selenium", "JIRA"],
    source: "Naukri",
    postedDaysAgo: 1,
    salaryRange: "₹18k–₹25k/month Internship",
    applyUrl: "https://www.naukri.com/job-details-qa-intern-tcs-987654321",
    description: "Quality assurance internship at TCS focusing on software testing methodologies. Learn manual and automated testing techniques. Work on enterprise applications and understand SDLC processes. Exposure to various testing tools and frameworks. Great learning opportunity for beginners."
  },
  {
    id: 6,
    title: "Data Analyst Intern",
    company: "Accenture",
    location: "Mumbai",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "SQL", "Excel", "Tableau"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "₹22k–₹30k/month Internship",
    applyUrl: "https://www.linkedin.com/jobs/view/data-analyst-intern-at-accenture/",
    description: "Data analysis internship working with Accenture's analytics team. Analyze business data to derive insights and recommendations. Work with various visualization tools and statistical methods. Learn about business intelligence and data-driven decision making. Mentorship from experienced analysts."
  },
  {
    id: 7,
    title: "Java Developer (0-1)",
    company: "Cognizant",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "Spring Boot", "Hibernate", "MySQL"],
    source: "Naukri",
    postedDaysAgo: 0,
    salaryRange: "4–7 LPA",
    applyUrl: "https://www.naukri.com/job-details-java-developer-cognizant-112233445",
    description: "Entry-level Java developer position at Cognizant. Develop enterprise applications using Java and Spring framework. Work on client projects across various domains. Learn industry-standard development practices and methodologies. Opportunity for certifications and skill development."
  },
  {
    id: 8,
    title: "Python Developer (Fresher)",
    company: "Oracle",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "Django", "Flask", "PostgreSQL"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "7–12 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/python-developer-fresher-oracle/",
    description: "Oracle is seeking Python developers to work on enterprise software solutions. Develop scalable applications using Python frameworks. Work with databases and APIs to create robust systems. Learn from industry experts in a world-class technology environment. Opportunity to work on Oracle's global products."
  },
  {
    id: 9,
    title: "React Developer (1-3)",
    company: "Freshworks",
    location: "Chennai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "Redux", "JavaScript", "TypeScript"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "10–18 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/react-developer-1-3-years-freshworks/",
    description: "Experienced React developer position at Freshworks. Build customer-facing interfaces for SaaS products. Work with design teams to implement pixel-perfect UIs. Contribute to component libraries and reusable modules. Be part of a fast-growing startup culture."
  },
  {
    id: 10,
    title: "DevOps Engineer",
    company: "Wipro",
    location: "Bangalore",
    mode: "Onsite",
    experience: "1-3",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "8–14 LPA",
    applyUrl: "https://www.naukri.com/job-details-devops-engineer-wipro-556677889",
    description: "DevOps engineer position to manage Wipro's infrastructure and deployment pipelines. Work with cloud technologies and automation tools. Implement monitoring and alerting systems. Collaborate with development teams to optimize deployment processes. Learn latest DevOps practices and tools."
  },
  {
    id: 11,
    title: "Software Engineer",
    company: "Zoho",
    location: "Chennai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["C++", "Java", "Linux", "Algorithms"],
    source: "Indeed",
    postedDaysAgo: 1,
    salaryRange: "6–10 LPA",
    applyUrl: "https://www.indeed.com/view/software-engineer-zoho-chennai-12345",
    description: "Software engineering position at Zoho developing business software solutions. Work on core product development with focus on performance and reliability. Learn system design principles and software architecture. Opportunity to contribute to products used globally by millions of users."
  },
  {
    id: 12,
    title: "Full Stack Developer",
    company: "Razorpay",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Node.js", "React", "MongoDB", "Express"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "12–20 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/full-stack-developer-at-razorpay/",
    description: "Full stack developer role at Razorpay working on fintech products. Build secure payment processing systems and user interfaces. Work with financial regulations and security requirements. Collaborate with cross-functional teams to deliver critical features. Fast-paced environment with continuous learning."
  },
  {
    id: 13,
    title: "Machine Learning Engineer",
    company: "IBM",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Python", "TensorFlow", "PyTorch", "Data Science"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "10–16 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/ml-engineer-at-ibm/",
    description: "Machine learning engineer position working on AI solutions for enterprise clients. Develop predictive models and ML algorithms. Work with big data technologies and cloud platforms. Collaborate with research teams to implement cutting-edge algorithms. Opportunity to work on global projects."
  },
  {
    id: 14,
    title: "Backend Developer",
    company: "Paytm",
    location: "Noida",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Java", "Microservices", "Redis", "Kafka"],
    source: "Naukri",
    postedDaysAgo: 3,
    salaryRange: "12–18 LPA",
    applyUrl: "https://www.naukri.com/job-details-backend-developer-paytm-998877665",
    description: "Backend developer role at Paytm working on financial services platform. Develop scalable APIs for payment processing. Work with distributed systems and high-traffic applications. Focus on security and performance optimization. Learn fintech domain and regulatory requirements."
  },
  {
    id: 15,
    title: "SDE Intern",
    company: "PhonePe",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Go", "Java", "Microservices", "MySQL"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "₹30k–₹40k/month Internship",
    applyUrl: "https://www.linkedin.com/jobs/view/sde-intern-at-phonepe/",
    description: "Internship at PhonePe working on fintech platform development. Work with Go and Java for backend services. Learn about payment systems and financial technology. Collaborate with experienced engineers on critical systems. Excellent mentorship and learning opportunities."
  },
  {
    id: 16,
    title: "Frontend Developer",
    company: "Juspay",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["JavaScript", "React", "Vue.js", "Web Performance"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "8–14 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/frontend-developer-juspay/",
    description: "Frontend developer at Juspay working on payment gateway solutions. Create responsive and performant user interfaces. Focus on user experience for financial transactions. Work with modern frontend technologies and frameworks. Learn about security and compliance in UI development."
  },
  {
    id: 17,
    title: "Data Scientist",
    company: "SAP",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "3-5",
    skills: ["Python", "R", "SQL", "Machine Learning"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "15–25 LPA",
    applyUrl: "https://www.naukri.com/job-details-data-scientist-sap-112233445",
    description: "Data scientist position at SAP working on enterprise analytics solutions. Develop predictive models and insights for business intelligence. Work with large datasets and cloud platforms. Collaborate with product teams to embed analytics in enterprise software. Research and implement cutting-edge algorithms."
  },
  {
    id: 18,
    title: "QA Engineer",
    company: "Capgemini",
    location: "Pune",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Selenium", "API Testing", "Jenkins", "TestNG"],
    source: "Indeed",
    postedDaysAgo: 4,
    salaryRange: "5–9 LPA",
    applyUrl: "https://www.indeed.com/view/qa-engineer-capgemini-pune-67890",
    description: "Quality assurance engineer at Capgemini testing enterprise applications. Develop automated test scripts and test plans. Work on client projects across various industries. Learn testing methodologies and tools. Opportunity to work on global delivery teams."
  },
  {
    id: 19,
    title: "Android Developer",
    company: "CRED",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Kotlin", "Java", "Firebase", "MVVM"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "14–22 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/android-developer-at-cred/",
    description: "Android developer at CRED working on financial services app. Develop high-performance mobile applications. Focus on security and user experience. Work with modern Android development tools and frameworks. Be part of a fast-growing fintech startup."
  },
  {
    id: 20,
    title: "iOS Developer",
    company: "Dell",
    location: "Bangalore",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Swift", "Objective-C", "Xcode", "UIKit"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "10–16 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/ios-developer-at-dell/",
    description: "iOS developer position at Dell working on productivity applications. Develop native iOS apps for enterprise users. Focus on performance and security requirements. Work with design teams to create intuitive interfaces. Learn about enterprise mobility solutions."
  },
  {
    id: 21,
    title: "DevOps Intern",
    company: "Oracle",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["AWS", "Docker", "Git", "Shell Scripting"],
    source: "Naukri",
    postedDaysAgo: 3,
    salaryRange: "₹20k–₹28k/month Internship",
    applyUrl: "https://www.naukri.com/job-details-devops-intern-oracle-hyderabad-54321",
    description: "DevOps internship at Oracle learning cloud infrastructure management. Work with AWS services and containerization technologies. Learn about CI/CD pipelines and automation. Gain hands-on experience with monitoring tools. Mentorship from senior DevOps engineers."
  },
  {
    id: 22,
    title: "Business Analyst",
    company: "TCS",
    location: "Mumbai",
    mode: "Onsite",
    experience: "1-3",
    skills: ["SQL", "Excel", "Power BI", "Process Mapping"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "6–10 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/business-analyst-at-tcs/",
    description: "Business analyst role at TCS working with clients to analyze business processes. Document requirements and create process flows. Work with stakeholders to identify improvement opportunities. Use analytical tools to provide insights. Opportunity to work across various industry domains."
  },
  {
    id: 23,
    title: "Cloud Engineer",
    company: "Microsoft",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Azure", "AWS", "Terraform", "Python"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "12–18 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/cloud-engineer-at-microsoft/",
    description: "Cloud engineer position working with Azure and AWS platforms. Design and implement cloud infrastructure solutions. Work on migration projects and optimization initiatives. Collaborate with development teams to ensure scalability. Learn about cloud security and governance."
  },
  {
    id: 24,
    title: "UX Designer",
    company: "Freshworks",
    location: "Chennai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Figma", "User Research", "Prototyping", "UI Design"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "9–15 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/ux-designer-at-freshworks/",
    description: "UX designer role at Freshworks creating user-centered designs for SaaS products. Conduct user research and usability testing. Create wireframes and prototypes for new features. Collaborate with product and engineering teams. Focus on improving customer experience."
  },
  {
    id: 25,
    title: "Security Engineer",
    company: "IBM",
    location: "Bangalore",
    mode: "Onsite",
    experience: "3-5",
    skills: ["Cybersecurity", "SIEM", "Vulnerability Assessment", "Incident Response"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "16–24 LPA",
    applyUrl: "https://www.naukri.com/job-details-security-engineer-ibm-987654321",
    description: "Security engineer position focusing on enterprise security solutions. Implement security measures and monitor threats. Respond to security incidents and conduct assessments. Work with compliance requirements and regulations. Stay updated with latest security trends and threats."
  },
  {
    id: 26,
    title: "Technical Writer",
    company: "SAP",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Documentation", "API Documentation", "Markdown", "Confluence"],
    source: "Indeed",
    postedDaysAgo: 2,
    salaryRange: "7–12 LPA",
    applyUrl: "https://www.indeed.com/view/technical-writer-sap-bangalore-24680",
    description: "Technical writer position creating documentation for SAP enterprise software. Write API documentation and user guides. Collaborate with engineering teams to understand features. Ensure accuracy and usability of documentation. Work on projects affecting millions of users globally."
  },
  {
    id: 27,
    title: "Site Reliability Engineer",
    company: "Google",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "3-5",
    skills: ["GCP", "Kubernetes", "Monitoring", "Automation"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "20–35 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/sre-at-google/",
    description: "Site reliability engineer at Google ensuring high availability of services. Implement monitoring and alerting systems. Drive automation initiatives to reduce manual work. Collaborate with development teams to improve system reliability. Work on globally distributed systems."
  },
  {
    id: 28,
    title: "Product Manager",
    company: "Flipkart",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "3-5",
    skills: ["Product Strategy", "Roadmapping", "Analytics", "Agile"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "18–30 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/product-manager-at-flipkart/",
    description: "Product manager role at Flipkart driving e-commerce platform features. Define product roadmap and prioritize features. Work with engineering and design teams to deliver solutions. Analyze user metrics and market trends. Impact millions of customers daily."
  },
  {
    id: 29,
    title: "Database Administrator",
    company: "Infosys",
    location: "Pune",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Oracle DB", "SQL Server", "Performance Tuning", "Backup Recovery"],
    source: "Naukri",
    postedDaysAgo: 3,
    salaryRange: "7–12 LPA",
    applyUrl: "https://www.naukri.com/job-details-dba-infosys-pune-135792468",
    description: "Database administrator position managing enterprise databases. Perform performance tuning and optimization. Implement backup and recovery procedures. Monitor database health and security. Work with various database technologies and platforms."
  },
  {
    id: 30,
    title: "AI Engineer",
    company: "Microsoft",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Python", "TensorFlow", "Computer Vision", "NLP"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "14–22 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/ai-engineer-at-microsoft/",
    description: "AI engineer working on machine learning models and AI solutions. Develop computer vision and NLP applications. Work with Azure AI services and tools. Collaborate with research teams to implement AI capabilities. Focus on ethical AI and responsible development."
  },
  {
    id: 31,
    title: "Network Engineer",
    company: "Dell",
    location: "Bangalore",
    mode: "Onsite",
    experience: "1-3",
    skills: ["CCNA", "Routing", "Switching", "Firewalls"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "6–10 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/network-engineer-at-dell/",
    description: "Network engineer position designing and maintaining enterprise networks. Configure routers, switches, and firewalls. Troubleshoot network issues and optimize performance. Work with security protocols and VPNs. Implement network monitoring solutions."
  },
  {
    id: 32,
    title: "System Admin",
    company: "Wipro",
    location: "Chennai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Windows Server", "Linux", "Active Directory", "Virtualization"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "4–7 LPA",
    applyUrl: "https://www.naukri.com/job-details-system-admin-wipro-chennai-246813579",
    description: "System administrator role managing IT infrastructure for clients. Maintain Windows and Linux servers. Manage Active Directory and user accounts. Implement virtualization solutions. Provide technical support and troubleshooting."
  },
  {
    id: 33,
    title: "Data Engineer",
    company: "Oracle",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Spark", "Hadoop", "Python", "SQL"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "12–18 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/data-engineer-at-oracle/",
    description: "Data engineer position building data pipelines and ETL processes. Work with big data technologies and cloud platforms. Design data architectures for analytics solutions. Collaborate with data scientists and analysts. Focus on data quality and governance."
  },
  {
    id: 34,
    title: "Scrum Master",
    company: "Cognizant",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Agile", "Scrum", "Project Management", "Facilitation"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "8–14 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/scrum-master-at-cognizant/",
    description: "Scrum master facilitating agile processes for software development teams. Coach teams on Scrum practices and principles. Remove impediments and improve team velocity. Work with product owners and stakeholders. Drive continuous improvement initiatives."
  },
  {
    id: 35,
    title: "Solution Architect",
    company: "Accenture",
    location: "Mumbai",
    mode: "Onsite",
    experience: "3-5",
    skills: ["System Design", "Microservices", "Cloud Architecture", "Integration"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "20–32 LPA",
    applyUrl: "https://www.naukri.com/job-details-solution-architect-accenture-975318642",
    description: "Solution architect designing enterprise software solutions. Create technical architectures and design documents. Evaluate technology options and platforms. Guide development teams on implementation. Work with clients on strategic technology initiatives."
  },
  {
    id: 36,
    title: "Game Developer",
    company: "Electronic Arts",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Unity", "C#", "3D Modeling", "Game Physics"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "10–16 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/game-developer-at-ea/",
    description: "Game developer working on AAA titles and mobile games. Implement game mechanics and features. Optimize performance for different platforms. Collaborate with artists and designers. Work in a creative and dynamic environment."
  },
  {
    id: 37,
    title: "Blockchain Developer",
    company: "IBM",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Solidity", "Smart Contracts", "Ethereum", "Web3"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "15–25 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/blockchain-developer-at-ibm/",
    description: "Blockchain developer building decentralized applications and smart contracts. Work with Ethereum and other blockchain platforms. Develop secure and efficient DApps. Understand cryptographic principles and consensus mechanisms. Be at the forefront of emerging technology."
  },
  {
    id: 38,
    title: "Salesforce Developer",
    company: "TCS",
    location: "Pune",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Apex", "Visualforce", "SOQL", "Salesforce Platform"],
    source: "Naukri",
    postedDaysAgo: 1,
    salaryRange: "7–12 LPA",
    applyUrl: "https://www.naukri.com/job-details-salesforce-developer-tcs-pune-864209753",
    description: "Salesforce developer customizing CRM solutions for enterprise clients. Build custom objects, workflows, and integrations. Write Apex code and Visualforce pages. Work with Lightning components and Salesforce APIs. Help businesses automate their sales processes."
  },
  {
    id: 39,
    title: "Big Data Engineer",
    company: "SAP",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "3-5",
    skills: ["Hadoop", "Spark", "Kafka", "Hive"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "16–26 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/big-data-engineer-at-sap/",
    description: "Big data engineer building scalable data processing systems. Work with Hadoop ecosystem and stream processing. Design data lakes and analytical solutions. Optimize ETL processes for large datasets. Collaborate with data scientists and analysts."
  },
  {
    id: 40,
    title: "Embedded Systems Engineer",
    company: "Intel",
    location: "Bangalore",
    mode: "Onsite",
    experience: "1-3",
    skills: ["C", "RTOS", "ARM", "Hardware Design"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "9–15 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/embedded-systems-engineer-at-intel/",
    description: "Embedded systems engineer developing firmware for Intel processors. Work with real-time operating systems and hardware interfaces. Design and test embedded applications. Collaborate with hardware and software teams. Contribute to cutting-edge processor technologies."
  },
  {
    id: 41,
    title: "Technical Lead",
    company: "Zoho",
    location: "Chennai",
    mode: "Onsite",
    experience: "3-5",
    skills: ["Team Leadership", "Architecture", "Development", "Mentoring"],
    source: "Indeed",
    postedDaysAgo: 0,
    salaryRange: "18–28 LPA",
    applyUrl: "https://www.indeed.com/view/technical-lead-zoho-chennai-13579",
    description: "Technical lead position guiding development teams at Zoho. Make architectural decisions and review code. Mentor junior developers and drive technical excellence. Coordinate with product managers and stakeholders. Influence product direction and technology choices."
  },
  {
    id: 42,
    title: "Cybersecurity Analyst",
    company: "Deloitte",
    location: "Mumbai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Threat Analysis", "SIEM", "Incident Response", "Forensics"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "8–14 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/cybersecurity-analyst-at-deloitte/",
    description: "Cybersecurity analyst protecting client systems from cyber threats. Monitor security events and investigate incidents. Perform vulnerability assessments and penetration testing. Develop security policies and procedures. Stay updated with latest threat landscape."
  },
  {
    id: 43,
    title: "IoT Developer",
    company: "Cisco",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Arduino", "Raspberry Pi", "MQTT", "Sensor Networks"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "10–16 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/iot-developer-at-cisco/",
    description: "IoT developer creating connected device solutions. Program microcontrollers and sensors. Implement IoT protocols and communication methods. Work with cloud platforms for device management. Design edge computing solutions for various applications."
  },
  {
    id: 44,
    title: "AR/VR Developer",
    company: "Samsung",
    location: "Noida",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Unity", "Unreal Engine", "3D Graphics", "Spatial Computing"],
    source: "Naukri",
    postedDaysAgo: 3,
    salaryRange: "12–20 LPA",
    applyUrl: "https://www.naukri.com/job-details-ar-vr-developer-samsung-noida-97531",
    description: "AR/VR developer creating immersive experiences for Samsung products. Develop applications for AR/VR headsets. Implement 3D graphics and spatial audio. Optimize performance for real-time rendering. Work on consumer and enterprise AR/VR solutions."
  },
  {
    id: 45,
    title: "Technical Recruiter",
    company: "Rippling",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Recruitment", "Sourcing", "Interview Process", "HR Tech"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "6–10 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/technical-recruiter-at-rippling/",
    description: "Technical recruiter sourcing talent for HR technology startup. Identify and engage software engineers and product professionals. Understand technical requirements and candidate profiles. Build relationships with passive candidates. Help scale engineering teams."
  },
  {
    id: 46,
    title: "Quantitative Analyst",
    company: "Goldman Sachs",
    location: "Mumbai",
    mode: "Onsite",
    experience: "3-5",
    skills: ["Python", "R", "Mathematics", "Financial Modeling"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "25–40 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/quantitative-analyst-at-goldman-sachs/",
    description: "Quantitative analyst developing mathematical models for trading strategies. Work with large financial datasets and statistical methods. Implement algorithms for risk assessment and pricing. Collaborate with trading and research teams. Apply advanced mathematics to financial markets."
  },
  {
    id: 47,
    title: "Site Reliability Intern",
    company: "Netflix",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Linux", "Python", "Monitoring", "Automation"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "₹35k–₹45k/month Internship",
    applyUrl: "https://www.linkedin.com/jobs/view/sre-intern-at-netflix/",
    description: "Site reliability intern at Netflix working on streaming infrastructure. Learn about distributed systems and cloud technologies. Assist in monitoring and maintaining high-availability services. Work with senior engineers on critical systems. Understand operational excellence principles."
  },
  {
    id: 48,
    title: "Compliance Officer",
    company: "JP Morgan",
    location: "Mumbai",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Regulatory Compliance", "Risk Management", "Auditing", "Finance"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "10–16 LPA",
    applyUrl: "https://www.naukri.com/job-details-compliance-officer-jp-morgan-mumbai-86420",
    description: "Compliance officer ensuring adherence to financial regulations. Monitor transactions and reporting requirements. Conduct internal audits and risk assessments. Develop compliance policies and procedures. Work with regulatory bodies and internal teams."
  },
  {
    id: 49,
    title: "Robotics Engineer",
    company: "ABB",
    location: "Bangalore",
    mode: "Onsite",
    experience: "1-3",
    skills: ["ROS", "Control Systems", "Mechatronics", "C++"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "11–17 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/robotics-engineer-at-abb/",
    description: "Robotics engineer developing industrial automation solutions. Program robotic systems using ROS framework. Design control algorithms and sensor integration. Work with mechanical and electrical engineers. Implement robotics applications in manufacturing."
  },
  {
    id: 50,
    title: "Chief Technology Officer",
    company: "Ola",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "5+",
    skills: ["Technology Strategy", "Team Leadership", "Innovation", "Product Vision"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "50–80 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/cto-at-ola/",
    description: "Chief Technology Officer leading Ola's technology organization. Define technical strategy and platform architecture. Lead engineering teams and drive innovation. Collaborate with business leaders on product vision. Shape the future of mobility solutions in India."
  },
  {
    id: 51,
    title: "Machine Learning Intern",
    company: "Adobe",
    location: "Noida",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "TensorFlow", "Computer Vision", "Statistics"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "₹28k–₹35k/month Internship",
    applyUrl: "https://www.linkedin.com/jobs/view/ml-intern-at-adobe/",
    description: "Machine learning intern working on AI features for Adobe's creative suite. Develop computer vision algorithms for image processing. Collaborate with research teams on innovative projects. Learn about production ML systems and deployment. Work with industry-leading creative tools."
  },
  {
    id: 52,
    title: "Blockchain Intern",
    company: "Polygon",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Solidity", "Smart Contracts", "DeFi", "Ethereum"],
    source: "Naukri",
    postedDaysAgo: 1,
    salaryRange: "₹25k–₹32k/month Internship",
    applyUrl: "https://www.naukri.com/job-details-blockchain-intern-polygon-bangalore-75319",
    description: "Blockchain intern at Polygon working on Layer 2 scaling solutions. Develop smart contracts and DeFi protocols. Learn about consensus mechanisms and cryptography. Contribute to open-source blockchain projects. Understand Web3 ecosystem and dApp development."
  },
  {
    id: 53,
    title: "Quantum Computing Researcher",
    company: "Tata Consultancy Services",
    location: "Pune",
    mode: "Onsite",
    experience: "3-5",
    skills: ["Quantum Algorithms", "Python", "Physics", "Qiskit"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "18–28 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/quantum-computing-researcher-at-tcs/",
    description: "Quantum computing researcher developing quantum algorithms. Work with quantum simulators and actual quantum computers. Research applications in optimization and cryptography. Collaborate with academic institutions. Pioneer in emerging quantum technology field."
  },
  {
    id: 54,
    title: "Bioinformatics Specialist",
    company: "Biocon",
    location: "Bangalore",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Python", "Genomics", "Statistics", "R"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "10–16 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/bioinformatics-specialist-at-biocon/",
    description: "Bioinformatics specialist analyzing genomic data for drug discovery. Develop algorithms for sequence analysis and protein modeling. Work with large biological datasets. Collaborate with research scientists and clinicians. Apply computational methods to healthcare solutions."
  },
  {
    id: 55,
    title: "Renewable Energy Engineer",
    company: "ReNew Power",
    location: "Gurgaon",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Solar PV", "Wind Energy", "Power Systems", "MATLAB"],
    source: "Naukri",
    postedDaysAgo: 1,
    salaryRange: "8–14 LPA",
    applyUrl: "https://www.naukri.com/job-details-renewable-energy-engineer-renew-power-gurgaon-93175",
    description: "Renewable energy engineer designing solar and wind power systems. Perform feasibility studies and site assessments. Optimize energy generation and grid integration. Work with environmental regulations and standards. Contribute to India's clean energy goals."
  },
  {
    id: 56,
    title: "Aerospace Engineer",
    company: "ISRO",
    location: "Bangalore",
    mode: "Onsite",
    experience: "3-5",
    skills: ["CAD", "CFD", "Orbital Mechanics", "Systems Engineering"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "15–25 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/aerospace-engineer-at-isro/",
    description: "Aerospace engineer working on satellite and launch vehicle projects. Design spacecraft systems and subsystems. Perform structural and thermal analysis. Collaborate with mission teams and scientists. Contribute to India's space exploration programs."
  },
  {
    id: 57,
    title: "Fintech Product Manager",
    company: "Policybazaar",
    location: "Gurgaon",
    mode: "Hybrid",
    experience: "3-5",
    skills: ["Product Strategy", "Insurance Tech", "Analytics", "User Experience"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "16–26 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/fintech-product-manager-policybazaar/",
    description: "Product manager for insurance technology platform. Define features for digital insurance products. Work with underwriting and claims teams. Analyze user behavior and market trends. Drive growth through product innovation."
  },
  {
    id: 58,
    title: "EdTech Developer",
    company: "Byju's",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React Native", "Video Streaming", "Learning Analytics", "Gamification"],
    source: "Naukri",
    postedDaysAgo: 3,
    salaryRange: "12–18 LPA",
    applyUrl: "https://www.naukri.com/job-details-edtech-developer-byjus-bangalore-82460",
    description: "Developer creating educational technology solutions. Build interactive learning modules and assessments. Implement video streaming and offline content features. Focus on user engagement and learning outcomes. Work with pedagogical experts to enhance education."
  },
  {
    id: 59,
    title: "AgriTech Specialist",
    company: "Ninjacart",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["IoT", "Supply Chain", "Agriculture", "Data Analysis"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "9–15 LPA",
    applyUrl: "https://www.linkedin.com/jobs/view/agritech-specialist-at-ninjacart/",
    description: "AgriTech specialist optimizing agricultural supply chains. Develop solutions for farmers and retailers. Work with IoT sensors and farm management systems. Analyze agricultural data for insights. Improve efficiency in food distribution."
  },
  {
    id: 60,
    title: "Healthcare Data Analyst",
    company: "Apollo Hospitals",
    location: "Chennai",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Health Informatics", "SQL", "Predictive Analytics", "HIPAA"],
    source: "Indeed",
    postedDaysAgo: 4,
    salaryRange: "7–12 LPA",
    applyUrl: "https://www.indeed.com/view/healthcare-data-analyst-apollo-chennai-50505",
    description: "Healthcare data analyst working with patient information systems. Analyze clinical data for quality improvements. Develop predictive models for patient outcomes. Ensure compliance with healthcare regulations. Contribute to evidence-based medicine initiatives."
  }
];

// Helper function to get human-readable date
function getPostedDate(daysAgo) {
  if (daysAgo === 0) return 'Today';
  if (daysAgo === 1) return 'Yesterday';
  return `${daysAgo} days ago`;
}

// Function to initialize saved jobs in localStorage if not present
function initSavedJobs() {
  if (!localStorage.getItem('savedJobs')) {
    localStorage.setItem('savedJobs', JSON.stringify([]));
  }
}

// Function to save a job to localStorage
function saveJob(jobId) {
  let savedJobs = JSON.parse(localStorage.getItem('savedJobs') || '[]');
  if (!savedJobs.includes(jobId)) {
    savedJobs.push(jobId);
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
    return true;
  }
  return false;
}

// Function to remove a job from saved list
function removeSavedJob(jobId) {
  let savedJobs = JSON.parse(localStorage.getItem('savedJobs') || '[]');
  savedJobs = savedJobs.filter(id => id !== jobId);
  localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
}

// Function to check if a job is saved
function isJobSaved(jobId) {
  const savedJobs = JSON.parse(localStorage.getItem('savedJobs') || '[]');
  return savedJobs.includes(jobId);
}

// Function to get saved jobs
function getSavedJobs() {
  const savedJobIds = JSON.parse(localStorage.getItem('savedJobs') || '[]');
  return jobsData.filter(job => savedJobIds.includes(job.id));
}

// Function to save preferences to localStorage
function savePreferences(preferences) {
  localStorage.setItem('jobTrackerPreferences', JSON.stringify(preferences));
}

// Function to load preferences from localStorage
function loadPreferences() {
  const prefs = localStorage.getItem('jobTrackerPreferences');
  return prefs ? JSON.parse(prefs) : null;
}

// Function to calculate match score for a job based on user preferences
function calculateMatchScore(job, preferences) {
  if (!preferences) return 0;
  
  let score = 0;
  
  // Convert keywords to lowercase for comparison
  const roleKeywords = preferences.roleKeywords ? preferences.roleKeywords.toLowerCase().split(',').map(k => k.trim()) : [];
  const userSkills = preferences.skills ? preferences.skills.toLowerCase().split(',').map(s => s.trim()) : [];
  
  // +25 if any roleKeyword appears in job.title (case-insensitive)
  if (roleKeywords.length > 0) {
    const titleLower = job.title.toLowerCase();
    if (roleKeywords.some(keyword => titleLower.includes(keyword))) {
      score += 25;
    }
  }
  
  // +15 if any roleKeyword appears in job.description
  if (roleKeywords.length > 0) {
    const descLower = job.description.toLowerCase();
    if (roleKeywords.some(keyword => descLower.includes(keyword))) {
      score += 15;
    }
  }
  
  // +15 if job.location matches preferredLocations
  if (preferences.preferredLocations && preferences.preferredLocations.includes(job.location)) {
    score += 15;
  }
  
  // +10 if job.mode matches preferredMode
  if (preferences.preferredMode && preferences.preferredMode.includes(job.mode)) {
    score += 10;
  }
  
  // +10 if job.experience matches experienceLevel
  if (preferences.experienceLevel && job.experience === preferences.experienceLevel) {
    score += 10;
  }
  
  // +15 if overlap between job.skills and user.skills (any match)
  if (userSkills.length > 0) {
    const jobSkills = job.skills.map(skill => skill.toLowerCase());
    if (userSkills.some(userSkill => jobSkills.includes(userSkill))) {
      score += 15;
    }
  }
  
  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) {
    score += 5;
  }
  
  // +5 if source is LinkedIn
  if (job.source === 'LinkedIn') {
    score += 5;
  }
  
  // Cap score at 100
  return Math.min(score, 100);
}

// Export the data and functions (for use in other modules)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    jobsData,
    getPostedDate,
    initSavedJobs,
    saveJob,
    removeSavedJob,
    isJobSaved,
    getSavedJobs,
    savePreferences,
    loadPreferences,
    calculateMatchScore
  };
}