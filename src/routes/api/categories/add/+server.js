import { db } from '#lib/mongo.server.js';
import { auth } from "#lib/auth.server.js";
export async function POST({ request }) {
    const { category } = await request.json();
    const session = await auth.api.getSession({ headers: request.headers });
    const categoryName = await db.collection('categories').findOne({name: category, user:session?.user.id});
    if (!categoryName){
    await db.collection('categories').insertOne({name: category, user: session?.user.id});
    }
    return Response.json(true);
}
