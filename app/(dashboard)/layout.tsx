export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col">
            {/* Sidebar would go here */}
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                {/* Dashboard Header would go here */}
                <main className="flex-1 overflow-y-auto focus:outline-none">
                    {children}
                </main>
            </div>
        </div>
    );
}
