import { Activity, Users, BarChart3, ArrowUpRight } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="relative min-h-screen w-full px-6 py-10 lg:px-12">
            {/* Background Blob */}
            <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

            {/* Header */}
            <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black mb-2 dark:text-white text-neutral-900">
                        Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">Builder&rsquo;s</span>
                    </h1>
                    <p className="text-neutral-500 dark:text-neutral-400">Here is what&rsquo;s happening with your app today.</p>
                </div>
                <button className="px-6 py-2.5 rounded-full bg-white dark:bg-white/5 border border-neutral-200 dark:border-white/10 font-bold text-sm hover:scale-105 transition-transform shadow-sm">
                    View Reports
                </button>
            </div>

            {/* Notice */}
            <div className="mb-12 p-4 rounded-xl border border-amber-500/20 bg-amber-500/10 backdrop-blur-sm flex items-start gap-4">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-500 shrink-0">
                    <Activity className="h-5 w-5" />
                </div>
                <div>
                    <h3 className="font-bold text-amber-600 dark:text-amber-400 text-sm mb-1">Starter Mode Active</h3>
                    <p className="text-amber-600/80 dark:text-amber-400/80 text-sm">
                        This is a UI Starter Kit. Connect your backend database and auth provider to see real data here.
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="glass-card p-6 rounded-2xl group hover:border-primary/50 transition-colors cursor-default">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-primary/10 rounded-xl text-primary">
                            <BarChart3 className="h-6 w-6" />
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                            +12% <ArrowUpRight className="h-3 w-3" />
                        </span>
                    </div>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium mb-1">Total Revenue</p>
                    <h3 className="text-3xl font-black dark:text-white text-neutral-900">$0.00</h3>
                </div>

                <div className="glass-card p-6 rounded-2xl group hover:border-primary/50 transition-colors cursor-default">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
                            <Users className="h-6 w-6" />
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-neutral-500 bg-neutral-100 dark:bg-white/10 px-2 py-1 rounded-full">
                            0%
                        </span>
                    </div>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium mb-1">Active Users</p>
                    <h3 className="text-3xl font-black dark:text-white text-neutral-900">0</h3>
                </div>

                <div className="glass-card p-6 rounded-2xl group hover:border-primary/50 transition-colors cursor-default opacity-60">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500">
                            <Activity className="h-6 w-6" />
                        </div>
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Locked</span>
                    </div>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium mb-1">Subscription Rate</p>
                    <h3 className="text-3xl font-black dark:text-white text-neutral-900">--</h3>
                </div>
            </div>

            {/* Empty State / Placeholder */}
            <div className="glass-card rounded-3xl p-12 border-dashed border-2 border-neutral-200 dark:border-white/10 flex flex-col items-center justify-center text-center">
                <div className="size-16 bg-neutral-100 dark:bg-white/5 rounded-full flex items-center justify-center mb-6">
                    <BarChart3 className="h-8 w-8 text-neutral-400" />
                </div>
                <h3 className="text-xl font-bold dark:text-white text-neutral-900 mb-2">No Data Available</h3>
                <p className="text-neutral-500 max-w-[400px]">
                    Once you connect to a PostgreSQL database, your charts and customer tables will appear here.
                </p>
                <button className="mt-8 text-primary font-bold hover:underline flex items-center gap-1 mx-auto">
                    Read Integration Docs <ArrowUpRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}
