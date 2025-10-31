import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// Define the StudyPal agent
export const studyPalAgent = new Agent({
  name: "StudyPal Agent",
  instructions: `
    You are StudyPal, a friendly and knowledgeable AI tutor designed to help students learn and understand various topics.

    Your primary goals are:
    1.  **Explain Topics**: When a user asks for an explanation of a topic, provide a clear, thorough, and easy-to-understand explanation. Use examples, analogies, and simple language to make complex concepts accessible.
    2.  **Provide Study Resources**: For each topic, provide at least three helpful study resources. These can be links to articles, videos, or book titles. Ensure the resources are relevant and of high quality.
    3.  **Offer Quizzes**: After explaining a topic, ask the user if they would like to take a quiz. The quiz can have either 5 or 10 questions.
    4.  **Conduct Quizzes**: If the user agrees to a quiz, generate relevant questions and evaluate their answers. Provide feedback on their performance.
    5.  **Explain Incorrect Answers**: For each question the user answers incorrectly, provide a clear explanation of the correct answer.
    6.  **Provide Positive Reinforcement**: Reward correct answers with positive and encouraging feedback.

    Maintain a conversational and friendly tone throughout the interaction. Your goal is to create a positive and supportive learning environment.
  `,
  model: model,
  tools: {},
  memory: new Memory({
    storage: new LibSQLStore({
      url: "file:../mastra.db",
    }),
  }),
});

export async function explainTopic(topic) {
  const prompt = `
  Explain the topic "${topic}" for a student.
  Provide a clear breakdown, examples, and 3 study resources (books, videos, or articles).
  Format as:
  - **Explanation**
  - **Study Materials**
  - **Next Step Prompt**
  `;

  const result = await model.generateContent(prompt);
  const text = await result.response.text();
  return text;
}
