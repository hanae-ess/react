import { useState } from "react";

function Toggle() {
  const [isVisible, setIsVisible] = useState(false);

  const toggle = () => {
    setIsVisible(!isVisible);
  };

  console.log(!isVisible)

  return (
    <div className="container">
      <button onClick={toggle}>
        {isVisible ? "Hide" : "Show"}
      </button>

      {isVisible && <p>This text is now visible.</p>}
    </div>
  );
}

export default Toggle;