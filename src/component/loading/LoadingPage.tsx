import LoadingSpinner from '@/component/loading/LoadingSpinner'

const LoadingInPage = () => (
    <div className="w-100 py-4 bg-white-mood-theme b-rad-5">
        <div className="h5 fw-400 text-center mb-0 text-neutral-200">
            Please wait <LoadingSpinner />
        </div>
    </div>
)

export default LoadingInPage
