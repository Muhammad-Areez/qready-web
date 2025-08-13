// import React, { useState, useMemo } from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import Image from "next/image";
// import images from "../../../public/assets/images";
// import { Button } from "react-bootstrap";
// import { useRouter } from "next/navigation";
// import debounce from "lodash/debounce";

// interface Column {
//   key: string;
//   label: string;
// }

// interface DataRow {
//   [key: string]: any;
// }

// interface ListingTableProps {
//   heading: string;
//   buttonRoute?: string;
//   buttonText?: string;
//   columns: Column[];
//   showButton?: boolean;
//   showSearch?: boolean;
//   onRowClick?: (row: DataRow) => void;
//   onSearchChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; // 👈 add this
//   extraContent?: React.ReactNode;
//   data: DataRow[];
// }

// const ListingTable: React.FC<ListingTableProps> = ({
//   heading,
//   buttonRoute = "#",
//   buttonText = "Add",
//   columns,
//   showButton = true,
//   showSearch = false,
//   onRowClick,
//   extraContent,
//   data,
// }) => {
//   const router = useRouter();
//   console.log("data", data);
//   const [search, setSearch] = useState("");
//   const [filteredData, setFilteredData] = useState<DataRow[]>(data);

//   const handleSearch = (keyword: string) => {
//     const lowerKeyword = keyword.toLowerCase();
//     const filtered = data.filter((row) =>
//       Object.values(row).some((val) =>
//         String(val).toLowerCase().includes(lowerKeyword)
//       )
//     );
//     setFilteredData(filtered);
//   };

//   const debouncedSearch = useMemo(() => debounce(handleSearch, 300), [data]);

//   const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const keyword = e.target.value;
//     setSearch(keyword);

//     if (keyword.trim()) {
//       debouncedSearch(keyword);
//     } else {
//       setFilteredData(data);
//     }
//   };

//   React.useEffect(() => {
//     setFilteredData(data);
//   }, [data]);

//   return (
//     <div>
//       {/* Heading and Button */}
//       <div className="headingSec d_flexBetween">
//         {heading && <h2 className="heading my-3">{heading}</h2>}
//         {showButton && buttonRoute && (
//           <Button className="cta" onClick={() => router.push(buttonRoute)}>
//             {buttonText}
//           </Button>
//         )}
//       </div>

//       {/* Search Field */}
//       {showSearch && (
//         <div className="searchField">
//           <Image src={images.searchIcon} alt="Search" />
//           <input
//             type="search"
//             placeholder="Search here"
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);

//               if (onSearchChange) {
//                 onSearchChange(e);
//               } else {
//                 handleSearchChange(e);
//               }
//             }}
//           />
//         </div>
//       )}

//       {extraContent}

//       <TableContainer
//         component={Paper}
//         className="employeesTable"
//         style={{ maxHeight: "400px", overflowY: "auto" }}
//       >
//         <Table aria-label="listing table">
//           <TableHead>
//             <TableRow>
//               {columns.map((column, index) => (
//                 <TableCell key={index} sx={{ whiteSpace: "nowrap" }}>
//                   {column.label}
//                 </TableCell>
//               ))}
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredData.length > 0 ? (
//               filteredData.map((row, index) => (
//                 <TableRow
//                   key={index}
//                   onClick={() => onRowClick?.(row)}
//                   style={{ cursor: onRowClick ? "pointer" : "default" }}
//                 >
//                   {columns.map((column, colIndex) => (
//                     <TableCell key={colIndex} sx={{ whiteSpace: "nowrap" }}>
//                       {row[column.key]}
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={columns.length} align="center">
//                   No data available
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </div>
//   );
// };

// export default ListingTable;

import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import images from "../../../public/assets/images";
import { Button } from "react-bootstrap";
import { useRouter } from "next/navigation";

interface Column {
  key: string;
  label: string;
}

interface DataRow {
  [key: string]: any;
}

interface ListingTableProps {
  heading: string;
  buttonRoute?: string;
  buttonText?: string;
  columns: Column[];
  showButton?: boolean;
  showSearch?: boolean;
  onRowClick?: (row: DataRow) => void;
  onSearchChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  extraContent?: React.ReactNode;
  data: DataRow[]; // 👈 Already filtered
  buttonRoute2?: string;
  buttonText2?: string;
  showButton2?: boolean;
  customActionButton?: React.ReactNode; // 👈 Add this line
}

const ListingTable: React.FC<ListingTableProps> = ({
  heading,
  buttonRoute = "#",
  buttonText = "Add",
  columns,
  showButton = true,
  showSearch = false,
  onRowClick,
  extraContent,
  data,
  buttonRoute2 = "#",
  buttonText2 = "Add Room",
  showButton2 = false,
  onSearchChange,
  customActionButton
  
}) => {
  const router = useRouter();
  const [search, setSearch] = useState("");

  return (
    <div>
      {/* Heading and Button */}
      <div className="headingSec d_flexBetween">
        {heading && <h2 className="heading my-3">{heading}</h2>}
        <div className="d_flex">
          {showButton && buttonRoute && (
            <Button className="cta" onClick={() => router.push(buttonRoute)}>
              {buttonText}
            </Button>
          )}
          {showButton2 && buttonRoute2 && (
            <Button className="cta" onClick={() => router.push(buttonRoute2)}>
              {buttonText2}
            </Button>
          )}
          {customActionButton && customActionButton}
        </div>
      </div>

      {/* Search Field */}
      {showSearch && (
        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search here"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              onSearchChange?.(e);
            }}
          />
        </div>
      )}

      {extraContent}

      <TableContainer
        component={Paper}
        className="employeesTable"
        style={{ maxHeight: "400px", overflowY: "auto" }}
      >
        <Table aria-label="listing table">
          <TableHead>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell key={index} sx={{ whiteSpace: "nowrap" }}>
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.length > 0 ? (
              data.map((row, index) => (
                <TableRow
                  key={index}
                  onClick={() => onRowClick?.(row)}
                  style={{ cursor: onRowClick ? "pointer" : "default" }}
                >
                  {columns.map((column, colIndex) => (
                    <TableCell key={colIndex} sx={{ whiteSpace: "nowrap" }}>
                      {row[column.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  No data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ListingTable;
