import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'

const SingleStoryComponent = ({translate,item, index}) => {
  const {id}=useParams();
  useEffect(()=>{
    console.log(id);
  })
  return (
    <>
      <div  style={id===item._id?{transform:`translateX(${translate}px)`, width:'430px', height:'85%'}:{transform:`translateX(${translate}px)`}} className="relative flex justify-end flex-col items-center rounded-lg transition-all duration-500 ease-in-out shrink-0 w-[200px] h-[300px] bg-black ">
        
        <img className='rounded-lg w-full h-full' src={item.url} alt="" />
        {
          item._id===id?null:
                <div className="absolute backdrop-blur-md rounded-lg flex flex-col justify-center items-center w-full h-full">
                  <div className=" w-[74px] h-[74px] rounded-full bg-gradient-to-r from-amber-500 to-pink-500 flex justify-center items-center">
                      <div className="w-[70px] h-[70px] rounded-full">
                        <img src={item.createdBy[0].image} className='w-full h-full rounded-full object-cover' alt="" />
                      </div>
                  </div>
                  <p className='text-sm font-semibold text-white'>{item.createdBy[0].name}</p>
                  <p className='text-sm font-semibold text-white'>6h ago</p>
                </div>
        }
      </div>
    </>
  )
}

export default SingleStoryComponent
