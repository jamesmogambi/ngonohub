import { z } from "zod";

export const USER_COLLECTION = "users";

export const UserGenderSchema = z.enum(["MAN", "FEMALE", "SHEMALE"]);
export const UserRelationshipSchema = z.enum(["SINGLE", "MARRIED", "OPEN"]);
export const UserSexualOrientationSchema = z.enum([
    "HETERO",
    "GAY",
    "LESBIAN",
    "BISEXUAL",
]);

export const UserInsertSchema = z.object({
    _id: z.string().optional(),
    uid: z.string().min(1),
    username: z.string().min(1).max(255),
    email: z.string().email().optional().nullable(),
    dateOfBirth: z.string().datetime().optional().nullable(),
    gender: UserGenderSchema.optional().nullable(),
    country: z.string().optional().nullable(),
    city: z.string().optional().nullable(),
    relationship: UserRelationshipSchema.optional().nullable(),
    sexualOrientation: UserSexualOrientationSchema.optional().nullable(),
    website: z.string().url().optional().nullable(),
    education: z.string().optional().nullable(),
    about: z.string().optional().nullable(),
    watchLater: z.array(z.string()).default([]),
    watchHistory: z.array(z.string()).default([]),
    favorites: z.array(z.string()).default([]),
    createdAt: z.string().datetime().optional(),
    updatedAt: z.string().datetime().optional(),
});

export const UserUpdateSchema = UserInsertSchema.partial().omit({ _id: true });

export type User = z.infer<typeof UserInsertSchema> & {
    _id: string;
};
export type UserInsert = z.infer<typeof UserInsertSchema>;
export type UserUpdate = z.infer<typeof UserUpdateSchema>;
