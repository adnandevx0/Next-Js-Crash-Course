import React from "react";

export const metadata = {
  title: 'Acme Dashboard',
  description: 'The official Next.js Course Dashboard, built with App Router.',
};

function Layout( {children} ){
    return (
        <>
        <nav> Home | Misson </nav>

        {children}
        </>
    )
}

export default Layout;