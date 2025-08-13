"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Tabs from "@/app/component/Tabs";
import EquipmentCard from "@/app/component/EquipmentCard";
import { Container, Row, Col, Button } from "react-bootstrap";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { Pagination } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setEngineeringDraft, setHousekeepingDraft, setTodoList } from "../../../../redux/slices/userSlice";

export default function EngineeringList() {
  const dispatch = useDispatch()
  const [equipType, setEquipType] = useState('equipmentType=Boiler')
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [equipments, setEquipments] = useState([])
  const [selectedEquipments, setSelectedEquipments] = useState<string[]>([]);
  const [selectedTodos, setSelectedTodos] = useState<any[]>([]);
  const goBack = () => {
    window.history.back();
  };

  const getEquipments = async (page:number = 1) => {
    const {response, error} = await apiHelper('GET', `equipments?page=${page}&todoStatus=todoCreated&${equipType}`, {}, null)
    if(response){
      const results = response.data?.data?.results || [];
      setEquipments(results);
      setTotalPages(response.data?.data?.totalPages || 1);
    }else{
      toast.error(error)
      setTotalPages(1);
    }
  }

  useEffect(()=>{
    console.log(selectedTodos, selectedEquipments)
    dispatch(setTodoList(selectedTodos))
  },[selectedEquipments, selectedTodos])

  useEffect(()=>{
    getEquipments(1)
  },[equipType])

  const handlePageChange = (page:any) => {
    setCurrentPage(page);
    getEquipments(page);
  };

  const handleTabChange = (label: string) => {
    if (label === "Boiler") {
      setEquipType('equipmentType=Boiler')
    }else if( label === "Water Softeners"){
      setEquipType('equipmentType=Water Softener')
    }else if (label === 'Pumps'){
      setEquipType('equipmentType=Pumps')
    }
  };

  const handleCardClick = (equipment: any) => {
    const id = equipment.equipmentId;
    if (selectedEquipments.includes(id)) {
      setSelectedEquipments(prev => prev.filter(eid => eid !== id));
      setSelectedTodos(prev => prev.filter(todo => todo.equipmentDetails.equipmentId !== id));
    } else {
      setSelectedEquipments(prev => [...prev, id]);
      if (equipment.todos && equipment.todos.length > 0) {
        setSelectedTodos(prev => [...prev, ...equipment.todos]);
      }
    }
  };

  const renderEquipmentCards = () => (
    <Container>
      <Row>
        {equipments.map((equipment: any, index: number) => (
          <Col lg={4} md={6} sm={12} key={index}>
            <EquipmentCard
              equipmentList={[equipment]}
              showCheckbox={true}
              onCardClick={handleCardClick}
              isSelected={selectedEquipments.includes(equipment.equipmentId)}
              checkboxControlled={true}
            />
          </Col>
        ))}
      </Row>
    </Container>
  );

  const tabsData = [
    { label: "Boiler", content: renderEquipmentCards() },
    { label: "Water Softeners", content: renderEquipmentCards() },
    { label: "Pumps", content: renderEquipmentCards() },
  ];
  const engineeringDraft = useSelector((state) => state.user.engineeringDraft);

  useEffect(() => {
    if (engineeringDraft) {
      setSelectedEquipments(engineeringDraft.selectedEquipments || []);
      setSelectedTodos(engineeringDraft.selectedTodos || []);
      setCurrentPage(engineeringDraft.page || 1);
      setEquipType(engineeringDraft.equipType || 'equipmentType=Boiler');
    }
  }, []);
  
  useEffect(() => {
    dispatch(setEngineeringDraft({ selectedEquipments }));
  }, [selectedEquipments]);
  
  useEffect(() => {
    dispatch(setEngineeringDraft({ selectedTodos }));
  }, [selectedTodos]);
  
  useEffect(() => {
    dispatch(setEngineeringDraft({ page: currentPage }));
  }, [currentPage]);
  
  useEffect(() => {
    dispatch(setEngineeringDraft({ equipType }));
  }, [equipType]);

  
  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">To-Do-List</h2>
        <Tabs tabsData={tabsData} onTabChange={handleTabChange}/>
      </div>
      <div className="d-flex justify-content-between align-items-center mt-3">
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                variant="outlined"
                shape="rounded"
              />
            </div>
      <Button className="cta taskbtn mt-2" onClick={goBack}>
        Next
      </Button>
    </DashboardLayout>
  );
}
