import React from 'react';
import { tenant } from '../tenantConfig';

const sectors = [
    {
        title: "PEST CONTROL FOR HOME",
        image: "/home_sector.png"
    },
    {
        title: "PEST CONTROL FOR OFFICE",
        image: "/office_sector.png"
    },
    {
        title: "PEST CONTROL FOR FACTORY",
        image: "/factory_sector.png"
    },
    {
        title: "PEST CONTROL FOR HOTELS",
        image: "/hotel_sector.png"
    }
];

export const SectorsStrip = () => {
    return (
        <section className="bg-[#cdcdcd] border-y-4 border-[#333] overflow-hidden w-full">
            <div className="w-full flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-[#a9a9a9]">
                {sectors.map((sector, idx) => (
                    <div key={idx} className="flex flex-1 items-center p-3 gap-4 hover:bg-[#d8d8d8] transition-colors duration-200">
                        {/* Image Box */}
                        <div className="shrink-0 w-24 h-24 overflow-hidden border border-[#999] shadow-sm">
                            <img
                                src={sector.image}
                                alt={sector.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Context Box */}
                        <div className="flex flex-col justify-center h-full">
                            <h3 className="text-[#333] font-bold text-sm lg:text-base leading-tight uppercase max-w-[120px] mb-2 font-sans tracking-tight">
                                {sector.title}
                            </h3>
                            <a
                                href={tenant.phoneFull}
                                className="inline-flex w-fit items-center justify-center px-4 py-1.5 text-xs font-medium text-[#333] bg-gradient-to-b from-white to-[#e0e0e0] border border-[#a0a0a0] rounded shadow-sm hover:from-white hover:to-gray-100 active:scale-95 transition-all"
                            >
                                Click to Call
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
