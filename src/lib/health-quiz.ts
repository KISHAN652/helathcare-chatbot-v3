export type HealthQuizItem = {
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation?: string; // Optional explanation for the answer
};

export const healthQuiz: HealthQuizItem[] = [
    {
        question: "Which vitamin is crucial for bone strength and calcium absorption?",
        options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin B12"],
        correctAnswerIndex: 2,
    },
    {
        question: "How many liters of water should an average adult drink per day?",
        options: ["1 Liter", "2-3 Liters", "4 Liters", "As much as you want"],
        correctAnswerIndex: 1,
    },
    {
        question: "What type of exercise is best for cardiovascular health?",
        options: ["Weightlifting", "Stretching", "Aerobic", "Yoga"],
        correctAnswerIndex: 2,
        explanation: "Aerobic exercises like running, swimming, or cycling raise your heart rate.",
    },
    {
        question: "Which nutrient is the body's main source of energy?",
        options: ["Proteins", "Fats", "Vitamins", "Carbohydrates"],
        correctAnswerIndex: 3,
    },
    {
        question: "How many hours of sleep are recommended for adults per night?",
        options: ["4-5 hours", "5-6 hours", "7-9 hours", "10+ hours"],
        correctAnswerIndex: 2,
    },
    {
        question: "What is the 'sunshine vitamin'?",
        options: ["Vitamin E", "Vitamin K", "Vitamin D", "Vitamin A"],
        correctAnswerIndex: 2,
        explanation: "Our body produces it in response to sun exposure.",
    },
    {
        question: "Which food group is a primary source of protein?",
        options: ["Fruits", "Vegetables", "Grains", "Meat & Beans"],
        correctAnswerIndex: 3,
        explanation: "Meat, fish, eggs, dairy, beans, and nuts are all rich in protein.",
    }
];
