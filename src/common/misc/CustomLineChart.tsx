import {
    CategoryScale,
    Chart as ChartJS,
    Filler,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Title,
    Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { CustomLineChartProps } from './type/misc.type'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
)

const CustomLineChart = ({
    scrollRef,
    widthXLabel,
    widthChart = '100%',
    heightChart = '62vh',
    // Example Chart Data and Options https://react-chartjs-2.js.org/examples/line-chart
    chartData,
    options,
}: CustomLineChartProps) => {
    return (
        <>
            {!widthXLabel ? null : (
                <div
                    style={{
                        width: widthXLabel,
                        height: heightChart,
                    }}
                    className="overflow-hidden position-absolute bg-body">
                    <div
                        style={{
                            height: heightChart,
                            width: widthChart,
                        }}>
                        <Line data={chartData} options={options} />
                    </div>
                </div>
            )}

            <div ref={scrollRef} className="overflow-x-scroll">
                <div
                    style={{
                        height: heightChart,
                        width: widthChart,
                    }}>
                    <Line data={chartData} options={options} />
                </div>
            </div>
        </>
    )
}

export default CustomLineChart

// Example Used

// export const App = () => {
//     const options = {
//         responsive: true,
//         plugins: {
//             legend: {
//                 position: 'top' as const,
//             },
//             title: {
//                 display: true,
//                 text: 'Chart.js Line Chart',
//             },
//         },
//         scales: {
//             x: {
//                 grid: {
//                     color: 'rgba(104, 104, 104, 0.1)',
//                 },
//             },
//             y: {
//                 grid: {
//                     color: 'rgba(104, 104, 104, 0.1)',
//                 },
//             },
//         },
//     }

//     const labels = [
//         'January',
//         'February',
//         'March',
//         'April',
//         'May',
//         'June',
//         'July',
//     ]

//     const randomNumber = ({ min = 0, max = 9999 }): number => {
//         if (min > max) {
//             throw new Error('min cannot be greater than max')
//         }

//         return Math.floor(Math.random() * (max - min + 1)) + min
//     }

//     const chartData = {
//         labels,
//         datasets: [
//             {
//                 label: 'Dataset 1',
//                 data: labels.map(() => randomNumber({ min: -1000, max: 1000 })),
//                 borderColor: 'rgb(255, 99, 132)',
//                 backgroundColor: 'rgba(255, 99, 132, 0.5)',
//             },
//             {
//                 label: 'Dataset 2',
//                 data: labels.map(() => randomNumber({ min: -1000, max: 1000 })),
//                 borderColor: 'rgb(53, 162, 235)',
//                 backgroundColor: 'rgba(53, 162, 235, 0.5)',
//             },
//         ],
//     }

//     return <CustomLineChart chartData={chartData} options={options} />
// }
