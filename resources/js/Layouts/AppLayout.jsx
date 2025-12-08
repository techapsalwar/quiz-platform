import Navbar from '@/Components/Navbar';

export default function AppLayout({ children, showNavbar = true }) {
    return (
        <div className="min-h-screen bg-gray-50">
            {showNavbar && <Navbar />}
            <main>{children}</main>
        </div>
    );
}
