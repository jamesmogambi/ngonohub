// server-actions/support.action.ts
// Data fetching backed by MongoDB (replaces MySQL).
"use server";

import { getDatabase } from "@/lib/mongodb";
import { SUPPORT_TICKET_COLLECTION } from "@/lib/schemas";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { revalidatePath } from "next/cache";
import { revalidateTag } from "next/cache";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});

async function sendSupportConfirmationEmail(
    userEmail: string,
    subject: string,
    message: string,
): Promise<void> {
    try {
        const templatePath = path.join(
            process.cwd(),
            "email-templates",
            "support-confirmation.html",
        );
        let template = fs.readFileSync(templatePath, "utf-8");
        template = template.replace(/{{username}}/g, userEmail.split("@")[0]);
        template = template.replace(/{{subject}}/g, subject);
        template = template.replace(/{{message}}/g, message);
        template = template.replace(/{{email}}/g, userEmail);

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: "Your Support Request Has Been Received",
            html: template,
        };

        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error("Error sending support confirmation email:", error);
    }
}

async function saveFileLocally(file: File, fileName: string): Promise<{ fileUrl: string; filePath: string } | null> {
    try {
        const uploadDir = path.join(process.cwd(), "public", "uploads", "support");
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const timestamp = Date.now();
        const sanitizedName = fileName.replace(/[^a-zA-Z0-9.-]/g, "_");
        const storedFileName = `${timestamp}_${sanitizedName}`;
        const filePath = path.join(uploadDir, storedFileName);

        const buffer = Buffer.from(await file.arrayBuffer());
        fs.writeFileSync(filePath, buffer);

        const fileUrl = `/uploads/support/${storedFileName}`;
        return { fileUrl, filePath };
    } catch (error) {
        console.error("Error saving file locally:", error);
        return null;
    }
}

export async function submitSupportForm(formData: FormData) {
    try {
        const subject = formData.get("subject") as string;
        const email = formData.get("email") as string;
        const message = formData.get("message") as string;
        const file = formData.get("file") as File | null;

        let fileUrl = "";
        let fileName = "";
        let attachments: any[] = [];

        if (file && file.size > 0) {
            fileName = file.name;
            const saved = await saveFileLocally(file, fileName);
            if (saved) {
                fileUrl = saved.fileUrl;
                const buffer = Buffer.from(await file.arrayBuffer());
                attachments.push({ filename: fileName, content: buffer });
            }
        }

        const db = (await getDatabase()) as any;
        await db.collection(SUPPORT_TICKET_COLLECTION).insertOne({
            _id: crypto.randomUUID(),
            subject,
            email,
            message,
            fileUrl: fileUrl || null,
            fileName: fileName || null,
            createdAt: new Date().toISOString(),
            status: "new",
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: "support@ngonohub.site",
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
        await sendSupportConfirmationEmail(email, subject, message);

        return { success: true };
    } catch (error: any) {
        console.error("Error submitting support form:", error);
        return { success: false, error: error.message || "Failed to submit support form" };
    }
}
