"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useEffect, useState } from "react";
import ImageUploader from "@/app/component/ImageUploader";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../../../redux/slices/userSlice";

export default function Profile ({ defaultImage }) {
  const router = useRouter();

  const nextPage = () => {
    router.push("/property-management/editProfile");
  };

  const displayValue = (value) => (value ? value : "---");

  const [profile, setProfile] = useState(null);
  const [profilePath, setProfilePath] = useState("");

  const fetchProfileData = async () => {
    const { response, error } = await apiHelper("GET", "profiles", {}, null);
    if (response) {
      console.log("Profile API Response", response.data);
      setProfile(response.data.data);
    } else {
      console.log(error);
      toast.error("Failed to fetch profile data");
    }
  };

  useEffect(() => {
    fetchProfileData();
  }, []);
  const [selectedImage, setSelectedImage] = useState(null);
  const dispatch = useDispatch();
  const [profilePicture, setProfilePicture] = useState<File | string | null>(
    null
  );
  const { token, user } = useSelector((state: any) => state.user);

  const [uploadedImageCode, setUploadedImageCode] = useState<string | null>(
    null
  );

  const onImageUpload = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append("image", file); // Use correct key based on API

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

      if (res.ok && data?.data?.[0]?.path) {
        const imagePath = data.data[0].path;
        setProfilePath(imagePath);
        setProfilePicture(file);
        toast.success("Image uploaded successfully");

        // Call handleUpdate with uploaded image path
        await handleUpdate(imagePath);
      } else {
        toast.error(data.message || "Image upload failed");
      }
    } catch (err) {
      toast.error("Upload error");
      console.error("Upload error:", err);
    }
  };
  const handleUpdate = async (uploadedImagePath) => {
    const payload = {
      profilePicture: uploadedImagePath, // send the uploaded image path
    };

    console.log("Update payload:", payload);

    const { response, error } = await apiHelper("PUT", "profiles", {}, payload);

    if (!error && response?.data) {
      dispatch(setUser(response.data.user));
      toast.success("Profile updated successfully");
      router.push("/engineering/profile");
    } else {
      toast.error(error?.data?.message || "Failed to update profile");
    }
  };

  const profilePictureRaw = profile?.profilePicture || "";
  const fileName = profilePictureRaw.split("/").pop();
  const imagePath = `https://qready-api.deployment-uat.com/uploads/images/${fileName}`;

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <div className="d_flex">
            {/* <ImageUploader defaultImage={images.profile} /> */}
            <div className="profile-container">
              <div className="profile-img-main">
                <div className="profileUploaded">
                  <Image
                    src={
                      selectedImage
                        ? selectedImage
                        : user?.profilePicture
                        ? `https://qready-api.deployment-uat.com/${user.profilePicture}`
                        : typeof profilePicture === "string" &&
                          profilePicture !== ""
                        ? profilePicture
                        : defaultImage || images.profile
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
            <span>
              <h2 className="heading">{displayValue(profile?.fullName)}</h2>
              <p className="title colorText">{displayValue(profile?.department)}</p>
            </span>
          </div>
          {/* <span className="d_flex editId">
            <Button className="cta mt-2" onClick={nextPage}>
              <Image src={images.edit2} alt="Edit Icon" />
              Edit
            </Button>
          </span> */}
        </div>
        <Row>
          {/* <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Email"
              type="email"
              placeholder="lucasdavid@gmai.com"
              required
            />
            <InputField
              label="Phone Number"
              type="text"
              placeholder="+1 000 000 0000"
              required
            />
            <InputField
              label="ITIN Number"
              type="number"
              placeholder="0000"
              required
            />
            <InputField
              label="Company Address"
              type="text"
              placeholder="QR Ready Headquarters, 1234 Innovation Drive..."
              required
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="ID"
              type="number"
              placeholder="000000000000000"
              required
            />
            <InputField
              label="Date of Joining"
              type="text"
              placeholder="Jan 4, 2024"
              required
            />
            <InputField
              label="Company Name"
              type="text"
              placeholder="Serenity Suits"
              required
            />
            <InputField
              label="Company Phone Number"
              type="number"
              placeholder="+1 000 000 0000"
              required
            />
          </Col> */}
          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Email</label>
              <div className="form-control">{displayValue(profile?.email)}</div>
            </div>
            <div className="input-field mb-3">
              <label>Phone Number</label>
              <div className="form-control">{displayValue(profile?.phone)}</div>
            </div>
            {/* <div className="input-field mb-3">
              <label>ITIN Number</label>
              <div className="form-control">0000</div>
            </div> */}
            {/* <div className="input-field mb-3">
              <label>Company Address</label>
              <div className="form-control">
                QR Ready Headquarters, 1234 Innovation Drive...
              </div>
            </div> */}
          </Col>

          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>ID</label>
              <div className="form-control">{displayValue(profile?._id)}</div>
            </div>
            <div className="input-field mb-3">
              <label>Date of Joining</label>
              <div className="form-control">{displayValue(profile?.dateOfJoining)}</div>
            </div>
            {/* <div className="input-field mb-3">
              <label>Company Name</label>
              <div className="form-control">Serenity Suits</div>
            </div>
            <div className="input-field mb-3">
              <label>Company Phone Number</label>
              <div className="form-control">+1 000 000 0000</div>
            </div> */}
          </Col>
        </Row>
      </div>
    </DashboardLayout>
  );
}
