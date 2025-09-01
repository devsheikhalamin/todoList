
import { useState } from "react";
import AddTask from "./AddTask";
import TodoItem from "./TobolItem";
import type { TodoStateType } from "../../../store/todo/todoInterface";

function TodoList() {

    const [todos, setTodos] = useState<TodoStateType>([
        {
            id: 1,
            title: "my first task",
            Status: "Done"
        }
    ]);


    const handleAddTodo = (text: string) => {
        console.log(text);

    }
    const handleUpdateTodo = () => { }
    const handleDeleteTodo = () => { }
    const handleChangTodo = () => { }










    return (
        <div className="container max-w-2xl mx-auto p-2 my-5 ">
            <h1 className="py-5 text-3xl text-center font-bold">To do list</h1>


            <AddTask onAddTask={handleAddTodo} />

            <div className="rounded border border-gray-300 shadow-sm">



                <table className="min-w-full divide-y-2 divide-gray-200 table-fixed">
                    <thead className="ltr:text-left rtl:text-right">
                        <tr className="*:font-medium *:text-gray-900">
                            <th className="px-3 py-2">#</th>
                            <th className="px-3 py-2">Task</th>
                            <th className="px-3 py-2">Status</th>
                            <th className="px-3 py-2 ">Action</th>

                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">

                        {todos.map(todo => <TodoItem todo={todo} key={todo.id}
                            onUpdateTodo={handleUpdateTodo}
                            onDeleteTodo={handleDeleteTodo}
                            onChangeTodo={handleChangTodo}
                        />)}

                        {/* <tr className="*:text-gray-900 *:first:font-medium">
                            <td className="px-3 py-2">2</td>
                            <td className="px-3 py-2">
                                <span>Task name</span>
                            </td>

                            <td className="px-3 py-2 w-[70px]">
                                <span className="bg-green-600 px-2 py-1 rounded-sm text-white text-xs font-medium">Done</span>
                            </td>
                            <td className="px-3 py-2 w-[60px] ">
                                <div className=" flex gap-x-2">
                                    <button className="w-8 h-6 text-sm flex justify-center items-center bg-green-600 text-white rounded-sm cursor-pointer">
                                        <FaRegEdit />
                                    </button>
                                    <button className="w-8 h-6 text-sm flex justify-center items-center bg-blue-600 text-white rounded-sm cursor-pointer">
                                        <IoEyeOff />
                                    </button>
                                    <button className="w-8 h-6 text-sm flex justify-center items-center bg-red-600 text-white rounded-sm cursor-pointer">
                                        <RiDeleteBin6Line />
                                    </button>
                                </div>
                            </td>
                        </tr> */}

                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TodoList;