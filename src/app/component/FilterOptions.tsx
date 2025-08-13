import { Button } from "@mui/material";
import { useState } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import { format } from "date-fns";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const FilterOptions = ({
  filterOptions = ["24 hours", "Last 7 days", "Monthly", "Select Date"],
  onFilterSelect,
}) => {
  const [selectedFilter, setSelectedFilter] = useState(filterOptions[0]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  return (
    <div className="filterOptions d_flex">
      {filterOptions.map((filter) => (
        <Button
          key={filter}
          className={selectedFilter === filter ? "active" : ""}
          onClick={() => {
            setSelectedFilter(filter);
            if (filter === "Select Date") {
              toggleModal();
            }
            if (onFilterSelect) {
              onFilterSelect(filter);
            }
          }}
        >
          {filter}
        </Button>
      ))}

      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={true}
        modalBodyClass="calendar-modal-main"
      >
        <div className="calendar-modal">
          <div className="left-panel">
            <p className="day">{format(selectedDate, "EEEE")}</p>
            <h1 className="date">{format(selectedDate, "d")}</h1>
            <p className="month">{format(selectedDate, "MMMM")}</p>
          </div>
          <div className="right-panel">
            <h3>Select Date</h3>
            <Calendar
              onChange={(date) => setSelectedDate(date)}
              value={selectedDate}
              className="calendar-main"
            />
            <button className="save-btn" onClick={toggleModal}>
              Save
            </button>
          </div>
        </div>
      </GlobalModal>
    </div>
  );
};

export default FilterOptions;
