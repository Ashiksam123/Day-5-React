function NameList({ names }) {
  return (
    <ul>
      {names.map((name) => (
        <li key={name.id}>{name.fullName}</li>
      ))}
    </ul>
  );
}

export default NameList;
