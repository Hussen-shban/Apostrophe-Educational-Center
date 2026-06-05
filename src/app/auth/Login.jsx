"use client"
import React, { useState } from 'react'
import AuthSidePanel from '../components/AuthSidePanel'

const Login = ({ switchToSignup, blur }) => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setErorr] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setErorr("")
    setLoading(true)

    if (!email && !password) {
      setErorr("Please fill out all fields")
      setLoading(false)
      return
    }
    if (!email) {
      setErorr("Email is required")
      setLoading(false)
      return
    }

    else if (!password) {
      setErorr("Password is required")
      setLoading(false)
      return
    }



    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;


    if (!emailRegex.test(email)) {
      setErorr("Please enter a valid email address");
      setLoading(false)
      return
    }

    if (password.length < 8) {
      setErorr("Password must be at least 8 characters long")
      setLoading(false)
      return

    }
    setErorr("")
    setEmail("")
    setPassword("")


    window.location.href = "https://apostrophe.com.tr/%D9%85%D8%B1%D9%83%D8%B2-%D9%84%D8%BA%D8%A7%D8%AA/";

    setLoading(false)

  }
  const handleSwitch = () => {
    switchToSignup()
    blur(true)


  }

  return (
    <div className='flex items-center justify-center sm:rounded-2xl overflow-hidden  bg-[#F7FAF9] relative 
       max-sm:flex-col max-sm:h-screen max-sm:w-screen     '>

      <AuthSidePanel title={"Welcome!"} paragraph={"Join us and create your personal account"} btn={"SIGN UP"} onBtnClick={handleSwitch} />



      <div className='w-[500px] h-[400px] gradient
      max-sm:h-full max-sm:w-screen
      '>
        <form
          onSubmit={handleSubmit}
          className='w-full h-full  sm:rounded-tr-[120px] bg-[#F7FAF9] 
                     flex items-center  justify-center flex-col   gap-7
                      
                      max-sm:rounded-bl-[150px]
                     '
        >


          <div className='text-center'>
            <h1 className='text-[#4A8F71] text-5xl  font-semibold mb-2
            max-sm:text-4xl
            '>Welcome Back</h1>
            <p className='text-[#6D6E6D] text-[18px] font-medium'>
              Login to your account to continue
            </p>
          </div>


          <div className='flex flex-col w-3/4
          max-sm:items-center
          '>

            <input
              placeholder='Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='bg-[#D8F3E2] rounded-full  w-full border-[#a8d5c25b] border-[1px]  placeholder-[#6BA88F] px-4 py-2 outline-0 mb-4
              max-sm:w-[80%]  text-green-800
              '
              type="text"
            />

            <input
              placeholder='Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='bg-[#D8F3E2] rounded-full w-full border-[#a8d5c25b]   border-[1px] placeholder-[#6BA88F] px-4 py-2 outline-0 mb-2
              max-sm:w-[80%]  text-green-800
              '
              type="password"
            />

            <p className='text-red-500  text-center h-5'>{error}</p>


            <p className='text-[#6D6E6D] text-sm text-center mt-2 cursor-pointer
            max-sm:w-[80%]
            '>
              Forgot your password?
            </p>

          </div>


          <div className='flex items-center justify-center  flex-col'>
            <button
              disabled={loading}
              className='gradient w-[120px] h-[40px] rounded-full font-bold cursor-pointer flex items-center justify-center'
              type="submit"
            >

              {
                loading ? <img className='w-9' src="/svgs/loading.svg" alt="loading" /> : "LOG IN"
              }

            </button>

            <p
              onClick={handleSwitch}
              className='text-[#6D6E6D] mt-2 cursor-pointer'>
              Dont have an account? <span className='text-[#4A8F71] font-bold'>Sign up</span>
            </p>
          </div>

        </form>

      </div>



    </div>
  )
}

export default Login