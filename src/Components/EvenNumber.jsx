function EvenNumberList({ numbers }) {
  const evenNumbers = numbers.filter((num) => num % 2 === 0);

  return (
    <div>
      <h3>Even Numbers:</h3>
      <ul>
        {evenNumbers.map((num, index) => (
          <li
            key={index}
            style={{
              color: "blue",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EvenNumberList;
