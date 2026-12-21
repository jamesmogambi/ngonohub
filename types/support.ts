export interface SupportTicket {
    id?: string;
    subject: "DMCA / Copyright Infringement" | "Technical problems" | "Inappropriate content" | "Support request";
    email: string;
    message: string;
    fileUrl?: string;
    fileName?: string;
    createdAt: string;
    status: "new" | "pending" | "resolved";
}