import next from "next";

export default async function getpostcomment(id){
    const result = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`,
        //  {cache: "no-store"}
        // next.revalidate(60) //60 seconds
    ) 
    return result.json(); 

}