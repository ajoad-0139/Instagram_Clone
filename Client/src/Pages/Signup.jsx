import React, { useState } from 'react'
import { status } from '../Store/UserSlice'
import { registerUser } from '../Store/UserSlice'
import { useSelector , useDispatch} from 'react-redux'
import { Link } from 'react-router-dom'

const Signup = () => {
    console.log(useSelector(status))
    const [email, setEmail]=useState('')
    const[password, setPassword]=useState('')
    const[fullname, setFullname]=useState('')
    const[username, setUsername]=useState('')
    const dispatch = useDispatch()
    const handleSubmit = ()=>{
        const user ={
            name:username,
            password,
            email
        }
        dispatch(registerUser(user));
        setEmail('')
        setFullname('')
        setPassword('')
        setUsername('')
    }

  return (
    <div className='h-screen w-screen flex flex-col gap-3 justify-start items-center bg-black pt-6'>
      <div className="w-[330px] h-[650px] border-solid border-[1px] border-neutral-400 flex flex-col justify-start items-center">
        <div className="w-[80%] h-[220px] border-solid border-b-[1px] border-neutral-400 flex flex-col justify-center items-center">
            <p style={{fontFamily:'Cookie'}} className='text-white text-6xl mt-[-70px]'>Instagram</p>
            <p className='mt-4 font-semibold text-neutral-400'>Sign up to see photos and videos</p>
            <p className='font-semibold text-neutral-400'>from your friends.</p>
        </div>
        <form className="w-[80%] h-[200px] gap-2  mt-8 flex flex-col ">
            <div className="">
                <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Mobile number or Email address' className='pl-2 text-[12px] w-full h-10 rounded-sm'/>
            </div>
            <div className="">
                <input type="text" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='Password' className='pl-2 text-[12px] w-full h-10 rounded-sm'/>
            </div>
            <div className="">
                <input type="text" value={fullname} onChange={(e)=>setFullname(e.target.value)} placeholder='Full Name' className='pl-2 text-[12px] w-full h-10 rounded-sm'/>
            </div>
            <div className="">
                <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)} placeholder='Username' className='pl-2 text-[12px] w-full h-10 rounded-sm'/>
            </div>
        </form>
        <button type='submit' onClick={handleSubmit} className='w-[80%] h-[30px] bg-blue-400 text-white cursor-pointer rounded-md font-semibold text-sm '>Sign Up</button>
      </div>
      <div className="flex justify-center items-center gap-2 w-[330px] h-14 border-solid border-[1px] border-neutral-400">
        <p className='text-white text-sm'>Have an account?</p>
        <Link to={'/login'} className='text-blue-400 text-[12px] font-semibold'>Log in</Link>
      </div>
    </div> 
  )
}

export default Signup
