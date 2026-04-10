import React, { useState } from "react";
import "./Header.css";

const StudentCounter = () => {
    const [count, setCount] = useState(1);
    const reset = () => setCount(0);

    return (
        <div className="container">
            <h1 className="heading">Student Counter</h1>
            <p className="paragraph">
                Use useState to track how many students are enrolled.
            </p>

            <div className="counter">{count}</div>

            <div className="button-group">
                <button className="btn increase" onClick={() => setCount(count + 1)}>
                    + Increase
                </button>
                <button className="btn decrease" onClick={() => setCount(count - 1)}>
                    - Decrease
                </button>
                <button className="btn reset" onClick={reset}>
                    ↺ Reset
                </button>
            </div>
        </div>
    );
};

export default StudentCounter;