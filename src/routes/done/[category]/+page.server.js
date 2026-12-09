import { error } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.server.js';
import { auth } from "#lib/auth.server.js";
import { redirect } from "@sveltejs/kit";

export const load = async ({ params, request }) => {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) redirect(302, "/");
    const category = params.category;
    const tasks = await db.collection("done").find({category: category, user: session.user.id}).sort({ _id: -1 });
    return {tasks:EJSON.serialize(await tasks.toArray()), category};
};