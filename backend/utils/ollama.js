import { withGroqFallback } from "./groqRequest.js";

const generateContent = (groq, systemPrompt, userPrompt, jsonMode) =>
    groq.chat.completions.create({
        "messages": [
            { role: 'system', content: systemPrompt },
            { "role": "user", "content": userPrompt }
        ],
        "model": "openai/gpt-oss-20b",
        "temperature": 1,
        "max_completion_tokens": 2048,
        "top_p": 1,
        "stream": false,
        "reasoning_effort": "medium",
        "stop": null,
        ...(jsonMode ? { response_format: { type: "json_object" } } : {})
    });

export const askOllama = async (systemPrompt, userPrompt, options = {}) => {
    const response = await withGroqFallback(
        groq => generateContent(groq, systemPrompt, userPrompt, options.json === true)
    );

    const content = response.choices[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) {
        throw new Error("Groq returned an empty response");
    }

    return content;
};
