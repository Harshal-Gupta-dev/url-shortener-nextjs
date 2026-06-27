import clientPromise from "@/lib/mongodb";
import { redirect } from "next/navigation";
export default async function PostPage({ params }) {

    const {shorturl} = await params;
    const client =await clientPromise;
    const db=client.db("bitlinks");
    const collection= db.collection("url");

   const Generated = await collection.findOneAndUpdate(
    { shorturl: shorturl },
    { $inc: { clicks: 1 } }, // Atomically adds 1 to the 'clicks' field on every visit
    { returnDocument: "after" } // Optional: returns the updated document data
  );

    if(Generated){
            redirect(Generated.url)
    }
    else{
        redirect(`${process.env.NEXT_PUBLIC_HOST}`)
    }

    return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
      <h1>Link not found</h1>
    </div>
    )

}