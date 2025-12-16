function StudentList({ students }) {
  return (
    <div>
      <h3>Student List</h3>
      <ul>
        {students.map((student) => (
          <li
            key={student.id}
            style={{
              color: student.marks > 50 ? "green" : "black",
              fontWeight: student.marks > 50 ? "bold" : "normal",
            }}
          >
            {student.name} — Marks: {student.marks}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
