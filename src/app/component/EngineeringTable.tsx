// // export default TaskTable;
// import React, { useState } from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import { Button, Select, MenuItem } from "@mui/material";
// import images from "../../../public/assets/images";
// import Image from "next/image";
// import { useRouter } from "next/navigation";

// const tasks = [
//   {
//     completionDate: "-",
//     roomNo: "Boiler",
//     name: "Boiler A ",
//     roomType: "Boiler56743",
//     location: "Basement",
//     taskType: "Gas Supply Issue",
//     createdBy: "Mike Smith",
//     resolvedBy: "Jack Jordan",
//     claimTime: "-",
//     timeTaken: "-",
//     status: "Pending",
//   },
//   {
//     completionDate: "-",
//     roomNo: "Boiler",
//     name: "Boiler A ",
//     roomType: "Boiler56743",
//     location: "Basement",
//     taskType: "Gas Supply Issue",
//     createdBy: "Mike Smith",
//     resolvedBy: "Jack Jordan",
//     claimTime: "11:00 AM",
//     timeTaken: "-",
//     status: "In-progress",
//   },
//   {
//     completionDate: "12 Jan, 2024",
//     roomNo: "Boiler",
//     name: "Boiler A ",
//     roomType: "Boiler56743",
//     location: "Basement",
//     taskType: "Gas Supply Issue",
//     createdBy: "Mike Smith",
//     resolvedBy: "Jack Jordan",
//     claimTime: "11:00 AM",
//     timeTaken: "1hr 30min",
//     status: "Completed",
//   },
//   {
//     completionDate: "12 Jan, 2024",
//     roomNo: "Boiler",
//     name: "Boiler A ",
//     roomType: "Boiler56743",
//     location: "Basement",
//     taskType: "Gas Supply Issue",
//     createdBy: "Mike Smith",
//     resolvedBy: "Jack Jordan",
//     claimTime: "-",
//     timeTaken: "-",
//     status: "Pending",
//   },
//   {
//     completionDate: "12 Jan, 2024",
//     roomNo: "Boiler",
//     name: "Boiler A ",
//     roomType: "Boiler56743",
//     location: "Basement",
//     taskType: "Gas Supply Issue",
//     createdBy: "Mike Smith",
//     resolvedBy: "Jack Jordan",
//     claimTime: "-",
//     timeTaken: "-",
//     status: "Pending",
//   },
//   {
//     completionDate: "12 Jan, 2024",
//     roomNo: "Boiler",
//     name: "Boiler A ",
//     roomType: "Boiler56743",
//     location: "Basement",
//     taskType: "Gas Supply Issue",
//     createdBy: "Mike Smith",
//     resolvedBy: "Jack Jordan",
//     claimTime: "11:00 AM",
//     timeTaken: "-",
//     status: "In-progress",
//   },
//   {
//     completionDate: "12 Jan, 2024",
//     roomNo: "Boiler",
//     name: "Boiler A ",
//     roomType: "Boiler56743",
//     location: "Basement",
//     taskType: "Gas Supply Issue",
//     createdBy: "Mike Smith",
//     resolvedBy: "Jack Jordan",
//     claimTime: "11:00 AM",
//     timeTaken: "1hr 30min",
//     status: "Completed",
//   },
// ];

// const statusColors = {
//   Pending: { color: "#FFA500", background: "#FFF4E5" },
//   "In-progress": { color: "#007BFF", background: "#E5F2FF" },
//   Completed: { color: "#28A745", background: "#E5F8E5" },
// };

// const EngineeringTable = ({ taskFilters, onRowClick }) => {
//   const router = useRouter();

//   return (
//     <div>
//       {/* Hide Task Filters if Empty */}
//       {taskFilters.length > 0 && (
//         <div className="filterButtons">
//           {taskFilters.map((task) => (
//             <Button key={task}>{task}</Button>
//           ))}
//         </div>
//       )}

//       {/* Task Table */}
//       <TableContainer component={Paper} className="taskTable">
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>
//                 Task Completion Date
//               </TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>
//                 <select className="table-select">
//                   <option value="">Equipment Type</option>
//                   <option value="Deluxe">Boiler</option>
//                   <option value="Standard">WaterSoftners</option>
//                 </select>
//               </TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>
//                 Equipment Name
//               </TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>Equipment Id</TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>Location</TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>Task Type</TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}> Created By</TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>Resolved By</TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>Claim Time</TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>Time Taken</TableCell>
//               <TableCell sx={{ whiteSpace: "nowrap" }}>
//                 <select className="table-select">
//                   <option value="">Status</option>
//                   <option value="Pending">Pending</option>
//                   <option value="In-progress">In-progress</option>
//                   <option value="Completed">Completed</option>
//                 </select>
//               </TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {tasks.map((task, index) => (
//               <TableRow
//                 key={index}
//                 onClick={() => onRowClick(task)}
//                 style={{ cursor: "pointer" }} // Show pointer cursor on hover
//               >
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   {task.completionDate}
//                 </TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   {task.roomNo}
//                 </TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>{task.name}</TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   {task.roomType}
//                 </TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   {task.taskType}
//                 </TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   {task.createdBy}
//                 </TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   {task.department}
//                 </TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   {task.resolvedBy}
//                 </TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   {task.claimTime}
//                 </TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   {task.timeTaken}
//                 </TableCell>
//                 <TableCell sx={{ whiteSpace: "nowrap" }}>
//                   <span
//                     style={{
//                       color: statusColors[task.status].color,
//                       background: statusColors[task.status].background,
//                       padding: "6px 12px",
//                       borderRadius: "12px",
//                       fontWeight: "bold",
//                     }}
//                   >
//                     {task.status}
//                   </span>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </div>
//   );
// };

// export default EngineeringTable;

// export default TaskTable;
import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button, Select, MenuItem } from "@mui/material";
import images from "../../../public/assets/images";
import Image from "next/image";
import { useRouter } from "next/navigation";

const statusColors = {
  Pending: { color: "#FFA500", background: "#FFF4E5" },
  "In-progress": { color: "#007BFF", background: "#E5F2FF" },
  Completed: { color: "#28A745", background: "#E5F8E5" },
};

const EngineeringTable = ({
  taskFilters,
  onRowClick,
  data = [],
  columns = [],
}) => {
  const router = useRouter();

  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => acc && acc[part], obj);
  }

  return (
    <div>
      {/* Hide Task Filters if Empty */}
      {taskFilters.length > 0 && (
        <div className="filterButtons">
          {taskFilters.map((task) => (
            <Button key={task}>{task}</Button>
          ))}
        </div>
      )}

      {/* Task Table */}
      <TableContainer component={Paper} className="taskTable">
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell key={col.key} sx={{ whiteSpace: "nowrap" }}>
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((task, index) => (
              <TableRow
                key={index}
                onClick={() => onRowClick?.(task)}
                style={{ cursor: "pointer" }}
              >
                {columns.map((col) => {
                  const value = getNestedValue(task, col.key);
                  return (
                    <TableCell key={col.key} sx={{ whiteSpace: "nowrap" }}>
                      {value}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default EngineeringTable;
