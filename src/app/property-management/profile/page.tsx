'use client';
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

export default function Profile() {
  const router = useRouter();
  const [profile, setProfile] = useState(null);

  const nextPage = () => {
    router.push("/property-management/editProfile");
  };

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

  const displayValue = (value) => (value ? value : "---");


  const profilePictureRaw = profile?.profilePicture || "";
  const fileName = profilePictureRaw.split("/").pop(); 
  const imagePath = `https://qready-api.deployment-uat.com/uploads/images/${fileName}`;
  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <div className="d_flex">
            {profile?.profilePicture ? (
              <Image
                src={imagePath}
                alt="Profile Picture"
                width={120}
                height={120}
                className="rounded-circle me-3"
              />
            ) : (
              <Image
                src={images.profile}
                alt="Default Profile"
                width={120}
                height={120}
                className="rounded-circle me-3"
              />
            )}

            {/* <ImageUploader defaultImage={images.profile} /> */}
            <span>
              <h2 className="heading">{displayValue(profile?.fullName)}</h2>
              <p className="title colorText">
                {displayValue(profile?.jobTitle)}
              </p>
            </span>
          </div>
          <span className="d_flex editId">
            <Button className="cta mt-2" onClick={nextPage}>
              <Image src={images.edit2} alt="Edit Icon" />
              Edit
            </Button>
          </span>
        </div>

        <Row>
          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Email</label>
              <div className="form-control">{displayValue(profile?.email)}</div>
            </div>

            <div className="input-field mb-3">
              <label>Phone Number</label>
              <div className="form-control">{displayValue(profile?.phone)}</div>
            </div>

            <div className="input-field mb-3">
              <label>Department</label>
              <div className="form-control">
                {displayValue(profile?.department)}
              </div>
            </div>

            <div className="input-field mb-3">
              <label>Status</label>
              <div className="form-control">
                {displayValue(profile?.status)}
              </div>
            </div>
          </Col>

          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Employee ID</label>
              <div className="form-control">
                {displayValue(profile?.employeeId)}
              </div>
            </div>

            <div className="input-field mb-3">
              <label>Date of Joining</label>
              <div className="form-control">
                {profile?.dateOfJoining
                  ? new Date(profile?.dateOfJoining).toLocaleDateString()
                  : "---"}
              </div>
            </div>

            <div className="input-field mb-3">
              <label>Role</label>
              <div className="form-control">{displayValue(profile?.role)}</div>
            </div>

            <div className="input-field mb-3">
              <label>Company Name</label>
              <div className="form-control">Serenity Suits</div>
            </div>
          </Col>
        </Row>
      </div>
    </DashboardLayout>
  );
}
