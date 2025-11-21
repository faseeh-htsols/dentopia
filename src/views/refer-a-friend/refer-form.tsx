"use client";
import Wrapper from "@/components/wrapper";
import FooterBtn from "@/components/footer-btn";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";
import Link from "next/link";
gsap.registerPlugin(ScrollTrigger);
interface FormValues {
  name: string;
  practiceName: string;
  role: string;
  email: string;
  phone: string;
  existing: string;
  practiceNameReferring: string;
  principalDentist: string;
  contactEmail: string;
  contactNumber: string;
  practiceWebsite: string;
  practiceLocation: string;
  message: string;
  privacyPolicy: boolean;
  termsConditions: boolean;
}
const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  practiceName: Yup.string().required("Practice Name is required"),
  role: Yup.string().required("Role/Job title is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .required("t Number is required")
    .required("t Number is required")
    .matches(
      /^(?:\+?44)?(?:\d\s?){11}$/,
      "Phone number must contain exactly 11 digits (spaces allowed)"
    ),
  existing: Yup.string()
    .transform((value) =>
      typeof value === "string" ? value.trim().toLowerCase() : value
    )
    .oneOf(["yes", "no"], "Please select Yes or No")
    .required("Please select Yes or No"),
  practiceNameReferring: Yup.string().required("Practice Name is required"),
  principalDentist: Yup.string().required("Practice Name is required"),
  contactEmail: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  contactNumber: Yup.string()
    .required("t Number is required")
    .matches(
      /^(?:\+?44)?(?:\d\s?){11}$/,
      "Contact number must contain exactly 11 digits (spaces allowed)"
    ),
  practiceWebsite: Yup.string().optional(),
  practiceLocation: Yup.string().required("Practice Location is required"),
  message: Yup.string().optional(),

  privacyPolicy: Yup.bool().oneOf(
    [true],
    "You must agree to the Privacy Policy."
  ),
  termsConditions: Yup.bool().oneOf(
    [true],
    "You must agree to the Privacy Policy and Terms & Conditions."
  ),
});
const ReferForm = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const submitBoxRef = useRef<HTMLDivElement | null>(null);
  const submitInnerRef = useRef<HTMLDivElement | null>(null);
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [termsConditions, setTermsConditions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitMsg, setSubmitMsg] = useState(
    "Thank you for your referral. Once they come on board, we’ll email you to confirm your £250 Dentopia credit."
  );
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  useGSAP(
    () => {
      const box = submitBoxRef.current;
      if (!box) return;

      const precise = window.matchMedia?.("(pointer: fine)")?.matches ?? true;
      if (!precise) return;

      const inner = submitInnerRef.current;
      const setOuterX = gsap.quickTo(box, "x", {
        duration: 0.35,
        ease: "power3.out",
      });
      const setOuterY = gsap.quickTo(box, "y", {
        duration: 0.35,
        ease: "power3.out",
      });
      const setInnerX = inner
        ? gsap.quickTo(inner, "x", { duration: 0.35, ease: "power3.out" })
        : null;
      const setInnerY = inner
        ? gsap.quickTo(inner, "y", { duration: 0.35, ease: "power3.out" })
        : null;

      const hoverMax = 12; // px max for outer
      const innerFactor = 0.4; // inner moves 40% opposite direction
      const proximity = 60; // px around element still reacts

      const onMove = (e: MouseEvent) => {
        const rect = box.getBoundingClientRect();
        const ex = proximity;
        const rx = rect.left - ex;
        const ry = rect.top - ex;
        const rw = rect.width + ex * 2;
        const rh = rect.height + ex * 2;

        const inside =
          e.clientX >= rx &&
          e.clientX <= rx + rw &&
          e.clientY >= ry &&
          e.clientY <= ry + rh;

        if (!inside) {
          gsap.to(box, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
          if (inner)
            gsap.to(inner, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
          return;
        }

        const cx = e.clientX - (rect.left + rect.width / 2);
        const cy = e.clientY - (rect.top + rect.height / 2);
        const nx = Math.max(-1, Math.min(1, cx / (rect.width / 2)));
        const ny = Math.max(-1, Math.min(1, cy / (rect.height / 2)));

        const ox = nx * hoverMax;
        const oy = ny * hoverMax;
        setOuterX(ox);
        setOuterY(oy);
        if (setInnerX && setInnerY) {
          setInnerX(-ox * innerFactor);
          setInnerY(-oy * innerFactor);
        }
      };

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 80%",
        end: "bottom 60%",
        // onEnter: () => {
        //   ScrollTrigger.refresh();
        // },
      });

      window.addEventListener("mousemove", onMove);
      return () => {
        window.removeEventListener("mousemove", onMove);
      };
    },
    { scope: containerRef }
  );

  const sendEmail = (
    values: FormValues,
    helpers: FormikHelpers<FormValues>
  ) => {
    setIsLoading(true);
    const serviceId = "service_2cnqd96";
    const templateId = "template_fhtcz5a";
    const publicKey = "nQBJzdhm_0rQ4QbLv";
    const formSelector = "#contactPageForm";

    emailjs.sendForm(serviceId, templateId, formSelector, publicKey).then(
      () => {
        setIsLoading(false);
        setIsSubmitted(true);
        setStatus("success");
        helpers.resetForm();
        setPrivacyChecked(false);
      },
      () => {
        setSubmitMsg("Failed to send, please try again. ");
        setStatus("error");
        setIsSubmitted(true);
        setIsLoading(false);
      }
    );
  };
  return (
    <>
      <div
        ref={containerRef}
        className="bg-assistant py-10 scroll-mt-[60px]"
        id="refer-form">
        <Wrapper>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-[36px] md:text-[48px] font-primary uppercase text-center text-secondary mb-4">
              Refer a Friend
            </h2>
            <Formik<FormValues>
              initialValues={{
                name: "",
                practiceName: "",
                role: "",
                email: "",
                phone: "",
                existing: "",
                practiceNameReferring: "",
                principalDentist: "",
                contactEmail: "",
                contactNumber: "",
                practiceWebsite: "",
                practiceLocation: "",
                message: "",
                privacyPolicy: false,
                termsConditions: false,
              }}
              validationSchema={validationSchema}
              onSubmit={sendEmail}>
              {({ setFieldValue }) => (
                <Form id="contactPageForm" className="mt-[20px]">
                  <div className="bg-secondary/20 p-2 mb-[10px]">
                    <h3 className="text-2xl text-white ">Your Details</h3>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-[10px] lg:gap-[10px] lg:gap-[20px] mb-[10px]">
                    <div>
                      <Field
                        type="text"
                        placeholder="Name*"
                        name="name"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      />
                      <ErrorMessage
                        name="name"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                    <div>
                      <Field
                        type="text"
                        placeholder="Practice Name*"
                        name="practiceName"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      />
                      <ErrorMessage
                        name="practiceName"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-[10px] lg:gap-[20px] mb-[10px]">
                    <div>
                      <Field
                        type="text"
                        placeholder="Role/Job Tile*"
                        name="role"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      />
                      <ErrorMessage
                        name="role"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                    <div>
                      <Field
                        type="text"
                        placeholder="Email Address*"
                        name="email"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      />
                      <ErrorMessage
                        name="email"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>
                  <div className="mb-[10px] grid-cols-1 lg:grid-cols-2 gap-[10px] lg:gap-[20px] ">
                    <div>
                      <Field
                        type="text"
                        placeholder="Contact Number*"
                        name="phone"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none mb-[10px] "
                      />
                      <ErrorMessage
                        name="phone"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                    <div>
                      <Field
                        type="text"
                        placeholder="Are you an existing Dentopia client?* (Yes / No)"
                        name="existing"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      />
                      <ErrorMessage
                        name="existing"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>
                  <div className="bg-secondary/20 p-2 mb-[10px]">
                    <h3 className="text-2xl text-white ">
                      Referred Practice Details (Your Friend)
                    </h3>
                  </div>
                  <div className="mb-[10px] grid-cols-1 lg:grid-cols-2 gap-[10px] lg:gap-[20px] ">
                    <div>
                      <Field
                        type="text"
                        placeholder="Practice Name*"
                        name="practiceNameReferring"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none mb-[10px] lg:mb-0"
                      />
                      <ErrorMessage
                        name="practiceNameReferring"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                    <div>
                      <Field
                        type="text"
                        placeholder="Principal Dentist / Key Contact Name*"
                        name="principalDentist"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      />
                      <ErrorMessage
                        name="principalDentist"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>
                  <div className="mb-[10px] grid-cols-1 lg:grid-cols-2 gap-[10px] lg:gap-[20px] ">
                    <div>
                      <Field
                        type="text"
                        placeholder="Contact Email*"
                        name="contactEmail"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none mb-[10px]"
                      />
                      <ErrorMessage
                        name="contactEmail"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                    <div>
                      <Field
                        type="text"
                        placeholder="Contact Number*"
                        name="contactNumber"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      />
                      <ErrorMessage
                        name="contactNumber"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>
                  <div className="mb-[10px] grid-cols-1 lg:grid-cols-2 gap-[10px] lg:gap-[20px] ">
                    <div>
                      <Field
                        type="text"
                        placeholder="Practice Website (if they have one)"
                        name="practiceWebsite"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none mb-[10px] lg:mb-0"
                      />
                      <ErrorMessage
                        name="practiceWebsite"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                    <div>
                      <Field
                        type="text"
                        placeholder="Practice Location (Town/City)*"
                        name="practiceLocation"
                        className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      />
                      <ErrorMessage
                        name="practiceLocation"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>
                  <div className="mb-[10px]">
                    <Field
                      as="textarea"
                      name="message"
                      className="text-[15px] font-normal text-white w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      rows={3}
                      placeholder="What Do They Need Help With?"></Field>
                    <ErrorMessage
                      name="message"
                      component="p"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>
                  <div className="flex gap-4  mb-[10px]">
                    <Field
                      type="checkbox"
                      checked={privacyChecked}
                      className="h-[20px] w-[20px] shrink-0"
                      name="privacyPolicy"
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setPrivacyChecked(e.target.checked); // Update custom checkbox state
                        setFieldValue("privacyPolicy", e.target.checked); // Update Formik's field value
                      }}
                    />
                    <p className="text-secondary 2xl:text-[16px] xl:text-[16px] lg:text-[16px] text-[14px] font-normal font-mona">
                      I consent to my personal data being collected and stored
                      as per the{" "}
                      <Link href={"/privacy-policy"}>Privacy Policy*</Link>
                    </p>
                  </div>{" "}
                  <ErrorMessage
                    name="privacyPolicy"
                    component="p"
                    className="text-red-600 text-sm mt-1"
                  />
                  <div className="flex gap-4  mb-[10px]">
                    <Field
                      type="checkbox"
                      checked={termsConditions}
                      className="h-[20px] w-[20px]"
                      name="termsConditions"
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setTermsConditions(e.target.checked); // Update custom checkbox state
                        setFieldValue("termsConditions", e.target.checked); // Update Formik's field value
                      }}
                    />
                    <p className="text-secondary 2xl:text-[16px] xl:text-[16px] lg:text-[16px] text-[14px] font-normal font-mona">
                      I agree to the Refer-a-Friend{" "}
                      <Link href={"/terms-of-use"}>Terms & Conditions.</Link>
                    </p>
                  </div>
                  <ErrorMessage
                    name="termsConditions"
                    component="p"
                    className="text-red-600 text-sm mt-1"
                  />
                  <div
                    className="relative flex w-fit mx-auto lg:mx-0"
                    ref={submitBoxRef}>
                    <div className="relative" ref={submitInnerRef}>
                      <input
                        type="submit"
                        value={isLoading ? "---" : " Get my free audit"}
                        className="relative text-[13px] leading-[16px] tracking-[3px] uppercase bg-tertiary transition-all duration-200 hover:bg-transparent hover:text-tertiary text-assistant py-[20px] px-[30px] rounded-lg cursor-pointer z-10 min-w-[150px]"
                      />
                      <div className="absolute inset-0 w-full h-full border border-tertiary/70 rounded-lg"></div>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </Wrapper>
      </div>
      {isSubmitted && (
        <div
          className="fixed inset-0 z-[1000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsSubmitted(false)}>
          <div
            className="bg-white rounded-2xl w-full max-w-md shadow-xl p-6 relative"
            onClick={(e) => e.stopPropagation()}>
            <button
              aria-label="Close"
              className="absolute top-3 right-3 text-black/70 hover:text-black"
              onClick={() => setIsSubmitted(false)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex items-center gap-3">
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  status === "success"
                    ? "bg-primary text-white"
                    : "bg-red-600 text-white"
                }`}>
                {status === "success" ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3-3a1 1 0 111.414-1.414l2.293 2.293 6.543-6.543a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.721-1.36 3.486 0l6.516 11.59c.75 1.335-.213 3.011-1.742 3.011H3.483c-1.53 0-2.492-1.676-1.743-3.011L8.257 3.1zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-2a1 1 0 01-1-1V7a1 1 0 112 0v3a1 1 0 01-1 1z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </span>
              <h3 className="text-xl font-semibold text-black">
                {status === "success" ? "Form Submitted" : "Submission Failed"}
              </h3>
            </div>

            <p className="text-black mt-3">{submitMsg}</p>

            <div className="mt-6 flex justify-end">
              <button
                className="inline-flex items-center rounded-full bg-primary px-6 py-2 font-semibold text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
                onClick={() => setIsSubmitted(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ReferForm;
