// lib/mongodb.ts
// MongoDB connection module using the official mongodb driver (not Mongoose).
// SERVER-ONLY: import this only from server code (API routes, server actions).
// Do not import from client components.
import { MongoClient, Db, Collection } from "mongodb";

let clientPromise: Promise<MongoClient> | null = null;

declare global {
    // eslint-disable-next-line no-var
    var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getUri(): string {
    const uri = process.env.MONGODB_URI || process.env.MONGODB_CONNECTION_STRING;
    if (!uri) {
        throw new Error(
            "MONGODB_URI (or MONGODB_CONNECTION_STRING) is not defined in the environment variables. " +
                "Set MONGODB_URI in your .env.local file.",
        );
    }
    return uri;
}

function getDbName(): string {
    const dbName = process.env.MONGODB_DB;
    if (!dbName) {
        throw new Error(
            "MONGODB_DB is not defined in the environment variables. " +
                "Set MONGODB_DB in your .env.local file.",
        );
    }
    return dbName;
}

function getClientPromise(): Promise<MongoClient> {
    if (clientPromise) return clientPromise;

    const uri = getUri();

    if (process.env.NODE_ENV === "development") {
        if (!global._mongoClientPromise) {
            const c = new MongoClient(uri);
            global._mongoClientPromise = c.connect();
        }
        clientPromise = global._mongoClientPromise;
    } else {
        const c = new MongoClient(uri);
        clientPromise = c.connect();
    }

    return clientPromise;
}

export async function getDatabase(): Promise<Db> {
    const connectedClient = await getClientPromise();
    return connectedClient.db(getDbName());
}

// We use string UUIDs as _id (not ObjectId), so collections are typed as any
// to avoid the driver's default ObjectId constraint on _id.
export async function getCollection(collectionName: string): Promise<Collection<any>> {
    const db = await getDatabase();
    return db.collection<any>(collectionName);
}

export async function getClient(): Promise<MongoClient> {
    return getClientPromise();
}

export async function ping(): Promise<void> {
    const connectedClient = await getClientPromise();
    await connectedClient.db(getDbName()).command({ ping: 1 });
}

export default { getDatabase, getClient, ping };
