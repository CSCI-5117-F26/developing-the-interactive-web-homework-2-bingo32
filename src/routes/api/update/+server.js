import { ObjectId } from 'mongodb';
import { db } from '#lib/mongo.server.js';
import { auth } from "#lib/auth.server.js";
export async function PUT({ request }) {
    const { id, title,  category, summary, description} = await request.json(); 
    await db.collection('tasks').updateOne( { _id: new ObjectId(id) }, { $set: { title, category, summary, description} });
    const session = await auth.api.getSession({ headers: request.headers })
    if (category){
        const categoryName = await db.collection('categories').findOne({name: category, user: session?.user.id});
        if (!categoryName){
        await db.collection('categories').insertOne({name: category, user:session?.user.id});
    }
  }
    
    return Response.json(true);
}