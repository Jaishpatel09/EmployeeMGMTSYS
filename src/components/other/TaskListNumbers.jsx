import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const TaskListNumbers = ({ data }) => {
  const [userData] = useContext(AuthContext)
  const currentEmp = userData.find((emp) => emp.email === data.email) || data

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 w-full'>
        
        <div className='rounded-2xl border border-blue-500/30 bg-blue-500/10 py-5 px-6 sm:py-6 sm:px-7 backdrop-blur-md transition-all duration-200 hover:border-blue-500/50'>
            <h2 className='text-3xl font-bold text-blue-400'>{currentEmp.taskCounts.newTask}</h2>
            <h3 className='text-base sm:text-lg mt-1 font-medium text-gray-200'>New Task</h3>
        </div>

        <div className='rounded-2xl border border-emerald-500/30 bg-emerald-500/10 py-5 px-6 sm:py-6 sm:px-7 backdrop-blur-md transition-all duration-200 hover:border-emerald-500/50'>
            <h2 className='text-3xl font-bold text-emerald-400'>{currentEmp.taskCounts.completed}</h2>
            <h3 className='text-base sm:text-lg mt-1 font-medium text-gray-200'>Completed Task</h3>
        </div>

        <div className='rounded-2xl border border-yellow-500/30 bg-yellow-500/10 py-5 px-6 sm:py-6 sm:px-7 backdrop-blur-md transition-all duration-200 hover:border-yellow-500/50'>
            <h2 className='text-3xl font-bold text-yellow-400'>{currentEmp.taskCounts.active}</h2>
            <h3 className='text-base sm:text-lg mt-1 font-medium text-gray-200'>Accepted Task</h3>
        </div>

        <div className='rounded-2xl border border-red-500/30 bg-red-500/10 py-5 px-6 sm:py-6 sm:px-7 backdrop-blur-md transition-all duration-200 hover:border-red-500/50'>
            <h2 className='text-3xl font-bold text-red-400'>{currentEmp.taskCounts.failed}</h2>
            <h3 className='text-base sm:text-lg mt-1 font-medium text-gray-200'>Failed Task</h3>
        </div>

    </div>
  )
}

export default TaskListNumbers