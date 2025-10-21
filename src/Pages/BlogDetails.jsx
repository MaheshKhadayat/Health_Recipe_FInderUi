import React from 'react'
import { useParams } from 'react-router-dom'

const BlogDetails = () => {
  const {id} = useParams()
  return (
    <div>
    <h1>Hello this is id : {id}</h1>
    </div>
  )
}

export default BlogDetails