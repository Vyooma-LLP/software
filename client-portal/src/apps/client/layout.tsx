import { useState, useRef, useLayoutEffect } from 'react';
import { Outlet, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { ClientSidebar } from './components/sidebar';
import { ErrorBoundary } from '@/core/components/error-boundary';
import { GEOMETRY, COLORS } from './theme/constants';
import { TrendingUp, FileText } from 'lucide-react';
import { Button } from '@/core/ui/button';

// Destructure for cleaner usage
const { cornerRadius: R, notchWidth: NOTCH_WIDTH, notchDepth: NOTCH_DEPTH } = GEOMETRY;

// --- G2-CONTINUOUS MACHINED PATH GENERATOR ---
const generateMachinedPath = (w: number, h: number): string => {
    if (w < 300 || h < 200) return "";

    // STRICT INTEGER MATH: Round all inputs immediately to prevent anti-aliasing blur
    const width = Math.round(w);
    const height = Math.round(h);
    const r = Math.round(R);
    const depth = Math.round(NOTCH_DEPTH);
    const notchW = Math.round(NOTCH_WIDTH);
    const curveWidth = depth;

    // Geometry Calculation
    const notchX = width - notchW;
    const flatStart = notchX + curveWidth;

    // G2 CONTINUITY CONTROL POINTS
    const cp1x = Math.round(notchX + curveWidth / 2);
    const cp1y = 0;
    const cp2x = Math.round(notchX + curveWidth / 2);
    const cp2y = depth;

    // Path Construction
    return [
        `M 0,${r}`,                         // Start Left-Top (ROUNDED)
        `Q 0,0 ${r},0`,                     // Top-Left Curve
        `L ${notchX},0`,                    // Top Edge to Notch Start

        // G2 Continuous Cubic Bezier S-Curve
        `C ${cp1x},${cp1y} ${cp2x},${cp2y} ${flatStart},${depth}`,

        `L ${width - r},${depth}`,          // Bottom Flat of Notch (to corner)
        `Q ${width},${depth} ${width},${depth + r}`, // Top-Right Inner Corner (down)
        `L ${width},${height - r}`,         // Right Edge
        `Q ${width},${height} ${width - r},${height}`, // Bottom-Right Corner
        `L ${r},${height}`,                 // Bottom Edge

        // BOTTOM-LEFT RADIUS
        `Q 0,${height} 0,${height - r}`,

        `Z`                                 // Close Path
    ].join(" ");
};

// Helper to get page title based on route
const getPageHeader = (pathname: string): { title: string; badge?: string; description: string } => {
    if (pathname.includes('/dashboard')) return { title: 'Plant Health Dashboard', description: 'Real-time inspection results' };
    if (pathname.includes('/portfolio')) return { title: 'Solar Portfolio', description: 'Asset Overview' };
    if (pathname.includes('/reports')) return { title: 'Reports', description: 'Inspection Results' };
    if (pathname.includes('/booking')) return { title: 'Book Inspection', description: '4-Step Process' };
    if (pathname.includes('/profile')) return { title: 'Profile', description: 'Account Settings' };
    if (pathname.includes('/settings')) return { title: 'Settings', description: 'System Configuration' };
    if (pathname.includes('/notifications')) return { title: 'Notifications', description: 'Activity Feed' };
    if (pathname.includes('/sites')) return {
        title: 'Solar Farm Alpha',
        badge: 'ASSET #101',
        description: 'NEVADA, USA • 2.5 MW CAPACITY'
    };
    return { title: 'Plant Health Dashboard', description: 'Real-time inspection results' };
};

export default function ClientLayout() {
    const location = useLocation();
    const navigate = useNavigate();

    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    useLayoutEffect(() => {
        if (!containerRef.current) return;

        const updateDimensions = () => {
            if (containerRef.current) {
                setDimensions({
                    width: Math.round(containerRef.current.offsetWidth),
                    height: Math.round(containerRef.current.offsetHeight)
                });
            }
        };

        updateDimensions();

        const resizeObserver = new ResizeObserver(updateDimensions);
        resizeObserver.observe(containerRef.current);

        return () => resizeObserver.disconnect();
    }, []);

    if (!location.pathname.startsWith('/client')) {
        return <Navigate to="/client/dashboard" replace />;
    }

    const pathData = dimensions.width > 0 ? generateMachinedPath(dimensions.width, dimensions.height) : "";
    const headerData = getPageHeader(location.pathname);

    return (
        // RESTORED GAP: md:gap-4 to separate Sidebar and Main Container
        <div className="theme-client-premium bg-[#050505] text-foreground h-screen max-h-screen flex flex-col md:flex-row p-0 md:p-4 gap-0 md:gap-4 overflow-hidden">
            {/* Sidebar */}
            <div className="hidden md:block h-full z-10 w-20 shrink-0">
                <ClientSidebar />
            </div>

            {/* MAIN LAYOUT WRAPPER */}
            <div className="flex-1 relative h-full w-full isolate">

                {/* 1. NOTCH CONTENT & PILLS */}
                <div
                    className="absolute z-50 flex items-center justify-between gap-3"
                    style={{
                        top: 0,
                        left: 0,
                        right: 0,
                        height: `${NOTCH_DEPTH}px`,
                        pointerEvents: 'none'
                    }}
                >
                    {/* LEFT: Page Header (REFERENCE STYLE) - Aligned to Bottom Baseline */}
                    <div className="flex flex-col justify-end px-8 h-full pointer-events-auto pb-3">
                        <h1 className="text-3xl font-black tracking-tighter text-[#2a261c] mb-1 leading-none">{headerData.title}</h1>
                        <div className="flex items-center gap-2">
                            {headerData.badge && (
                                <span className="bg-[#f5f3ed] border border-[#d3ccb5] text-[#8c8570] text-[9px] font-bold px-2 py-0.5 rounded-[6px] uppercase tracking-wider shadow-sm">
                                    {headerData.badge}
                                </span>
                            )}
                            {headerData.badge && <span className="text-[10px] text-[#d3ccb5] font-black">•</span>}
                            <p className="text-[10px] text-[#8c8570] font-bold uppercase tracking-widest leading-none">{headerData.description}</p>
                        </div>
                    </div>

                    {/* RIGHT: Action Pills - Lifted Up */}
                    <div className="flex items-center gap-3 pr-4 pointer-events-auto pb-4">
                        {/* ₹2.4L Pill - White Surface */}
                        <div className="bg-white rounded-[1.2rem] px-5 h-[52px] flex flex-col items-center justify-center border border-[#d3ccb5]/30 shadow-[0_2px_8px_-2px_rgba(42,38,28,0.08)] min-w-[100px] transition-all hover:scale-105 cursor-pointer">
                            <div className="flex items-center gap-1.5 text-[#059669] font-black text-sm leading-none mb-1">
                                <TrendingUp className="w-3.5 h-3.5 stroke-[3px]" />
                                ₹2.4L
                            </div>
                            <div className="text-[8px] font-black text-[#8c8570] uppercase tracking-widest leading-none">Per MW</div>
                        </div>

                        {/* <48hrs Pill - White Surface */}
                        <div className="bg-white rounded-[1.2rem] px-5 h-[52px] flex flex-col items-center justify-center border border-[#d3ccb5]/30 shadow-[0_2px_8px_-2px_rgba(42,38,28,0.08)] min-w-[100px] transition-all hover:scale-105 cursor-pointer" onClick={() => navigate('/client/reports')}>
                            <div className="flex items-center gap-1.5 text-[#2563eb] font-black text-sm leading-none mb-1">
                                <FileText className="w-3.5 h-3.5 stroke-[3px]" />
                                &lt;48hrs
                            </div>
                            <div className="text-[8px] font-black text-[#8c8570] uppercase tracking-widest leading-none">Reports</div>
                        </div>

                        <Button
                            onClick={() => navigate('/client/booking')}
                            className="rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white font-black text-xs h-[52px] px-8 shadow-lg shadow-green-900/20 tracking-wide transition-all hover:scale-105 active:scale-95"
                        >
                            Book Now
                        </Button>
                    </div>
                </div>

                {/* 2. MAIN MACHINED SURFACE (CLIPPED) */}
                <div
                    ref={containerRef}
                    className="absolute inset-0 transition-opacity duration-300 ease-out"
                    style={{
                        width: '100%',
                        opacity: dimensions.width > 0 ? 1 : 0,
                        backgroundColor: COLORS.bgBeige,
                        clipPath: pathData ? `path('${pathData}')` : undefined,
                        shapeRendering: 'geometricPrecision',
                        willChange: 'clip-path',
                        filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))'
                    }}
                >
                    {/* PAGE CONTENT SLOT */}
                    <div
                        className="absolute z-10"
                        style={{
                            left: '2rem',
                            right: '2rem',
                            top: `${NOTCH_DEPTH + 16}px`,
                            bottom: '2rem'
                        }}
                    >
                        <main className="h-full overflow-y-auto scrollbar-none pr-2">
                            <ErrorBoundary name="Client Portal View">
                                <Outlet />
                            </ErrorBoundary>
                        </main>
                    </div>
                </div>
            </div>
        </div>
    );
}
