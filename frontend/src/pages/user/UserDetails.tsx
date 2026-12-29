import { Link, useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { ArrowLeft, Trash2 } from "lucide-react"
import { usersApi } from "../../api/users"
import type { User } from "../../types/User"

export default function UserDetails() {
    const { id } = useParams()
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [deleting, setDeleting] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()

    useEffect(() => {
        const fetchUserById = async (id: number) => {
            try {
                const data = await usersApi.getUserById(id)
                setUser(data)
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }
        fetchUserById(Number(id))
    }, [id])

    const handleDelete = async () => {
        if (!user) return
        if (!window.confirm(`Delete ${user.firstName} ${user.lastName}? This can't be undone.`)) {
            return
        }

        setDeleting(true)
        setError(null)
        try {
            await usersApi.deleteUser(user.id)
            navigate("/users")
        } catch (error) {
            console.error(error)
            setError("Failed to delete user. Please try again.")
            setDeleting(false)
        }
    }

    if (loading) {
        return (
            <main className="flex-1 bg-slate-50 p-6 lg:p-8">
                <p className="text-sm text-slate-500">Loading...</p>
            </main>
        )
    }

    if (!user) {
        return (
            <main className="flex-1 bg-slate-50 p-6 lg:p-8">
                <div className="mx-auto max-w-2xl">
                    <p className="text-sm text-slate-500">User not found.</p>
                    <Link
                        to="/users"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to users
                    </Link>
                </div>
            </main>
        )
    }

    const initials = `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase()

    const fields = [
        { label: "First name", value: user.firstName },
        { label: "Last name", value: user.lastName },
        { label: "Username", value: `@${user.username}` },
        { label: "Email", value: user.email },
        { label: "Member since", value: new Date(user.createdAt).toLocaleDateString() },
    ]

    return (
        <main className="flex-1 bg-slate-50 p-6 lg:p-8">
            <div className="mx-auto max-w-2xl">
                <Link
                    to="/users"
                    className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-700"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to users
                </Link>

                <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex items-center gap-4 border-b border-slate-100 p-6">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-lg font-semibold text-indigo-600">
                            {initials}
                        </span>
                        <div className="min-w-0 flex-1">
                            <h1 className="truncate text-xl font-semibold tracking-tight text-slate-900">
                                {user.firstName} {user.lastName}
                            </h1>
                            <p className="text-sm text-slate-500">@{user.username}</p>
                        </div>
                        <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                                user.role === "Admin"
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "bg-slate-100 text-slate-600"
                            }`}
                        >
                            {user.role}
                        </span>
                    </div>

                    <dl className="grid gap-x-6 gap-y-5 p-6 sm:grid-cols-2">
                        {fields.map(f => (
                            <div key={f.label} className="min-w-0">
                                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                    {f.label}
                                </dt>
                                <dd className="mt-1 truncate text-sm text-slate-900">{f.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-4">
                        {error ? (
                            <p role="alert" className="text-sm text-red-600">
                                {error}
                            </p>
                        ) : (
                            <span />
                        )}
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={deleting}
                            className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Trash2 className="h-4 w-4" />
                            {deleting ? "Deleting..." : "Delete user"}
                        </button>
                    </div>
                </div>
            </div>
        </main>
    )
}