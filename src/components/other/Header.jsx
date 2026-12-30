import React from 'react'

const Header = (props) => {

  const username = props.data ? props.data.firstName : 'Admin'

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    props.changeUser('')
  }

  return (
    <div className='flex items-center justify-between gap-4'>
        <div>
            <p className='text-xs sm:text-sm font-medium text-emerald-400 tracking-wide uppercase'>
                {props.data ? 'Employee Panel' : 'Admin Panel'}
            </p>
            <h1 className='text-xl sm:text-2xl font-medium text-gray-300 mt-0.5'>
                Hello, <span className='text-2xl sm:text-3xl font-bold text-white'>{username} 👋</span>
            </h1>
        </div>
        <button 
          onClick={logOutUser} 
          className='rounded-xl border border-red-500/30 bg-red-500/15 px-4 sm:px-5 py-2.5 text-sm font-semibold text-red-400 transition-all duration-200 hover:bg-red-600 hover:text-white active:scale-[0.98] whitespace-nowrap'
        >
          Log Out
        </button>
    </div>
  )
}

export default Header