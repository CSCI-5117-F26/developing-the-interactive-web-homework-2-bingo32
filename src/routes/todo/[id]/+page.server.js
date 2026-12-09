import { ObjectId } from 'mongodb';
import { db, EJSON } from '#lib/mongo.server.js';
import { auth } from "#lib/auth.server.js";
import { redirect } from "@sveltejs/kit";
export const load = async ({ params, request}) => {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) redirect(302, "/");
  const id = params.id;
	const task = await db.collection("tasks").findOne({ _id: new ObjectId(id)});
  return {task:EJSON.serialize(task)};
};
