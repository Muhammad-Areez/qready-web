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
import { Button, Nav } from "react-bootstrap";
import { useRouter } from "next/navigation";
import { MenuItem, Select } from "@mui/material";

const employees = [
  {
    name: "Ethan Liam",
    id: "0000",
    department: "Housekeeping",
    job: "Staff",
    contact: "ethan@email.com",
    phone: "+1 000-000-0000",
    joining: "Jul 26, 2024",
    status: "On-Duty",
  },
  {
    name: "Ethan Liam",
    id: "0001",
    department: "Housekeeping",
    job: "Staff",
    contact: "ethan@email.com",
    phone: "+1 000-000-0001",
    joining: "Jul 26, 2024",
    status: "On-Duty",
  },
  {
    name: "Ethan Liam",
    id: "0002",
    department: "Housekeeping",
    job: "Staff",
    contact: "ethan@email.com",
    phone: "+1 000-000-0002",
    joining: "Jul 26, 2024",
    status: "Off-Duty",
  },
  {
    name: "Ethan Liam",
    id: "0003",
    department: "Housekeeping",
    job: "Staff",
    contact: "ethan@email.com",
    phone: "+1 000-000-0003",
    joining: "Jul 26, 2024",
    status: "On-Duty",
  },
  {
    name: "Ethan Liam",
    id: "0004",
    department: "Housekeeping",
    job: "Staff",
    contact: "ethan@email.com",
    phone: "+1 000-000-0004",
    joining: "Jul 26, 2024",
    status: "On-Duty",
  },
  {
    name: "Ethan Liam",
    id: "0005",
    department: "Housekeeping",
    job: "Staff",
    contact: "ethan@email.com",
    phone: "+1 000-000-0005",
    joining: "Jul 26, 2024",
    status: "Off-Duty",
  },
  {
    name: "Ethan Liam",
    id: "0006",
    department: "Housekeeping",
    job: "Staff",
    contact: "ethan@email.com",
    phone: "+1 000-000-0006",
    joining: "Jul 26, 2024",
    status: "On-Duty",
  },
];

const DailyListTable = ({ heading, buttonRoute, buttonText }) => {
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  const handleToggle = () => setShowAll(!showAll);

  return (
    <div>
      <h2 className="heading">{heading}</h2>

      <div className="searchField">
        <Image src={images.searchIcon} alt="Search" />
        <input type="search" placeholder="Search here" />
      </div>
      <Nav variant="pills" defaultActiveKey="/home">
        <Nav.Item>
          <Nav.Link href="/home">Active</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="link-1">Option 2</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="disabled" disabled>
            Disabled
          </Nav.Link>
        </Nav.Item>
      </Nav>
      {/* Employee Table */}
      <TableContainer component={Paper} className="employeesTable mt-3">
        <Table sx={{ minWidth: 650 }} aria-label="employee table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ whiteSpace: "nowrap" }}>Employee Name</TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>Employee ID</TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                <Select
                  defaultValue=""
                  displayEmpty
                  fullWidth
                  className="headerSelect"
                  sx={{
                    border: "none",
                    "& fieldset": { border: "none" },
                  }}
                >
                  <MenuItem value="">Departement</MenuItem>
                  <MenuItem value="Developer">Developer</MenuItem>
                  <MenuItem value="Designer">Designer</MenuItem>
                  <MenuItem value="Manager">Manager</MenuItem>
                </Select>
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                <Select
                  defaultValue=""
                  displayEmpty
                  fullWidth
                  className="headerSelect"
                  sx={{
                    border: "none",
                    "& fieldset": { border: "none" },
                  }}
                >
                  <MenuItem value="">Job Title</MenuItem>
                  <MenuItem value="Developer">Developer</MenuItem>
                  <MenuItem value="Designer">Designer</MenuItem>
                  <MenuItem value="Manager">Manager</MenuItem>
                </Select>
              </TableCell>

              <TableCell sx={{ whiteSpace: "nowrap" }}>Contact</TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                Date of Joining
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                <Select
                  defaultValue=""
                  displayEmpty
                  fullWidth
                  className="headerSelect"
                  sx={{
                    border: "none",
                    "& fieldset": { border: "none" }, // Removes border from default MUI styles
                  }}
                >
                  <MenuItem value="">Status</MenuItem>
                  <MenuItem value="On-Duty">On-Duty</MenuItem>
                  <MenuItem value="Off-Duty">Off-Duty</MenuItem>
                </Select>
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(showAll ? employees : employees.slice(0, 6)).map((emp, index) => (
              <TableRow key={index}>
                <TableCell sx={{ whiteSpace: "nowrap" }}>{emp.name}</TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>{emp.id}</TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {emp.department}
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>{emp.job}</TableCell>

                {/* Contact Column */}
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span>{emp.contact}</span>
                    <span style={{ fontSize: "12px" }}>{emp.phone}</span>
                  </div>
                </TableCell>

                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {emp.joining}
                </TableCell>

                {/* Status Column */}
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  <span
                    style={{
                      color: emp.status === "On-Duty" ? "green" : "black",
                      background: "#cccccc6e",
                      padding: "6px",
                      borderRadius: "24px",
                      fontFamily: "Satoshi-Medium",
                    }}
                  >
                    {emp.status}
                  </span>
                </TableCell>

                {/* Actions Column */}
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  <div className="deleteId">
                    <Image
                      src={images.edit}
                      alt="Edit Employee"
                      width={20}
                      height={20}
                    />
                    <Image
                      src={images.delete}
                      alt="Delete Employee"
                      width={20}
                      height={20}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* View Details Button */}
      {employees.length > 6 && (
        <div className="text-center mt-3">
          <Button
            variant="link"
            onClick={handleToggle}
            style={{ color: "red" }}
          >
            {showAll ? "View Less" : "View Details"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default DailyListTable;
