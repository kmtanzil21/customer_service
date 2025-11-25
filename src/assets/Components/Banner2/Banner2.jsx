import React from 'react'

const Banner2 = ({ completion }) => {
  return (
    <div className="w-full lg:w-[600px] h-[200px] lg:h-[250px] shadow-xl flex flex-col items-center justify-center relative overflow-hidden rounded-md">
      <div className="absolute inset-0 bg-gradient-to-r from-green-900 to-green-500"></div>

      <img
        src="/assets/vector1.png"
        alt="vector"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />

      <h3 className="relative text-xl text-white font-semibold">Resolved</h3>
      <h1 className="relative text-2xl text-white font-bold">{completion}</h1>
    </div>
  )
}

export default Banner2
