import { Lock, Globe, Bell, CreditCard, Key, Users, Shield, Check } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/core/ui/button';
import { Badge } from '@/core/ui/badge';
import { Input } from '@/core/ui/input';

type SettingsTab = 'general' | 'security' | 'billing' | 'team';

export default function ClientSettings() {
    const [activeTab, setActiveTab] = useState<SettingsTab>('general');

    const tabs = [
        { id: 'general' as const, label: 'General', icon: Globe },
        { id: 'security' as const, label: 'Security', icon: Lock },
        { id: 'billing' as const, label: 'Billing', icon: CreditCard },
        { id: 'team' as const, label: 'Team', icon: Users },
    ];

    const invoices = [
        { id: 'INV-001', date: 'Jan 1, 2026', amount: '₹8,500', status: 'Paid' },
        { id: 'INV-002', date: 'Dec 1, 2025', amount: '₹8,500', status: 'Paid' },
        { id: 'INV-003', date: 'Nov 1, 2025', amount: '₹8,500', status: 'Paid' },
    ];

    const team = [
        { name: 'John Anderson', email: 'john@solarcorp.com', role: 'Admin', avatar: 'JA' },
        { name: 'Sarah Chen', email: 'sarah@solarcorp.com', role: 'Manager', avatar: 'SC' },
        { name: 'Mike Torres', email: 'mike@solarcorp.com', role: 'Viewer', avatar: 'MT' },
    ];

    return (
        <div className="h-full flex gap-6 overflow-hidden p-2">
            {/* Left: Tab Navigation (Wider & Taller) */}
            <div className="w-64 flex flex-col gap-2 shrink-0">

                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all font-bold text-sm ${activeTab === tab.id
                                ? 'bg-[#1e3a6e] text-white shadow-md'
                                : 'text-[#8c8570] hover:bg-white hover:shadow-sm'
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Right: Content (Spacious White Card) */}
            <div className="flex-1 bg-white rounded-[2rem] shadow-sm flex flex-col overflow-hidden border border-[#d3ccb5]/20">

                {/* GENERAL */}
                {activeTab === 'general' && (
                    <div className="p-6 space-y-5 animate-in fade-in slide-in-from-right-4 duration-300 h-full flex flex-col overflow-hidden">
                        <div className="border-b border-gray-100 pb-4 shrink-0">
                            <h2 className="text-2xl font-black text-[#2a261c]">General Settings</h2>
                            <p className="text-sm text-[#8c8570] font-medium mt-1">Manage your account preferences and workspace details.</p>
                        </div>

                        <div className="grid grid-cols-2 gap-6 shrink-0">
                            <div className="space-y-1.5">
                                <label className="text-xs font-black text-[#2a261c] uppercase tracking-wider">Company Name</label>
                                <Input defaultValue="SolarCorp Industries" className="h-10 bg-gray-50 border-transparent focus:bg-white focus:border-[#1e3a6e] transition-all rounded-xl text-sm font-medium" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-black text-[#2a261c] uppercase tracking-wider">Time Zone</label>
                                <div className="relative">
                                    <select className="flex h-10 w-full rounded-xl border-transparent bg-gray-50 px-4 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-[#1e3a6e] transition-all appearance-none outline-none">
                                        <option>Pacific Time (PT) - Los Angeles</option>
                                        <option>Eastern Time (ET) - New York</option>
                                        <option>UTC (Coordinated Universal Time)</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">▼</div>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 min-h-0 flex flex-col pt-2">
                            <h4 className="font-black text-xs uppercase tracking-wider text-[#8c8570] mb-3 flex items-center gap-2 shrink-0">
                                <Bell className="w-4 h-4" /> Notification Preferences
                            </h4>
                            <div className="grid grid-cols-2 gap-3 overflow-y-auto pr-2">
                                {['Inspection completed', 'Defects detected', 'Report ready', 'Monthly summary'].map((pref) => (
                                    <label key={pref} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors border border-transparent hover:border-gray-100 bg-white border-gray-50/50 shadow-sm">
                                        <div className="w-5 h-5 rounded-md border-2 border-[#1e3a6e] bg-[#1e3a6e] flex items-center justify-center shadow-sm shrink-0">
                                            <Check className="w-3.5 h-3.5 text-white" />
                                        </div>
                                        <span className="text-sm font-bold text-[#2a261c] truncate">{pref}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end shrink-0 border-t border-gray-100 mt-auto">
                            <Button className="h-10 px-8 rounded-xl bg-[#1e3a6e] text-white font-bold hover:bg-[#1e3a6e]/90 shadow-lg shadow-blue-900/10">Save Changes</Button>
                        </div>
                    </div>
                )}

                {/* SECURITY */}
                {activeTab === 'security' && (
                    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-300 overflow-hidden">
                        <div className="border-b border-gray-100 pb-6">
                            <h2 className="text-2xl font-black text-[#2a261c]">Security Settings</h2>
                            <p className="text-sm text-[#8c8570] font-medium mt-1">Manage passwords, 2FA, and API access keys.</p>
                        </div>

                        <div className="space-y-4 max-w-3xl">
                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-center justify-between">
                                <div>
                                    <div className="text-base font-black text-[#2a261c] mb-1">Password</div>
                                    <div className="text-xs text-[#8c8570] font-medium">Last changed 3 months ago</div>
                                </div>
                                <Button variant="outline" className="h-9 text-xs font-bold px-4 rounded-lg bg-white">
                                    Change Password
                                </Button>
                            </div>

                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-center justify-between">
                                <div>
                                    <div className="text-base font-black text-[#2a261c] mb-1 flex items-center gap-2">
                                        <Shield className="w-4 h-4 text-green-600" />
                                        Two-Factor Authentication
                                    </div>
                                    <div className="text-xs text-[#8c8570] font-medium">Adds an extra layer of security to your account</div>
                                </div>
                                <Badge className="bg-green-100 text-green-700 border-green-200 font-black text-[10px] h-6 px-3 rounded-full">
                                    ENABLED
                                </Badge>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <h4 className="font-black text-xs uppercase tracking-wider text-[#8c8570] mb-4 flex items-center gap-2">
                                <Key className="w-4 h-4" /> API Keys
                            </h4>
                            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center justify-between max-w-3xl">
                                <div>
                                    <div className="font-black text-xs text-[#2a261c] mb-1 uppercase tracking-wide">Production Key</div>
                                    <div className="text-sm text-[#8c8570] font-mono bg-white px-3 py-1 rounded border border-gray-200 shadow-sm">sk_live_51Mz...q39a</div>
                                </div>
                                <Button variant="ghost" className="h-8 text-xs font-black px-4 hover:bg-white hover:shadow-sm">
                                    Reveal Full Key
                                </Button>
                            </div>
                        </div>
                    </div>
                )}

                {/* BILLING */}
                {activeTab === 'billing' && (
                    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-300 h-full flex flex-col overflow-hidden">
                        <div className="border-b border-gray-100 pb-6 shrink-0">
                            <h2 className="text-2xl font-black text-[#2a261c]">Billing & Invoices</h2>
                            <p className="text-sm text-[#8c8570] font-medium mt-1">Manage subscription plan and view payment history.</p>
                        </div>

                        <div className="bg-[#1e3a6e] rounded-[1.5rem] p-8 text-white shadow-lg relative overflow-hidden shrink-0">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <CreditCard className="w-32 h-32" />
                            </div>
                            <div className="relative z-10 flex justify-between items-start">
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Current Plan</div>
                                    <div className="text-4xl font-black">Enterprise</div>
                                    <div className="text-sm font-medium opacity-70 mt-2">Renews automatically on Feb 1, 2026</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Next Bill</div>
                                    <div className="text-3xl font-black">₹8,500<span className="text-lg opacity-60 font-medium">/mo</span></div>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 overflow-hidden flex flex-col min-h-0">
                            <h4 className="font-black text-xs uppercase tracking-wider text-[#8c8570] mb-4 shrink-0">Invoice History</h4>
                            <div className="flex-1 overflow-hidden rounded-xl border border-gray-100">
                                <table className="w-full">
                                    <thead className="sticky top-0 bg-gray-50 z-10">
                                        <tr className="border-b border-gray-200">
                                            <th className="text-left py-4 px-6 text-xs font-black text-[#2a261c] uppercase tracking-wider">Invoice</th>
                                            <th className="text-left py-4 px-6 text-xs font-black text-[#2a261c] uppercase tracking-wider">Date</th>
                                            <th className="text-left py-4 px-6 text-xs font-black text-[#2a261c] uppercase tracking-wider">Amount</th>
                                            <th className="text-left py-4 px-6 text-xs font-black text-[#2a261c] uppercase tracking-wider">Status</th>
                                            <th className="text-right py-4 px-6 text-xs font-black text-[#2a261c] uppercase tracking-wider">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {invoices.map((inv) => (
                                            <tr key={inv.id} className="hover:bg-gray-50 transition-colors group">
                                                <td className="py-4 px-6 font-bold text-sm text-[#2a261c]">{inv.id}</td>
                                                <td className="py-4 px-6 text-sm text-[#8c8570] font-medium">{inv.date}</td>
                                                <td className="py-4 px-6 font-bold text-sm text-[#2a261c]">{inv.amount}</td>
                                                <td className="py-4 px-6">
                                                    <Badge className="bg-green-100 text-green-700 border-green-200 font-black text-[10px] h-6 px-3 rounded-full">
                                                        {inv.status}
                                                    </Badge>
                                                </td>
                                                <td className="py-4 px-6 text-right">
                                                    <Button variant="ghost" className="h-8 text-xs font-bold px-4 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200">
                                                        Download PDF
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* TEAM */}
                {activeTab === 'team' && (
                    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-300 overflow-hidden">
                        <div className="border-b border-gray-100 pb-6 flex justify-between items-end">
                            <div>
                                <h2 className="text-2xl font-black text-[#2a261c]">Team Members</h2>
                                <p className="text-sm text-[#8c8570] font-medium mt-1">Manage access permissions and invite new members.</p>
                            </div>
                            <Button className="h-10 px-6 rounded-xl bg-[#1e3a6e] text-white font-bold hover:bg-[#1e3a6e]/90 shadow-lg shadow-blue-900/10">
                                + Invite Member
                            </Button>
                        </div>

                        <div className="space-y-3">
                            {team.map((member) => (
                                <div key={member.email} className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-all group">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-sm group-hover:scale-105 transition-transform">
                                        {member.avatar}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-bold text-sm text-[#2a261c]">{member.name}</div>
                                        <div className="text-xs text-[#8c8570] font-medium">{member.email}</div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Badge className="bg-gray-100 text-[#2a261c] border-gray-200 font-bold text-[10px] h-7 px-3 rounded-full">
                                            {member.role.toUpperCase()}
                                        </Badge>
                                        <Button variant="ghost" className="h-9 text-xs font-bold px-4 rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700">
                                            Remove
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
