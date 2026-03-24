import Link from "next/link";
import Button from "./button"
import getallpost from "../../lib/getallapi";


async function  Blog(){

    const post = await getallpost();

    return (
        <>
        <h1>this is Blog us page</h1>
        <ul>
            {
                post.map((blog) => 
                <li key={blog.id} >
                    <Link href={`/blog/${blog.id}`}>{blog.id}. {blog.title}  <span style={{color:"red"}}>{blog.body}</span></Link>
                     </li>
                )
            }
        </ul>
        <Button/>
        </>
    )
}

export default Blog;