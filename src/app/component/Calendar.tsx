import React, { useEffect, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import Image from "next/image";
import images from "../../../public/assets/images";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import GlobalModal from "./GlobalModal";
import Link from "next/link";
import { apiHelper } from "../../../services";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
const Calendar = ({ onDateClick, setHouseKeepingTask }) => {
  const calendarRef = useRef(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSecOpen, setModalSecOpen] = useState(false);
  const [modalOpen2, setModalOpen2] = useState(false);
  const { selectedRole } = useSelector((state: any) => state.role);
  
  const router = useRouter();
  const [routeName, setRouteName] = useState("");
  useEffect(() => {
    selectedRole === 0
      ? setRouteName("property-management")
      : selectedRole === 3
      ? setRouteName("engineering")
      : "";
  }, [selectedRole]);
  const formatDate = (date) => {
    return new Intl.DateTimeFormat("en-CA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);
  };
  const todayDate = formatDate(new Date());
  const updateMonth = () => {
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      setCurrentDate(calendarApi.getDate());
    }
  };
  const handlePrev = () => {
    if (calendarRef.current) {
      calendarRef.current.getApi().prev();
      updateMonth();
    }
  };
  const handleNext = () => {
    if (calendarRef.current) {
      calendarRef.current.getApi().next();
      updateMonth();
    }
  };
  const handleDateClick = async (info) => {
    const clickedDate = info.dateStr;
    setSelectedDate(clickedDate);
    try {
      const { response, error } = await apiHelper(
        "GET",
        `tasks?date=${clickedDate}`,
        {},
        null
      );
      if (response) {
        const tasks = response.data.data.results || [];
        setHouseKeepingTask();
        const grouped = {
          housekeeping: tasks.filter((task) => task.type === "housekeeping"),
          engineering: tasks.filter((task) => task.type === "engineering"),
        };
        if (onDateClick) {
          onDateClick(clickedDate, grouped);
        }
      } else {
        if (onDateClick) {
          onDateClick(clickedDate, { housekeeping: [], engineering: [] });
        }
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
      if (onDateClick) {
        onDateClick(clickedDate, { housekeeping: [], engineering: [] });
      }
    }
  };
  // :point_right: Trigger date click API on initial load
  useEffect(() => {
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      const today = calendarApi.getDate();
      const todayStr = formatDate(today);
      handleDateClick({ dateStr: todayStr });
    }
  }, [calendarRef.current]);
  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };
  const toggleModalSec = () => {
    setModalSecOpen((prev) => !prev);
  };
  const closeSecondModal = () => {
    setModalOpen2(false);
  };
  const handleCreateTask = () => {
    if (selectedRole === 0) {
      selectedDate ? toggleModal() : toggleModalSec();
    } else if (selectedRole === 2) {
      router.push(
        `/house-keeping/newTask?isHousekeeping=true&date=${selectedDate}`
      );
    } else if (selectedRole === 3) {
      selectedDate ? toggleModal() : toggleModalSec();
    }
  };
  const isPastDate = (dateStr) => {
    const selected = new Date(dateStr);
    const today = new Date();
    selected.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    return selected < today;
  };
  return (
    <>
      <div className="calendar-container">
        <div className="calendar-header">
          <button onClick={handlePrev} className="nav-btn">
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <h2 className="calendar-title">
            {new Intl.DateTimeFormat("en-US", {
              month: "long",
              year: "numeric",
            }).format(currentDate)}
          </h2>
          <button onClick={handleNext} className="nav-btn">
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
          <button
            className={`${
              selectedDate && !isPastDate(selectedDate) ? "cta" : "disBtn"
            } btn mt-2`}
            onClick={handleCreateTask}
            disabled={!selectedDate || isPastDate(selectedDate)}
          >
            <Image src={images.add} alt="Create Task" />
            Create Task
          </button>
        </div>
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={false}
          dayMaxEvents={true}
          selectable={true}
          dateClick={handleDateClick}
          dayCellContent={(info) => {
            const date = formatDate(info.date);
            return (
              <div className={`day-cell ${date === todayDate ? "today" : ""}`}>
                {date === todayDate && (
                  <span className="today-text">Today</span>
                )}
                {info.dayNumberText}
              </div>
            );
          }}
        />
      </div>
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <div className="ctask-modal-inner">
          <p>For which department would you like to create a task?</p>
          <div>
            <Link
              href={{
                pathname: `/${routeName}/newTask`,
                query: { isHousekeeping: true, date: selectedDate },
              }}
            >
              For Housekeeping
            </Link>
            <Link
              href={"#"}
              onClick={(e) => {
                e.preventDefault();
                toggleModal();
                setModalOpen2(true);
              }}
            >
              For Engineering
            </Link>
          </div>
        </div>
      </GlobalModal>
      <GlobalModal
        isOpen={modalSecOpen}
        onClose={toggleModalSec}
        closeBtn={false}
      >
        <div className="select-date-modal">
          <Image src={images.dangerIcon} alt="img" />
          <p>Please select a date first to create a task.</p>
          <button onClick={toggleModalSec}>Ok</button>
        </div>
      </GlobalModal>
      <GlobalModal
        isOpen={modalOpen2}
        onClose={closeSecondModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <div className="ctask-modal-inner">
          <p>Would you like to create a task for:</p>
          <div>
            <Link
              href={{
                pathname: `/${routeName}/newTask`,
                query: { isHousekeeping: false, date: selectedDate },
              }}
            >
              Room
            </Link>
            <Link
              href={{
                pathname: `/${routeName}/equipment-newTask`,
                query: { isEngineering: true, date: selectedDate },
              }}
            >
              Equipment
            </Link>
          </div>
        </div>
      </GlobalModal>
    </>
  );
};
export default Calendar;
