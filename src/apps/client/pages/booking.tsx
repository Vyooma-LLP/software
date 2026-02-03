import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CheckCircle, ArrowRight, Cloud, Zap, Award, Sparkles } from 'lucide-react';
import { Card } from '@/core/ui/card';
import { Button } from '@/core/ui/button';
import { SURFACE, COLORS } from '../theme/constants';
import { Badge } from '@/core/ui/badge';
import { MOCK_ASSETS } from '@/core/data/mock-assets';

const SERVICE_TIERS = [
    {
        id: 'basic',
        name: 'Basic',
        pricePerMW: '₹20K',
        timePerMW: '0.75 HRS PER MW',
        icon: CheckCircle,
        iconBg: 'bg-slate-100',
        iconColor: 'text-slate-700',
        features: ['Thermal scan', 'Basic PDF report', 'Standard delivery', '7-day turnaround'],
        delivery: '7 Days',
        popular: false,
    },
    {
        id: 'advanced',
        name: 'Advanced',
        pricePerMW: '₹35K',
        timePerMW: '1.0 HRS PER MW',
        icon: Zap,
        iconBg: `bg-gradient-to-br ${COLORS.blueGradient}`,
        iconColor: 'text-white',
        features: ['Thermal + RGB imaging', 'Detailed analytics', 'Priority processing', '5-day turnaround'],
        delivery: '5 Days',
        popular: true,
    },
    {
        id: 'premium',
        name: 'Premium',
        pricePerMW: '₹50K',
        timePerMW: '1.25 HRS PER MW',
        icon: Award,
        iconBg: 'bg-purple-100',
        iconColor: 'text-purple-700',
        features: ['Full spectrum imaging', 'Live monitoring', 'Real-time alerts', '3-day turnaround'],
        delivery: '3 Days',
        popular: false,
    },
    {
        id: 'elite',
        name: 'Elite',
        pricePerMW: '₹85K',
        timePerMW: '0.33 HRS PER MW',
        icon: Sparkles,
        iconBg: 'bg-amber-100',
        iconColor: 'text-amber-700',
        features: ['Complete suite + Swarm', 'Rush delivery guaranteed', 'Expert pilot', '24-hour turnaround'],
        delivery: '1 Day',
        popular: false,
    },
];

