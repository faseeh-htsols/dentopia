"use client";

import Wrapper from "@/components/wrapper";
import Image from "next/image";
import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";
interface FormValues {
  name: string;
  practiceName: string;
  practiceUrl: string;
  practicePostcode: string;
  email: string;
  phone: string;
  message: string;
  servicesArr: string[];
  monthlyBudget: string;
  privacyPolicy: boolean;
  updated: boolean;
}
const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  practiceName: Yup.string().required("Practice Name is required"),
  practiceUrl: Yup.string().required("Practice Name is required"),
  practicePostcode: Yup.string()
    .matches(
      /^(GIR\s?0AA|(?:(?:[A-Z]{1,2}\d{1,2})|(?:[A-Z]{1,2}\d[A-Z])|(?:[A-Z]\d[A-Z]?))\s?\d[A-Z]{2})$/i,
      "Enter a valid UK postcode"
    )
    .required("Postcode is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .optional()
    .matches(
      /^(?:\+?44)?(?:\d\s?){11}$/,
      "Phone number must contain exactly 11 digits (spaces allowed)"
    ),
  // service: Yup.string().required("Please select a service"),
  message: Yup.string().optional(),
  monthlyBudget: Yup.string().optional(),
  servicesArr: Yup.array().min(1, "You must select at least one service"),
  privacyPolicy: Yup.bool().oneOf(
    [true],
    "You must agree to the Privacy Policy."
  ),
  updated: Yup.bool(),
});
gsap.registerPlugin(ScrollTrigger);

