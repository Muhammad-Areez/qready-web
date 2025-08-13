"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Image from "next/image";
import images from "../../../../public/assets/images";
import "react-calendar/dist/Calendar.css";
import ChatGroup from "@/app/component/ChatGroup";
import { Col, Row, Button } from "react-bootstrap";
import Chatbox from "@/app/component/Chatbox";
import React, { useEffect, useState } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import InputField from "@/app/component/InputField";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";

export default function Chat() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalOpenSec, setModalOpenSec] = useState(false);
  const [empData, setEmpData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [groups, setGroups] = useState<any[]>([]);
  const [groupName, setGroupName] = useState('')
  const [selectedEmployeeIds, setSelectedEmployeeIds] = useState<string[]>([]);
  const [selectedEmployeeName, setSelectedEmployeeName] = useState<string[]>([]);
  const [loader, setLoader] = useState(false)

  const toggleModal = () => setModalOpen((prev) => !prev);
  const toggleModalSec = () => setModalOpenSec((prev) => !prev);

  const router = useRouter();

  const nextPage = () => {
    router.push("/property-management/group-chat");
  };

  const getEmployees = async (pageNumber = 1) => {
    setLoading(true);
    const { response, error } = await apiHelper("GET", "employees", { page: pageNumber }, null);
    if (response) {
      const newEmployees = response?.data?.data?.results || [];
      setEmpData((prev) => [...prev, ...newEmployees]);
      const totalPages = response?.data?.data?.totalPages || 1;
      setHasMore(pageNumber < totalPages);
      setPage(pageNumber + 1);
    } else {
      console.error(error);
      toast.error("Failed to fetch employees");
    }
    setLoading(false);
  };

  useEffect(() => {
    getEmployees(1);
  }, []);

  useEffect(()=>{
    console.log(selectedEmployeeIds, selectedEmployeeName)
  },[selectedEmployeeIds])

  const fetchGroups = async () => {
    try {
      const { response, error } = await apiHelper("GET", "chats/groups", {}, null);
      if (response) {
        const groups = response.data.data || [];
        const formattedGroups = groups.map((group) => ({
          id: group._id,
          title: group.name,
          date: new Date(group.createdAt).toLocaleDateString(),
          description: `${group.totalMembers} members`,
          navigateTo: `/house-keeping/group-chat`,
        }));
        setGroups(formattedGroups);
      } else {
        console.error("❌ API Error:", error);
      }
    } catch (err) {
      console.error("❌ Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const handleAddMember = async (groupId: string) => {
    const body = {
      groupId: groupId,
      memberIds: selectedEmployeeIds
    }
    const {response, error} = await apiHelper("POST", "chats/groups/members", {}, body)
    if(response){
      setLoader(false)
      console.log(response.data)
      toast.success('Group created successfully')
      toggleModal()
      fetchGroups()
    }else{
      setLoader(false)
      console.error(error)
      toast.error(error)
    }
  }

  const handleCreateGroup = async () => {
    if(!groupName || selectedEmployeeIds.length < 0){
      toast.error('Please fill all the fields')
      return
    }
    setLoader(true)
    const body = {
      name: groupName,
      image: '',
    }
    const {response, error} = await apiHelper("POST", "chats/groups", {}, body)
    if(response){
      console.log(response.data.data._id)
      handleAddMember(response.data.data._id)
    }else{
      setLoader(false)
      toast.error(error)
    }
  }

  const chatData = [
    {
      id: 1,
      img: "/assets/images/chat1.png",
      title: "Ethan Liam",
      date: "11 May, 2024",
      description: "Housekeeping Manager",
    },
    {
      id: 2,
      img: "/assets/images/chat2.png",
      title: "Sophia Ava",
      date: "12 May, 2024",
      description: "Project Manager",
    },
    {
      id: 3,
      img: "/assets/images/chat3.png",
      title: "Liam Noah",
      date: "13 May, 2024",
      description: "Software Engineer",
    },
    {
      id: 4,
      img: "/assets/images/chat4.png",
      title: "Olivia Emma",
      date: "14 May, 2024",
      description: "Graphic Designer",
    },
  ];

  return (
    <DashboardLayout>
      <div className="d_flexBetween mb-2">
        <h2 className="heading">Chat</h2>
        <Button className="cta mt-2" onClick={toggleModal}>
          Create Group
        </Button>
      </div>

      <Row>
        <Col lg={5} md={5}>
          <Chatbox chats={chatData} isGroupScreen={false} viewType="simple" navigateTo="/house-keeping/group-chat"/>
        </Col>
        <Col lg={7} md={7}>
          <div className="groupChat">
            <p className="title2">Group Chat</p>
            <p className="desc">
              You have been automatically added to the following groups. Select a group to start a conversation.
            </p>
          </div>
          <Row>
            {groups.map((group) => (
              <Col key={group.id} lg={6} md={6} sm={6}>
                <ChatGroup
                  title={group.title}
                  desc={group.description}
                  groupIcon={group.img || images.groupChat1}
                  members={[images.chat1, images.chat2, images.chat3]}
                  navigateTo={group.navigateTo}
                  groupDetails={group}
                />
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <h2 className="heading text-center my-3">Create Group</h2>
        <InputField label="Group Name" type="text" placeholder="Mike" required value={groupName}  onChange={(e)=>setGroupName(e.target.value)}/>
        <div className="add-emp-div">
          <label>Add Employee</label>
          <div
            onClick={() => {
              toggleModal();
              toggleModalSec();
            }}
          >
            {
                selectedEmployeeName.length > 0 ? (
                  <small>
                    {
                      selectedEmployeeName.map((tab,index)=>(
                        `${tab} ${selectedEmployeeName.length -1 === index ? " ": ", "}`
                      ))
                    }
                  </small>
                ) : (
                  <small>Select</small>
                )
              }
          </div>
        </div>
        <Button className="cta" onClick={handleCreateGroup} disabled={loader}>
          {loader ? "Creating..." : "Create"}
        </Button>
      </GlobalModal>
      <GlobalModal
        isOpen={modalOpenSec}
        onClose={toggleModalSec}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <h2 className="heading text-center my-3">Add Members</h2>

        <div
          className="emp-data-main"
          style={{ maxHeight: "400px", overflowY: "auto" }}
          onScroll={(e) => {
            const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
            if (scrollHeight - scrollTop === clientHeight && hasMore && !loading) {
              getEmployees(page);
            }
          }}
        >
          {empData.map((emp,index) => (
            <div key={index} className="members d_flexBetween mb-3">
              <label className="d_flex" htmlFor={`member-checkbox${emp._id}`}>
                <img src="/assets/images/chat1.png" alt="" />
                <p className="title2">{emp.fullName}</p>
              </label>
              <input 
                type="checkbox"
                id={`member-checkbox${emp._id}`}
                checked={selectedEmployeeIds.includes(emp._id)}
                onChange={(e) => {
                  const { checked } = e.target;
                  setSelectedEmployeeName((prev)=>{
                    if(checked){
                      return [...prev, emp.fullName]
                    }
                  })
                  setSelectedEmployeeIds((prev) => {
                    if (checked) {
                      return [...prev, emp._id];
                    } else {
                      return prev.filter((id) => id !== emp._id);
                    }
                  });
                }}
              />
            </div>
          ))}
          {loading && <h6 className="text-center my-2">Loading...</h6>}
        </div>

        <Button 
          className="cta" 
          onClick={()=>{
            toggleModalSec()
            toggleModal()
          }}
        >
          Add
        </Button>
      </GlobalModal>
    </DashboardLayout>
  );
}
