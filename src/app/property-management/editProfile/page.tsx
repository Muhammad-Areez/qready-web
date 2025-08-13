// "use client";
// import "bootstrap/dist/css/bootstrap.min.css";
// import DashboardLayout from "../../component/DashboardLayout";
// import { useRouter } from "next/navigation";
// import Back from "@/app/component/Back";
// import { Col, Row, Button } from "react-bootstrap";
// import InputField from "@/app/component/InputField";
// import React, { useEffect, useState } from "react";
// import { apiHelper } from "../../../../services";
// import { toast } from "react-toastify";
// import ImageUploader from "@/app/component/ImageUploader";
// import images from "../../../../public/assets/images";

// export default function EditProfile() {
//   const router = useRouter();

//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [jobTitle, setJobTitle] = useState("");
//   const [department, setDepartment] = useState("");
//   const [profilePicture, setProfilePicture] = useState<string | null>(null);
//   const [selectedId, setSelectedId] = useState("");

//   const extractFileName = (url: string) => {
//     if (!url) return null;
//     const baseUrl = "https://qready-api.deployment-uat.com/uploads/images/";
//     const lastIndex = url.lastIndexOf(baseUrl);
//     if (lastIndex !== -1) {
//       return url.substring(lastIndex + baseUrl.length);
//     }
//     return url.split("/").pop() || null;
//   };

//   useEffect(() => {
//     const fetchProfileData = async () => {
//       const { response, error } = await apiHelper("GET", "profiles", {}, null);
//       if (response) {
//         const user = response.data?.data;
//         setFullName(user?.fullName || "");
//         setEmail(user?.email || "");
//         setPhone(user?.phone || "");
//         setJobTitle(user?.jobTitle || "");
//         setDepartment(user?.department || "");
//         setSelectedId(user?._id || "");

//         const filename = extractFileName(user?.profilePicture);
//         if (filename) {
//           setProfilePicture(baseUrl + filename);
//         } else {
//           setProfilePicture(null);
//         }
//       } else {
//         toast.error("Failed to fetch profile");
//       }
//     };

//     fetchProfileData();
//   }, []);

//   const onImageUpload = (newPath: string) => {
//     const filename = extractFileName(newPath);
//     if (filename) {
//       setProfilePicture(baseUrl + filename);
//     } else {
//       setProfilePicture(null);
//     }
//   };

//   const handleUpdate = async () => {
//     let picturePayload = null;
//     if (profilePicture) {
//       picturePayload = extractFileName(profilePicture);
//     }

//     const payload = {
//       fullName,
//       phone,
//       jobTitle,
//       department,
//       profilePicture: picturePayload,
//     };

//     const { response, error } = await apiHelper("PUT", "profiles", {}, payload);

//     if (!error && response?.data) {
//       toast.success("Profile updated successfully");
//       router.push("/property-management/profile");
//     } else {
//       toast.error(error?.data?.message || "Failed to update profile");
//     }
//   };

//   const baseUrl = "https://qready-api.deployment-uat.com/uploads/images/";

//   return (
//     <DashboardLayout>
//       <div className="bg">
//         <Back title="Back to Dashboard" />
//         <h2 className="heading my-3">Edit Profile</h2>

//         <ImageUploader
//           defaultImage={profilePicture || images.profile}
//           onUpload={onImageUpload}
//         />

//         <Row>
//           <Col xs={12} md={6} lg={6} sm={6}>
//             <InputField
//               label="Full Name"
//               type="text"
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
//               required
//             />
//             <InputField
//               label="Job Title"
//               type="text"
//               value={jobTitle}
//               onChange={(e) => setJobTitle(e.target.value)}
//               required
//             />
//             <InputField
//               label="Phone Number"
//               type="text"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               required
//             />
//           </Col>
//           <Col xs={12} md={6} lg={6} sm={6}>
//             <InputField label="Email" type="email" value={email} disabled />
//             <InputField
//               label="Department"
//               type="text"
//               value={department}
//               onChange={(e) => setDepartment(e.target.value)}
//               required
//             />
//           </Col>
//         </Row>
//         <Button className="cta taskbtn mt-3" onClick={handleUpdate}>
//           Save
//         </Button>
//       </div>
//     </DashboardLayout>
//   );
// }

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useEffect, useState } from "react";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import ImageUploader from "@/app/component/ImageUploader";
import images from "../../../../public/assets/images";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { setUser } from "../../../../redux/slices/userSlice";

