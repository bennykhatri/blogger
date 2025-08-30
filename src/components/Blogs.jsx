import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Spinner from "./Spinner";
import Post from "./Post";

const Blogs = () => {
  const {loading, blogs} = useContext(AppContext);
  return (
    <div className='w-11/12 max-w-[50%] flex flex-col gap-y-10 mt-10'>
        {
          loading ? (<Spinner/>) : (
            blogs.length === 0 ? (<div><p>No Posts Found</p></div>) : (blogs.map((blog) => (<Post post={blog} key={blog.id}/>)))
          )
        }
      </div> 
  )
}

export default Blogs
