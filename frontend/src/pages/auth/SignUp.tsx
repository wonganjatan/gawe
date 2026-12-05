import { Link, useNavigate } from "react-router-dom"
import { useAuthContext } from "../../context/AuthContext"
import { useForm } from "react-hook-form"
import type { SignUpForm } from "../../types/Auth"

const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
const labelClass = "mb-1.5 block text-sm font-medium text-slate-700"
const errorClass = "mt-1.5 text-xs text-red-600"

export default function SignUp() {
    const { signUp } = useAuthContext()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        watch,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<SignUpForm>()

    const onSubmit = async (data: SignUpForm) => {
        try {
            await signUp(data)
            navigate("/login")
        } catch (error) {
            console.error(error)
            setError("root", { message: "Sign up failed. Please try again" })
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="mb-8 flex flex-col items-center text-center">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
                        G
                    </span>
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                        Create your account
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">Join your Gawe workspace</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="firstName" className={labelClass}>First name</label>
                            <input
                                type="text"
                                id="firstName"
                                className={inputClass}
                                placeholder="John"
                                autoComplete="given-name"
                                {...register("firstName", {
                                    required: "First name is required",
                                    pattern: {
                                        value: /^[a-zA-Z]+$/,
                                        message: "Enter a valid first name"
                                    }
                                })}
                            />
                            {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
                        </div>

                        <div>
                            <label htmlFor="lastName" className={labelClass}>Last name</label>
                            <input
                                type="text"
                                id="lastName"
                                className={inputClass}
                                placeholder="Doe"
                                autoComplete="family-name"
                                {...register("lastName", {
                                    required: "Last name is required",
                                    pattern: {
                                        value: /^[a-zA-Z]+$/,
                                        message: "Enter a valid last name"
                                    }
                                })}
                            />
                            {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="username" className={labelClass}>Username</label>
                        <input
                            type="text"
                            id="username"
                            className={inputClass}
                            placeholder="johndoe123"
                            autoComplete="username"
                            {...register("username", {
                                required: "Username is required"
                            })}
                        />
                        {errors.username && <p className={errorClass}>{errors.username.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="email" className={labelClass}>Email</label>
                        <input
                            type="email"
                            id="email"
                            className={inputClass}
                            placeholder="you@example.com"
                            autoComplete="email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Enter a valid email address"
                                }
                            })}
                        />
                        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="password" className={labelClass}>Password</label>
                        <input
                            type="password"
                            id="password"
                            className={inputClass}
                            placeholder="••••••••"
                            autoComplete="new-password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters"
                                },
                                pattern: {
                                    value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&()_+\-=[\]{};':"\\|,.<>/?]).+$/,
                                    message: "Password must contain uppercase, lowercase, a number, and a special character"
                                }
                            })}
                        />
                        {errors.password && <p className={errorClass}>{errors.password.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className={labelClass}>Confirm password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            className={inputClass}
                            placeholder="••••••••"
                            autoComplete="new-password"
                            {...register("confirmPassword", {
                                required: "Confirm your password",
                                validate: (value) => value === watch("password") || "Passwords do not match"
                            })}
                        />
                        {errors.confirmPassword && <p className={errorClass}>{errors.confirmPassword.message}</p>}
                    </div>

                    {errors.root && (
                        <p
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                        >
                            {errors.root.message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full cursor-pointer rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting ? "Creating account..." : "Create account"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-500">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-medium text-indigo-600 transition-colors hover:text-indigo-800"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </main>
    )
}