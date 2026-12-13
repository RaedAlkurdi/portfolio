// Portfolio content shared by the page.
export const profile = {
  name: "Raed Alkurdi",
  title: "MSc student in Complex Adaptive Systems @ Chalmers",
  intro: "Connecting complex systems theory to code that actually runs.",
  email: "alkurdiraed2@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/RaedAlkurdi" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/raed-alkurdi-a0a0642aa" },
  ],
  bio: "I like knowing how models work, so I build them from the ground up and test them on real data. I earned my BSc in Mechanical Engineering at Chalmers. I’m now on the Machine Learning & Data Science track of the Complex Adaptive Systems master’s program.",
  personal:
    "Right now I’m exploring how AI agents plan, use tools and handle tasks that take several steps. In my free time I like reading, watching and playing sports, and playing chess.",
};

export const skills = [
  { group: "Languages", items: ["Python", "SQL"] },
  {
    group: "ML frameworks",
    items: ["PyTorch", "scikit-learn", "XGBoost", "Hugging Face", "LangGraph"],
  },
  { group: "Data & analysis", items: ["pandas", "NumPy", "Jupyter"] },
  {
    group: "Focus areas",
    items: [
      "Deep Learning",
      "NLP",
      "Transformers",
      "RAG",
      "Regression",
      "Classification",
      "Probability Calibration",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    title: "Purchasing AI",
    description:
      "A supplier confirms a different price from the one on the order. My Windows prototype uses AI to read the PDF and Python to check the figures. The buyer can verify the difference in the original documents before replying.",
    tags: ["LLM", "LangGraph", "Product"],
    caseStudy: "/projects/purchasing-ai",
  },
  {
    title: "Support Ticket Assistant",
    description:
      "The assistant classifies tickets, flags uncertain cases for human review and drafts replies using help center articles. LangGraph saves progress in SQLite so reviewers can pick up where they left off to edit, approve or reject a draft.",
    tags: ["NLP", "RAG", "LangGraph"],
    github: "https://github.com/RaedAlkurdi/support-ticket-assistant",
  },
  {
    title: "Transformer from Scratch",
    description:
      "I trained a Transformer on Alice’s Adventures in Wonderland to generate text one character at a time. I implemented causal self-attention, positional embeddings and residual connections in PyTorch without pretrained weights.",
    tags: ["Deep Learning", "NLP", "PyTorch"],
    github: "https://github.com/RaedAlkurdi/transformer-from-scratch",
  },
  {
    title: "Customer Churn Prediction",
    description:
      "I compared logistic regression with XGBoost on data from 7,043 telecom customers. After tuning the threshold on validation data, logistic regression reached 71.4% recall on the test set at a threshold of 0.35.",
    tags: ["ML", "Classification", "Data Science"],
    github: "https://github.com/RaedAlkurdi/customer-churn-project",
  },
  {
    title: "Premier League Market Value Predictor",
    description:
      "How close could I get to Transfermarkt’s player valuations? My regression model used Transfermarkt data and had a mean absolute error of about €10.88 million on the 2024/25 Premier League season.",
    tags: ["ML", "Regression", "Data Science"],
    github: "https://github.com/RaedAlkurdi/premier-league-market-value-predictor",
  },
];

export const experience: { period: string; role: string; org: string; text?: string }[] = [
  {
    period: "Aug 2026 to Jun 2028 (expected)",
    role: "MSc, Complex Adaptive Systems",
    org: "Chalmers University of Technology",
    text: "Machine Learning & Data Science track",
  },
  {
    period: "Aug 2023 to Jun 2026",
    role: "BSc, Mechanical Engineering",
    org: "Chalmers University of Technology",
  },
];
