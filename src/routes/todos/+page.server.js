import { error } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.server.js';

export const load = async ({ }) => {
	const tasks = await db.collection("tasks").find().sort({ _id: -1 }) //all tasks most recent
    const categories = await db.collection("categories").find().sort({ _id: -1 })
    return {tasks:EJSON.serialize(await tasks.toArray()), categories:EJSON.serialize(await categories.toArray())};
};