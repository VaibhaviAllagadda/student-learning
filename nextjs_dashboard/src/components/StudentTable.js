
import { useState } from 'react'
export default function StudentTable({data}){
  const [q,setQ] = useState('')
  const [sortKey,setSortKey] = useState('assessment_score')
  const filtered = data.filter(d=> d.name.toLowerCase().includes(q.toLowerCase()) || d.student_id.toLowerCase().includes(q.toLowerCase()))
  filtered.sort((a,b)=> b[sortKey] - a[sortKey])
  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input value={q} onChange={e=>setQ(e.target.value)} className="border p-1 rounded" placeholder="search name or id" />
        <select value={sortKey} onChange={e=>setSortKey(e.target.value)} className="border p-1 rounded">
          <option value="assessment_score">Assessment score</option>
          <option value="attention">Attention</option>
          <option value="comprehension">Comprehension</option>
        </select>
      </div>
      <table className="w-full text-sm">
        <thead><tr><th>ID</th><th>Name</th><th>Class</th><th>Score</th><th>Attention</th><th>Comprehension</th></tr></thead>
        <tbody>
          {filtered.map(s=>(
            <tr key={s.student_id}><td>{s.student_id}</td><td>{s.name}</td><td>{s.class}</td><td>{s.assessment_score}</td><td>{s.attention}</td><td>{s.comprehension}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
