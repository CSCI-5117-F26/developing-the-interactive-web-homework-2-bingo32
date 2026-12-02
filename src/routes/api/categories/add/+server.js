import { db } from '#lib/mongo.server.js';
import { db } from '#lib/mongo.server.js';
export async function POST({ request }) {
    const { category } = await request.json(); 
    const categoryName = await db.collection('categories').findOne({name: category});
    if (!categoryName){
    await db.collection('categories').insertOne({name: category});
    }
    return Response.json(true);
}
