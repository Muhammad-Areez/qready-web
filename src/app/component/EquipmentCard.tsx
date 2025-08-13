import React from "react";

interface Equipment {
  equipmentId: string;
  equipmentName: string;
  equipmentType: string;
  location: string;
  status: string;
  createdAt: string;
}

interface EquipmentCardProps {
  equipmentList: Equipment[];
  onCardClick: (equipment: Equipment) => void;
  showCheckbox?: boolean;
  isSelected?: boolean;
  checkboxControlled?: boolean;
}

const EquipmentCard: React.FC<EquipmentCardProps> = ({
  equipmentList,
  onCardClick,
  showCheckbox = false,
  isSelected = false,
  checkboxControlled = false,
}) => {
  return (
    <>
      {equipmentList.map((equipment, index) => {
        const checkboxId = `checkbox-${equipment.equipmentId}`;
        return (
          <div
            className="eqCard"
            key={index}
            onClick={() => onCardClick(equipment)}
            style={{ cursor: "pointer" }}
          >
            <div className="d_flexBetween">
              {showCheckbox ? (
                <label htmlFor={checkboxId} className="title2">
                  {equipment.equipmentName}
                </label>
              ) : (
                <p className="title2">{equipment.equipmentName}</p>
              )}
              {showCheckbox ? (
                <input
                  type="checkbox"
                  id={checkboxId}
                  checked={checkboxControlled ? isSelected : undefined}
                  onChange={() => onCardClick(equipment)} // Let parent handle toggle
                  onClick={(e) => e.stopPropagation()} // Prevent parent click
                />
              ) : (
                <p className="status">{equipment.status}</p>
              )}
            </div>
            <p className="text">Equipment Type: {equipment.equipmentType}</p>
            <p className="text">Equipment ID: {equipment.equipmentId}</p>
            <p className="text">Location: {equipment.location}</p>
            <p className="eqDate">
              Equipment Added Date: {equipment.createdAt?.split("T")[0]}
            </p>
          </div>
        );
      })}
    </>
  );
};

export default EquipmentCard;
