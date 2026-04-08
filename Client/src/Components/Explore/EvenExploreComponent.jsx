import React from 'react'
import { useSelector } from 'react-redux'
import { timelinePosts } from '../../Store/PostSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart, faComment } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

const EvenExploreComponent = ({item}) => {
    const currentTimelinePosts = useSelector(timelinePosts)
    const cnt =[1,2,3,4];
    // console.log(currentTimelinePosts)
    console.log(item)
  return (
    <div className="flex gap-2 w-full h-[600px] pl-1">
        <div className="group relative h-full w-[32%] ">
            {
                item<currentTimelinePosts.length?
                    <>
                        <Link to={`/post/${currentTimelinePosts[item]._id}`}  className=" cursor-pointer gap-5 text-white w-full h-full absolute hidden group-hover:flex bg-opacity-30 bg-black justify-center items-center">
                            <div className="flex gap-1 justify-center items-center ">
                            <FontAwesomeIcon size='lg' icon={faHeart}/>
                            <p className='font-bold text-lg'>{currentTimelinePosts[item].likes.length}</p>
                            </div>
                            <div className="flex gap-1 justify-center items-center ">
                            <FontAwesomeIcon size='lg' icon={faComment}/>
                            <p className='font-bold text-lg'>{currentTimelinePosts[item].comments.length}</p>
                            </div>
                        </Link>
                        <img className='w-full h-full object-cover' src={currentTimelinePosts[item].file} alt="" />
                    </>
                :null
            }
        </div>
        <div className="h-full w-[65%] flex justify-center gap-2 flex-wrap ">
            {
                cnt.map((cntItem)=><div className=" group relative w-[49%] h-[49%] ">
                                    {   
                                        item+cntItem<currentTimelinePosts.length?
                                            <>
                                                <Link to={`/post/${currentTimelinePosts[item+cntItem]._id}`}  className=" cursor-pointer gap-5 text-white w-full h-full absolute hidden group-hover:flex bg-opacity-30 bg-black justify-center items-center">
                                                    <div className="flex gap-1 justify-center items-center ">
                                                    <FontAwesomeIcon size='lg' icon={faHeart}/>
                                                    <p className='font-bold text-lg'>{currentTimelinePosts[item+cntItem].likes.length}</p>
                                                    </div>
                                                    <div className="flex gap-1 justify-center items-center ">
                                                    <FontAwesomeIcon size='lg' icon={faComment}/>
                                                    <p className='font-bold text-lg'>{currentTimelinePosts[item+cntItem].comments.length}</p>
                                                    </div>
                                                </Link>
                                                <img className='w-full h-full object-cover' src={currentTimelinePosts[item+cntItem].file} alt="" />
                                            </>
                                        :null
                                    }
                                </div>)
            }
        </div>
    </div>
  )
}

export default EvenExploreComponent
