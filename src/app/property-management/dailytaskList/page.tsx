"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import ListingTable from "@/app/component/ListingTable";
export default function DailytaskList() {
    const router = useRouter();
    const nextPage = () => {
      router.push("/property-management/dailyTaskDetails");
    };
  
  const employeeColumns = [
    { key: "date", label: "Date" },
    { key: "name", label: "Employee Name" },
    { key: "id", label: "Employee ID" },
    { key: "job", label: "Job Title" },
    { key: "sales", label: "Number of Sales" },
  ];

  const employeeData = [
    {
      date: "01 Jan, 2024",
      name: "Ethan Liam",
      id: "000007",
      job: "Housekeeper",
      sales: "02",
    },
    {
      date: "02 Jan, 2024",
      name: "Ethan Liam",
      id: "000008",
      job: "Housekeeper",
      sales: "03",
    },
    {
      date: "03 Jan, 2024",
      name: "Ethan Liam",
      id: "000009",
      job: "Housekeeper",
      sales: "01",
    },
    {
      date: "04 Jan, 2024",
      name: "Ethan Liam",
      id: "000010",
      job: "Housekeeper",
      sales: "05",
    },
    {
      date: "01 Jan, 2024",
      name: "Ethan Liam",
      id: "000007",
      job: "Housekeeper",
      sales: "02",
    },
    {
      date: "02 Jan, 2024",
      name: "Ethan Liam",
      id: "000008",
      job: "Housekeeper",
      sales: "03",
    },
    {
      date: "03 Jan, 2024",
      name: "Ethan Liam",
      id: "000009",
      job: "Housekeeper",
      sales: "01",
    },
    {
      date: "04 Jan, 2024",
      name: "Ethan Liam",
      id: "000010",
      job: "Housekeeper",
      sales: "05",
    },
     {
      date: "02 Jan, 2024",
      name: "Ethan Liam",
      id: "000008",
      job: "Housekeeper",
      sales: "03",
    },
    {
      date: "03 Jan, 2024",
      name: "Ethan Liam",
      id: "000009",
      job: "Housekeeper",
      sales: "01",
    },
    {
      date: "04 Jan, 2024",
      name: "Ethan Liam",
      id: "000010",
      job: "Housekeeper",
      sales: "05",
    },
  ];
  return (
    <DashboardLayout>
      <div className="homePage bg">
        <Back title={"Back to Dashboard"} />
        <ListingTable
          heading={"Daily Task List"}
          columns={employeeColumns}
          data={employeeData}
          showButton={false}
          showSearch={false}
          onRowClick={nextPage} 

        />
      </div>
    </DashboardLayout>
  );
}
