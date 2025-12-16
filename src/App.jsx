import FruitList from "./Components/Fruits";
import NumberList from "./Components/NumberText";
import NameList from "./Components/Namelist";
import UserList from "./Components/UserList";
import Greeting from "./Components/Greeting";
import TaskList from "./Components/TaskList";
import GreetingTime from "./Components/GreetingTime";
import ToggleList from "./Components/ToogleList";
import StudentList from "./Components/StudentList";
import TaskManager from "./Components/TaskManager";
import EvenNumberList from "./Components/EvenNumber";

function App() {
  const fruits = ["Apple", "Banana", "Cherry", "Mango"];
  const numbersArray = [1, 2, 3, 4, 5];
  const tasksArray = [
    { id: 1, title: "Learn React", completed: false },
    { id: 2, title: "Build a Project", completed: true },
    { id: 3, title: "Read a Book", completed: false },
    { id: 4, title: "Exercise", completed: false },
  ];
  const numbersArrays = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  
  return (
    <>
    <div style={{ padding: "20px" }}>
      <h3>Fruit List:</h3>
      <FruitList fruits={fruits} />
    </div>
    <div style={{ padding: "10px" }}>
      <h3>Numbers:</h3>
      <NumberList numbers={numbersArray} />
      <NameList names={[
        { id: 1, fullName: "John Doe" },
        { id: 2, fullName: "Jane Smith" },
        { id: 3, fullName: "Alice Johnson" },
      ]} />
      <UserList users={[
        { id: 1, name: "John", age: 28 },
        { id: 2, name: "Jane", age: 32 },
        { id: 3, name: "Alice", age: 24 },
      ]} />
      <Greeting isLoggedIn={true} />
      <TaskList tasks={[
        { id: 1, title: "Complete React project", completed: true },
        { id: 2, title: "Read a book", completed: false },
        { id: 3, title: "Go for a walk", completed: false },
      ]} />
      <GreetingTime time={9} /> 
      <GreetingTime time={14} />  
      <GreetingTime time={20} /> 
      <ToggleList items={["Item 1", "Item 2", "Item 3", "Item 4"]} />
    </div>
    <div>
      <StudentList students={[
        { id: 1, name: "John", marks: 75 },
        { id: 2, name: "Jane", marks: 45 },
        { id: 3, name: "Alice", marks: 82 },
        { id: 4, name: "Bob", marks: 38 },
      ]} />
    </div>
    <div>
      <TaskManager tasks={tasksArray} />
    </div>
    <div>
      <EvenNumberList numbers={numbersArrays} />
    </div>
    </>
  );
}

export default App;

