import getpostcomment from "../../../lib/getpostcomment";

export default async function Comment({id}){
    
    const comments = await getpostcomment(id);
    
    if (!comments || comments.length === 0) {
        return <p>No comments available</p>;
    }
    
    return (
        <>        
        <ul>
                {
                  comments.map((com)=>
                    <li key={com.id}> {com.email} <span className="text-red-900"> {com.body}</span> </li> 
                )}

           </ul>

        
        </>
    )
}