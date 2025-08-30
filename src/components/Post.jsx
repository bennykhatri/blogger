import React from 'react'

const Post = ({post}) => {
  return (
    <div>
      <p className='font-bold text-xl'>{post.title}</p>
      <p className='mt-1'>
        By <span className='italic'>{post.author}</span> on <span className='font-semibold'>{post.category}</span>
      </p>
      <p>Posted on {post.date}</p>
      <p className='mt-2'>{post.content}</p>
      <div className='mt-3 flex flex-row gap-2'>
        {post.tags.map((tag, index) => {
            return <span className='text-blue-500 underline font-bold text-sm' key={index}>{`#${tag}`}</span>
        })}
      </div>
    </div>
  )
}

export default Post
