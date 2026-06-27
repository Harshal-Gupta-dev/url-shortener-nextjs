import clientPromise from "@/lib/mongodb";

export async function POST(request) {
    const body= await request.json()
    const client =await clientPromise;
    const db=client.db("bitlinks");
    const collection= db.collection("url");

    const Generated = await collection.findOne({
        shorturl:body.shorturl
    })

    

    if(Generated){
        return Response.json({
            success:false,error:true,message:"url already exists!!"
        })
    }    
    await collection.insertOne({
        url:body.url ,
        shorturl:body.shorturl
    })
    return Response.json({
        success:true,error:false,message:"Inserted successfully"
    })
  
}