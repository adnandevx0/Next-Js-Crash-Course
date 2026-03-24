import Link from "next/link";
import React from "react";
import { blogs } from "../blogsData"
import getapost from "../../../lib/getapost";
import Comment from "./comment";

export async function generateMetadata({ params }) {
  
 const {id} = await params;
    var post = await getapost(id);

  return {
    title: post.title,
    description: post.body,
  };
}


async function Blog({params}){
    const {id} = await params;
    
    var post = await getapost(id);
    // var postpromis =   await getapost(id);
    // var commentpromis = getpostcomment(id);

    // var [post, comment] = await Promise.all([postpromis, commentpromis]);


    return (
        <>
        {/* <h1 className="text-center">Post</h1>
        <h1>this is Blog {post.id} page</h1>
        <h4 style={{color:"green"}}>{post.title}</h4>
        <p style={{color:"red"}}> {post.body} </p> */}


        <h1 className="text-center">Post</h1>
        <h1>this is Blog {post.id} page</h1>
        <h4 style={{color:"green"}}>{post.title}</h4>
        <p style={{color:"red"}}> {post.body} </p>



        <div className="">
            <h1 className="text-center text-green-500"> comments</h1>
            <Comment id={post.id} />
        </div>
        </>
    )
}

export default Blog;