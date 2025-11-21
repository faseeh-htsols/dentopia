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
  email: string;
  phone: string;
  message: string;
  bestDayToContact: string;
  bestTimeToContact: string;
  servicesArr: string[];
  privacyPolicy: boolean;
  practiceName: string;
}
const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  practiceName: Yup.string().required("Practice Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required.")
    .matches(
      /^(?:\+?44)?(?:\d\s?){11}$/,
      "Phone number must contain exactly 11 digits (spaces allowed)"
    ),
  bestDayToContact: Yup.string().required("Please select the best day"),
  bestTimeToContact: Yup.string().required("Please select the best time"),
  // service: Yup.string().required("Please select a service"),
  message: Yup.string().required("Message is required"),
  servicesArr: Yup.array().min(1, "You must select at least one service"),
  privacyPolicy: Yup.bool().oneOf(
    [true],
    "You must agree to the Privacy Policy."
  ),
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
    const templateId = "template_dsls51e";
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
      <div ref={containerRef} className="py-[60px] text-secondary relative">
        <div className="absolute inset-0 h-full w-full lg:w-[70%] bg-assistant">
          {" "}
        </div>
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
                  email: "",
                  phone: "",
                  bestDayToContact: "",
                  bestTimeToContact: "",
                  servicesArr: [] as string[],
                  // service: "",
                  message: "",
                  privacyPolicy: false,
                  practiceName: "",
                }}
                validationSchema={validationSchema}
                onSubmit={sendEmail}
              >
                {({ setFieldValue }) => (
                  <Form id="contactPageForm" className="mt-[20px]">
                    <div className="grid lg:grid-cols-2 gap-[20px] mb-[10px]">
                      <div>
                        <Field
                          type="text"
                          placeholder="Name"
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
                          placeholder="Dental Practice Name"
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
                    <div className="mb-[10px] grid lg:grid-cols-2 gap-[20px] ">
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
                          placeholder="Email Address"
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
                    <div className="grid lg:grid-cols-2 gap-[20px] mb-[10px]">
                      <div>
                        <Field
                          as="select"
                          name="bestDayToContact"
                          className="text-[15px] font-normal appearance-none w-full border border-brdr py-[10px] px-[16px]  bg-transparent focus:outline-none"
                        >
                          <option
                            className="text-black"
                            value=""
                            selected
                            disabled
                            hidden
                          >
                            Preferred Day To Contact
                          </option>
                          <option className="text-black" value="Monday">
                            Monday
                          </option>
                          <option className="text-black" value="Tuesday">
                            Tuesday
                          </option>
                          <option className="text-black" value="Wednesday">
                            Wednesday
                          </option>
                          <option className="text-black" value="Thursday">
                            Thursday
                          </option>
                          <option className="text-black" value="Friday">
                            Friday
                          </option>
                          <option className="text-black" value="Saturday">
                            Saturday
                          </option>
                        </Field>
                        <ErrorMessage
                          name="bestDayToContact"
                          component="p"
                          className="text-red-600 text-sm mt-1"
                        />
                      </div>
                      <div>
                        <Field
                          as="select"
                          name="bestTimeToContact"
                          className="text-[15px] appearance-none font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent focus:outline-none"
                        >
                          <option
                            className="text-black"
                            value=""
                            disabled
                            selected
                            hidden
                          >
                            Preferred Time To Contact
                          </option>
                          <option className="text-black" value="Morning">
                            Morning
                          </option>
                          <option className="text-black" value="Afternoon">
                            Afternoon
                          </option>
                          <option className="text-black" value="Evening">
                            Evening
                          </option>
                        </Field>
                        <ErrorMessage
                          name="bestTimeToContact"
                          component="p"
                          className="text-red-600 text-sm mt-1"
                        />
                      </div>
                    </div>
                    <div className=" mb-[10px]">
                      <label className=" cursor-pointer text-secondary">
                        Select a Service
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
                            className="flex items-center space-x-2 cursor-pointer text-secondary"
                          >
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
                    <div className="mb-[10px]">
                      <Field
                        as="textarea"
                        name="message"
                        className="text-[15px] font-normal w-full border border-brdr py-[10px] px-[16px]  bg-transparent placeholder:text-secondary focus:outline-none"
                        rows={3}
                        placeholder="Write your message"
                      ></Field>
                      <ErrorMessage
                        name="message"
                        component="p"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                    <div className="flex gap-4 items-center mb-[10px]">
                      <Field
                        type="checkbox"
                        checked={privacyChecked}
                        className="h-[20px] w-[20px]"
                        name="privacyPolicy"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          setPrivacyChecked(e.target.checked); // Update custom checkbox state
                          setFieldValue("privacyPolicy", e.target.checked); // Update Formik's field value
                        }}
                      />
                      <p className="text-secondary 2xl:text-[16px] xl:text-[16px] lg:text-[16px] text-[14px] font-normal font-mona">
                        I consent to my personal data being collected and stored
                        as per the{" "}
                        <span className=" hover:text-primary underline">
                          <Link href={"/privacy-policy"}>Privacy Policy</Link>
                        </span>
                        *
                      </p>
                    </div>
                    <ErrorMessage
                      name="privacyPolicy"
                      component="p"
                      className="text-red-600 text-sm mt-1"
                    />
                    <div className="relative flex w-fit" ref={submitBoxRef}>
                      <div className="relative" ref={submitInnerRef}>
                        <input
                          type="submit"
                          value={isLoading ? "---" : "Send Message"}
                          className="relative text-[13px] leading-[16px] tracking-[3px] uppercase bg-tertiary text-assistant py-[20px] px-[30px] rounded-lg cursor-pointer z-10 min-w-[150px]"
                        />
                        <div className="absolute inset-0 w-full h-full border border-tertiary/70 rounded-lg"></div>
                      </div>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
            <div className="bg-tertiary flex items-center p-[30px]">
              <div className="flex flex-col justify-center gap-[30px]">
                <div className="flex gap-[20px] items-start">
                  <Image
                    src={"/location-dot-solid-full.svg"}
                    alt="image"
                    width={30}
                    height={30}
                    className="w-[30px] h-[30px]"
                  />
                  <div>
                    <h3 className="text-base uppercase font-primary font-medium tracking-[2px] text-black">
                      Head Office:
                    </h3>
                    <p className="text-lg text-[#0009] ">
                      Elsie Whiteley Innovation Centre, <br />
                      Hopwood Lane, <br />
                      Halifax, HX1 5ER
                    </p>
                  </div>
                </div>
                <div className="flex gap-[20px] items-start">
                  <Image
                    src={"/phone-volume-solid-full.svg"}
                    alt="image"
                    width={30}
                    height={30}
                    className="w-[30px] h-[30px]"
                  />
                  <div>
                    <h3 className="text-base uppercase font-primary font-medium tracking-[2px] text-black">
                      Call Us:
                    </h3>
                    <a
                      href="tel:07886 216926"
                      className="text-lg text-[#0009] "
                    >
                      07886 216926
                    </a>
                  </div>
                </div>
                <div className="flex gap-[20px] items-start">
                  <Image
                    src={"/envelope-solid-full.svg"}
                    alt="image"
                    width={30}
                    height={30}
                    className="w-[30px] h-[30px]"
                  />
                  <div>
                    <h3 className="text-base uppercase font-primary font-medium tracking-[2px] text-black">
                      Email Us:
                    </h3>
                    <a
                      href="mailto:hello@dentopia.marketing"
                      className="text-lg text-[#0009] "
                    >
                      hello@dentopia.marketing
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
      {isSubmitted && (
        <div
          className="fixed inset-0 z-[1000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsSubmitted(false)}
        >
          <div
            className="bg-white rounded-2xl w-full max-w-md shadow-xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close"
              className="absolute top-3 right-3 text-black/70 hover:text-black"
              onClick={() => setIsSubmitted(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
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
                }`}
              >
                {status === "success" ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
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
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.721-1.36 3.486 0l6.516 11.59c.75 1.335-.213 3.011-1.742 3.011H3.483c-1.53 0-2.492-1.676-1.743-3.011L8.257 3.1zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-2a1 1 0 01-1-1V7a1 1 0 112 0v3a1 1 0 01-1 1z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </span>
              <h3 className="text-xl font-semibold text-black">
                {status === "success" ? "Message Sent" : "Submission Failed"}
              </h3>
            </div>

            <p className="text-black mt-3">{submitMsg}</p>

            <div className="mt-6 flex justify-end">
              <button
                className="inline-flex items-center rounded-full bg-primary px-6 py-2 font-semibold text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
                onClick={() => setIsSubmitted(false)}
              >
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
