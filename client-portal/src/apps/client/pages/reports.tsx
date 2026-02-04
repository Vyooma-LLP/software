import { FileText, Flame, AlertTriangle, BarChart3 } from 'lucide-react';
import { Button } from '@/core/ui/button';
import { MOCK_INSPECTIONS } from '@/core/data/mock-inspections';
import { Badge } from '@/core/ui/badge';

const REPORT_TYPES = [
    {
        id: 'inspections',
        name: 'Inspection Reports',
        count: 24,
        icon: FileText,
        color: 'bg-blue-600', // Solid color for clean look or keep gradient
        iconBg: 'bg-blue-100/50',
        description: 'Standard drone inspections'
    },
    {
        id: 'thermal',
        name: 'Thermal Analysis',
        count: 12,
        icon: Flame,
        color: 'text-orange-600',
        iconBg: 'bg-orange-100/50',
        description: 'Heat mapping & anomalies'
    },
    {
        id: 'defects',
        name: 'Defect Detection',
        count: 8,
        icon: AlertTriangle,
        color: 'text-red-600',
        iconBg: 'bg-red-100/50',
        description: 'AI-powered issue tracking'
    },
    {
        id: 'analytics',
        name: 'Health Analytics',
        count: 16,
        icon: BarChart3,
        color: 'text-green-600',
        iconBg: 'bg-green-100/50',
        description: 'Performance metrics'
    },
];

export default function ClientReports() {
    return (
        <div className="h-full flex flex-col gap-6 p-2 overflow-hidden">
            {/* Page Header REMOVED (Handled by Layout Notch) */}

            <div className="flex-1 flex flex-row gap-6 overflow-hidden">
                {/* LEFT (now RIGHT) COLUMN MOVED TO POS 2 */}

                {/* RIGHT (now LEFT) COLUMN: Main Reports Table (Clean Spade Card) */}
                <div className="flex-1 bg-white rounded-[2rem] shadow-sm flex flex-col overflow-hidden border border-[#d3ccb5]/20">
                    {/* Header Toolbar */}
                    <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-8">
                            <div className="text-xs font-black text-[#2a261c] uppercase tracking-wider">Recent Reports</div>
                            <div className="flex items-center gap-2 bg-[#f5f3ed] p-1 rounded-full">
                                {['All', 'Pending', 'Complete', 'Archived'].map((filter) => (
                                    <button
                                        key={filter}
                                        className={`px-4 py-1.5 rounded-full text-[10px] font-bold transition-all ${filter === 'All'
                                            ? 'bg-[#2a261c] text-white shadow-sm'
                                            : 'bg-transparent text-[#8c8570] hover:text-[#2a261c]'
                                            }`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="text-[9px] text-[#8c8570] font-bold">Showing 1-10 of 60</div>
                    </div>

                    {/* Table */}
                    <div className="flex-1 overflow-hidden p-2">
                        <table className="w-full">
                            <thead className="sticky top-0 bg-white z-10">
                                <tr>
                                    <th className="text-left py-4 px-6 text-[9px] font-black uppercase tracking-wider text-[#8c8570]/70">Report</th>
                                    <th className="text-left py-4 px-6 text-[9px] font-black uppercase tracking-wider text-[#8c8570]/70">Asset</th>
                                    <th className="text-left py-4 px-6 text-[9px] font-black uppercase tracking-wider text-[#8c8570]/70">Date</th>
                                    <th className="text-left py-4 px-6 text-[9px] font-black uppercase tracking-wider text-[#8c8570]/70">Status</th>
                                    <th className="text-left py-4 px-6 text-[9px] font-black uppercase tracking-wider text-[#8c8570]/70">Defects</th>
                                    <th className="text-right py-4 px-6 text-[9px] font-black uppercase tracking-wider text-[#8c8570]/70">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-dashed divide-gray-100">
                                {MOCK_INSPECTIONS.slice(0, 8).map((inspection) => (
                                    <tr key={inspection.id} className="group hover:bg-[#faf9f6] transition-colors">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-gray-100">
                                                    <FileText className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-[11px] text-[#2a261c]">Inspection Report</div>
                                                    <div className="text-[9px] text-[#8c8570] font-medium tracking-wide">#{inspection.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 font-semibold text-[11px] text-[#2a261c]">{inspection.asset_id || 'Solar Farm Alpha'}</td>
                                        <td className="py-4 px-6 text-[11px] text-[#8c8570] font-medium">{new Date(inspection.date).toLocaleDateString()}</td>
                                        <td className="py-4 px-6">
                                            <span className={`${inspection.status === 'completed' ? 'bg-green-100/60 text-green-700' :
                                                inspection.status === 'processing' ? 'bg-blue-100/60 text-blue-700' :
                                                    'bg-orange-100/60 text-orange-700'
                                                } font-black text-[9px] py-1 px-3 rounded-full uppercase tracking-wide inline-block`}>
                                                {inspection.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-[11px] font-semibold text-teal-600">None</td>
                                        <td className="py-4 px-6 text-right">
                                            <Button variant="ghost" className="h-8 px-4 text-[10px] font-black hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-100 rounded-lg">
                                                View
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer / Pagination */}
                    <div className="px-8 py-4 border-t border-gray-100 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="text-[9px] font-bold text-[#2a261c] whitespace-nowrap">48 Complete</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                <span className="text-[9px] font-bold text-[#2a261c] whitespace-nowrap">8 Processing</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-orange-500" />
                                <span className="text-[9px] font-bold text-[#2a261c] whitespace-nowrap">4 Pending</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="text-[10px] font-black text-[#8c8570] hover:text-[#2a261c] transition-colors">- Prev</button>
                            <div className="flex items-center gap-1">
                                <button className="w-6 h-6 rounded-md bg-[#2a261c] text-white text-[9px] font-black shadow-sm">1</button>
                                <button className="w-6 h-6 rounded-md text-[#8c8570] text-[9px] font-black hover:bg-gray-50">6</button>
                            </div>
                            <button className="text-[10px] font-black text-[#2a261c]">Next -</button>
                        </div>
                    </div>
                </div>

                {/* LEFT (now RIGHT) COLUMN: Vertical Header Cards (Premium Rounded Pills) - No Scroll */}
                <div className="w-72 flex flex-col gap-3 shrink-0 h-full overflow-hidden">
                    {REPORT_TYPES.map((type) => {
                        const Icon = type.icon;
                        // Reference image shows uniform style.
                        return (
                            <div
                                key={type.id}
                                className="relative bg-white rounded-[1.75rem] p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group border border-transparent hover:border-[#d3ccb5]/20 flex-1 flex flex-col justify-center"
                            >
                                <div className="absolute top-4 right-4">
                                    <Badge className="bg-[#f5f3ed] text-[#2a261c] font-black text-[9px] h-5 min-w-[1.25rem] flex items-center justify-center rounded-full border-0">
                                        {type.count}
                                    </Badge>
                                </div>

                                <div className="flex flex-col gap-2">
                                    {/* Icon Circle */}
                                    <div className={`w-9 h-9 rounded-full ${type.id === 'inspections' ? 'bg-blue-500' :
                                        type.id === 'thermal' ? 'bg-orange-500' :
                                            type.id === 'defects' ? 'bg-red-500' : 'bg-green-500'
                                        } flex items-center justify-center shadow-sm`}>
                                        <Icon className="w-4 h-4 text-white" />
                                    </div>

                                    <div>
                                        <div className="font-black text-xs text-[#2a261c] group-hover:text-black transition-colors">{type.name}</div>
                                        <div className="text-[9px] text-[#8c8570] font-medium mt-0.5 leading-tight">{type.description}</div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}
