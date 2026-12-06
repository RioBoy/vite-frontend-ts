import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { CustomVerticalBarChartProps } from './type/misc.type'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const CustomVerticalBarChart = ({
    scrollRef,
    widthXLabel,
    widthChart = '100%',
    heightChart = '62vh',
    // Example Chart Data and Options https://react-chartjs-2.js.org/examples/vertical-bar-chart
    chartData,
    options,
    plugins,
}: CustomVerticalBarChartProps) => {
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
                        <Bar
                            data={chartData}
                            options={options}
                            plugins={plugins}
                        />
                    </div>
                </div>
            )}

            <div ref={scrollRef} className="overflow-x-scroll">
                <div
                    style={{
                        height: heightChart,
                        width: widthChart,
                    }}>
                    <Bar data={chartData} options={options} plugins={plugins} />
                </div>
            </div>
        </>
    )
}

export default CustomVerticalBarChart

// Example Used

export const App = () => {
    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: true,
                text: 'Chart.js Bar Chart',
            },
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(104, 104, 104, 0.1)',
                },
            },
            y: {
                grid: {
                    color: 'rgba(104, 104, 104, 0.1)',
                },
            },
        },
    }

    const labels = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
    ]

    const randomNumber = ({ min = 0, max = 9999 }): number => {
        if (min > max) {
            throw new Error('min cannot be greater than max')
        }

        return Math.floor(Math.random() * (max - min + 1)) + min
    }

    const chartData = {
        labels,
        datasets: [
            {
                label: 'Dataset 1',
                data: labels.map(() => randomNumber({ min: 0, max: 1000 })),
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
            },
            {
                label: 'Dataset 2',
                data: labels.map(() => randomNumber({ min: 0, max: 1000 })),
                backgroundColor: 'rgba(53, 162, 235, 0.5)',
            },
        ],
    }

    return <CustomVerticalBarChart chartData={chartData} options={options} />
}
