// "use client";
// import { FC, useState } from "react";
// import { Button } from "@mui/material";

// interface tabType {
//   tabsData: any;
//   showFilterOptions: false;
//   filterOptions: any;
//   onFilterSelect: any;
// }

// const Tabs:FC<tabType> = ({
//   tabsData = [],
//   showFilterOptions = false,
//   filterOptions = [],
//   onFilterSelect,
// }) => {
//   const [activeTab, setActiveTab] = useState(0);
//   // const [selectedFilter, setSelectedFilter] = useState(filterOptions[0]);
//   const [selectedFilter, setSelectedFilter] = useState(null);

//   if (!tabsData.length) {
//     return <p>No tabs available</p>;
//   }

//   return (
//     <div>
//       {/* Tabs Navigation + Filters */}
//       <div className="d_flexBetween tabsCol">
//         {/* Tabs */}
//         <div className="tabs-nav">
//           {tabsData.map((tab, index) => {
//             console.log("tab", tab);
//             return (
//               <button
//                 key={index}
//                 className={`tab-btn ${activeTab === index ? "active" : ""}`}
//                 onClick={() => {
//                   setActiveTab(index);
//                   tab.onClick();
//                 }}
//               >
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>

//         {/* Filter Options */}
//         {showFilterOptions && filterOptions.length > 0 && (
//           <div className="filterOptions d_flex">
//             {filterOptions.map((filter) => (
//               <Button
//                 key={filter}
//                 className={selectedFilter === filter ? "active" : ""}
//                 onClick={() => {
//                   setSelectedFilter(filter);
//                   onFilterSelect?.(filter);
//                 }}
//               >
//                 {filter}
//               </Button>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Tabs Content */}
//       <div className="tab-content">
//         {tabsData[activeTab]?.content || <p>No content available</p>}
//       </div>
//     </div>
//   );
// };

// export default Tabs;
"use client";
import { FC, useState } from "react";
import { Button } from "@mui/material";

interface tabType {
  tabsData: { label: string; content: JSX.Element }[];
  showFilterOptions?: boolean;
  filterOptions?: string[];
  onFilterSelect?: (filter: string) => void;
  onTabChange?: (label: string) => void;
}

const Tabs: FC<tabType> = ({
  tabsData = [],
  showFilterOptions = false,
  filterOptions = [],
  onFilterSelect,
  onTabChange,
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  if (!tabsData.length) {
    return <p>No tabs available</p>;
  }

  return (
    <div>
      {/* Tabs Navigation + Filters */}
      <div className="d_flexBetween tabsCol">
        {/* Tabs */}
        <div className="tabs-nav">
          {tabsData.map((tab, index) => (
            <button
              key={index}
              className={`tab-btn ${activeTab === index ? "active" : ""}`}
              onClick={() => {
                setActiveTab(index);
                onTabChange?.(tab.label); // ✅ Notify parent which tab was clicked
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Filter Options */}
        {showFilterOptions && filterOptions.length > 0 && (
          <div className="filterOptions d_flex">
            {filterOptions.map((filter) => (
              <Button
                key={filter}
                className={selectedFilter === filter ? "active" : ""}
                onClick={() => {
                  setSelectedFilter(filter);
                  onFilterSelect?.(filter);
                }}
              >
                {filter}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Tabs Content */}
      <div className="tab-content">
        {tabsData[activeTab]?.content || <p>No content available</p>}
      </div>
    </div>
  );
};

export default Tabs;
