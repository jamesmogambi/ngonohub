export interface SupportTicket {
    id?: string;
    subject: "DMCA / Copyright Infringement" | "Technical problems" | "Inappropriate content" | "Support request";
    email: string;
    message: string;
    fileUrl?: string;
    fileName?: string;
    createdAt: any; // Firestore Timestamp
    status: "new" | "pending" | "resolved";
}
