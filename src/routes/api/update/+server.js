import { ObjectId } from 'mongodb';
import { db } from '#lib/mongo.server.js';
export async function PUT({ request }) {
    const { id, title,  category, summary, description} = await request.json(); 
    await db.collection('tasks').updateOne( { _id: new ObjectId(id) }, { $set: { title, category, summary, description} });
    if (category){
        const categoryName = await db.collection('categories').findOne({name: category});
        if (!categoryName){
        await db.collection('categories').insertOne({name: category});
    }
  }
    
    return Response.json(true);
}