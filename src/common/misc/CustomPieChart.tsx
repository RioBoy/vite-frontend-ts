import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import { CustomPieChartProps } from './type/misc.type'

ChartJS.register(ArcElement, Tooltip, Legend)

const CustomPieChart = ({
    // Height and Width Must be Set same value
    heightChart = '100%',
    widthChart = '100%',
    className = '',
    // Example Chart Data and Options https://react-chartjs-2.js.org/examples/pie-chart
    chartData,
    options,
}: CustomPieChartProps) => {
    return (
        <div
            style={{
                height: heightChart,
                width: widthChart,
            }}>
            <Pie data={chartData} options={options} className={className} />
        </div>
    )
}

export default CustomPieChart

// Example Used

// export const App = () => {
//     const optionsDummy = {
//         responsive: true,
//         plugins: {
//             legend: {
//                 position: 'bottom' as const,
//             },
//         },
//     }

//     return (
//         <CustomPieChart
//             heightChart="300px"
//             widthChart="300px"
//             chartData={dataDummy}
//             options={optionsDummy}
//         />
//     )
// }
