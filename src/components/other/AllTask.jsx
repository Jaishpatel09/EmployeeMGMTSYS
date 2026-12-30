import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

   const [userData, setUserData] = useContext(AuthContext)

   const [firstName, setFirstName] = useState('')
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')

   // Naya Employee Add karne ka function
   const addEmployeeHandler = (e) => {
        e.preventDefault()

        if (!firstName.trim() || !email.trim() || !password.trim()) return

        const newEmployee = {
            id: Date.now(),
            firstName: firstName.trim(),
            email: email.trim(),
            password: password.trim(),
            taskCounts: {
                active: 0,
                newTask: 0,
                completed: 0,
                failed: 0
            },
            tasks: []
        }

        const updatedData = [...userData, newEmployee]
        setUserData(updatedData)
        localStorage.setItem('employees', JSON.stringify(updatedData))

        setFirstName('')
        setEmail('')
        setPassword('')
   }

   // Employee Delete karne ka function
   const deleteEmployeeHandler = (empEmail) => {
        const updatedData = userData.filter((emp) => emp.email !== empEmail)
        setUserData(updatedData)
        localStorage.setItem('employees', JSON.stringify(updatedData))
   }

   return (
    <div className='rounded-xl border border-zinc-800 bg-[#141414] p-5 flex flex-col gap-6'>
        
        {/* Add Employee Form */}
        <div>
            <h2 className='text-lg font-semibold text-white mb-3'>Add New Employee</h2>
            <form
                onSubmit={addEmployeeHandler}
                className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'
            >
                <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    type='text'
                    placeholder='Full Name'
                    required
                    className='rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none placeholder:text-gray-500 focus:border-emerald-500'
                />
                <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type='email'
                    placeholder='Email (e.g. rahul@emp.com)'
                    required
                    className='rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none placeholder:text-gray-500 focus:border-emerald-500'
                />
                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type='password'
                    placeholder='Password'
                    required
                    className='rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none placeholder:text-gray-500 focus:border-emerald-500'
                />
                <button
                    type='submit'
                    className='rounded-lg bg-emerald-600 hover:bg-emerald-500 py-2 px-4 text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]'
                >
                    + Add Employee
                </button>
            </form>
        </div>

        {/* All Employees Table */}
        <div>
            <h2 className='text-lg font-semibold text-white mb-3'>All Employees Tasks</h2>

            <div className='overflow-x-auto'>
                <div className='min-w-[650px]'>
                    {/* Table Header */}
                    <div className='mb-2 flex justify-between rounded-lg bg-zinc-800 py-2.5 px-4 text-sm font-medium text-gray-200'>
                        <h2 className='w-1/6'>Employee Name</h2>
                        <h3 className='w-1/6 text-center'>New Task</h3>
                        <h5 className='w-1/6 text-center'>Active Task</h5>
                        <h5 className='w-1/6 text-center'>Completed</h5>
                        <h5 className='w-1/6 text-center'>Failed</h5>
                        <h5 className='w-1/6 text-center'>Action</h5>
                    </div>

                    {/* Employee Rows */}
                    <div className='flex flex-col gap-2'>
                        {userData.map(function(elem, idx){
                            return (
                                <div 
                                    key={idx} 
                                    className='flex items-center justify-between rounded-lg border border-zinc-800 py-2.5 px-4 hover:bg-zinc-900'
                                >
                                    <h2 className='w-1/6 text-sm font-medium text-white'>{elem.firstName}</h2>
                                    <h3 className='w-1/6 text-center text-sm font-medium text-blue-400'>{elem.taskCounts.newTask}</h3>
                                    <h5 className='w-1/6 text-center text-sm font-medium text-yellow-400'>{elem.taskCounts.active}</h5>
                                    <h5 className='w-1/6 text-center text-sm font-medium text-emerald-400'>{elem.taskCounts.completed}</h5>
                                    <h5 className='w-1/6 text-center text-sm font-medium text-red-400'>{elem.taskCounts.failed}</h5>
                                    <div className='w-1/6 text-center'>
                                        <button
                                            onClick={() => deleteEmployeeHandler(elem.email)}
                                            className='rounded-md border border-red-500/30 bg-red-500/15 px-3 py-1 text-xs font-medium text-red-400 hover:bg-red-600 hover:text-white transition-all duration-150'
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AllTask