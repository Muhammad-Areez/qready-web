import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const InputField: React.FC<{
  label: string;
  type: string;
  placeholder: string;
  value: any;
  required: boolean;
  disabled: boolean;
}> = ({
  label,
  type,
  placeholder,
  value,
  onChange,
  required = false,
  disabled = false,
  ...rest // 👈 Spread other props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="input-field mb-3 position-relative">
      <label>{label}</label>
      <input
        placeholder={placeholder}
        type={type === "password" && showPassword ? "text" : type}
        required={required}
        value={value}
        onChange={onChange}
        className={
          type === "password" ? "form-control pe-5" : "inputField w-full"
        }
        disabled={disabled}
        {...rest}
      />
      {type === "password" && (
        <span
          style={{
            position: "absolute",
            top: "68%",
            right: "10px",
            transform: "translateY(-50%)",
            color: "#6c757d",
            cursor: "pointer",
          }}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
        </span>
      )}
    </div>
  );
};

export default InputField;
