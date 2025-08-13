"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import EmployessTable from "../../component/EmployeesTable";
import Back from "@/app/component/Back";
export default function Housekeeping() {
  const router = useRouter();
  const nextPage = () => {
    router.push("/property-management/housekeepingDailytask");
  };
  return (
    <DashboardLayout>
      <div className="homePage bg">
        <Back title={"Back to Dashboard"} />
        <EmployessTable
          heading="Employee Credentials Management"
          buttonText="Add Employee"
          buttonRoute="/property-management/add-employees"
          onRowClick={nextPage} 
          
        />
      </div>
    </DashboardLayout>
  );
}
