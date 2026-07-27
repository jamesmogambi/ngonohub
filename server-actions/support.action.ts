"use server";

import { supportTicketsCollection, bucket } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";
import nodemailer from "nodemailer";
import { SupportTicket } from "@/types/support";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});

export async function submitSupportForm(formData: FormData) {
    try {
        const subject = formData.get("subject") as SupportTicket["subject"];
        const email = formData.get("email") as string;
        const message = formData.get("message") as string;
        const file = formData.get("file") as File | null;

        let fileUrl = "";
        let fileName = "";
        let attachments: any[] = [];

        if (file && file.size > 0) {
            fileName = file.name;
            const buffer = Buffer.from(await file.arrayBuffer());
            const fileRef = bucket.file(`support/${Date.now()}_${fileName}`);

            await fileRef.save(buffer, {
                contentType: file.type,
                public: true,
            });

            fileUrl = `https://storage.googleapis.com/${bucket.name}/${fileRef.name}`;

            attachments.push({
                filename: fileName,
                content: buffer,
            });
        }

        // 1. Store in Firestore
        const ticketData: SupportTicket = {
            subject,
            email,
            message,
            fileUrl,
            fileName,
            createdAt: FieldValue.serverTimestamp(),
            status: "new",
        };

        await supportTicketsCollection.add(ticketData);

        // 2. Send Email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: "support@kenyadesires.com", // As specified in the issue description and footer
            subject: `New Support Request: ${subject}`,
            text: `
                Subject: ${subject}
                From: ${email}
                Message: ${message}
                File URL: ${fileUrl || "No file uploaded"}
            `,
            attachments,
        };

        await transporter.sendMail(mailOptions);

        return { success: true };
    } catch (error: any) {
        console.error("Error submitting support form:", error);
        return { success: false, error: error.message || "Failed to submit support form" };
    }
}
