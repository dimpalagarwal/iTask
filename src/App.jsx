import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [Todo, setTodo] = useState("")
  const [TodosByDate, setTodosByDate] = useState({});
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [finished, setfinished] = useState(true)
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem("selectedDate", selectedDate.toISOString());
  }, [selectedDate, isHydrated]);

  useEffect(() => {
    const storedTodos = localStorage.getItem("TodosByDate");
    if (storedTodos) {
      setTodosByDate(JSON.parse(storedTodos));
    }

    const storedDate = localStorage.getItem("selectedDate");
    if (storedDate) {
      setSelectedDate(new Date(storedDate));
    }

    setIsHydrated(true);
  }, []);


  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem("TodosByDate", JSON.stringify(TodosByDate));
  }, [TodosByDate, isHydrated]);

  const getDateKey = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };
  const dateKey = getDateKey(selectedDate);
  const Todos = TodosByDate[dateKey] || [];

  const toggleFinished = () => {
    setfinished(!finished)
  }

  const handleEdit = (e, id) => {
    const dateKey = getDateKey(selectedDate);

    const todoToEdit = Todos.find(t => t.id === id);
    if (!todoToEdit) return;

    setTodo(todoToEdit.Todo);

    setTodosByDate({
      ...TodosByDate,
      [dateKey]: Todos.filter(item => item.id !== id),
    });
  };


  const handleDelete = (id) => {
    alert("Are you sure you want to delete this task...")
    const dateKey = getDateKey(selectedDate);

    setTodosByDate({
      ...TodosByDate,
      [dateKey]: TodosByDate[dateKey].filter(item => item.id !== id),
    });
  };

  const handleAdd = () => {
    const dateKey = getDateKey(selectedDate);

    const newTodo = {
      id: uuidv4(),
      Todo,
      isCompleted: false,
    };

    setTodosByDate({
      ...TodosByDate,
      [dateKey]: [...(TodosByDate[dateKey] || []), newTodo],
    });

    setTodo("");
  };

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckBox = (e) => {
    const id = e.target.name;
    const dateKey = getDateKey(selectedDate);

    const updatedTodos = Todos.map(item =>
      item.id === id
        ? { ...item, isCompleted: !item.isCompleted }
        : item
    );

    setTodosByDate({
      ...TodosByDate,
      [dateKey]: updatedTodos,
    });
  };

  return (
    <>
      <Navbar selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
      <main className="flex justify-center">
        <div className="bg-red-100 w-full max-w-[650px] my-6 md:my-10 mx-7 p-4 md:p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold mb-6">
            iTask – Manage your To-Dos at one place
          </h2>
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2 text-gray-700">
              Add Your ToDo
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <input onChange={handleChange} value={Todo} type="text" placeholder="Write something..." className="flex-1 bg-white px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400" />
              <button onClick={handleAdd} disabled={Todo.length <= 3} className=" bg-red-400 hover:bg-red-500 disabled:bg-red-200 disabled:cursor-not-allowed px-4 py-2 text-white rounded-md text-sm font-semibold transition cursor-pointer">
                Add
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4 text-sm text-gray-700">
            <input type="checkbox" checked={finished} onChange={toggleFinished} />
            <span>Show Finished</span>
          </div>
          <h3 className="text-md font-semibold mb-3">Your ToDos</h3>
          <div className="space-y-3">
            {Todos.length === 0 && (
              <div className="text-sm text-gray-500">
                No ToDos to display
              </div>
            )}

            {Todos.map(item => (
              (finished || !item.isCompleted) && (
                <div
                  key={item.id}
                  className="flex justify-between items-start bg-white p-3 rounded-md shadow-sm"
                >
                  <div className="flex gap-3">
                    <input type="checkbox" checked={item.isCompleted} onChange={handleCheckBox} name={item.id} className="mt-1" />
                    <span className={item.isCompleted ? "line-through text-gray-400" : ""}>
                      {item.Todo}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-red-400 hover:bg-red-500 px-3 py-1 text-white text-sm rounded font-semibold cursor-pointer'>Edit</button>
                    <button onClick={() => { handleDelete(item.id) }} className='bg-red-400 hover:bg-red-500 px-3 py-1 text-white text-sm rounded font-semibold cursor-pointer'>Delete</button>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </main>

    </>
  )
}

export default App
