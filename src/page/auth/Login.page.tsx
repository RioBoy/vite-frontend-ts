import { Link } from 'react-router'
import { LOGO_PAGE_LOGIN } from '@/config/logoPath.config'
import { BtnPrimary } from '@/component/general/Button'
import { WrapFormContext } from '@/context/Form.context'
import FormWrap from '@/component/wrapping/Form.wrap'
import FormInput from '@/component/form/FormInput'
import FormInputPassword from '@/component/form/FormInputPassword'
import AuthLayout from './component/AuthLayout'
import useLoginHook from './hook/useLogin.hook'

const LoginPage = () => {
    const { __formRequest, __isLoading, __handleChange, __handleSubmit } =
        useLoginHook()

    return (
        <>
            <AuthLayout>
                <div className="w-100 md:px-3 lg:px-5">
                    <Link to="#" className="">
                        <img
                            src={LOGO_PAGE_LOGIN}
                            className="logo-admin-login"
                            alt="GX logo"
                        />
                    </Link>
                </div>

                <div className="w-100 md:px-3 lg:px-5 d-flex align-items-end flex-column">
                    <div className="w-100 mt-autoP mt-5 mb-auto">
                        <h4 className="normal fw-600 text-neutral-100">
                            Welcome to{' '}
                            <span className="text-black-100 fw-600">
                                GX ONE
                            </span>
                        </h4>
                        <p className="fw-400 text-neutral-200 pb-3">
                            Sign in to your account below
                        </p>

                        <FormWrap actions={{ handleSubmit: __handleSubmit }}>
                            <WrapFormContext
                                formRequest={__formRequest}
                                actions={{
                                    change: __handleChange,
                                }}>
                                <FormInput
                                    name="email"
                                    label="Email"
                                    type="email"
                                    id="form-email"
                                    placeholder="e.g arbi@globalxtreme.net"
                                    required
                                />

                                <FormInputPassword
                                    name="password"
                                    label="Password"
                                    id="form-password"
                                    required
                                />

                                <BtnPrimary
                                    type="submit"
                                    isDisabled={__isLoading}
                                    isLoading={__isLoading}
                                    className="btn-small w-100 px-4 mt-3">
                                    Sign In
                                </BtnPrimary>
                            </WrapFormContext>
                        </FormWrap>
                    </div>
                </div>

                <div className="w-100 md:px-3 lg:px-5 my-auto">
                    <p className="fs-13 text-center text-neutral-400 mb-0">
                        Version{' '}
                        <span className="fw-600 text-tint-300">
                            {String(__APP_VERSION__)}
                        </span>
                    </p>
                </div>
            </AuthLayout>
        </>
    )
}

export default LoginPage
