import React, { useState } from "react";
import "../homework/Homework.css";

function FormSubmit() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (name.length < 4) {
      setError("Name must be at least 4 characters long");
      return;
    }
    if (surname.length < 4) {
      setError("Surname must be at least 4 characters long");
      return;
    }
    if (department.length < 4) {
      setError("Department must be at least 4 characters long");
      return;
    }
    if (city.length < 4) {
      setError("City must be at least 4 characters long");
      return;
    }

  if (parseInt(age) < 18) {
  setError("Age must be 18 or older");
  return;
}


    if (name.length > 50) {
      setError("Name cannot be over 50 characters");
      return;
    }
    if (surname.length > 50) {
      setError("Surname cannot be over 50 characters");
      return;
    }

    setError("");
    console.log("Name:", name);
    console.log("Surname:", surname);
    console.log("Age:", age);
    console.log("Department:", department);
    console.log("City:", city);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" 
         placeholder="Name"
         value={name} 
         onChange={(event) => setName(event.target.value)}
        />
        <input
          type="text"
          placeholder="Surname"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default FormSubmit;
