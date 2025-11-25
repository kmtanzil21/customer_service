// src/assets/Components/Banner1/Banner1.jsx
import React from 'react'

const Banner1 = ({ count }) => {
  return (
    <div className="w-full lg:w-[600px] h-[200px] lg:h-[250px] shadow-xl flex flex-col items-center justify-center relative overflow-hidden rounded-md">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900 to-purple-600"></div>

      <img
        src="/assets/vector1.png"
        alt="vector"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      <h3 className="relative text-xl text-white font-semibold">In Progress</h3>
      <h1 className="relative text-2xl text-white font-bold">{count}</h1>
    </div>
  )
}

export default Banner1
