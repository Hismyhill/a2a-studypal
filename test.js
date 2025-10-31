import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function runTest() {
  try {
    console.log("Running API key test...");
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const prompt = "Who is the president of the United States?";
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    console.log("API key test successful!");
    console.log("Response:", text);
  } catch (error) {
    console.error("API key test failed:", error.message);
  }
}

runTest();