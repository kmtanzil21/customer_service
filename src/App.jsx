import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './assets/Components/Navbar/Navbar'
import TotalReports from './assets/Components/totalReports/TotalReports'
import Banner1 from './assets/Components/Banner1/Banner1'
import Banner2 from './assets/Components/Banner2/Banner2'
import Resolved from './assets/Components/Resolved/Resolved'
import Task from './assets/Components/Task/Task'

function App() {
  const [reports, setReports] = useState([])
  const [count, setCount] = useState(0)
  const [problems, setProblems] = useState([])
  const [completion, setCompletion] = useState(0)
  const [completeName, setCompleteName] = useState([])

  useEffect(() => {
    const fetchReports = async () => {
      const res = await fetch('/report.json')
      const data = await res.json()
      setReports(data)
    }
    fetchReports()
  }, [])

  const removeData = (data) => {
    const filtered = problems.filter(pbm => pbm.id !== data.id)
    setProblems(filtered)
  }

  return (
    <>
      <Navbar />

      <div className="max-w-[1400px] mx-auto px-3 md:px-0">
        <div className="flex flex-col gap-4 lg:flex-row lg:justify-between my-10">
          <Banner1 count={count} />
          <Banner2 completion={completion} />
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">
          <div className="flex-1">
            <TotalReports
              reports={reports}
              setReports={setReports}
              problems={problems}
              setProblems={setProblems}
              count={count}
              setCount={setCount}
            />
          </div>

          <div className="w-full lg:w-[380px] flex flex-col gap-6">
            <Task
              problems={problems}
              count={count}
              setCount={setCount}
              completion={completion}
              setCompletion={setCompletion}
              completeName={completeName}
              setCompleteName={setCompleteName}
              removeData={removeData}
              reports={reports}
              setReports={setReports}
            />
            <Resolved completeName={completeName} />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
