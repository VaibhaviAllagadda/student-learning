
import { Radar } from 'react-chartjs-2'
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js'
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

export default function RadarChart({data}){
  const sample = data[0] || {comprehension:0,attention:0,focus:0,retention:0,assessment_score:0}
  const labels = ['comprehension','attention','focus','retention','assessment_score']
  const values = labels.map(l=> sample[l])
  const dataset = { labels, datasets:[{ label: sample.name || 'Sample student', data: values, fill:true }]}
  return <div><h3 className="font-semibold mb-2">Student profile (sample)</h3><Radar data={dataset} /></div>
}
