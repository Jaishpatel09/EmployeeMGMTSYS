import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
    const [userData, setUserData] = useContext(AuthContext)

    const updateTaskStatus = (taskTitle, newStatus) => {
        const updatedEmployees = userData.map((emp) => {
            if (emp.email !== data.email) return emp

            const updatedTasks = emp.tasks.map((task) => {
                if (task.taskTitle !== taskTitle) return task
                return {
                    ...task,
                    active: newStatus === 'active',
                    newTask: false,
                    completed: newStatus === 'completed',
                    failed: newStatus === 'failed',
                }
            })

            const taskCounts = updatedTasks.reduce(
                (acc, task) => {
                    if (task.active) acc.active += 1
                    if (task.newTask) acc.newTask += 1
                    if (task.completed) acc.completed += 1
                    if (task.failed) acc.failed += 1
                    return acc
                },
                { active: 0, newTask: 0, completed: 0, failed: 0 }
            )

            return { ...emp, tasks: updatedTasks, taskCounts }
        })

        setUserData(updatedEmployees)
        localStorage.setItem('employees', JSON.stringify(updatedEmployees))

        const updatedCurrentUser = updatedEmployees.find((emp) => emp.email === data.email)
        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))
        if (loggedInUser && loggedInUser.role === 'employee') {
            localStorage.setItem(
                'loggedInUser',
                JSON.stringify({ ...loggedInUser, data: updatedCurrentUser })
            )
        }
    }

    const currentEmp = userData.find((emp) => emp.email === data.email) || data

    return (
        <div
            id='tasklist'
            className='flex items-stretch justify-start gap-5 flex-nowrap w-full py-3 overflow-x-auto'
        >
            {currentEmp.tasks.map((elem, idx) => {
                if (elem.active) {
                    return <AcceptTask key={idx} data={elem} onStatusChange={updateTaskStatus} />
                }
                if (elem.newTask) {
                    return <NewTask key={idx} data={elem} onStatusChange={updateTaskStatus} />
                }
                if (elem.completed) {
                    return <CompleteTask key={idx} data={elem} />
                }
                if (elem.failed) {
                    return <FailedTask key={idx} data={elem} />
                }
                return null
            })}
        </div>
    )
}

export default TaskList