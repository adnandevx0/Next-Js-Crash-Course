import { error } from "console";

export default async function getapost(id){
    const result = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`,
         //  {cache: "no-store"}
        // next.revalidate(60) //60 seconds
    ) 
    return result.json(); 

    if(result.ok){
        throw new error("Data not featching ");
    }

}