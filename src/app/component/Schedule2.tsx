
import Calendar from "./Calendar";
const Schedule2 = () => {
  const tasks = [
    { id: 1, name: "Task Name ABC" },
    { id: 2, name: "Task Name XYZ" },
    { id: 3, name: "Task Name 123" },
  ];
  const tasks2 = [
    { id: 1, name: "Task Name ABC" },
    { id: 2, name: "Task Name XYZ" },
  ];
  return (
    <div className="calender_box">
      <div className="schedule_right">
        <p className="title">Tasks Scheduled for</p>
        <p className="desc">Thursday 16, 2024</p>
        <div className="scheduled2">
          <p className="title my-3">Housekeeping Department</p>
          <div>
            {tasks.map((task) => (
              <div className="taskInfo" key={task.id}>
                <p className="para">{task.name}</p>
              </div>
            ))}
          </div>
          <p className="title my-3">Engineering Department</p>
          <div>
            {tasks2.map((task) => (
              <div className="taskInfo" key={task.id}>
                <p className="para">{task.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="schedule_left">
        <Calendar />
      </div>
    </div>
  );
};

export default Schedule2;
