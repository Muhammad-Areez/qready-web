"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import { Col, Row, Button } from "react-bootstrap";
import React, { useEffect, useState } from "react";
import ImageUploader from "@/app/component/ImageUploader";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../../../redux/slices/userSlice";

export default function Profile({ defaultImage }) {
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [profilePath, setProfilePath] = useState("");
  const dispatch = useDispatch();
  // const nextPage = () => {
  //   router.push("/house-keeping/editProfile");
  // };
  const [selectedImage, setSelectedImage] = useState(null);
  const [profilePicture, setProfilePicture] = useState<File | string | null>(
    null
  );
  const { token, user } = useSelector((state: any) => state.user);

  const [uploadedImageCode, setUploadedImageCode] = useState<string | null>(
    null
  );

  // const fetchProfileData = async () => {
  //   const { response, error } = await apiHelper("GET", "profiles", {}, null);
  //   if (response) {
  //     console.log("Profile API Response", response.data);
  //     setProfile(response.data.data);
  //   } else {
  //     console.log(error);
  //     toast.error("Failed to fetch profile data");
  //   }
  // };

  // useEffect(() => {
  //   fetchProfileData();
  // }, []);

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

  const displayValue = (value) => (value ? value : "---");

  const handleUpdate = async (uploadedImagePath) => {
    const payload = {
      profilePicture: uploadedImagePath, // send the uploaded image path
    };

    console.log("Update payload:", payload);

    const { response, error } = await apiHelper("PUT", "profiles", {}, payload);

    if (!error && response?.data) {
      dispatch(setUser(response.data.user));
      toast.success("Profile updated successfully");
      router.push("/front-desk/profile");
    } else {
      toast.error(error?.data?.message || "Failed to update profile");
    }
  };

  const profilePictureRaw = profile?.profilePicture || "";
  const fileName = profilePictureRaw.split("/").pop();
  const imagePath = `https://qready-api.deployment-uat.com/uploads/images/${fileName}`;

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

  if (!profile) return <div className="p-4">Loading profile...</div>;

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flex">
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
            <h2 className="heading">{displayValue(profile.fullName)}</h2>
            <p className="title colorText">{displayValue(profile.jobTitle)}</p>
          </span>
        </div>
        <Row>
          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Email</label>
              <div className="form-control">{displayValue(profile.email)}</div>
            </div>

            <div className="input-field mb-3">
              <label>Phone Number</label>
              <div className="form-control">{displayValue(profile.phone)}</div>
            </div>

            <div className="input-field mb-3">
              <label>Department</label>
              <div className="form-control">
                {displayValue(profile.department)}
              </div>
            </div>

            {/* <div className="input-field mb-3">
              <label>Status</label>
              <div className="form-control">{displayValue(profile.status)}</div>
            </div> */}
          </Col>

          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Employee ID</label>
              <div className="form-control">
                {displayValue(profile.employeeId)}
              </div>
            </div>

            <div className="input-field mb-3">
              <label>Date of Joining</label>
              <div className="form-control">
                {profile.dateOfJoining
                  ? new Date(profile.dateOfJoining).toLocaleDateString()
                  : "---"}
              </div>
            </div>

            <div className="input-field mb-3">
              <label>Role</label>
              <div className="form-control">{displayValue(profile.role)}</div>
            </div>

            {/* <div className="input-field mb-3">
              <label>Company Name</label>
              <div className="form-control">Serenity Suits</div>
            </div> */}
          </Col>
        </Row>
      </div>
    </DashboardLayout>
  );
}
