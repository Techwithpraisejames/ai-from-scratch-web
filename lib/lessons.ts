export type Lesson = {
  slug: string;
  index: number;
  eyebrow: string;
  title: string;
  description: string;
  duration: string;
  color: "pink" | "lilac" | "yellow" | "mint";
  video?: string;
  status: "available" | "coming-soon";
  objective: string;
};

export const lessons: Lesson[] = [
  {
    index: 1,
    slug: "ai-vs-ml-vs-dl",
    eyebrow: "START HERE",
    title: "AI vs. Machine Learning vs. Deep Learning",
    description: "Understand the differences between AI, machine learning, and deep learning using practical examples.",
    duration: "8 min",
    color: "pink",
    status: "available",
    video: "1YDNWFDSLgU",
    objective: "Tell AI, machine learning, and deep learning apart using real examples.",
  },
  {
    index: 2,
    slug: "how-machines-learn",
    eyebrow: "MACHINE LEARNING",
    title: "How Machine Learning Models Learn",
    description: "Train and evaluate a text classifier using labeled emails and Python.",
    duration: "10 min",
    color: "lilac",
    status: "available",
    video: "bJuibUsvf2s",
    objective: "Understand how training data becomes a model that can make predictions.",
  },
  {
    index: 3,
    slug: "how-llms-work",
    eyebrow: "LARGE LANGUAGE MODELS",
    title: "How Large Language Models Work",
    description: "Explore tokenization, next-token prediction, sampling, and temperature.",
    duration: "12 min",
    color: "yellow",
    status: "available",
    video: "2D8bazmxERg",
    objective: "Explain how an LLM uses tokens and probabilities to generate text.",
  },
  {
    index: 4,
    slug: "prompt-engineering",
    eyebrow: "PROMPT ENGINEERING",
    title: "Prompt Engineering Explained",
    description: "Explore zero-shot and few-shot prompting, structured outputs, and a real Python experiment with 50 support tickets.",
    duration: "14 min video",
    color: "mint",
    status: "available",
    video: "zyeF_r8LdiI",
    objective: "Design prompts, understand the major prompting techniques, and evaluate model responses.",
  },
  {
    index: 5,
    slug: "neural-networks-backpropagation",
    eyebrow: "DEEP LEARNING",
    title: "How Neural Networks Learn: Backpropagation with PyTorch",
    description: "Train a neural network to solve XOR and understand activation functions, loss, gradients, and optimization.",
    duration: "8 min video",
    color: "mint",
    status: "available",
    video: "VMNI1sekDx4",
    objective: "Discover the roles of the forward pass, loss, gradients, and parameter updates.",
  },
];

export function getLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}
