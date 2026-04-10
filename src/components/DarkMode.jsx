import React, { useState } from "react";
function DarkMode ()
{
    const [ dark, setdark ] = useState( false );
    function handleClick ()
    {
        console.log( dark )
        if ( !dark )
        {
            setdark( true );
        } else
        {
            setdark( false );
        }
    }
    return (
        <div >
            <button
                onClick={ handleClick }
            >
                switch
            </button>
            <div
                style={ { textAlign: 'center', padding: '40px', background: dark ? "black" : "white", height: "100vh" } }>

            </div>

            <p>{ dark }dark mode</p>
        </div>
    )
}
export default DarkMode;