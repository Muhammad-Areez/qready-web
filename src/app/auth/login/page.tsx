"use client";
import React, { useEffect, useState } from "react";
import AuthLayout from "../../component/AuthLayout";
import { Button, Form } from "react-bootstrap";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import InputField from "@/app/component/InputField";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import Image from "next/image";
import images from "../../../../public/assets/images";
import {
  setLogin,
  setToken,
  setUser,
} from "../../../../redux/slices/userSlice";

const login = () => {
  const router = useRouter();
  const { selectedRole } = useSelector((state: any) => state.role);
  const [loader, setLoader] = useState(false);
  const {fcmToken} = useSelector((state:any)=>state.user)

  const nextPage = () => {
    if (selectedRole === 0) {
      router.push("/property-management/dashboard");
    } else if (selectedRole === 1) {
      router.push("/front-desk/dashboard");
    } else if (selectedRole === 2) {
      router.push("/house-keeping/dashboard");
    } else {
      router.push("/engineering/dashboard");
    }
  };
  const goBack = () => {
    router.push("/");
  };
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const dispatch = useDispatch();
  const { token, isLogin } = useSelector((state: any) => state.user);
  useEffect(() => {
    console.log(token, isLogin);
    if (token && isLogin) {
      if (selectedRole === 0) {
        router.replace("/property-management/dashboard");
      } else if (selectedRole === 1) {
        router.replace("/front-desk/dashboard");
      } else if (selectedRole === 2) {
        router.replace("/house-keeping/dashboard");
      } else {
        router.replace("/engineering/dashboard");
      }
    }
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoader(true);
    let body = {
      email: email,
      password: password,
    };
    if (selectedRole !== 0) {
      body = {
        ...body,
        acceptedTerms: acceptedTerms,
        role: "supervisor",
        fcmToken: fcmToken
      };
    }
    const endpoint = selectedRole === 0 ? "admin/login" : "auth/login";
    const { response, error } = await apiHelper("POST", endpoint, {}, body);

    if (response) {
      setLoader(false);
      const userData =
        selectedRole === 0 ? response?.data.data.user : response?.data.data;
      if (selectedRole === 0) {
        dispatch(setToken(userData.authToken));
        dispatch(setUser(userData));
        dispatch(setLogin());
        toast.success(response?.data?.message || "Login Successfully");
        router.push("/property-management/dashboard");
      } else if (selectedRole === 1 && userData.department === "Front Desk") {
        dispatch(setToken(userData.authToken));
        dispatch(setUser(userData));
        dispatch(setLogin());
        toast.success(response?.data?.message || "Login Successfully");

        router.push("/front-desk/dashboard");
      } else if (selectedRole === 2 && userData.department === "Housekeeping") {
        dispatch(setToken(userData.authToken));
        dispatch(setUser(userData));
        dispatch(setLogin());
        toast.success(response?.data?.message || "Login Successfully");

        router.push("/house-keeping/dashboard");
      } else if (selectedRole === 3 && userData.department === "Engineering") {
        dispatch(setToken(userData.authToken));
        dispatch(setUser(userData));
        dispatch(setLogin());
        toast.success(response?.data?.message || "Login Successfully");
        router.push("/engineering/dashboard");
      } else {
        toast.error("Invalid role");
      }
    } else if (error?.response?.status === 401) {
      setLoader(false);
      toast.error("Invalid email or password");
    } else {
      setLoader(false);
      toast.error(error || "Login failed");
      console.log(error);
    }
  };

  return (
    <>
      <AuthLayout>
        <Form onSubmit={onSubmit}>
          <button onClick={goBack} className="backBtn hover:opacity-80">
            <Image src={images.previous} alt="Go Back" />
          </button>
          <h2 className="loginHeading mb-4">Log in</h2>
          <InputField
            label="Email"
            type="email"
            placeholder="info.abcautocare.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <InputField
            label="Password"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="forgotLink d_flexBetween my-2">
            <Form.Check
              type="checkbox"
              id="custom-checkbox"
              label="Keep me logged in"
            />
            <Link href="/auth/forgot-password">Forgot Password?</Link>
          </div>
          <Button className="cta mt-4" type="submit" disabled={loader}>
            {loader ? "loading..." : "Login"}
          </Button>
          <div className="d_flex my-2" style={{ justifyContent: "center" }}>
            {/* <Form.Check
              type="checkbox"
              id="custom-checkbox2"
              label={
                <p>
                  I accept the
                  <Link href="" className="links">
                    Terms & Conditions
                  </Link>
                  &
                  <Link href="" className="links">
                    Privacy Policy
                  </Link>
                </p>
              }
            /> */}
            <Form.Check
              type="checkbox"
              id="custom-checkbox2"
              required
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              label={
                <p>
                  I accept the 
                  <Link href="https://myqready.com/terms-and-conditions/" className="links">
                    Terms & Conditions 
                  </Link>
                  &
                  <Link href="https://myqready.com/privacy-policy/" className="links">
                    Privacy Policy
                  </Link>
                </p>
              }
            />
          </div>

          {/* <p className="text-center my-2">
            I accept the
            <Link href="" className="links">
              Terms & conditions
            </Link>
            &
            <Link href="" className="links">
              Privacy policy
            </Link>
          </p> */}
        </Form>
      </AuthLayout>
    </>
  );
};

export default login;
