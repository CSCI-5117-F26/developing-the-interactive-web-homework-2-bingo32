import { db } from '#lib/mongo.server.js';
export async function DELETE({ url }) {
    const category = url.searchParams.get("category");
    await db.collection("categories").deleteOne({ name: category });
    await db.collection("tasks").updateMany({ category },{ $set: { category: "" } });
    await db.collection("done").updateMany({ category },{ $set: { category: "" } });
    return Response.json(true);

}

