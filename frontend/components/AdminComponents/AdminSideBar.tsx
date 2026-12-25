"use client";
import React, { SetStateAction } from "react";
import { VscCircleLargeFilled } from "react-icons/vsc";

const AdminSideBar = ({
  tabs,
  setSection,
  section,
}: {
  tabs: React.ReactNode[];
  setSection: React.Dispatch<SetStateAction<number>>;
  section: number;
}) => {
  return (
    <aside className="bg-slate-900 text-teal-100 w-56 min-h-full p-3 flex-shrink-0">
      <div className="flex flex-col space-y-2">
        {tabs.map((tab, index) => (
          <button
            type="button"
            key={index}
            onClick={() => setSection(index)}
            className={`px-3 py-2.5 flex items-center justify-between rounded-xl font-medium text-sm transition-colors ${
              section === index
                ? "bg-teal-600 text-white shadow-sm"
                : "text-teal-100/80 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="truncate">{tab}</span>
            {section === index && <VscCircleLargeFilled className="text-teal-200 flex-shrink-0" />}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default AdminSideBar;
