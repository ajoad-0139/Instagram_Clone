import React from 'react'
import { Link } from 'react-router-dom'
import SingleHomeSuggestedComponent from './SingleHomeSuggestedComponent'
import { user ,allUsers} from '../../Store/UserSlice'
import { useSelector } from 'react-redux'




const HomeSuggested = () => {

  const currentUser = useSelector(user);
  const currentAllUsers = useSelector(allUsers);

  return (
    <>
      <SingleHomeSuggestedComponent flag={true}  user={currentUser}/>
      <section className='w-full h-[350px]  mt-3 flex flex-col justify-start items-start gap-3'>
        <div className="w-full flex justify-between">
            <p className='font-bold text-neutral-400'>Suggested for you</p>
            <Link className='text-white hover:text-neutral-500'>See all</Link>
        </div>
        {
          currentAllUsers?currentAllUsers.map((item)=><SingleHomeSuggestedComponent key={item[1]._id} user={item[1]}/>):null
        }
      </section>
    </>
    
  )
}

export default HomeSuggested
