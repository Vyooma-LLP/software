import { Mail, Phone, MapPin, CreditCard, TrendingUp, FileText, Award, Calendar } from 'lucide-react';
import { Button } from '@/core/ui/button';
import { Badge } from '@/core/ui/badge';

export default function ClientProfile() {
    const user = {
        name: 'John Anderson',
        email: 'john.anderson@solarcorp.com',
        phone: '+1 (555) 123-4567',
        company: 'SolarCorp Industries',
        role: 'Asset Manager',
        avatar_initials: 'JA',
        memberSince: 'Jan 2024',
        plan: 'Enterprise',
    };

    const stats = [
        { label: 'Inspections', value: '42', icon: FileText, color: 'bg-blue-500' },
        { label: 'Sites Managed', value: '8', icon: MapPin, color: 'bg-green-500' },
        { label: 'Data Analyzed', value: '142 GB', icon: TrendingUp, color: 'bg-purple-500' },
        { label: 'Account Age', value: '11 mo', icon: Calendar, color: 'bg-orange-500' },
    ];

    const activities = [
        { action: 'Booked inspection', asset: 'Nevada Solar One', time: '2 hours ago' },
        { action: 'Downloaded report', asset: 'Phoenix Farm', time: '1 day ago' },
        { action: 'Updated settings', asset: null, time: '3 days ago' },
        { action: 'Added new site', asset: 'Desert Power', time: '1 week ago' },
    ];

    return (
        <div className="h-full flex flex-col gap-6 p-2 overflow-hidden">
            {/* Page Header */}
            {/* Page Header REMOVED */}

            <div className="flex-1 flex flex-row gap-6 overflow-hidden">
                {/* LEFT COLUMN: Main Profile + Activity (Flex-2) */}
                <div className="flex-[2] flex flex-col gap-6 overflow-hidden">

                    {/* Hero Profile Card */}
                    <div className="bg-white rounded-[1.75rem] shadow-sm overflow-hidden relative shrink-0">
                        {/* Dark Blue Banner */}
                        <div className="h-28 bg-[#1e3a6e] relative">
                            <div className="absolute top-4 right-6 flex items-center gap-3">
                                <Button
                                    className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/20 font-bold text-[10px] h-7 px-3 rounded-full transition-all flex items-center gap-1.5"
                                    onClick={() => console.log('Edit Profile Clicked')}
                                >
                                    <span>Edit Profile</span>
                                </Button>
                                <Badge className="bg-white/10 backdrop-blur-md text-white border-white/20 font-black text-[9px] px-3 py-1 uppercase tracking-wide">
                                    {user.plan}
                                </Badge>
                            </div>
                        </div>

                        {/* Avatar & Content */}
                        <div className="px-8 pb-8 flex justify-between items-end relative">
                            <div className="flex flex-col">
                                {/* Overlapping Avatar */}
                                <div className="w-20 h-20 rounded-full bg-[#1e3a6e] border-4 border-white -mt-10 flex items-center justify-center text-xl font-bold text-white shadow-sm z-10">
                                    {user.avatar_initials}
                                </div>

                                <div className="mt-4">
                                    <h2 className="text-xl font-black text-[#2a261c]">{user.name}</h2>
                                    <p className="text-[11px] text-[#8c8570] font-medium mt-0.5">{user.role} at {user.company}</p>

                                    <div className="flex items-center gap-4 mt-3">
                                        <div className="flex items-center gap-1.5 text-[10px] text-[#8c8570]">
                                            <Mail className="w-3 h-3" />
                                            {user.email}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[10px] text-[#8c8570]">
                                            <Phone className="w-3 h-3" />
                                            {user.phone}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="text-right pb-1">
                                <div className="text-[9px] text-[#8c8570] font-bold uppercase tracking-wider">Member Since</div>
                                <div className="text-sm font-black text-[#2a261c] mt-0.5">{user.memberSince}</div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity Card */}
                    <div className="bg-white rounded-[1.75rem] shadow-sm p-6 flex-1 flex flex-col overflow-hidden">
                        <h3 className="text-[10px] font-black text-[#8c8570] uppercase tracking-wider mb-4">Recent Activity</h3>
                        <div className="space-y-6 flex-1 overflow-auto pr-2">
                            {activities.map((activity, idx) => (
                                <div key={idx} className="flex gap-4 group">
                                    <div className="flex flex-col items-center">
                                        <div className="w-2 h-2 rounded-full bg-[#2a261c] mt-1.5 shadow-sm group-hover:scale-125 transition-transform" />
                                        {idx !== activities.length - 1 && <div className="w-[1px] h-full bg-gray-100 my-1" />}
                                    </div>
                                    <div className="flex-1 pb-2">
                                        <div className="font-bold text-[11px] text-[#2a261c]">{activity.action}</div>
                                        {activity.asset && <div className="text-[10px] text-[#8c8570] mt-0.5">{activity.asset}</div>}
                                    </div>
                                    <div className="text-[9px] text-[#8c8570] font-medium mt-1.5">{activity.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* RIGHT COLUMN: Stats + Plan (Flex-1) */}
                <div className="flex-[1] flex flex-col gap-6 min-w-[280px]">

                    {/* Stats Grid (2x2) */}
                    <div className="grid grid-cols-2 gap-4">
                        {stats.map((stat) => {
                            const Icon = stat.icon;
                            return (
                                <div key={stat.label} className="bg-white rounded-[1.25rem] p-5 shadow-sm flex flex-col gap-3">
                                    <div className={`w-8 h-8 rounded-full ${stat.color} flex items-center justify-center text-white shadow-sm`}>
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <div className="text-xl font-black text-[#2a261c]">{stat.value}</div>
                                        <div className="text-[8px] text-[#8c8570] font-bold uppercase tracking-wide mt-1">{stat.label}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Enterprise Plan Card (Dark Blue) */}
                    <div className="bg-[#1e3a6e] rounded-[1.75rem] p-6 text-white flex-1 flex flex-col relative overflow-hidden shadow-lg">
                        <div className="absolute top-4 right-4 opacity-20">
                            <CreditCard className="w-16 h-16" />
                        </div>

                        <div className="mb-6 relative z-10">
                            <div className="text-[9px] font-bold uppercase tracking-wider opacity-80 mb-1">Current Plan</div>
                            <h2 className="text-2xl font-black">Enterprise</h2>
                        </div>

                        <div className="space-y-2 mb-8 relative z-10">
                            <div className="flex justify-between text-[9px] font-medium">
                                <span className="opacity-80">Monthly Usage</span>
                                <span>42/50 Inspections</span>
                            </div>
                            <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                                <div className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" style={{ width: '84%' }} />
                            </div>
                        </div>

                        <div className="space-y-3 relative z-10 flex-1">
                            <div className="flex items-center gap-2 text-[10px]">
                                <Award className="w-3.5 h-3.5 opacity-80" />
                                <span className="font-medium">Unlimited 3D models</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px]">
                                <Award className="w-3.5 h-3.5 opacity-80" />
                                <span className="font-medium">Priority support</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px]">
                                <Award className="w-3.5 h-3.5 opacity-80" />
                                <span className="font-medium">API access</span>
                            </div>
                        </div>

                        <Button className="w-full bg-white text-[#1e3a6e] hover:bg-white/90 font-black text-[10px] h-9 rounded-xl shadow-lg mt-auto relative z-10">
                            Upgrade Plan
                        </Button>
                    </div>

                </div>
            </div>
        </div>
    );
}
