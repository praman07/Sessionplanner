import SessionForm from "./components/SessionForm";
import SessionList from "./components/SessionList";

function App() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-center">Study Planner</h1>
      <SessionForm />
      <SessionList />
    </div>
  );
}

export default App;