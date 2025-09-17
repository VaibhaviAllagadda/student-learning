
import { useEffect, useState } from 'react'
import BarChart from '../src/components/BarChart'
import ScatterChart from '../src/components/ScatterChart'
import RadarChart from '../src/components/RadarChart'
import StudentTable from '../src/components/StudentTable'

export default function Home(){
  const [data, setData] = useState([])
  useEffect(()=>{
    fetch('/synthetic_students.csv').then(r=>r.text()).then(text=>{
      const rows = text.trim().split('\n').slice(1).map(r=>r.split(','))
      const objs = rows.map(r=>({student_id:r[0], name:r[1], class:r[2], comprehension:+r[3], attention:+r[4], focus:+r[5], retention:+r[6], engagement_time:+r[7], assessment_score:+r[8]}))
      setData(objs)
    })
  },[])
  const avg = data.length ? (data.reduce((a,b)=>a+b.assessment_score,0)/data.length).toFixed(1) : '...'
  return (
    <div className="p-6 font-sans">
      <h1 className="text-3xl font-bold mb-4">Student Learning Dashboard</h1>
      <div className="mb-4">Average assessment score: <strong>{avg}</strong></div>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 p-4 bg-white rounded shadow">
          <BarChart data={data} />
        </div>
        <div className="p-4 bg-white rounded shadow">
          <RadarChart data={data} />
        </div>
      </div>
      <div className="mt-4 p-4 bg-white rounded shadow">
        <ScatterChart data={data} />
      </div>
      <div className="mt-6 bg-white rounded shadow p-4">
        <StudentTable data={data} />
      </div>
    </div>
  )
}
