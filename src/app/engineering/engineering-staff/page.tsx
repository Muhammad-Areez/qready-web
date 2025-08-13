"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import Back from "@/app/component/Back";

export default function HousekeepingEmployee() {
  const router = useRouter();


  const nextPage = (row) => {
    router.push(`/engineering/employeeDetails?id=${row.id}`);
  };
  // const forward = () => {
  //   router.push("/property-management/addHs-employees");
  // };
  const employeeColumns = [
    { key: "name", label: "Employee Name" },
    { key: "id", label: "Employee ID" },
    { key: "dep", label: "Department" },

    {
      key: "job",
      label: (
        <select>
          <option>Job Title</option>
          <option>Staff</option>
          <option>Manager</option>
        </select>
      ),
    },
    { key: "contact", label: "Contact" },
    { key: "joining", label: "Date of Joining" },
  ];

  const employeeData = [
    {
      name: "Ethan Liam",
      id: "0000",
      dep: "Engineering",
      job: "Engineers",
      contact: (
        <>
          ethan@email.com
          <br />
          +1 000-000-0000
        </>
      ),
      joining: "Jul 26, 2024",
    },
    {
      name: "Ethan Liam",
      id: "0000",
      dep: "Engineering",
      job: "Engineers",
      contact: (
        <>
          ethan@email.com
          <br />
          +1 000-000-0000
        </>
      ),
      joining: "Jul 26, 2024",
    },
    {
      name: "Ethan Liam",
      id: "0000",
      dep: "Engineering",
      job: "Engineers",
      contact: (
        <>
          ethan@email.com
          <br />
          +1 000-000-0000
        </>
      ),
      joining: "Jul 26, 2024",
    },
    {
      name: "Ethan Liam",
      id: "0000",
      dep: "Engineering",
      job: "Engineers",
      contact: (
        <>
          ethan@email.com
          <br />
          +1 000-000-0000
        </>
      ),
      joining: "Jul 26, 2024",
    },
    {
      name: "Ethan Liam",
      id: "0000",
      dep: "Engineering",
      job: "Engineers",
      contact: (
        <>
          ethan@email.com
          <br />
          +1 000-000-0000
        </>
      ),
      joining: "Jul 26, 2024",
    },
    {
      name: "Ethan Liam",
      id: "0000",
      dep: "Engineering",
      job: "Engineers",
      contact: (
        <>
          ethan@email.com
          <br />
          +1 000-000-0000
        </>
      ),
      joining: "Jul 26, 2024",
    },
  ];

  return (
    <DashboardLayout>
      <div className="homePage bg">
      <Back title={"Back to Dashboard"} />
        <ListingTable
          heading={"Engineering Staff"}
          columns={employeeColumns}
          data={employeeData}
          showButton={false}
          showSearch={true}
          onRowClick={nextPage}
        />
      </div>
    </DashboardLayout>
  );
}
