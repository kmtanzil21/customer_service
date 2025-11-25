import React from 'react'
import { toast } from 'react-toastify'

const Task = ({
  problems,
  count,
  setCount,
  completion,
  setCompletion,
  completeName,
  setCompleteName,
  removeData,
  reports,
  setReports
}) => {
  const CompleteActions = (problemItem) => {
    setCount(count - 1)
    setCompletion(completion + 1)
    setCompleteName([...completeName, problemItem])
    removeData(problemItem)

    const updatedReports = reports.filter(r => r.id !== problemItem.id)
    setReports(updatedReports)
    toast("Problem Solved")
  }

  return (
    <div className="w-full">
      <p className="mb-2 text-[15px] font-semibold">Task Status</p>

      {problems.length > 0 ? (
        <div className="space-y-3">
          {problems.map(problem => (
            <div key={problem.id}>
              <div className="w-full bg-white shadow-lg rounded-md p-4 mt-2">
                <h1 className="text-[16px] font-medium mb-4">
                  {problem.title}
                </h1>

                <button
                  className="w-full bg-green-600 text-white py-2 rounded-md"
                  onClick={() => CompleteActions(problem)}
                >
                  Complete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>Select a ticket to add to Task Status</p>
      )}
    </div>
  )
}

export default Task
