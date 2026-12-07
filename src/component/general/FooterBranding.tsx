import { Link } from 'react-router'

const FooterBranding = () => (
    <div className="w-100 py-4 border-top mt-auto">
        <div className="row g-2 text-neutral-200P small-text text-secondary-brand">
            <div className="col-12 md:col">
                © 2024 GX ONE - Committed to better quality
            </div>
            <div className="col-auto">
                <div className="">
                    Design & Development By{' '}
                    <Link
                        to="https://www.globalxtreme.net/"
                        className="fs-12 fg-primary"
                        target="_blank">
                        GlobalXtreme
                    </Link>
                </div>
            </div>
        </div>
    </div>
)

export default FooterBranding
