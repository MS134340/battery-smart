import { BottomNav } from "@/components/dashboard/bottom-nav";
import { Sidebar } from "@/components/dashboard/sidebar";
import { TopNav } from "@/components/dashboard/top-nav";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-background text-foreground font-sans antialiased">
            {/* Sidebar: Fixed Left */}
            <Sidebar />

            {/* Main Content Area: Flex Column */}
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                {/* Top Navigation */}
                <TopNav />

                {/* Scrollable Page Content */}
                <main className="flex-1 overflow-y-auto p-0">
                    {children}
                    {/* Mobile Spacer */}
                    <div className="h-16 md:hidden"></div>
                </main>

                <BottomNav />
            </div>
        </div>
    );
}
