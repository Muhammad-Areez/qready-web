import React, { useState } from "react";
import { Form } from "react-bootstrap";
import images from "../../../public/assets/images";
import Image from "next/image";

const Selects:React.FC<{
  label:string,
  options:{value:string; label:string}[],
  placeholder:string,
  showIcon?:boolean,
  value?:string,
  handleChange:(event:React.ChangeEvent<HTMLSelectElement>)=>void
}> = ({ label, options, placeholder, showIcon, value, handleChange }) => {
  // const [selectedValue, setSelectedValue] = useState("");

  // const handleChange = (event) => {
  //   setSelectedValue(event.target.value);
  // };

  return (
    <div
      className={`input-field mb-3 position-relative ${
        showIcon ? "selecticon" : ""
      }`}
    >
      <Form.Group>
        <Form.Label>{label}</Form.Label>
        <div className="select-wrapper">
          {showIcon && (
            <Image
              src={images.eventrecurring}
              alt="Recurring"
              width={20}
              height={20}
              className="select-icon"
            />
          )}
          <Form.Select value={value} onChange={handleChange}>
            <option value="">{placeholder}</option>
            {options.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </Form.Select>
        </div>
      </Form.Group>
    </div>
  );
};

export default Selects;
