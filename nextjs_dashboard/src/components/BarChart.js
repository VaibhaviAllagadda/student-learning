
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function BarChart({data}){
  const skills = ['comprehension','attention','focus','retention']
  const averages = skills.map(s=> data.length ? (data.reduce((a,b)=>a+ b[s],0)/data.length).toFixed(1) : 0)
  const dataset = {
    labels: skills,
    datasets: [{ label: 'Average skill score', data: averages, borderWidth:1 }]
  }
  return <div><h3 className="font-semibold mb-2">Skills overview</h3><Bar data={dataset} /></div>
}
