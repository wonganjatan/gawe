import { NavLink } from "react-router-dom"
import { FolderKanban, Home, ListChecks, LogOut, Users } from "lucide-react"
import { useAuthContext } from "../context/AuthContext"

const navItems = [
    { to: "/", label: "Home", icon: Home, end: true },
    { to: "/projects", label: "Projects", icon: FolderKanban },
    { to: "/tasks", label: "Tasks", icon: ListChecks },
    { to: "/users", label: "Users", icon: Users },
]

export default function Sidebar() {
    const { loggedInUser, signOut } = useAuthContext()

    const initials = `${loggedInUser?.firstName?.[0] ?? ""}${loggedInUser?.lastName?.[0] ?? ""}`.toUpperCase()

    return (
        <aside className="flex h-screen w-60 shrink-0 flex-col justify-between bg-indigo-600">
            <div>
                <div className="flex items-center gap-2.5 px-6 py-5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm font-bold text-indigo-600">
                        G
                    </span>
                    <h1 className="text-xl font-semibold tracking-tight text-white">Gawe</h1>
                </div>

                <nav className="flex flex-col gap-1 px-3">
                    {navItems.map(({ to, label, icon: Icon, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                                    isActive
                                        ? "bg-white/15 text-white"
                                        : "text-indigo-100 hover:bg-white/10 hover:text-white"
                                }`
                            }
                        >
                            <Icon className="h-4 w-4" />
                            {label}
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="border-t border-white/15 p-3">
                <NavLink
                    to={loggedInUser?.id ? `/users/${loggedInUser.id}` : "/users"}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-white/10"
                >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-semibold text-white">
                        {initials || "?"}
                    </span>
                    <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-white">
                            {loggedInUser?.firstName} {loggedInUser?.lastName}
                        </span>
                        <span className="block truncate text-xs text-indigo-200">
                            {loggedInUser?.email}
                        </span>
                    </span>
                </NavLink>

                <button
                    onClick={signOut}
                    className="mt-1 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-indigo-100 transition-colors duration-200 hover:bg-white/10 hover:text-white"
                >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                </button>
            </div>
        </aside>
    )
}