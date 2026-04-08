import React, { useEffect, useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { loginUser } from '../Store/UserSlice'
import { useDispatch } from 'react-redux'
import { status } from '../Store/UserSlice'
import { useSelector } from 'react-redux'
const Login = () => {
  const [email,setEmail] = useState('')
  const [password, setPassword]=useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const currentStatus = useSelector(status)
  const handleSubmit = (e)=>{
    e.preventDefault();
    console.log('handle')
    const user ={
      email,
      password
    }
    dispatch(loginUser(user));
  }
  useEffect(()=>{
    if(currentStatus==='success')
      navigate('/');
  })
  return (
    <div className='h-screen w-screen flex flex-col gap-3 justify-start items-center bg-black pt-6'>
      <div className="w-[330px] h-[450px] border-solid border-[1px] border-neutral-400 flex flex-col justify-start items-center">
        <div className="w-[80%] h-[120px] border-solid  flex flex-col justify-center items-center">
            <p style={{fontFamily:'Cookie'}} className='text-white text-6xl'>Instagram</p>
        </div>
        <form className="w-[80%] h-[180px] gap-2  mt-8 flex flex-col border-solid border-b-[1px] border-neutral-400">
            <div className="">
                <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Mobile number or Email address' className='pl-2 text-[12px] w-full h-10 rounded-sm'/>
            </div>
            <div className="">
                <input type="text" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='Password' className='pl-2 text-[12px] w-full h-10 rounded-sm'/>
            </div>
            <button type='submit' onClick={handleSubmit} className='mt-3 w-full h-[30px] bg-blue-400 text-white cursor-pointer rounded-md font-semibold text-sm '>Sign In</button>
      </form>
      </div>
      <div className="flex justify-center items-center gap-2 w-[330px] h-14 border-solid border-[1px] border-neutral-400">
        <p className='text-white text-sm'>Don't have an account?</p>
        <Link to={'/'} className='text-blue-400 text-[12px] font-semibold'>Sign up</Link>
      </div>
    </div> 
  )
}

export default Login
