import Link from "next/link";
import React from "react";


function Header(){
    return (
        <>
        <Link href="/about">about</Link>
        <Link href="/blog">blog</Link>
        <h1>This is header</h1>
        </>
    )
}


export default Header;