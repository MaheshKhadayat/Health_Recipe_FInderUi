import React from 'react'

const SearchBar = () => {
  return (
    <div className='mt-10 flex justify-between '>
    <div>
        <select className='border border-gray-200 text-gray-500 text-sm px-2 py-1 rounded-b-sm'>
            <option>Max Prep Time</option>
        </select>
        <select className='border border-gray-200 text-gray-500 text-sm px-2 py-1 rounded-b-sm ml-5'>
            <option>Max Cook Time</option>
        </select>
    </div>
    <button className='border border-gray-200 text-sm px-2 py-2 rounded-b-sm text-gray-500'>🔍 Search by name or ingredient...</button>
    </div>
  )
}

export default SearchBar