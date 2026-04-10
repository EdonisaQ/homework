import React, { useEffect, useState } from "react";
function UseEffect ()
{
    const [ count, setCount ] = useState( 0 );
    const [ employees, setEmployee ] = useState( [
        { id: 1, firstName: "Edonisa", role: "student" },
        { id: 2, firstName: "Qerimi", role: "student" },
        { id: 3, firstName: "Art", role: "students" },
    ] )
    useEffect( () =>
    {
        console.log( "useeffect" )
    }, [] )
    useEffect( () =>
    {
        console.log( "clicked", count )
    }, [ count ] )
    useEffect( () =>
    {
        console.log( "employee", employees )
    }, [ employees ] )

    return (
        <div>
            <h1>Use effect</h1>
            <button onClick={ () => setCount( count + 1 ) }>
                Increase
            </button>
            <br></br>
            { count }
        </div>
    )
}
export default UseEffect;
