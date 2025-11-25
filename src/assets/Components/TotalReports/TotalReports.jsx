import React from 'react'
import Report from '../Report/Report'

const TotalReports = ({ reports, count, setCount, problems, setProblems }) => {
  return (
    <div>
      <div className="mb-3 font-bold text-2xl">Customer Tickets</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {reports.map(report => (
          <Report
            key={report.id}
            report={report}
            problems={problems}
            setProblems={setProblems}
            count={count}
            setCount={setCount}
          />
        ))}
      </div>
    </div>
  )
}

export default TotalReports
