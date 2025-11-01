import type { Portfolio } from "@/lib/types";

const PORTFOLIO_DATA: Portfolio = {
	name: "Rishi Prasad",
	headline: "Inventor, Builder, and Social Innovator",
	bio: "Computer Engineering student at UCLA passionate about designing AI-driven systems that improve lives. From health-tech inventions to education nonprofits, I build technology that merges innovation, empathy, and real-world impact.",

	email: "rishi.prasad117@gmail.com",

	links: [
		{ name: "GitHub", url: "https://github.com/rishiprasad117-art" },
		{ name: "LinkedIn", url: "https://www.linkedin.com/in/rishi-prasad-939408359" },
	],

	skills: [
		"C++", "Python", "TypeScript", "React", "Next.js", "Node.js",
		"Flutter", "Firebase", "AWS", "MATLAB", "PyTorch", "TensorFlow",
		"OpenCV", "Pandas", "NumPy", "Git", "Embedded Systems", "Signal Processing"
	],

	projects: [
		{
			title: "Self-Learning Personal Prescription Medical Assistant",
			description:
				"Invented an IoT and ML-powered assistant that monitors medication adherence through motion and weight sensors. Improved prescription adherence by 25% via adaptive reminder algorithms. Filed provisional patent #63/713883 and validated prototypes with clinical advisors.",
			stack: ["Python", "TensorFlow", "Arduino", "MATLAB", "Firebase"],
			githubLink: "",
			liveLink: "",
		},
		{
			title: "ClearSkin AI — Real-Time Skin Lesion Analysis",
			description:
				"Developed a Flutter–Firebase mobile app integrating CNN models (ResNet-50, DenseNet, MobileNetV2) for skin lesion detection. Trained on 52,000+ dermatological images, boosting accuracy from 75% to 95.7%. Collaborated with physicians and nonprofits for beta testing.",
			stack: ["Flutter", "Firebase", "PyTorch", "TensorFlow", "Python"],
			githubLink: "",
			liveLink: "",
		},
		{
			title: "BCAL — UCLA Nutrition & Calorie Tracking AI Assistant",
			description:
				"Built a personalized nutrition-tracking web app using Amazon Bedrock and custom CSV-based macros. Integrated AI-driven recommendations for UCLA students to manage diet goals efficiently and intelligently.",
			stack: ["Next.js", "TypeScript", "Python", "AWS", "Firebase"],
			githubLink: "",
			liveLink: "",
		},
		{
			title: "Fantasy Literature NLP Research — University of Cambridge",
			description:
				"Applied NLP and semantic abstraction techniques on 15,000+ fantasy novels to identify stylistic and thematic trends. Co-authored a paper analyzing reader perception and genre differentiation using semantic clustering.",
			stack: ["Python", "NLP", "spaCy", "scikit-learn"],
			githubLink: "",
			liveLink: "",
		},
	],

	experience: [
		{
			role: "Inventor & Product Lead",
			company: "Self-Learning Personal Prescription Medical Assistant",
			date: "Jan 2023 – 2025",
			location: "San Jose, CA",
			description:
				"Designed and implemented an IoT + ML device to monitor medicine intake using motion and weight sensors. Collaborated with healthcare professionals for longitudinal prototype testing and market validation."
		},
		{
			role: "Co-Founder & Product Developer",
			company: "ClearSkin AI",
			date: "Dec 2024 – Present",
			location: "San Jose, CA",
			description:
				"Developed a CNN-based skin lesion detection mobile app using Flutter–Firebase architecture. Improved model accuracy through dataset expansion and augmentation while ensuring clinical usability."
		},
		{
			role: "Founder & CEO",
			company: "Adarsh Nonprofit (501(c)(3))",
			date: "Jan 2023 – Present",
			location: "San Jose, CA / Remote",
			description:
				"Founded a nonprofit expanding STEM education for 50+ under-resourced students across India. Raised $15K+ for classroom construction and digital learning initiatives, leading a 15-member international team."
		},
		{
			role: "Summer Researcher",
			company: "UC Davis COSMOS — Electromagnetic Propulsion Lab",
			date: "Jul 2024 – Aug 2024",
			location: "Davis, CA",
			description:
				"Modeled acceleration and Lorentz forces in MATLAB to evaluate energy efficiency of railgun propulsion. Presented applied electromagnetism findings at the UC Davis COSMOS symposium."
		},
		{
			role: "Research Intern",
			company: "University of Cambridge (Dr. Taher Pilehvar)",
			date: "Dec 2023 – Feb 2024",
			location: "Remote / San Jose, CA",
			description:
				"Applied NLP and semantic analysis to 15,000+ fantasy novels to identify stylistic and thematic trends. Contributed to paper on semantic abstraction and reader perception."
		},
		{
			role: "Product Developer",
			company: "BCAL — AI Nutrition Assistant",
			date: "2025 – Present",
			location: "Los Angeles, CA",
			description:
				"Built UCLA-specific nutrition assistant using AI-driven macro recommendations and real-time calorie tracking with Amazon Bedrock and Python backend."
		},
	],

	education: [
		{
			degree: "B.S. in Computer Engineering",
			institution: "University of California, Los Angeles",
			date: "Expected June 2028",
			note: "General Engineering Scholarship Recipient"
		}
	]
};

export default PORTFOLIO_DATA;
