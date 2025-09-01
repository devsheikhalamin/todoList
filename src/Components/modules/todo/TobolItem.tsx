import { FaRegEdit } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { MdDone } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import type { ITodo } from "../../../store/todo/todoInterface";
import { useState } from "react";


type PropsType = {
    todo: ITodo,
    onUpdateTodo: () => void,
    onChangeTodo: () => void,
    onDeleteTodo: () => void,
}









export default function TodoItem({ todo, onUpdateTodo, onChangeTodo, onDeleteTodo }: PropsType) {


    const [isEditing, setIsEditing] = useState(false);

    return (
        <tr className="*:text-gray-900 *:first:font-medium">
            <td className="px-3 py-2 w-[80px]">1</td>
            <td className="px-3 py-2">


                {isEditing
                    ? <div className="flex">
                        <input type="text" className="border rounded-sm border-gray-300 w-full px-2" />
                        <button onClick={() => setIsEditing(false)} className="px-2 rounded-sm cursor-pointer h-auto bg-gray-300 ml-2">
                            <MdDone />
                        </button>
                    </div> : <span>{todo.Status}</span>}


            </td>

            <td className="px-3 py-2 w-[70px]">
                <span className="bg-green-600 px-2 py-1 rounded-sm text-white text-xs font-medium">Done</span>
            </td>
            <td className="px-3 py-2 w-[60px] ">
                <div className=" flex gap-x-2">
                    <button onClick={() => setIsEditing(true)} className="w-8 h-6 text-sm flex justify-center items-center bg-green-600 text-white rounded-sm cursor-pointer">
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
        </tr>
    )
}
