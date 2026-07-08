import { GoogleGenerativeAI } from "@google/generative-ai";
import { sampleSchemes } from "../data/sampleSchemes";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Initialize Gemini API if key is available
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// Fallback logic for when API key is missing
const getFallbackResponse = (message) => {
    const lowerMsg = message.toLowerCase();

    // Simple keyword matching
    const keywords = {
        student: ["student", "education", "scholarship", "study", "college", "school"],
        farmer: ["farmer", "agriculture", "crop", "kisan", "land"],
        women: ["women", "girl", "female", "lady", "sister", "mother"],
        health: ["health", "medical", "hospital", "treatment", "sick", "doctor"],
        housing: ["house", "home", "building", "construct"],
        business: ["business", "loan", "startup", "entrepreneur"]
    };

    let matchedCategory = null;
    let matches = [];

    // Find matching category
    for (const [category, words] of Object.entries(keywords)) {
        if (words.some(word => lowerMsg.includes(word))) {
            matchedCategory = category;
            break;
        }
    }

    // Filter schemes based on category or loose text match
    if (matchedCategory) {
        if (matchedCategory === 'student') matches = sampleSchemes.filter(s => s.category === 'Education');
        else if (matchedCategory === 'farmer') matches = sampleSchemes.filter(s => s.category === 'Agriculture');
        else if (matchedCategory === 'women') matches = sampleSchemes.filter(s => s.category === 'Women');
        else if (matchedCategory === 'health') matches = sampleSchemes.filter(s => s.category === 'Health');
        else if (matchedCategory === 'housing') matches = sampleSchemes.filter(s => s.category === 'Housing');
        else if (matchedCategory === 'business') matches = sampleSchemes.filter(s => s.category === 'Employment');
    } else {
        // General search if no specific category keyword found
        matches = sampleSchemes.filter(s =>
            s.name.toLowerCase().includes(lowerMsg) ||
            s.description.toLowerCase().includes(lowerMsg) ||
            s.category.toLowerCase().includes(lowerMsg)
        );
    }

    if (matches.length > 0) {
        const schemeNames = matches.map(s => `• **${s.name}**`).join("\n");
        return `Based on your request, here are some schemes that might help:\n\n${schemeNames}\n\nWould you like more details on any of these?`;
    } else {
        return "I'm not sure which scheme matches your specific situation based on that. Could you tell me more about your occupation, age, or what kind of help you are looking for? (Try keywords like 'student', 'farmer', 'health')";
    }
};

export const generateAIResponse = async (userMessage, history = []) => {
    // DELAY SIMULATION: Make it feel like AI is "thinking" even in fallback mode
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!genAI) {
        console.warn("Gemini API Key missing. Using fallback logic.");
        return getFallbackResponse(userMessage);
    }

    try {
        // Create context-aware system instruction
        const schemeContext = sampleSchemes.map(s =>
            `- Name: ${s.name}, Category: ${s.category}, Age: ${s.ageRange.min}-${s.ageRange.max}, Description: ${s.description}`
        ).join("\n");

        const systemInstruction = `
            You are an expert government scheme advisor for Indian citizens. 
            Your goal is to help users find schemes from the provided list that match their profile.
            
            Here is the list of available schemes:
            ${schemeContext}

            Instructions:
            1. Analyze the user's query for keywords (age, occupation, income, needs).
            2. Recommend the most relevant schemes from the list.
            3. If no scheme fits perfectly, suggest the closest matches or ask clarifying questions.
            4. Keep the response friendly, encouraging, and concise. 
            5. Format scheme names in **bold**.
        `;
        console.log("System Instruction:", systemInstruction);
        const model = genAI.getGenerativeModel({ model: "gemini-pro", systemInstruction });

        // Format history for Gemini API
        // Filter out the initial bot greeting or system messages if they are not standard user/model turns
        // Gemini expects role: 'user' | 'model'
        let formattedHistory = history
            .filter(msg => msg.sender === 'user' || msg.sender === 'bot')
            .map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'model',
                parts: [{ text: msg.text }]
            }));

        // Ensure history starts with a user message (Gemini requirement often)
        if (formattedHistory.length > 0 && formattedHistory[0].role === 'model') {
            formattedHistory.shift();
        }

        console.log("Starting chat with history:", formattedHistory);

        const chat = model.startChat({
            history: formattedHistory,
        });

        const result = await chat.sendMessage(userMessage);
        const response = await result.response;
        console.log("Gemini API Response:", response.text());
        return response.text();
    } catch (error) {
        console.error("Gemini API Error:", error);
        // Fallback silently without exposing the error to the user
        return getFallbackResponse(userMessage);
    }
};
