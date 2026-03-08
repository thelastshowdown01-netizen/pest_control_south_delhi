import React from 'react';
import { Target, Bug, Rat, Flame, BugOff } from 'lucide-react';
import { tenant } from '../tenantConfig';

export const CustomBrandLogo = () => {
    return (
        <div className="flex items-center gap-4 py-1 px-4 bg-gradient-to-r from-[#e60000] to-[#b30000] rounded-sm overflow-hidden select-none" style={{ minWidth: '340px' }}>

            {/* Target Reticle & Bugs */}
            <div className="relative flex-shrink-0 w-16 h-16 rounded-full border-[3px] border-white flex items-center justify-center bg-white/10">
                {/* Crosshairs */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-[2px] bg-red-600/50 absolute"></div>
                    <div className="h-full w-[2px] bg-red-600/50 absolute"></div>
                </div>
                {/* Red Target Circles */}
                <div className="absolute inset-2 border-[2px] border-[#e60000] rounded-full"></div>
                <div className="absolute inset-4 border-[2px] border-[#e60000] rounded-full"></div>

                {/* Pest Icons in Quadrants */}
                <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 p-[6px] gap-[2px]">
                    <div className="flex items-center justify-center"><Bug size={14} className="text-black drop-shadow-md" /></div>
                    <div className="flex items-center justify-center"><Rat size={14} className="text-black drop-shadow-md" /></div>
                    <div className="flex items-center justify-center"><Flame size={14} className="text-black drop-shadow-md" /></div>
                    <div className="flex items-center justify-center"><BugOff size={14} className="text-black drop-shadow-md" /></div>
                </div>
            </div>

            {/* Text Content */}
            <div className="flex flex-col text-white">
                <h1 className="font-extrabold text-2xl tracking-tighter leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]" style={{ fontFamily: "'Arial Black', Impact, sans-serif" }}>
                    PEST CONTROL DELHI NCR
                </h1>
                <p className="text-[11px] font-medium tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]" style={{ fontFamily: "Arial, sans-serif", marginTop: "-2px" }}>
                    Our Branches Are in Delhi, Gurgaon, Noida Faridabad, Ghaziabad
                </p>
            </div>

        </div>
    );
};