const ContactForm = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const submitBoxRef = useRef<HTMLDivElement | null>(null);
  const submitInnerRef = useRef<HTMLDivElement | null>(null);
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitMsg, setSubmitMsg] = useState(
    "Thank you! We will be in touch soon."
  );
  const imageRefs = useRef<HTMLImageElement | null>(null);
  const bgBackground = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  // Subtle mouse-follow on the "Send Message" CTA (magnetic hover)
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
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: imageRefs.current,
          start: "top 95%",
        },
      });
      tl.from(bgBackground.current, {
        clipPath: "inset(0 0 0 100%)",
      });
      tl.from(imageRefs.current, {
        clipPath: "inset(0 100% 0 0)",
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
    const templateId = "template_94owauk";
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
        className="py-[60px] text-secondary relative"
        id="contactform">
        <div className="absolute inset-0 h-full w-full bg-assistant"> </div>
        <div
          className="hidden lg:block bg-primary h-[300px] absolute right-0 w-[30%] top-1/2 -translate-y-1/2"
          ref={bgBackground}></div>
        <Wrapper>
          <div className="grid lg:grid-cols-[65%_35%] gap-[60px] relative">
            <div>
              <h2 className="text-[36px] lg:text-left text-center text-tertiary font-primary uppercase tracking-[2px] mb-2.5">
                Get in Touch
              </h2>
              <p className="text-lg lg:text-left text-center">
                Drop us a line and one of our customer success managers will be
                in touch
              </p>
              <Formik<FormValues>
                initialValues={{
                  name: "",
                  practiceName: "",
                  practiceUrl: "",
                  practicePostcode: "",
                  email: "",
                  phone: "",
                  servicesArr: [] as string[],
                  // service: "",
                  monthlyBudget: "",
                  message: "",
                  privacyPolicy: false,
                  updated: false,
                }}
                validationSchema={validationSchema}
                onSubmit={sendEmail}>
                {({ setFieldValue }) => (
                  <Form id="contactPageForm" className="mt-[20px]">
                    <div className="grid md:grid-cols-2 gap-[20px] mb-[10px]">
                      <div>
                        <Field
                          type="text"
                          placeholder="Name*"
                          name="name"
                          className="text-[15px] font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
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
                          placeholder="Dental Practice Name*"
                          name="practiceName"
                          className="text-[15px] font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                        />
                        <ErrorMessage
                          name="practiceName"
                          component="p"
                          className="text-red-600 text-sm mt-1"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-[20px] mb-[10px]">
                      <div>
                        <Field
                          type="text"
                          placeholder="Practice Website URL*"
                          name="practiceUrl"
                          className="text-[15px] font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                        />
                        <ErrorMessage
                          name="practiceUrl"
                          component="p"
                          className="text-red-600 text-sm mt-1"
                        />
                      </div>
                      <div>
                        <Field
                          type="text"
                          placeholder="Practice Postcode*"
                          name="practicePostcode"
                          className="text-[15px] font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                        />
                        <ErrorMessage
                          name="practicePostcode"
                          component="p"
                          className="text-red-600 text-sm mt-1"
                        />
                      </div>
                    </div>
                    <div className="mb-[10px] grid md:grid-cols-2 gap-[20px] ">
                      <div>
                        <Field
                          type="text"
                          placeholder="Phone"
                          name="phone"
                          className="text-[15px] font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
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
                          placeholder="Email Address*"
                          name="email"
                          className="text-[15px] font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                        />
                        <ErrorMessage
                          name="email"
                          component="p"
                          className="text-red-600 text-sm mt-1"
                        />
                      </div>
                    </div>
                    <div className=" mb-[10px]">
                      <label className=" cursor-pointer text-secondary">
                        Which services matter most right now?*
                      </label>
                      <div className="pt-2 flex flex-wrap gap-3">
                        {[
                          "Logo & Brand Design",
                          "Print Marketing",
                          "Merchandising",
                          "Website Development",
                          "Search Engine Optimisation",
                          "Social Media Marketing",
                          "Photography & Videography",
                          "Consultancy",
                        ].map((service) => (
                          <label
                            key={service}
                            className="flex items-center space-x-2 cursor-pointer text-secondary">
                            <Field
                              type="checkbox"
                              name="servicesArr"
                              value={service}
                              className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                            />
                            <span>{service}</span>
                          </label>
                        ))}
                      </div>
                      <ErrorMessage
                        name="servicesArr"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                    <div>
                      <Field
                        type="text"
                        placeholder="Monthly marketing budget"
                        name="monthlyBudget"
                        className="text-[15px] font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                      />
                      <ErrorMessage
                        name="monthlyBudget"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                    <div className="my-[10px]">
                      <Field
                        as="textarea"
                        name="message"
                        className="text-[15px] font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                        rows={3}
                        placeholder="Biggest challenge in one sentence"></Field>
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
                        I agree to Dentopia processing my data to provide the
                        audit and follow-up communications as per the{" "}
                        <Link href={"/privacy-policy"}>privacy policy.</Link>
                      </p>
                    </div>
                    <ErrorMessage
                      name="privacyPolicy"
                      component="p"
                      className="text-red-600 text-sm mt-1"
                    />
                    <div className="flex gap-4 items-center mb-[10px]">
                      <Field
                        type="checkbox"
                        className="h-[20px] w-[20px]"
                        name="updated"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          setFieldValue("updated", e.target.checked); // Update Formik's field value
                        }}
                      />
                      <p className="text-secondary 2xl:text-[16px] xl:text-[16px] lg:text-[16px] text-[14px] font-normal font-mona">
                        Keep me updated with practical tips and case studies
                        (optional).
                      </p>
                    </div>
                    <ErrorMessage
                      name="updated"
                      component="p"
                      className="text-red-600 text-sm mt-1"
                    />
                    <div className="relative flex w-fit" ref={submitBoxRef}>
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
            <div className=" flex relative items-center px-3 lg:p-[30px]">
              <img
                src={"/free-audit/contact-form.jpg"}
                className="w-full min-h-[300px] h-full object-cover"
                ref={imageRefs}
                alt="contact form image"
              />
              {/* <div className="block lg:hidden bg-primary h-[300px] absolute right-0 w-[30%] top-1/2 -translate-y-1/2"></div> */}
            </div>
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
                className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${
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
                {status === "success"
                  ? " We’ll email your report within 2–3 working days. No obligation."
                  : "Submission Failed"}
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

export default ContactForm;
