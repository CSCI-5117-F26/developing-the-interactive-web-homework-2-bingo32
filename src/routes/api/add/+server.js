import { db } from '#lib/mongo.server.js';
import { auth } from "#lib/auth.server.js";
export async function POST({ request }) {
    const { title, category, summary, description} = await request.json(); 
    const session = await auth.api.getSession({ headers: request.headers })
    const task = {user: session.user.id,title, category, summary, description};
    await db.collection('tasks').insertOne(task);
    if (category){
      const categoryName = await db.collection('categories').findOne({name: category, user: session?.user.id});
      if (!categoryName){
        await db.collection('categories').insertOne({name: category, user:session?.user.id});
        console.log('new category created for this user')
    }
  }
    // add error handling if needed
    return Response.json(true);
}
