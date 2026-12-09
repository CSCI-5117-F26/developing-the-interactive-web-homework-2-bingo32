import { db } from '#lib/mongo.server.js';
import { auth } from "#lib/auth.server.js";
export async function DELETE({ url, request }) {
    const category = url.searchParams.get("category");
    const session = await auth.api.getSession({ headers: request.headers });
    await db.collection("categories").deleteOne({ name: category, user: session?.user.id });
    await db.collection("tasks").updateMany({ category, user: session?.user.id },{ $set: { category: "" } });
    await db.collection("done").updateMany({ category, user:session?.user.id },{ $set: { category: "" } });
    return Response.json(true);

}

