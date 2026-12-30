import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()

        const newTask = {
            taskTitle,
            taskDescription,
            taskDate,
            category,
            active: false,
            newTask: true,
            failed: false,
            completed: false
        }

        const data = userData.map((elem) => {
            if (asignTo === elem.firstName) {
                return {
                    ...elem,
                    tasks: [...elem.tasks, newTask],
                    taskCounts: {
                        ...elem.taskCounts,
                        newTask: elem.taskCounts.newTask + 1
                    }
                }
            }
            return elem
        })

        setUserData(data)

        setTaskTitle('')
        setCategory('')
        setAsignTo('')
        setTaskDate('')
        setTaskDescription('')
    }

    return (
        <div className='rounded-2xl border border-zinc-800/80 bg-[#141414]/80 p-5 sm:p-7 shadow-xl backdrop-blur-md'>
            <div className='mb-6'>
                <h2 className='text-lg sm:text-xl font-semibold text-white'>Create New Task</h2>
                <p className='text-xs sm:text-sm text-gray-400 mt-0.5'>Assign a task to any employee</p>
            </div>

            <form
                onSubmit={(e) => {
                    submitHandler(e)
                }}
                className='flex flex-col md:flex-row w-full items-start justify-between gap-6'
            >
                <div className='w-full md:w-1/2 flex flex-col gap-4'>
                    <div>
                        <label className='block text-xs font-medium text-gray-300 mb-1.5 pl-1'>
                            Task Title
                        </label>
                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                setTaskTitle(e.target.value)
                            }}
                            className='w-full rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-2.5 text-sm text-white outline-none transition-all duration-200 placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                            type="text"
                            placeholder='Make a UI design'
                        />
                    </div>
                    <div>
                        <label className='block text-xs font-medium text-gray-300 mb-1.5 pl-1'>
                            Date
                        </label>
                        <input
                            value={taskDate}
                            onChange={(e) => {
                                setTaskDate(e.target.value)
                            }}
                            className='w-full rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-2.5 text-sm text-white outline-none transition-all duration-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 [color-scheme:dark]'
                            type="date"
                        />
                    </div>
                    <div>
                        <label className='block text-xs font-medium text-gray-300 mb-1.5 pl-1'>
                            Assign to
                        </label>
                        <input
                            value={asignTo}
                            onChange={(e) => {
                                setAsignTo(e.target.value)
                            }}
                            className='w-full rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-2.5 text-sm text-white outline-none transition-all duration-200 placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                            type="text"
                            placeholder='employee name (e.g. Arjun)'
                        />
                    </div>
                    <div>
                        <label className='block text-xs font-medium text-gray-300 mb-1.5 pl-1'>
                            Category
                        </label>
                        <input
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }}
                            className='w-full rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-2.5 text-sm text-white outline-none transition-all duration-200 placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                            type="text"
                            placeholder='design, dev, etc'
                        />
                    </div>
                </div>

                <div className='w-full md:w-[46%] flex flex-col'>
                    <label className='block text-xs font-medium text-gray-300 mb-1.5 pl-1'>
                        Description
                    </label>
                    <textarea
                        value={taskDescription}
                        onChange={(e) => {
                            setTaskDescription(e.target.value)
                        }}
                        placeholder='Write task details here...'
                        className='w-full h-44 md:h-[212px] resize-none rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                    ></textarea>
                    <button className='mt-5 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 transition-all duration-200 hover:from-emerald-500 hover:to-teal-400 active:scale-[0.98]'>
                        Create Task
                    </button>
                </div>

            </form>
        </div>
    )
}

export default CreateTask