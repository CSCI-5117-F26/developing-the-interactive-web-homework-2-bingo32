import { ObjectId } from 'mongodb';
import { db, EJSON } from '#lib/mongo.server.js';
export const load = async ({ params}) => {
    console.log("hello from category/[]")
    console.log(params.category)
    const category = params.category;
    const tasks = await db.collection("tasks").find({ category: category}).sort({ _id: -1 });
    return {tasks:EJSON.serialize(await tasks.toArray()), category};
};
