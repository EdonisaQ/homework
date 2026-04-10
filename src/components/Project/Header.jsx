import React, { useState } from "react";
import './Header.css';
function Header({ components, promps, state, lists }) {
    return (
        <div className="app">
            <section className="header">
                <h1>Student Course App</h1>
                <p>Learn React by exploring {components},{promps},{state} and {lists}.</p>
            </section>
        </div>
    )
}
export default Header;