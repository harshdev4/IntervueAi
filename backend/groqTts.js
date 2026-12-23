import Groq from "groq-sdk";
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();




const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

export async function generateSpeech(voice = "troy") {
    const text = `Welcome to the KIET Alumni Association website.

First, visit kietalumni.com and log in using your credentials.

Once logged in, you'll land on the homepage. Hover over the Give Back menu and select Membership.

On the membership page, you'll find two subscription options: a one-year membership for 250 rupees and a five-year membership for 1,000 rupees.

For this demonstration, let's select the one-year membership.

You'll now be redirected to the ICICI payment gateway, which supports multiple payment methods, including UPI, debit and credit cards, and net banking.

Let's proceed with UPI payment using the QR code. Simply scan the code and complete the payment.

Once the payment is successful, you'll be automatically redirected back to the KIET Alumni Association website.

And that's it! Your membership payment process is complete.`
    console.log(text.length);
    
    if (!text || !text.trim()) {
        throw new Error("Text is required");
    }

    const input = text.trim();

    // if (input.length > 700) {
    //     throw new Error(
    //         "Orpheus input must be 200 characters or fewer"
    //     );
    // }

    const response = await groq.audio.speech.create({
        model: "canopylabs/orpheus-v1-english",
        voice,
        input,
        response_format: "wav"
    });

    const buffer = Buffer.from(await response.arrayBuffer());

    await fs.promises.writeFile(
        "interviewer-test.wav",
        buffer
    );

    console.log(
        "Audio generated successfully: interviewer-test.wav"
    );
}

generateSpeech();