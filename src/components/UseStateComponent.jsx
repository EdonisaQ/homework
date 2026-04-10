import React, { useState } from "react";
function UseStateComponent ()
{
    const [ countDisable, setCountDisable ] = useState( 0 );
    const [ count, setCount ] = useState( 0 );
    const [ isOn, setisOn ] = useState( true );
    return (
        <div>
            <hr />
            <button onClick={ () => setCount( count + 1 ) }>
                increase
            </button>

            <p>{ count }</p>
            <button onClick={ () => setCount( count - 1 ) }>
                decrease
            </button>

            <button onClick={ () => setCount( 0 ) }>
                reset
            </button>
            <p >{ count }</p>
            <button onClick={ () => setisOn( !isOn ) }>
                { isOn ? "ON" : "OFF" }
            </button>
            {
                isOn && <p>hide me</p>
            }{
                count > 10 && <p style={ { color: count > 10 ? "red" : "black" } }>you reached max{ count }</p>
            }
            <button disabled={ count > 10 } >
                <p>button is disabled</p>
            </button>

        </div >
    )
}

export default UseStateComponent;