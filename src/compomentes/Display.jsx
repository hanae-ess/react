import { useState } from "react";

function Display() {
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="container">
      <h1>User Input Display</h1>
      <input
        type="text"
        placeholder="Type something..."
        value={inputValue}
        onChange={handleChange}
      />
      <p>Current input: {inputValue}</p>
    </div>
  );
}

export default Display;