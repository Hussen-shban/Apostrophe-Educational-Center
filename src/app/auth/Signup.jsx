"use client"
import React, { useState } from 'react'
import AuthSidePanel from '../components/AuthSidePanel'

const Signup = ({ switchToLogin, blur }) => {


  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setErorr] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {

    e.preventDefault()
    setErorr("")
    setLoading(true)
    if (!email && !password && !confirmPassword) {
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

    else if (!confirmPassword) {
      setErorr("Password confirmation is required")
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
    if (password != confirmPassword) {
      setErorr("Passwords do not match!")
      setLoading(false)
      return
    }
    setErorr("")
    setEmail("")
    setPassword("")
    setConfirmPassword("")

    window.location.href = "https://apostrophe.com.tr/%D9%85%D8%B1%D9%83%D8%B2-%D9%84%D8%BA%D8%A7%D8%AA/";

    setLoading(false)

  }

  const handleSwitch = () => {

    switchToLogin()

    blur()


  }


  return (
    <div className='flex items-center justify-center  sm:rounded-2xl overflow-hidden  bg-[#F7FAF9] relative 
    max-sm:flex-col max-sm:h-screen max-sm:w-screen 
    
    '>


      <AuthSidePanel title={"Welcome Back"} paragraph={"So stay connected with us, please sign in with your personal info"} btn={"LOG IN"} onBtnClick={handleSwitch} />


      <div className='w-[500px]  h-[400px] gradient
      max-sm:h-full
      '>
        <form
          onSubmit={handleSubmit}
          className='w-full h-full sm:rounded-tr-[120px] bg-[#F7FAF9] 
                     flex items-center justify-center   flex-col gap-3
                        max-sm:rounded-bl-[250px]
                     '
        >

          <div className='text-center'>
            <h1 className='text-[#4A8F71] text-5xl  font-semibold'>welcome</h1>
            <p className='text-[#6D6E6D] text-[18px] font-medium'>
              Create your account to get started
            </p>
          </div>

          <div className='flex flex-col w-3/4
           max-sm:items-center
          '>

            <input
              placeholder='Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='bg-[#D8F3E2] rounded-full   
               border-[#a8d5c25b] border-[1px]  placeholder-[#6BA88F] w-full px-4 py-2 outline-0 mb-4
               max-sm:w-[80%] text-green-800
              '
              type="text"
            />

            <input
              placeholder='Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='bg-[#D8F3E2] rounded-full w-full  placeholder-[#6BA88F] px-4 py-2 outline-0  mb-4
               max-sm:w-[80%] border-[#a8d5c25b] border-[1px]  text-green-800
              '
              type="password"
            />
            <input
              placeholder='Confirm Password'
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className='bg-[#D8F3E2] rounded-full w-full border-[#a8d5c25b]  placeholder-[#6BA88F] border-[1px] px-4 py-2 outline-0 mb-2 
              max-sm:w-[80%]  text-green-800
              '
              type="password"
            />

            <p className='text-red-500 text-center h-5'>{error}</p>



          </div>

          <div className='flex items-center justify-center flex-col'>
            <button
              disabled={loading}
              className='gradient w-[120px]    h-[40px] rounded-full font-bold cursor-pointer flex items-center justify-center'
              type="submit"
            >

              {
                loading ? <img className='w-9' src="/svgs/loading.svg" alt="loading" /> : " SIGN UP"
              }

            </button>

            <p
              onClick={handleSwitch}
              className='text-[#6D6E6D] mt-2 cursor-pointer'>
              Already have an account? <span className='text-[#4A8F71] font-bold'>Sign in</span>
            </p>
          </div>

        </form>

      </div>


    </div>
  )
}

export default Signup