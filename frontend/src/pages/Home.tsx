import { useEffect, useState } from "react"
import type { LucideIcon } from "lucide-react"
import {
    Dices,
    Lightbulb,
    Pause,
    Play,
    Quote,
    RefreshCw,
    RotateCcw,
    Sparkles,
    Target,
    Timer,
} from "lucide-react"
import { useAuthContext } from "../context/AuthContext"

const tips = [
    "Break big tasks into pieces you can finish in under an hour.",
    "Do the task you're avoiding first. Everything else feels easier after.",
    "Close tabs you're not using. Fewer open loops, clearer head.",
    "Write down tomorrow's top 3 tasks before you log off.",
    "A task without a due date is just a wish.",
    "Take a short walk when you're stuck. Solutions show up faster.",
    "Done is better than perfect. Ship it, then improve it.",
    "Review your task list once a week and delete what no longer matters.",
]

const focusIdeas = [
    "Clear one overdue task today.",
    "Tidy up a project's description so it's easy to understand.",
    "Move one stuck task forward, even a little.",
    "Check which project is closest to its due date.",
    "Plan your next small win.",
    "Finish something you started last week.",
]

const funFacts = [
    "Honey never spoils. Edible honey has been found in ancient Egyptian tombs.",
    "Octopuses have three hearts and blue blood.",
    "Bananas are berries, but strawberries aren't.",
    "A day on Venus is longer than a year on Venus.",
    "Wombat droppings are cube-shaped.",
    "There are more possible chess games than atoms in the observable universe.",
]

const quotes = [
    "Small steps every day add up to big results.",
    "Start where you are. Use what you have. Do what you can.",
    "Progress, not perfection.",
    "The best time to start was yesterday. The next best time is now.",
    "Focus on being productive instead of busy.",
    "Make it work, make it right, make it fast.",
]

const pick = <T,>(items: T[], exclude?: T): T => {
    const options = items.length > 1 ? items.filter(i => i !== exclude) : items
    return options[Math.floor(Math.random() * options.length)]
}

const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
}

interface RandomCardProps {
    icon: LucideIcon
    iconStyle: string
    label: string
    items: string[]
}

function RandomCard({ icon: Icon, iconStyle, label, items }: RandomCardProps) {
    const [text, setText] = useState(() => pick(items))

    return (
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconStyle}`}>
                    <Icon className="h-5 w-5" />
                </span>
                <button
                    type="button"
                    onClick={() => setText(pick(items, text))}
                    aria-label={`Show another: ${label}`}
                    className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-600"
                >
                    <RefreshCw className="h-4 w-4" />
                </button>
            </div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
            <p className="mt-1 text-sm text-slate-700">{text}</p>
        </div>
    )
}

const FOCUS_SECONDS = 25 * 60

function FocusTimer() {
    const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS)
    const [running, setRunning] = useState(false)

    useEffect(() => {
        if (!running) return
        const id = setInterval(() => setSecondsLeft(s => s - 1), 1000)
        return () => clearInterval(id)
    }, [running])

    useEffect(() => {
        if (secondsLeft <= 0) {
            setRunning(false)
            setSecondsLeft(0)
        }
    }, [secondsLeft])

    const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0")
    const seconds = String(secondsLeft % 60).padStart(2, "0")
    const done = secondsLeft === 0

    return (
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
                <Timer className="h-5 w-5" />
            </span>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Focus timer
            </p>
            <p className="mt-1 text-4xl font-semibold tabular-nums tracking-tight text-slate-900">
                {minutes}:{seconds}
            </p>
            <p className="mt-1 text-sm text-slate-500">
                {done ? "Nice work. Take a short break." : "25 minutes of distraction-free work."}
            </p>

            <div className="mt-4 flex gap-2">
                <button
                    type="button"
                    onClick={() => setRunning(r => !r)}
                    disabled={done}
                    className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {running ? "Pause" : "Start"}
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setRunning(false)
                        setSecondsLeft(FOCUS_SECONDS)
                    }}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                </button>
            </div>
        </div>
    )
}

function DecisionHelper() {
    const [result, setResult] = useState<string | null>(null)

    const flip = () => setResult(Math.random() < 0.5 ? "Heads" : "Tails")
    const roll = () => setResult(`🎲 ${Math.floor(Math.random() * 6) + 1}`)

    return (
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <Dices className="h-5 w-5" />
            </span>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Can't decide?
            </p>
            <p className="mt-1 min-h-10 text-4xl font-semibold tracking-tight text-slate-900">
                {result ?? "—"}
            </p>
            <p className="mt-1 text-sm text-slate-500">
                Let chance pick which task to start with.
            </p>

            <div className="mt-4 flex gap-2">
                <button
                    type="button"
                    onClick={flip}
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
                >
                    Flip a coin
                </button>
                <button
                    type="button"
                    onClick={roll}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                >
                    Roll a die
                </button>
            </div>
        </div>
    )
}

export default function Home() {
    const { loggedInUser } = useAuthContext()
    const [quote, setQuote] = useState(() => pick(quotes))

    return (
        <main className="flex-1 bg-slate-50 p-6 lg:p-8">
            <div className="mx-auto max-w-5xl">
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                    {greeting()}, {loggedInUser?.firstName ?? "there"}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Pick a project or task from the sidebar to get started.
                </p>

                {/* Top half */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <RandomCard
                        icon={Lightbulb}
                        iconStyle="bg-amber-50 text-amber-600"
                        label="Tip of the moment"
                        items={tips}
                    />
                    <RandomCard
                        icon={Target}
                        iconStyle="bg-indigo-50 text-indigo-600"
                        label="Today's focus"
                        items={focusIdeas}
                    />
                    <RandomCard
                        icon={Sparkles}
                        iconStyle="bg-sky-50 text-sky-600"
                        label="Fun fact"
                        items={funFacts}
                    />
                </div>

                {/* Quote banner */}
                <div className="mt-4 flex items-start justify-between gap-4 rounded-xl bg-indigo-600 p-6 text-white shadow-sm">
                    <div className="flex items-start gap-4">
                        <Quote className="mt-0.5 h-6 w-6 shrink-0 text-indigo-200" />
                        <p className="text-lg font-medium leading-snug">{quote}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setQuote(pick(quotes, quote))}
                        aria-label="Show another quote"
                        className="shrink-0 rounded-md p-1.5 text-indigo-200 transition-colors hover:bg-indigo-500 hover:text-white"
                    >
                        <RefreshCw className="h-4 w-4" />
                    </button>
                </div>

                {/* Bottom half */}
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <FocusTimer />
                    <DecisionHelper />
                </div>
            </div>
        </main>
    )
}