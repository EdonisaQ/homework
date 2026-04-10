import React, { useState } from "react";
import "../homework/Homework.css";

function FormSubmit() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    console.log(event);
    event.preventDefault();

    if (name.trim() === "") {
      setError("name is required");
      return;
    }
    if (surname.trim() === "") {
      setError("surname is required");
      return;
    }
    if (name.length < 2) {
      setError("name is too short");
      return;
    }
    if (password.trim() === "") {
      setError("password is required");
      return;
    }
    if (password.length < 4) {
      setError("is too short");
      return;
    }
    if (password.includes("2")) {
      setError("password has number");
      return;
    }
    if (password[0] !== password[0].toUpperCase()) {
      setError("first letter needs to be uppercase");
      return;
    }

    setError("");
    console.log(name);
    console.log(surname);
    console.log(password);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          type="text"
          value={surname}
          onChange={(event) => setSurname(event.target.value)}
        />
        <input
          type="text"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button type="submit">submit</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default FormSubmit;
