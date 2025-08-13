import Image from "next/image";
import images from "../../../public/assets/images";
const Employes = ({ image, name, desc }) => {
  return (
    <div className="employee">
      <div className="userCount">
        <Image src={image} alt={name} />
      </div>
      <span>
        <p className="name">{name}</p>
        <p className="desc">{desc}</p>
      </span>
    </div>
  );
};

export default Employes;
