import { useState } from "react";
import Image from "next/image";
import images from "../../../public/assets/images";
import Calendar from "./Calendar";

const Schedule = () => {
  const [hasTasks, setHasTasks] = useState(false);
  const [housekeepingTasks, setHousekeepingTasks] = useState([])
  const [selectedDate, setSelectedDate] = useState('')
  const [tasks, setTasks] = useState([])
  const [tasks2, setTasks2] = useState([])

  const handleDateSelection = (date, grouped) => {
    // console.log("Date Selected:", date);
    setSelectedDate(date)
    console.log(grouped)
    setTasks(grouped.housekeeping)
    setTasks2(grouped.engineering)
    setHasTasks(true);
  };

  // const tasks = [
  //   { id: 1, name: "Task Name ABC" },
  //   { id: 2, name: "Task Name XYZ" },
  //   { id: 3, name: "Task Name 123" },
  // ];
  // const tasks2 = [
  //   { id: 1, name: "Task Name ABC" },
  //   { id: 2, name: "Task Name XYZ" },
  // ];

  return (
    <div className="calender_box">
      <div className="schedule_right">
        <p className="title">Tasks Scheduled for</p>
        <p className="desc">{selectedDate}</p>

        {hasTasks ? (
          <div className="scheduled2" style={{ height: '420px', overflowY: 'auto', paddingRight: '6px' }} >
            <p className="title my-3">Housekeeping Department</p>
            <div>
              {tasks.length > 0 ? (
                tasks.map((task) => (
                  <div className="taskInfo" key={task.id}>
                    <p className="para">{task.taskName}</p>
                  </div>
                ))
              ) : (
                <p className="para">No Housekeeping Tasks Available.</p>
              )}
            </div>
            <p className="title my-3">Engineering Department</p>
            <div>
              {tasks2.length > 0 ? (
                tasks.map((task) => (
                  <div className="taskInfo" key={task.id}>
                    <p className="para">{task.taskName}</p>
                  </div>
                ))
              ) : (
                <p className="para">No Engineering Tasks Available.</p>
              )}
            </div>
          </div>
        ) : (
          <span className="taskDetails">
            <p className="para">
              It looks like you haven't created any tasks for
              <span className="colorText"> Jan 30, 2024</span>. Please create
              tasks to stay organized and on track.
            </p>
            <Image src={images.task2} alt="task" />
          </span>
        )}
      </div>
      <div className="schedule_left">
        <Calendar onDateClick={handleDateSelection} setHouseKeepingTask={setHousekeepingTasks} />
      </div>
    </div>
  );
};

export default Schedule;
