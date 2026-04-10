import React, { useState } from "react";
function State ()
{
    const [ count, setCount ] = useState( 0 );

    const [ name, setName ] = useState( "" );

    const [ show, setShow ] = useState( false ); 

    const [ users, setUsers ] = useState( [
        { id: 1, firstName: "edonisa", role: "student" },
        { id: 2, firstName: "test", role: "student" },
        { id: 3, firstName: "testim", role: "student" },
    ] )
    return (
        <div>
            <button onClick={ () => setCount( count + 1 ) }>
                increase
            </button>
            <h1>{ count }</h1>
            <div>
                <input type="text"
                    onChange={ ( event ) => setName( event.target.value ) }
                />
                <h1>{ name }</h1>
            </div>
            <div>{ show && <p>this is hidden</p> }
            </div>
            <div>
                { console.log( users ) }
                { users.map( user => (
                    <p key={ user.id }>{ user.firstName }{ user.role }</p>
                ) ) }
            </div>
        </div>
    )

}
export default State;