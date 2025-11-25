import React from 'react'

const Resolved = ({ completeName }) => {
  const list = Array.isArray(completeName) ? completeName : []

  return (
    <div className="w-full">
      <h2 className="text-[20px] font-semibold mb-2">Resolved Task</h2>

      {list.length > 0 ? (
        <div className="space-y-2">
          {list.map(complete => (
            <div key={complete.id} className="w-full bg-[#e8edff] rounded-md shadow-sm p-4">
              <p className="text-[16px] font-medium text-[#1a1a1a]">
                {complete.title}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No resolved tasks yet</p>
      )}
    </div>
  )
}

export default Resolved
