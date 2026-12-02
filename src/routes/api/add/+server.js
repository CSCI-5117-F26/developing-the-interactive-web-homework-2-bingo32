import { db } from '#lib/mongo.server.js';
export async function POST({ request }) {
    const { title, category, summary, description} = await request.json(); 
    const task = {title, category, summary, description};
    await db.collection('tasks').insertOne(task);
    if (category){
      const categoryName = await db.collection('categories').findOne({name: category});
      if (!categoryName){
        await db.collection('categories').insertOne({name: category});
        console.log('new category created')
    }
  }
    // add error handling if needed
    return Response.json(true);
}
