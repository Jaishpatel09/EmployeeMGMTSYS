import React from 'react'

const NewTask = ({ data, onStatusChange }) => {
    return (
        <div className='flex-shrink-0 w-[280px] sm:w-[300px] min-h-[260px] p-5 rounded-2xl border border-blue-500/30 bg-[#141414]/80 backdrop-blur-md flex flex-col justify-between transition-all duration-200 hover:border-blue-500/60'>
            <div>
                <div className='flex justify-between items-center gap-2'>
                    <span className='bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-medium px-3 py-1 rounded-full'>
                        {data.category}
                    </span>
                    <h4 className='text-xs text-gray-400'>{data.taskDate}</h4>
                </div>
                <h2 className='mt-5 text-xl font-semibold text-white'>{data.taskTitle}</h2>
                <p className='text-sm mt-2 text-gray-400 leading-relaxed'>
                    {data.taskDescription}
                </p>
            </div>
            <div className='mt-6'>
                <button
                    onClick={() => onStatusChange(data.taskTitle, 'active')}
                    className='w-full rounded-xl border border-blue-500/30 bg-blue-500/15 hover:bg-blue-600 text-blue-400 hover:text-white font-medium py-2 px-3 text-xs transition-all duration-200 active:scale-[0.98]'
                >
                    Accept Task
                </button>
            </div>
        </div>
    )
}

export default NewTask