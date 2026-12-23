import Groq from "groq-sdk";

/** Run a Groq request with the secondary key only when the primary is rate limited. */
export const withGroqFallback = async (request) => {
    const primaryKey = process.env.GROQ_API_KEY;

    if (!primaryKey) {
        throw new Error("GROQ_API_KEY is not configured");
    }

    try {
        return await request(new Groq({ apiKey: primaryKey }));
    } catch (error) {
        if (error?.status !== 429) {
            throw error;
        }

        const secondaryKey = process.env.GROQ_API_KEY_2;
        if (!secondaryKey) {
            throw new Error("Groq rate limit reached and GROQ_API_KEY_2 is not configured", { cause: error });
        }

        // Let the fallback error propagate to the caller if the second key
        // also fails; in particular, do not retry forever on another 429.
        return await request(new Groq({ apiKey: secondaryKey }));
    }
};
