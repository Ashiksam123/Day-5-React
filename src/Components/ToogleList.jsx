import { useState } from "react";

function ToggleList({ items }) {
  const [showList, setShowList] = useState(true);

  const toggleList = () => {
    setShowList(!showList);
  };

  return (
    <div>
      <button onClick={toggleList} style={{ marginBottom: "10px", padding: "8px 16px" }}>
        {showList ? "Hide List" : "Show List"}
      </button>
      {showList && (
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ToggleList;