export default function EditProfile({ defaultImage }) {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedId, setSelectedId] = useState("");
  const dispatch = useDispatch();
  const [profilePicture, setProfilePicture] = useState<File | string | null>(
    null
  );
  const [uploadedImageCode, setUploadedImageCode] = useState<string | null>(
    null
  );
  const { token } = useSelector((state: any) => state.user);
  const [profilePath, setProfilePath] = useState("");

  const baseUrl = "https://qready-api.deployment-uat.com/uploads/images/";

  const extractFileName = (url: string) => {
    if (!url) return null;
    const lastIndex = url.lastIndexOf(baseUrl);
    if (lastIndex !== -1) {
      return url.substring(lastIndex + baseUrl.length);
    }
    return url.split("/").pop() || null;
  };

  useEffect(() => {
    const fetchProfileData = async () => {
      const { response, error } = await apiHelper("GET", "profiles", {}, null);
      if (response) {
        const user = response.data?.data;
        setFullName(user?.fullName || "");
        setEmail(user?.email || "");
        setPhone(user?.phone || "");
        setJobTitle(user?.jobTitle || "");
        setDepartment(user?.department || "");
        setSelectedId(user?._id || "");

        const filename = extractFileName(user?.profilePicture);
        if (filename) {
          setProfilePicture(baseUrl + filename);
        } else {
          setProfilePicture(null);
        }
      } else {
        toast.error("Failed to fetch profile");
      }
    };

    fetchProfileData();
  }, []);

  const onImageUpload = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append("image", file); // or "file" based on API requirement

      const res = await fetch(
        "https://qready-api.deployment-uat.com/api/files",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await res.json();
      console.log("Upload response:", data);
      setProfilePath(data?.data[0].path);

      if (res.ok) {
        setProfilePicture(file);
        toast.success("Image uploaded successfully");
      } else {
        toast.error(data.message || "Image upload failed");
      }
    } catch (err) {
      toast.error("Upload error");
      console.error("Upload error:", err);
    }
  };

  const handleUpdate = async () => {
    const payload = {
      fullName,
      phone,
      jobTitle,
      department,
      profilePicture: profilePath, // send the image code received from upload
    };

    console.log(payload);
    const { response, error } = await apiHelper("PUT", "profiles", {}, payload);

    if (!error && response?.data) {
      dispatch(setUser(response.data.user));
      toast.success("Profile updated successfully");
      console.log(response.data.user);
      router.push("/property-management/profile");
    } else {
      toast.error(error?.data?.message || "Failed to update profile");
    }
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title="Back to Dashboard" />
        <h2 className="heading my-3">Edit Profile</h2>
        <div className="profile-container">
          <div className="profile-img-main">
            <div className="profileUploaded">
              <Image
                src={
                  selectedImage ||
                  (typeof profilePicture === "string"
                    ? profilePicture
                    : defaultImage || images.profile)
                }
                alt="Profile"
                layout="fill"
                objectFit="cover"
              />
            </div>

            <button
              type="button"
              className="imageUpload"
              onClick={() => document.getElementById("fileInput")?.click()}
            >
              <Image
                src={images.cameraIcon}
                alt="Upload Icon"
                width={20}
                height={20}
              />
            </button>

            {/* Hidden file input */}
            <input
              type="file"
              id="fileInput"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  onImageUpload(e.target.files[0]);
                  setSelectedImage(URL.createObjectURL(e.target.files[0])); // Show preview
                }
              }}
            />
          </div>
        </div>

        <Row>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Full Name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <InputField
              label="Job Title"
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              required
            />
            <InputField
              label="Phone Number"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField label="Email" type="email" value={email} disabled />
            <InputField
              label="Department"
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            />
          </Col>
        </Row>

        <Button className="cta taskbtn mt-3" onClick={handleUpdate}>
          Save
        </Button>
      </div>
    </DashboardLayout>
  );
}
