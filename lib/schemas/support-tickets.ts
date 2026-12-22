import { z } from "zod";

export const SUPPORT_TICKET_COLLECTION = "support_tickets";

export const SupportTicketInsertSchema = z.object({
    _id: z.string().optional(),
    subject: z.string().min(1).max(255),
    email: z.string().email(),
    message: z.string().min(1),
    fileUrl: z.string().url().optional().nullable(),
    fileName: z.string().optional().nullable(),
    status: z.string().min(1).max(50).default("new"),
    createdAt: z.string().datetime().optional(),
    updatedAt: z.string().datetime().optional(),
});

export const SupportTicketUpdateSchema = SupportTicketInsertSchema.partial().omit(
    { _id: true },
);

export type SupportTicket = z.infer<typeof SupportTicketInsertSchema> & {
    _id: string;
};
export type SupportTicketInsert = z.infer<typeof SupportTicketInsertSchema>;
export type SupportTicketUpdate = z.infer<typeof SupportTicketUpdateSchema>;
