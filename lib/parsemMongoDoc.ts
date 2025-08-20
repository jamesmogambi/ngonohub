import { ObjectId } from "mongodb";

export function parseMongoDocument(doc: any) {
  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id instanceof ObjectId ? doc._id.toString() : doc._id,
  };
}
