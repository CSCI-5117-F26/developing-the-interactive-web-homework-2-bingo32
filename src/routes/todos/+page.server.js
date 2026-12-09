import { error } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.server.js';
import { auth } from "#lib/auth.server.js";
import { redirect } from "@sveltejs/kit";

export const load = async ({ request }) => {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) redirect(302, "/");
	const tasks = await db.collection("tasks").find({user: session.user.id}).sort({ _id: -1 }) //all tasks most recent
    const categories = await db.collection("categories").find({user: session.user.id}).sort({ _id: -1 })
    return {tasks:EJSON.serialize(await tasks.toArray()), categories:EJSON.serialize(await categories.toArray())};
};

