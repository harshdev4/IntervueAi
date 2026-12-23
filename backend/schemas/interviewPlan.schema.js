import { z } from "zod";

export const InterviewPlanSchema = z.object({
    difficulty: z.enum(["easy", "medium", "hard"]),
    topics: z.array(z.object({
        topic: z.string().min(1),
        reason: z.string(),
        question_count: z.number().int().min(0).max(10)
    })).min(1),
    question_types: z.array(z.enum(["technical", "project", "behavioral"])).min(1)
}).superRefine((plan, context) => {
    const total = plan.topics.reduce((sum, topic) => sum + topic.question_count, 0);
    if (total !== 10) {
        context.addIssue({
            code: "custom",
            path: ["topics"],
            message: `Topic question_count values must total 10; received ${total}`
        });
    }
});
