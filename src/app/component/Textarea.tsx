import React from "react";
import { Form } from "react-bootstrap";

const Textarea = ({ label, placeholder, value, onChange }) => {
  return (
    <Form.Group controlId="customTextarea" className="input-field">
      {label && <Form.Label>{label}</Form.Label>}
      <Form.Control
        as="textarea"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="desc_box"
      />
    </Form.Group>
  );
};

export default Textarea;
