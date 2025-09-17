
import { Scatter } from 'react-chartjs-2'
import { Chart as ChartJS, LinearScale, PointElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(LinearScale, PointElement, Tooltip, Legend)

export default function ScatterChart({data}){
  const points = data.map(d=>({x:d.attention, y:d.assessment_score}))
  const dataset = { datasets:[{ label:'Attention vs Score', data:points, pointRadius:4 }]}
  return <div><h3 className="font-semibold mb-2">Attention vs Performance</h3><Scatter data={dataset} /></div>
}