export default function ClientBooking() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [selectedAsset, setSelectedAsset] = useState<string | null>(null);
    const [selectedTier, setSelectedTier] = useState('advanced');
    const [selectedDate, setSelectedDate] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const selectedAssetData = MOCK_ASSETS.find(a => a.id === selectedAsset);
    const selectedTierData = SERVICE_TIERS.find(t => t.id === selectedTier);

    const handleNext = () => {
        if (step < 4) setStep(step + 1);
        else {
            setIsSubmitting(true);
            setTimeout(() => navigate('/client/dashboard'), 1200);
        }
    };

    return (
        <div className="h-full flex gap-3 overflow-hidden">
            {/* LEFT: Progress Sidebar - REFACTORED FOR PREMIUM FEEL */}
            <div className="w-56 flex flex-col justify-between py-6 px-4">
                <div className="space-y-8">
                    {/* Header */}
                    <div>
                        <div className="text-[9px] font-black text-[#8c8570] uppercase tracking-widest mb-1">New Mission</div>
                        <h1 className="text-xl font-black text-[#2a261c] tracking-tight leading-none">Book<br />Inspection</h1>
                    </div>

                    {/* Progress Steps - TECHNICAL TIMELINE */}
                    <div className="relative pl-2">
                        {/* Continuous Line */}
                        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-[#d3ccb5] via-[#d3ccb5]/50 to-transparent" />

                        <div className="space-y-6">
                            {[
                                { label: 'Select Asset', num: 1, text: 'Target Selection' },
                                { label: 'Service Tier', num: 2, text: 'Mission Profile' },
                                { label: 'Logistics', num: 3, text: 'Flight Window' },
                                { label: 'Confirm', num: 4, text: 'Launch Authorization' }
                            ].map(({ label, num, text }) => {
                                const isActive = step === num;
                                const isComplete = step > num;

                                return (
                                    <div key={num} className={`relative flex items-center gap-4 group cursor-default transition-all duration-300 ${step >= num ? 'opacity-100' : 'opacity-50'}`}>
                                        {/* Dot Indicator */}
                                        <div className={`relative z-10 flex items-center justify-center transition-all duration-500
                                            ${isActive ? 'w-7 h-7' : 'w-4 h-4 ml-1.5'}
                                        `}>
                                            {/* Active Glow Ring */}
                                            {isActive && <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-75" />}

                                            {/* Core Dot Surface */}
                                            <div className={`w-full h-full rounded-full flex items-center justify-center border transition-all duration-300
                                                ${isComplete ? 'bg-green-500 border-green-600 shadow-sm' :
                                                    isActive ? 'bg-[#1e3a6e] border-[#1e3a6e] shadow-md ring-2 ring-white' :
                                                        'bg-[#f4f1e8] border-[#d3ccb5] group-hover:border-[#8c8570]'
                                                }
                                            `}>
                                                {isComplete && <CheckCircle className="w-3 h-3 text-white" />}
                                                {isActive && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                                            </div>
                                        </div>

                                        {/* Label Content */}
                                        <div className="flex-1">
                                            <div className={`text-xs font-black transition-colors ${isActive ? 'text-[#1e3a6e]' : 'text-[#2a261c]'}`}>
                                                {label}
                                            </div>
                                            {isActive && (
                                                <div className="text-[9px] text-[#8c8570] font-medium leading-tight mt-0.5 animate-in slide-in-from-left-2 fade-in duration-300">
                                                    {text}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    {/* Divider */}
                    <div className="h-px w-full bg-[#d3ccb5]/40" />

                    <Button variant="ghost" onClick={() => navigate(-1)} className="w-full justify-start gap-2 px-3 text-[#8c8570] hover:text-red-700 hover:bg-red-50 font-bold text-xs h-11 rounded-xl transition-all">
                        <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                        Abort Mission
                    </Button>
                </div>
            </div>

            {/* RIGHT: Main Content */}
            <div className="flex-1 flex flex-col gap-3 overflow-hidden">
                <Card className={`flex-1 ${SURFACE.card} p-0 overflow-hidden flex flex-col rounded-[40px]`}>
                    <div className="flex-1 overflow-hidden p-5 flex flex-col">
                        {/* STEP 1: Assets - PREMIUM GRID */}
                        {step === 1 && (
                            <div className="h-full flex flex-col gap-3 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="flex items-end justify-between border-b border-[#d3ccb5]/30 pb-3 shrink-0">
                                    <div>
                                        <h2 className="text-xl font-black text-[#2a261c] tracking-tight">Select Asset</h2>
                                        <p className="text-[10px] text-[#8c8570] font-bold uppercase tracking-wider mt-0.5">Target Site for Inspection</p>
                                    </div>
                                    <div className="px-3 py-1 bg-[#1e3a6e] text-white rounded-full text-[10px] font-black shadow-sm">
                                        {MOCK_ASSETS.length} Available
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 flex-1 content-start overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#d3ccb5] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
                                    {MOCK_ASSETS.slice(0, 4).map((asset) => (
                                        <button
                                            key={asset.id}
                                            onClick={() => setSelectedAsset(asset.id)}
                                            className={`group relative p-4 rounded-3xl border transition-all duration-200 text-left outline-none ${selectedAsset === asset.id
                                                ? 'bg-white border-[#1e3a6e] ring-1 ring-[#1e3a6e] shadow-lg shadow-blue-900/5'
                                                : 'bg-white/80 border-[#d3ccb5]/40 hover:bg-white hover:border-[#d3ccb5] hover:shadow-md'
                                                }`}
                                        >
                                            {/* Selection Indicator */}
                                            <div className={`absolute top-4 right-4 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${selectedAsset === asset.id
                                                ? 'border-[#1e3a6e] bg-[#1e3a6e] scale-100'
                                                : 'border-[#d3ccb5] bg-transparent scale-90 opacity-50 group-hover:opacity-100'
                                                }`}>
                                                {selectedAsset === asset.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                                            </div>

                                            <div className="mb-3">
                                                <div className="font-black text-sm text-[#2a261c] group-hover:text-[#1e3a6e] transition-colors truncate pr-6">{asset.name}</div>
                                                <div className="flex items-center gap-1.5 text-[9px] text-[#8c8570] font-bold mt-1">
                                                    <MapPin className="w-3 h-3" />
                                                    {asset.location}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-2">
                                                <div className={`rounded-2xl p-2 transition-colors ${selectedAsset === asset.id ? 'bg-[#1e3a6e]/5' : 'bg-[#f4f1e8]'}`}>
                                                    <div className="text-[7px] text-[#8c8570] font-black uppercase tracking-wider mb-0.5">Capacity</div>
                                                    <div className="text-xs font-black text-[#2a261c]">{asset.capacity_mw || 2.5} MW</div>
                                                </div>
                                                <div className={`rounded-2xl p-2 transition-colors ${selectedAsset === asset.id ? 'bg-[#1e3a6e]/5' : 'bg-[#f4f1e8]'}`}>
                                                    <div className="text-[7px] text-[#8c8570] font-black uppercase tracking-wider mb-0.5">Panels</div>
                                                    <div className="text-xs font-black text-[#2a261c]">{(asset.capacity_mw || 2.5) * 450}</div>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 2: Service Tiers - PREMIUM CARDS */}
                        {step === 2 && (
                            <div className="h-full flex flex-col gap-3 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="border-b border-[#d3ccb5]/30 pb-3 shrink-0">
                                    <h2 className="text-xl font-black text-[#2a261c] tracking-tight">Choose Service</h2>
                                    <p className="text-[10px] text-[#8c8570] font-bold uppercase tracking-wider mt-0.5">Inspection Depth & Deliverables</p>
                                </div>

                                <div className="grid grid-cols-2 gap-3 flex-1 content-start overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#d3ccb5] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
                                    {SERVICE_TIERS.map((tier) => {
                                        const Icon = tier.icon;
                                        const isSelected = selectedTier === tier.id;

                                        return (
                                            <button
                                                key={tier.id}
                                                onClick={() => setSelectedTier(tier.id)}
                                                className={`group relative p-0 overflow-hidden rounded-3xl border transition-all duration-200 text-left outline-none ${isSelected
                                                    ? 'bg-white border-[#1e3a6e] ring-1 ring-[#1e3a6e] shadow-xl shadow-blue-900/10'
                                                    : 'bg-white/80 border-[#d3ccb5]/40 hover:bg-white hover:border-[#d3ccb5] hover:shadow-lg'
                                                    }`}
                                            >
                                                {/* Header Strip */}
                                                <div className={`px-4 py-3 flex items-start justify-between ${isSelected ? 'bg-[#1e3a6e]/5' : 'bg-transparent'}`}>
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-9 h-9 rounded-lg ${tier.iconBg} flex items-center justify-center shadow-sm`}>
                                                            <Icon className={`w-4 h-4 ${tier.iconColor}`} />
                                                        </div>
                                                        <div>
                                                            <div className="font-black text-sm text-[#2a261c] leading-tight">{tier.name}</div>
                                                            <div className="text-[7px] font-bold text-[#8c8570] uppercase tracking-wide mt-0.5">{tier.timePerMW}</div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="font-black text-lg text-[#2a261c]">{tier.pricePerMW}</div>
                                                    </div>
                                                </div>

                                                {/* Features List */}
                                                <div className="px-4 py-3 space-y-2">
                                                    {tier.features.slice(0, 3).map((feature, idx) => ( // Show top 3 features
                                                        <div key={idx} className="flex items-start gap-2">
                                                            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 ${isSelected ? 'bg-green-100' : 'bg-gray-100'}`}>
                                                                <CheckCircle className={`w-2 h-2 ${isSelected ? 'text-green-600' : 'text-gray-400'}`} />
                                                            </div>
                                                            <span className={`text-[9px] font-bold ${isSelected ? 'text-[#2a261c]' : 'text-[#8c8570]'}`}>
                                                                {feature}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Footer strip - Delivery */}
                                                <div className={`px-4 py-2 border-t flex items-center justify-between ${isSelected ? 'border-[#1e3a6e]/10 bg-[#1e3a6e]/5' : 'border-[#d3ccb5]/20 bg-[#f9f8f4]'}`}>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="text-[7px] font-bold text-[#8c8570] uppercase">Delivery</span>
                                                        <Badge variant="outline" className="bg-white border-transparent shadow-sm text-[7px] font-black h-4 px-1.5">
                                                            {tier.delivery}
                                                        </Badge>
                                                    </div>
                                                    {tier.popular && (
                                                        <span className="text-[7px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">POPULAR</span>
                                                    )}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Schedule - PREMIUM FORM */}
                        {step === 3 && selectedAssetData && (
                            <div className="h-full grid grid-cols-[1fr_280px] gap-4 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="flex flex-col gap-4">
                                    <div className="border-b border-[#d3ccb5]/30 pb-3 shrink-0">
                                        <h2 className="text-xl font-black text-[#2a261c] tracking-tight">Schedule Inspection</h2>
                                        <p className="text-[10px] text-[#8c8570] font-bold uppercase tracking-wider mt-0.5">Flight Window & Logistics</p>
                                    </div>

                                    <div className="flex-1 bg-white rounded-3xl border border-[#d3ccb5]/40 shadow-sm p-5 space-y-5 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#d3ccb5] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-black text-[#2a261c] uppercase tracking-wider block">Select Date</label>
                                            <input
                                                type="date"
                                                value={selectedDate}
                                                onChange={(e) => setSelectedDate(e.target.value)}
                                                className="w-full h-10 rounded-2xl border border-[#d3ccb5] bg-gray-50 px-3 text-sm font-bold focus:border-[#1e3a6e] focus:bg-white focus:ring-1 focus:ring-[#1e3a6e] transition-all outline-none"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-black text-[#2a261c] uppercase tracking-wider block">Preferred Time Window</label>
                                            <div className="grid grid-cols-2 gap-2">
                                                {['Morning (08:00 - 12:00)', 'Afternoon (12:00 - 16:00)'].map((time) => (
                                                    <button key={time} className="h-10 rounded-2xl border border-[#d3ccb5]/60 hover:border-[#1e3a6e] hover:bg-blue-50/50 text-[10px] font-bold text-[#2a261c] transition-all flex flex-col items-center justify-center leading-tight">
                                                        <span>{time.split('(')[0]}</span>
                                                        <span className="text-[#8c8570] font-medium text-[8px]">{time.split('(')[1].replace(')', '')}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="pt-3 border-t border-dashed border-[#d3ccb5]/50">
                                            <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-3xl border border-amber-100/50">
                                                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                                                    <Sparkles className="w-4 h-4 text-amber-600" />
                                                </div>
                                                <div>
                                                    <div className="text-[9px] font-black text-[#2a261c]">AI Pilot Recommendation</div>
                                                    <div className="text-[9px] leading-tight text-[#8c8570] mt-0.5">Tuesday mornings have optimal lighting for this site.</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <div className="bg-gradient-to-br from-[#1e3a6e] to-[#2d4a7c] rounded-3xl p-5 text-white shadow-lg overflow-hidden relative">
                                        <div className="relative z-10">
                                            <div className="flex items-center justify-between mb-4">
                                                <div>
                                                    <div className="text-[7px] font-bold uppercase tracking-widest opacity-70">Forecast</div>
                                                    <div className="text-3xl font-black mt-0.5">24°C</div>
                                                </div>
                                                <Cloud className="w-8 h-8 text-blue-200 opacity-80" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <div className="text-xs font-bold">Clear Skies</div>
                                                <div className="text-[9px] opacity-70 font-medium">Wind: 12 km/h NW • Vis: 10km</div>
                                            </div>
                                        </div>
                                        {/* Background Decoration */}
                                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
                                    </div>

                                    <div className="bg-[#f9f8f4] rounded-3xl border border-[#d3ccb5]/30 p-4 flex-1">
                                        <div className="font-black text-xs text-[#2a261c] mb-3 flex items-center gap-2">
                                            <MapPin className="w-3.5 h-3.5 text-[#8c8570]" /> Location
                                        </div>
                                        <div className="relative w-full h-[100px] bg-white rounded-2xl border border-[#d3ccb5]/20 overflow-hidden mb-3">
                                            {/* Fake Map Pattern */}
                                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-2.5 h-2.5 bg-[#1e3a6e] rounded-full ring-4 ring-blue-500/20 animate-pulse" />
                                            </div>
                                        </div>
                                        <div className="text-xs font-bold text-[#2a261c]">{selectedAssetData.name}</div>
                                        <div className="text-[9px] text-[#8c8570]">{selectedAssetData.location}</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 4: Confirmation - TICKET STYLE */}
                        {step === 4 && selectedAssetData && selectedTierData && (
                            <div className="h-full flex flex-col items-center justify-center gap-6 animate-in fade-in zoom-in-95 duration-500">
                                <div className="text-center space-y-2">
                                    <h2 className="text-3xl font-black text-[#2a261c] tracking-tight">Ready for Launch</h2>
                                    <p className="text-xs text-[#8c8570] font-bold uppercase tracking-wide">Review & Confirm Mission</p>
                                </div>

                                <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-[#d3ccb5]/30 relative">
                                    {/* Top Decor Check */}
                                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-amber-500" />

                                    <div className="p-8 pb-6">
                                        <div className="flex justify-between items-start mb-8">
                                            <div>
                                                <div className="text-[9px] font-black text-[#8c8570] uppercase tracking-wider mb-1">Mission Target</div>
                                                <div className="text-lg font-black text-[#2a261c]">{selectedAssetData.name}</div>
                                                <div className="text-[10px] text-[#8c8570] font-medium">{selectedAssetData.location}</div>
                                            </div>
                                            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                                                <CheckCircle className="w-5 h-5 text-green-600" />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <div className="flex justify-between items-center py-2 border-b border-[#f4f1e8]">
                                                <span className="text-[10px] font-bold text-[#8c8570] uppercase">Service Class</span>
                                                <span className="text-sm font-black text-[#2a261c] bg-[#f9f8f4] px-3 py-1 rounded-md">{selectedTierData.name}</span>
                                            </div>
                                            <div className="flex justify-between items-center py-2 border-b border-[#f4f1e8]">
                                                <span className="text-[10px] font-bold text-[#8c8570] uppercase">Launch Date</span>
                                                <span className="text-sm font-black text-[#2a261c]">{selectedDate || 'Jan 15, 2026'}</span>
                                            </div>
                                            <div className="flex justify-between items-center pt-2">
                                                <span className="text-[10px] font-bold text-[#8c8570] uppercase">Est. Cost</span>
                                                <span className="text-2xl font-black text-[#2a261c]">{selectedTierData.pricePerMW}</span>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Ticket Perforation */}
                                    <div className="relative h-4 bg-[#f9f8f4] border-t border-dashed border-[#d3ccb5]">
                                        <div className="absolute -left-2 -top-2 w-4 h-4 bg-[#f2efe4] rounded-full" />
                                        <div className="absolute -right-2 -top-2 w-4 h-4 bg-[#f2efe4] rounded-full" />
                                    </div>
                                    <div className="bg-[#f9f8f4] p-4 text-center">
                                        <div className="text-[9px] font-bold text-[#8c8570] flex items-center justify-center gap-2">
                                            <Sparkles className="w-3 h-3" /> Pilot will be assigned automatically
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>

                {/* Action Bar - RESIZED FOR TOUCH & CLARITY */}
                <div className="flex justify-between items-center py-4 border-t border-[#d3ccb5]/30 mt-2">
                    <Button
                        variant="ghost"
                        onClick={() => step > 1 && setStep(step - 1)}
                        disabled={step === 1}
                        className="font-black text-xs text-[#8c8570] hover:text-[#2a261c] hover:bg-[#d3ccb5]/20 h-12 px-6 rounded-xl transition-all disabled:opacity-0"
                    >
                        ← Back
                    </Button>

                    <div className="flex gap-2">
                        {[1, 2, 3, 4].map((s) => (
                            <div key={s} className={`h-1.5 rounded-full transition-all duration-300 ${s === step ? 'w-12 bg-[#2a261c]' : 'w-1.5 bg-[#d3ccb5]'}`} />
                        ))}
                    </div>

                    <Button
                        onClick={handleNext}
                        disabled={(step === 1 && !selectedAsset) || (step === 3 && !selectedDate)}
                        className={`font-black text-xs h-12 px-8 rounded-xl shadow-lg shadow-blue-900/10 hover:shadow-xl hover:scale-105 active:scale-95 transition-all bg-gradient-to-r ${COLORS.blueGradient} disabled:opacity-30 disabled:pointer-events-none`}
                    >
                        {step === 4 ? (isSubmitting ? 'Confirming...' : 'Confirm Request') : 'Continue Step'}
                        <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
