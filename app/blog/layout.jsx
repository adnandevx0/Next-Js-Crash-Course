import { error } from "node:console";
import React from "react";

function Layout( {children} ){
    return (
        <>
        <nav> Home | Misson </nav>

        {children}
        </>
    )
}

export default Layout;