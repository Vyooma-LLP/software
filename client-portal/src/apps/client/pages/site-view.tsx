import { Activity, Calendar, Zap, Battery, AlertTriangle } from "lucide-react"
import { Badge } from "@/core/ui/badge"
import { Card } from "@/core/ui/card"
import { Button } from "@/core/ui/button"
import { SURFACE } from '../theme/constants'

export default function ClientSiteView() {
    const healthData = [
        { month: 'Jan', score: 58 },
        { month: 'Feb', score: 75 },
        { month: 'Mar', score: 62 },
        { month: 'Apr', score: 78 },
        { month: 'May', score: 88 },
        { month: 'Jun', score: 98 },
    ];

    return (
        <div className="h-full flex flex-col gap-4 overflow-hidden p-1">
            {/* Site Header moved to Layout Global Notch */}

            {/* ZONE 1: SYSTEM STATUS (HERO - FULL WIDTH) */}
            {/* "Is something wrong right now?" - Immediate emotional tone */}
            <Card className={`${SURFACE.card} p-5 shrink-0 flex items-center justify-between shadow-lg border-l-4 border-l-green-500`}>
                <div className="flex items-center gap-6">
                    <div>
                        <h4 className="font-black text-lg text-[#2a261c] leading-none">System Status</h4>
                        <div className="flex items-center gap-2 mt-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-green-500/50 shadow-sm" />
                            <span className="text-xs font-bold text-green-700 uppercase tracking-wider">Operational</span>
                        </div>
                    </div>
                    <div className="h-8 w-px bg-[#d3ccb5]/40" />
                    <div className="flex gap-8">
                        <div>
                            <div className="text-[9px] font-bold text-[#8c8570] uppercase tracking-wider mb-0.5">Overall Health</div>
                            <div className="text-xl font-black text-[#2a261c]">98.2% <span className="text-xs font-black text-green-600 bg-green-50 px-1.5 py-0.5 rounded ml-1">Excellent</span></div>
                        </div>
                        <div>
                            <div className="text-[9px] font-bold text-[#8c8570] uppercase tracking-wider mb-0.5">Power Output</div>
                            <div className={`text-xl font-black ${(2.45 / 2.5) * 100 > 90 ? 'text-green-600' :
                                    (2.45 / 2.5) * 100 > 75 ? 'text-orange-600' : 'text-red-600'
                                }`}>
                                2.45 MW
                            </div>
                        </div>
                        <div>
                            <div className="text-[9px] font-bold text-[#8c8570] uppercase tracking-wider mb-0.5">Maintenance</div>
                            <div className="text-xl font-black text-orange-600 flex items-center gap-2">3 <span className="text-[9px] text-orange-600/80 font-bold uppercase tracking-wide">Pending</span></div>
                        </div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-[9px] font-bold text-[#8c8570] uppercase tracking-wider mb-0.5">Next Inspection</div>
                    <div className="text-sm font-black text-[#2a261c]">Jan 20, 2026</div>
                </div>
            </Card>

            {/* MAIN CONTENT SPLIT: ISSUES (DOMINANT) vs TREND (SECONDARY) */}
            <div className="flex-1 min-h-0 grid grid-cols-12 gap-4">

                {/* ZONE 2: ACTIVE ISSUES (PRIMARY CONTENT - 8 COLS) */}
                {/* "What needs action today?" - This dominates the page */}
                <div className="col-span-8 flex flex-col gap-4">
                    <Card className={`${SURFACE.card} flex-1 flex flex-col overflow-hidden border-orange-100/50 shadow-xl`}>
                        <div className="p-5 pb-3 flex justify-between items-center border-b border-[#f4f1e8]">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-red-50 rounded-lg">
                                    <AlertTriangle className="w-5 h-5 text-red-600" />
                                </div>
                                <div>
                                    <h4 className="font-black text-xl text-[#2a261c]">Active Issues</h4>
                                    <p className="text-[10px] text-[#8c8570] font-bold uppercase tracking-wide">3 Items Require Attention</p>
                                </div>
                            </div>
                            <Button className="h-9 px-4 text-xs font-black bg-[#2a261c] text-white hover:bg-[#403b2c] shadow-lg shadow-black/10 rounded-xl">
                                Resolve All Issues
                            </Button>
                        </div>

                        <div className="flex-1 overflow-auto p-4 space-y-3 bg-[#fdfcf9]">
                            {/* Issue 1 - CRITICAL */}
                            <div className="bg-white rounded-2xl p-4 border border-red-100 shadow-sm flex items-center gap-4 group hover:border-red-200 hover:shadow-md transition-all cursor-pointer">
                                <div className="w-1.5 h-12 bg-red-500 rounded-full" />
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <h5 className="font-black text-sm text-[#2a261c]">Hotspot Detected</h5>
                                        <Badge variant="destructive" className="h-5 px-2 text-[9px] font-black tracking-wide">CRITICAL</Badge>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs">
                                        <span className="font-bold text-[#8c8570]">Row 4, Panel 12</span>
                                        <span className="font-black text-red-600 bg-red-50 px-1.5 rounded">+15°C above avg</span>
                                    </div>
                                </div>
                                <Button size="sm" variant="ghost" className="text-xs font-bold text-[#8c8570] hover:text-[#2a261c] hover:bg-slate-100">Review →</Button>
                            </div>

                            {/* Issue 2 - MAJOR */}
                            <div className="bg-white rounded-2xl p-4 border border-orange-100 shadow-sm flex items-center gap-4 group hover:border-orange-200 hover:shadow-md transition-all cursor-pointer">
                                <div className="w-1.5 h-12 bg-orange-500 rounded-full" />
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <h5 className="font-black text-sm text-[#2a261c]">Glass Damage</h5>
                                        <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-0 h-5 px-2 text-[9px] font-black tracking-wide">MAJOR</Badge>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs">
                                        <span className="font-bold text-[#8c8570]">Row 2, Panel 88</span>
                                        <span className="font-bold text-orange-600 bg-orange-50 px-1.5 rounded">Physical crack</span>
                                    </div>
                                </div>
                                <Button size="sm" variant="ghost" className="text-xs font-bold text-[#8c8570] hover:text-[#2a261c] hover:bg-slate-100">Review →</Button>
                            </div>

                            {/* Issue 3 - MINOR */}
                            <div className="bg-white rounded-2xl p-4 border border-blue-100 shadow-sm flex items-center gap-4 group hover:border-blue-200 hover:shadow-md transition-all cursor-pointer">
                                <div className="w-1.5 h-12 bg-blue-500 rounded-full" />
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <h5 className="font-black text-sm text-[#2a261c]">Soiling Detected</h5>
                                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-0 h-5 px-2 text-[9px] font-black tracking-wide">MINOR</Badge>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs">
                                        <span className="font-bold text-[#8c8570]">Sector C</span>
                                        <span className="font-bold text-blue-600 bg-blue-50 px-1.5 rounded">Cleaning Recommended</span>
                                    </div>
                                </div>
                                <Button size="sm" variant="ghost" className="text-xs font-bold text-[#8c8570] hover:text-[#2a261c] hover:bg-slate-100">Review →</Button>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* RIGHT COLUMN: TREND + KPIs (SECONDARY - 4 COLS) */}
                <div className="col-span-4 flex flex-col gap-4">
                    {/* ZONE 3: COMPACT KPI STRIP (Vertical Stack for this layout) */}
                    <div className="grid grid-cols-2 gap-3">
                        <Card className={`${SURFACE.card} p-3 flex flex-col items-center justify-center text-center gap-1 hover:border-green-200 transition-colors`}>
                            <Zap className="w-5 h-5 text-green-600 mb-1" />
                            <div className="text-[9px] font-bold text-[#8c8570] uppercase">Capacity</div>
                            <div className="text-base font-black text-[#2a261c]">2.5 MW</div>
                        </Card>
                        <Card className={`${SURFACE.card} p-3 flex flex-col items-center justify-center text-center gap-1`}>
                            <Activity className="w-5 h-5 text-blue-600 mb-1" />
                            <div className="text-[9px] font-bold text-[#8c8570] uppercase">Panels</div>
                            <div className="text-base font-black text-[#2a261c]">8,420</div>
                        </Card>
                        <Card className={`${SURFACE.card} p-3 flex flex-col items-center justify-center text-center gap-1`}>
                            <Battery className="w-5 h-5 text-purple-600 mb-1" />
                            <div className="text-[9px] font-bold text-[#8c8570] uppercase">Efficiency</div>
                            <div className="text-base font-black text-[#2a261c]">98.2%</div>
                        </Card>
                        <Card className={`${SURFACE.card} p-3 flex flex-col items-center justify-center text-center gap-1`}>
                            <Calendar className="w-5 h-5 text-orange-600 mb-1" />
                            <div className="text-[9px] font-bold text-[#8c8570] uppercase">Last</div>
                            <div className="text-base font-black text-[#2a261c]">2d ago</div>
                        </Card>
                    </div>

                    {/* ZONE 4: TREND (STYLED AS "MONTHLY SAVINGS") */}
                    <Card className={`${SURFACE.card} p-5 flex-1 flex flex-col`}>
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="font-black text-sm text-[#2a261c]">Health Trend</h4>
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-0 h-5 px-2 text-[10px] font-black tracking-wide">
                                +13.2%
                            </Badge>
                        </div>

                        <div className="flex-1 w-full min-h-0 flex items-end gap-2">
                            {healthData.map((data, idx) => (
                                <div key={idx} className="flex-1 h-full flex flex-col justify-end items-center gap-1 group cursor-pointer relative">
                                    {/* Floating Hover Value - BLACK TOOLTIP (ABSOLUTE to prevent layout shift) */}
                                    <div className="absolute top-0 left-0 w-full flex justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-10 pointer-events-none">
                                        <div className="relative bg-[#1a1812] text-white text-[10px] font-black px-2.5 py-1.5 rounded-lg shadow-xl shadow-black/20 whitespace-nowrap">
                                            ₹{data.score}K
                                            {/* Tooltip Arrow */}
                                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1a1812] rotate-45" />
                                        </div>
                                    </div>

                                    <div
                                        className={`w-full bg-[#2d4a7c] rounded-t-[1.5rem] transition-all duration-500 relative overflow-hidden`}
                                        style={{ height: `${Math.max(15, (data.score - 40) * 1.2)}%` }}
                                    >
                                        {/* Default Gloss */}
                                        <div className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-white/10 to-transparent rounded-t-[1.5rem]" />

                                        {/* HOVER GLOW: Strong White Gradient Overlay mimicking the reference 'lit top' */}
                                        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#7aa2f7] to-[#2d4a7c] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                    <span className="text-[10px] font-bold text-[#8c8570] group-hover:text-[#2a261c] transition-colors">{data.month.slice(0, 3)}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
