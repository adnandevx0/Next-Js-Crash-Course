export default async function getallpost(){
    const result = await fetch(
        'https://jsonplaceholder.typicode.com/posts',
        
       //  {cache: "no-store"}
        // next.revalidate(60) //60 seconds
    ) 
    return result.json(); 

}