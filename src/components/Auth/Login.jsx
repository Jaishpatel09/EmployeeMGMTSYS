import React, { useState } from 'react'

const Login = ({ handleLogin }) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)
        setEmail("")
        setPassword("")
    }

    return (
        <div className='relative flex min-h-screen w-full items-center justify-center bg-[#0a0a0a] px-4 overflow-hidden'>
            
            <div className='pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-600/20 blur-3xl'></div>
            <div className='pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl'></div>

            {/* Login Card */}
            <div className='relative z-10 w-full max-w-md rounded-2xl border border-emerald-500/30 bg-[#141414]/90 p-7 sm:p-10 shadow-2xl shadow-emerald-950/40 backdrop-blur-md'>
                
                {/* Heading Section */}
                <div className='mb-8 text-center'>
                    <div className='mx-auto mb-3 inline-flex items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-4 py-1.5'>
                        <span className='text-xs sm:text-sm font-semibold tracking-wide text-emerald-400'>
                            Employee Management Pvt.Ltd
                        </span>
                    </div>
                    <h1 className='text-2xl sm:text-3xl font-bold tracking-tight text-white'>
                        Welcome
                    </h1>
                    <p className='mt-1.5 text-sm text-gray-400'>
                        Sign in to Your Account
                    </p>
                </div>

                <form
                    onSubmit={(e) => {
                        submitHandler(e)
                    }}
                    className='flex flex-col gap-4 w-full'
                >
                    <div className='flex flex-col gap-1.5'>
                        <label className='text-xs font-medium text-gray-300 pl-2'>
                            Email Address
                        </label>
                        <input
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value)
                            }}
                            required
                            autoComplete="email"
                            className='w-full rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-3 text-sm sm:text-base font-medium text-white outline-none transition-all duration-200 placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                            type="email"
                            placeholder='Enter your email'
                        />
                    </div>

                    <div className='flex flex-col gap-1.5'>
                        <label className='text-xs font-medium text-gray-300 pl-2'>
                            Password
                        </label>
                        <input
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                            }}
                            required
                            autoComplete="current-password"
                            className='w-full rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-3 text-sm sm:text-base font-medium text-white outline-none transition-all duration-200 placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                            type="password"
                            placeholder='Enter password'
                        />
                    </div>

                    <button
                        className='mt-4 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-900/30 transition-all duration-200 hover:from-emerald-500 hover:to-teal-400 active:scale-[0.98]'
                    >
                        Log in
                    </button>
                </form>

                {/* Subtle Footer */}
                <p className='mt-6 text-center text-xs text-gray-500'>
                    Employee Management System
                </p>
            </div>
        </div>
    )
}

export default Login