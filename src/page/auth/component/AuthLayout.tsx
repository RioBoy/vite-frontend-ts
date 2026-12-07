import FooterBranding from '@/component/general/FooterBranding'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'

const AuthLayout = (props: any) => {
    const classBackground =
        new Date().getHours() <= 17 ? 'wp-image' : 'wp-image-night'

    return (
        <>
            <div className="login-wrapper vh-100">
                <div className="row h-100">
                    <div className="md:col-6 lg:col-5 wp-auth flex-wrap d-flex h-100">
                        {props.children}

                        <FooterBranding />
                    </div>

                    <div className="md:col-6 lg:col-7 position-relative p-3 ps-0">
                        <div
                            className={joinClassNameHelper(
                                'w-100 h-100 b-rad-12 md:d-flex align-items-end d-none',
                                classBackground,
                            )}>
                            <div className="w-100 text-white-full">
                                <h3 className="fw-400 mb-5">
                                    "Without hard work, nothing grows but
                                    weeds."
                                </h3>
                                <p className="m-0 fw-400 paragraph-16">
                                    - Gordon B. Hinckley
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AuthLayout
