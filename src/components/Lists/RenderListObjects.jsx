import React, { Component } from 'react';

function RenderListObjects ()
{
    const students = [ {
        name: "Edonisa",
        surname: "Qerimi",
        age: "14",
        id: "1"
    }, {
        name: "filan",
        surname: "fisteku",
        age: "20",
        id: "2"
    }, {
        name: "filan",
        surname: "fisteku",
        age: "20",
        id: "3"
    }, {
        name: "filan",
        surname: "fisteku",
        age: "20",
        id: "4"
    } ]
    return (
        <div>
            {
                students.map( ( student ) => (
                    <div key={ student.id }>
                        <p>{ student.name }</p>
                        <p>{ student.surname }</p>
                        <p>{ student.age }</p>
                        <hr />
                    </div>
                ) )
            }
        </div>
    )
}
export default RenderListObjects;