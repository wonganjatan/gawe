import { useForm } from "react-hook-form"
import { useAuthContext } from "../../context/AuthContext"
import type { SignInForm } from "../../types/Auth"
import { Link, useNavigate } from "react-router-dom"

const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"

export default function SignIn() {
    const { signIn } = useAuthContext()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<SignInForm>()

    const onSubmit = async (data: SignInForm) => {
        try {
            await signIn(data.email, data.password)
            navigate("/")
        } catch (error) {
            console.error(error)
            setError("root", { message: "Sign in failed. Please try again" })
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="mb-8 flex flex-col items-center text-center">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
                        G
                    </span>
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                        Welcome back
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">Sign in to your Gawe workspace</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <div>
                        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            id="email"
                            className={inputClass}
                            type="email"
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
                        {errors.email && (
                            <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
                            Password
                        </label>
                        <input
                            id="password"
                            className={inputClass}
                            type="password"
                            placeholder="••••••••"
                            autoComplete="current-password"
                            {...register("password", {
                                required: "Password is required"
                            })}
                        />
                        {errors.password && (
                            <p className="mt-1.5 text-xs text-red-600">{errors.password.message}</p>
                        )}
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
                        {isSubmitting ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-500">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="font-medium text-indigo-600 transition-colors hover:text-indigo-800"
                    >
                        Sign up
                    </Link>
                </p>
            </div>
        </main>
    )
}