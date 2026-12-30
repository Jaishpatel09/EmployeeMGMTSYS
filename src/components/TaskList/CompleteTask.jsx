import React from 'react'

const CompleteTask = ({ data }) => {
  return (
    <div className='flex-shrink-0 w-[280px] sm:w-[300px] min-h-[260px] p-5 rounded-2xl border border-emerald-500/30 bg-[#141414]/80 backdrop-blur-md flex flex-col justify-between transition-all duration-200 hover:border-emerald-500/60'>
        <div>
            <div className='flex justify-between items-center gap-2'>
                <span className='bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-medium px-3 py-1 rounded-full'>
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
            <button className='w-full rounded-xl border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 font-semibold py-2 px-3 text-xs cursor-default'>
                Completed ✓
            </button>
        </div>
    </div>
  )
}

export default CompleteTask