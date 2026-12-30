import React from 'react'

const AcceptTask = ({ data, onStatusChange }) => {
  return (
    <div className='flex-shrink-0 w-[280px] sm:w-[300px] min-h-[260px] p-5 rounded-2xl border border-yellow-500/30 bg-[#141414]/80 backdrop-blur-md flex flex-col justify-between transition-all duration-200 hover:border-yellow-500/60'>
        <div>
            <div className='flex justify-between items-center gap-2'>
                <span className='bg-yellow-500/15 border border-yellow-500/30 text-yellow-400 text-xs font-medium px-3 py-1 rounded-full'>
                    {data.category}
                </span>
                <h4 className='text-xs text-gray-400'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-xl font-semibold text-white'>{data.taskTitle}</h2>
            <p className='text-sm mt-2 text-gray-400 leading-relaxed'>
                {data.taskDescription}
            </p>
        </div>
        <div className='flex justify-between gap-2.5 mt-6'>
            <button
                onClick={() => onStatusChange(data.taskTitle, 'completed')}
                className='flex-1 rounded-xl border border-emerald-500/30 bg-emerald-500/15 hover:bg-emerald-600 text-emerald-400 hover:text-white font-medium py-2 px-3 text-xs transition-all duration-200 active:scale-[0.98]'
            >
                Mark as Completed
            </button>
            <button
                onClick={() => onStatusChange(data.taskTitle, 'failed')}
                className='flex-1 rounded-xl border border-red-500/30 bg-red-500/15 hover:bg-red-600 text-red-400 hover:text-white font-medium py-2 px-3 text-xs transition-all duration-200 active:scale-[0.98]'
            >
                Mark as Failed
            </button>
        </div>
    </div>
  )
}

export default AcceptTask