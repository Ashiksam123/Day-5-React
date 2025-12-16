function GreetingTime({ time }) {
  if (time < 12) {
    return <h2>Good Morning</h2>;
  } else if (time < 18) {
    return <h2>Good Afternoon</h2>;
  } else {
    return <h2>Good Evening</h2>;
  }
}

export default GreetingTime;
