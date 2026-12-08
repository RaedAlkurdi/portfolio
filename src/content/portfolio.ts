// Portfolio content shared by the page.
export const profile = {
  name: "Raed Alkurdi",
  title: "MSc student in Complex Adaptive Systems @ Chalmers",
  intro: "Connecting complex systems theory to code that actually runs.",
  email: "alkurdiraed2@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/raed-alkurdi-a0a0642aa" },
  ],
  bio: "I'm studying Complex Adaptive Systems at Chalmers on the Machine Learning & Data Science track, and hold a BSc in Mechanical Engineering from Chalmers. I like knowing how models work, so I build them from the ground up and test them on real data.",
  personal: "Most of my time right now goes into agentic AI: how agents plan, use tools and handle several steps at once. In my free time I like reading, watching and playing sports, and playing chess.",
};

export const skills = [
  { group: "Languages", items: ["Python", "SQL"] },
  { group: "ML frameworks", items: ["PyTorch", "scikit-learn", "XGBoost", "Hugging Face", "LangGraph"] },
  { group: "Data & analysis", items: ["pandas", "NumPy", "Jupyter"] },
  { group: "Focus areas", items: ["Deep Learning", "NLP", "Transformers", "RAG", "Regression", "Classification", "Probability Calibration"] },
];

export type Project = { title: string; description: string; tags: string[]; github?: string; demo?: string; caseStudy?: string };

export const projects: Project[] = [
  {
    title: "Purchasing AI",
    description: "Building a Windows desktop prototype that compares supplier order confirmations with purchase orders. AI extracts facts from the PDF, Python checks them against the order, and the buyer verifies the evidence before replying.",
    tags: ["LLM", "LangGraph", "Product"],
    caseStudy: "/projects/purchasing-ai",
  },
  {
    title: "Support Ticket Assistant",
    description: "Built an AI support ticket assistant that classifies requests, routes uncertain cases to human review, and drafts replies grounded in help center articles (RAG). The LangGraph workflow uses SQLite so reviewers can resume a ticket after restarting, then edit, approve, or reject the draft.",
    tags: ["NLP", "RAG", "LangGraph"],
    github: "https://github.com/RaedAlkurdi/support-ticket-assistant",
  },
  {
    title: "Transformer from Scratch",
    description: "Built a Transformer from scratch in PyTorch with causal self-attention, positional embeddings and residual connections. Trained on Alice's Adventures in Wonderland for character-level text generation, with no pretrained weights.",
    tags: ["Deep Learning", "NLP", "PyTorch"],
    github: "https://github.com/RaedAlkurdi/transformer-from-scratch",
  },
  {
    title: "Customer Churn Prediction",
    description: "Built churn prediction models on 7,043 telecom customers, comparing logistic regression and XGBoost. Tuned the decision threshold on validation data; logistic regression achieved 71.4% test recall at a 0.35 threshold.",
    tags: ["ML", "Classification", "Data Science"],
    github: "https://github.com/RaedAlkurdi/customer-churn-project",
  },
  {
    title: "Premier League Market Value Predictor",
    description: "Built a regression model to estimate Premier League player market values using Transfermarkt data. Tested on the 2024/25 season, achieving a mean absolute error of about €10.88 million.",
    tags: ["ML", "Regression", "Data Science"],
    github: "https://github.com/RaedAlkurdi/premier-league-market-value-predictor",
  },
];

export const experience: { period: string; role: string; org: string; text?: string }[] = [
  { period: "Aug 2026 to Jun 2028 (expected)", role: "MSc, Complex Adaptive Systems", org: "Chalmers University of Technology", text: "Track: Machine Learning & Data Science" },
  { period: "Aug 2023 to Jun 2026", role: "BSc, Mechanical Engineering", org: "Chalmers University of Technology" },
];
