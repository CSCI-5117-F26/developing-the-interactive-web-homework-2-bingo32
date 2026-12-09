import { error } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.server.js';
import { auth } from "#lib/auth.server.js";
import { redirect } from "@sveltejs/kit";

export const load = async ({ request }) => {
  const session = await auth.api.getSession({ headers: request.headers });
  console.log(session);
  // if (!session) redirect(302, "/");
  const done = await db.collection("done").find({user: session.user.id}).sort({ _id: -1 }) //all tasks most recent
  const categories = (await db.collection("done").distinct("category", {user: session.user.id, category: { $nin: ["", null] },}));
  return {tasks:EJSON.serialize(await done.toArray()), categories};
};