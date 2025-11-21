"use client";
import HeadingTwo from "@/components/headingtwo";
import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import * as Yup from "yup";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import emailjs from "@emailjs/browser";
import Wrapper from "@/components/wrapper";
import Link from "next/link";

interface ContactFormValues {
  fullName: string;
  practiceName: string;
  role: string;
  email: string;
  contactNumber: string;
  websiteUrl: string;
  frustrations: string[];
  interests: string[];
  freeAudit: boolean;
  understandOffer: boolean;
  consent: boolean;
}

const ContactFormSchema = Yup.object({
  fullName: Yup.string().required("Full Name is required"),
  practiceName: Yup.string().required("Practice Name is required"),
  role: Yup.string().required("Role / Job Title is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  contactNumber: Yup.string()
    .required("Contact Number is required")
    .matches(/^\d{11}$/, "Contact Number must be exactly 11 digits"),
  websiteUrl: Yup.string()
    .url("Enter a valid URL")
    .required("Website URL is required"),
  frustrations: Yup.array().min(1, "You must select atleast one "),
  interests: Yup.array().min(1, "You must select atleast one"),
  freeAudit: Yup.boolean().oneOf([true], "You must have to agree"),
  understandOffer: Yup.boolean().oneOf(
    [true],
    "You must agree to understand the offer"
  ),
  consent: Yup.boolean().oneOf(
    [true],
    "You must consent to the Privacy Policy"
  ),
});

function ContactForm() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const submitBoxRef = useRef<HTMLDivElement | null>(null);
  const submitInnerRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitMsg, setSubmitMsg] = useState(
    "Thank you — our team will review your website and get in touch with tailored recommendations and your 20% award offer details."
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

      const hoverMax = 12; // px
      const innerFactor = 0.4;
      const proximity = 60; // px around button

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
          if (inner) {
            gsap.to(inner, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
          }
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

      window.addEventListener("mousemove", onMove);
      return () => {
        window.removeEventListener("mousemove", onMove);
      };
    },
    { scope: containerRef }
  );

  const sendEmail = (
    values: ContactFormValues,
    helpers: FormikHelpers<ContactFormValues>
  ) => {
    setIsLoading(true);

    const serviceId = "service_2cnqd96";
    const templateId = "template_jiewk4f";
    const publicKey = "nQBJzdhm_0rQ4QbLv";
    const formSelector = "#auditContactForm";

    emailjs.sendForm(serviceId, templateId, formSelector, publicKey).then(
      () => {
        setIsLoading(false);
        setIsSubmitted(true);
        setStatus("success");
        helpers.resetForm();
      },
      () => {
        setSubmitMsg("Failed to send, please try again.");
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
        className="py-10 bg-assistant scroll-mt-[60px]"
        id="awards-contact-form">
        <Wrapper>
          <div>
            <HeadingTwo className="text-center text-secondary">
              Book a Free Audit to See How We Can Help You and Save Money
            </HeadingTwo>
          </div>
          <Formik<ContactFormValues>
            initialValues={{
              fullName: "",
              practiceName: "",
              role: "",
              email: "",
              contactNumber: "",
              websiteUrl: "",
              frustrations: [],
              interests: [],
              freeAudit: false,
              understandOffer: false,
              consent: false,
            }}
            validationSchema={ContactFormSchema}
            onSubmit={sendEmail}>
            {({ isSubmitting, values, setFieldValue }) => (
              <Form id="auditContactForm" className="mt-8 text-secondary">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Field
                      name="fullName"
                      type="text"
                      placeholder="Full Name*"
                      className="w-full border border-secondary bg-transparent px-3 py-2 text-secondary placeholder:text-secondary/70 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <ErrorMessage
                      name="fullName"
                      component="div"
                      className="mt-1 text-sm text-red-500"
                    />
                  </div>
                  <div>
                    <Field
                      name="practiceName"
                      type="text"
                      placeholder="Practice Name*"
                      className="w-full border border-secondary bg-transparent px-3 py-2 text-secondary placeholder:text-secondary/70 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <ErrorMessage
                      name="practiceName"
                      component="div"
                      className="mt-1 text-sm text-red-500"
                    />
                  </div>
                  <div>
                    <Field
                      name="role"
                      type="text"
                      placeholder="Role/Job Title*"
                      className="w-full border border-secondary bg-transparent px-3 py-2 text-secondary placeholder:text-secondary/70 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <ErrorMessage
                      name="role"
                      component="div"
                      className="mt-1 text-sm text-red-500"
                    />
                  </div>
                  <div>
                    <Field
                      name="email"
                      type="email"
                      placeholder="Email Address*"
                      className="w-full border border-secondary bg-transparent px-3 py-2 text-secondary placeholder:text-secondary/70 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="mt-1 text-sm text-red-500"
                    />
                  </div>
                  <div>
                    <Field
                      name="contactNumber"
                      type="text"
                      placeholder="Contact Number*"
                      className="w-full border border-secondary bg-transparent px-3 py-2 text-secondary placeholder:text-secondary/70 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <ErrorMessage
                      name="contactNumber"
                      component="div"
                      className="mt-1 text-sm text-red-500"
                    />
                  </div>
                  <div>
                    <Field
                      name="websiteUrl"
                      type="text"
                      placeholder="Website URL*"
                      className="w-full border border-secondary bg-transparent px-3 py-2 text-secondary placeholder:text-secondary/70 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <ErrorMessage
                      name="websiteUrl"
                      component="div"
                      className="mt-1 text-sm text-red-500"
                    />
                  </div>
                </div>

                {/* frustrations */}
                <div className="mt-6 space-y-2">
                  <p className="text-sm font-semibold">
                    What are your biggest frustrations right now?
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="frustrations"
                        value="Not enough enquiries"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Not enough enquiries</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="frustrations"
                        value="Confusing layout"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Confusing layout</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="frustrations"
                        value="Slow / technical issues"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Slow / technical issues</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="frustrations"
                        value="Outdated design"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Outdated design</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="frustrations"
                        value="Poor mobile experience"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Poor mobile experience</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="frustrations"
                        value="Not showing up on Google"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Not showing up on Google</span>
                    </label>
                  </div>
                  <ErrorMessage
                    name="frustrations"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                </div>

                {/* interests */}
                <div className="mt-6 space-y-2">
                  <p className="text-sm font-semibold">
                    What Are You Interested In? (tick all that apply)
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="interests"
                        value="Full website redesign"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Full website redesign</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="interests"
                        value="Conversion & SEO improvements"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Conversion &amp; SEO improvements</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="interests"
                        value="Ongoing marketing support"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Ongoing marketing support</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="interests"
                        value="New website for a new practice"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>New website for a new practice</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="interests"
                        value="Branding refresh"
                        className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                      />
                      <span>Branding refresh</span>
                    </label>
                  </div>
                  <ErrorMessage
                    name="interests"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                </div>

                {/* checkboxes — send "Yes" when true */}
                <div className="mt-6 space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <Field
                      type="checkbox"
                      name="freeAudit"
                      value="Yes" // 👈 what gets submitted
                      checked={values.freeAudit}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setFieldValue("freeAudit", e.target.checked); // keep boolean in Formik
                      }}
                      className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                    />
                    <span>
                      I&apos;d like a free website &amp; marketing audit from
                      Dentopia
                    </span>
                  </label>
                  <ErrorMessage
                    name="freeAudit"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                  <label className="flex items-center gap-2">
                    <Field
                      type="checkbox"
                      name="understandOffer"
                      value="Yes"
                      checked={values.understandOffer}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setFieldValue("understandOffer", e.target.checked);
                      }}
                      className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                    />
                    <span>
                      I understand this audit may include recommendations for
                      services, including the 20% award offer
                    </span>
                  </label>
                  <ErrorMessage
                    name="understandOffer"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />

                  <label className="flex items-center gap-2">
                    <Field
                      type="checkbox"
                      name="consent"
                      value="Yes"
                      checked={values.consent}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setFieldValue("consent", e.target.checked);
                      }}
                      className="appearance-none h-5 w-5 border border-[#3C3D3E] rounded-md checked:bg-primary focus:ring-2 focus:ring-blue-700"
                    />
                    <span>
                      I consent to my personal data being collected and stored
                      as per the{" "}
                      <Link href="/privacy-policy">Privacy Policy*</Link>
                    </span>
                  </label>
                  <ErrorMessage
                    name="consent"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
                <div className="mt-8 flex justify-center lg:justify-start">
                  <div className="relative flex w-fit" ref={submitBoxRef}>
                    <div className="relative" ref={submitInnerRef}>
                      <button
                        type="submit"
                        disabled={isSubmitting || isLoading}
                        className="relative border border-secondary bg-transparent px-6 py-3 text-sm font-semibold text-secondary hover:bg-secondary hover:text-assistant transition-colors rounded-lg min-w-[180px]">
                        {isLoading ? "SENDING..." : "BOOK MY FREE AUDIT"}
                      </button>
                      <div className="pointer-events-none absolute inset-0 w-full h-full border border-secondary/60 rounded-lg" />
                    </div>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </Wrapper>
      </div>

      {/* Modal */}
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
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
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
                  ? "We’ll email your report within 2–3 working days. No obligation."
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
}

export default ContactForm;
