"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Wrapper from "@/components/wrapper";

gsap.registerPlugin(ScrollTrigger);

const TermsOfUse = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftContentRef = useRef<HTMLDivElement | null>(null);
  const rightContentRef = useRef<HTMLImageElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      // if (!bgGifRef.current) return;
      gsap.to(leftContentRef.current, {
        scrollTrigger: {
          trigger: leftContentRef.current,
          start: "top 80%",
          end: "bottom 60%",
        },
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
      });
      gsap.to(rightContentRef.current, {
        scrollTrigger: {
          trigger: rightContentRef.current,
          start: "top 100%",
          end: "bottom 60%",
        },
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
      });
      // CARDS — Animate from bottom, one by one
      cardsRef.current.forEach((card, i) => {
        gsap.to(card, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: i * 0.15, // stagger effect
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none reverse",
            markers: false,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-secondary py-10`}
    >
      <Wrapper>
        <div className=" text-black">
          <h1 className="text-3xl font-bold mb-12 mt-32 text-center">
            Terms and Conditions of Use
          </h1>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold">Introduction</h2>
            <p className="mt-10">
              These terms and conditions apply between you, the User of this
              Website (including any sub-domains, unless expressly excluded by
              their own terms and conditions), and Smile Marketing & Consultancy
              Ltd, the owner and operator of this Website.
            </p>
            <p className="mt-10">
              Please read these terms and conditions carefully, as they affect
              your legal rights. Your agreement to comply with and be bound by
              these terms and conditions is deemed to occur upon your first use
              of the Website. If you do not agree to be bound by these terms and
              conditions, you should stop using the Website immediately.
            </p>
            <p className="mt-10">
              In these terms and conditions, User or Users means any third party
              that accesses the Website and is not either (i) employed by Smile
              Marketing & Consultancy Ltd and acting in the course of their
              employment or (ii) engaged as a consultant or otherwise providing
              services to Smile Marketing & Consultancy Ltd and accessing the
              Website in connection with the provision of such services.
            </p>
            <p className="mt-10">
              You must be at least 18 years of age to use this Website. By using
              the Website and agreeing to these terms and conditions, you
              represent and warrant that you are at least 18 years of age.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold mt-14">
              Intellectual Property and Acceptable Use
            </h2>
            <p className="mt-10">
              All Content included on the Website is the property of Smile
              Marketing & Consultancy Ltd, our affiliates, or other relevant
              third parties. In these terms and conditions, Content means any
              text, graphics, images, audio, video, software, data
              compilationTerms layout, underlying code, and software and any
              other form of information capable of being stored in a computer
              that appears on or forms part of this Website.
            </p>
            <p className="mt-2">
              By continuing to use the Website you acknowledge that such Content
              is protected by copyright, trademarks, database rights, and other
              intellectual property rights. Nothing on this site shall be
              construed as granting, by implication, estoppel, or otherwise, any
              license or right to use any trademark, logo, or service mark
              displayed on the site without the owner’s prior written
              permission.
            </p>
            <p className="mt-10">
              You may, for your own personal, non-commercial use only, do the
              following:
            </p>
            <ul className="list-disc list-inside ml-6">
              <li>
                Retrieve, display, and view the Content on a computer screen.
              </li>
            </ul>
            <p className="mt-5">
              You must not otherwise reproduce, modify, copy, distribute, or use
              for commercial purposes any Content without the written permission
              of Smile Marketing & Consultancy Ltd.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold">Prohibited Use</h2>
            <p>
              You may not use the Website for any of the following purposes:
            </p>
            <ul className="list-disc list-inside ml-6">
              <li>
                In any way which causes, or may cause, damage to the Website or
                interferes with any other person’s use or enjoyment of the
                Website;
              </li>
              <li>
                In any way which is harmful, unlawful, illegal, abusive,
                harassing, threatening, or otherwise objectionable or in breach
                of any applicable law, regulation, or governmental order;
              </li>
              <li>
                Making, transmitting, or storing electronic copies of Content
                protected by copyright without the permission of the owner.
              </li>
            </ul>
          </section>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold mt-14">Registration</h2>
            <p>
              You must ensure that the details provided by you at any time are
              correct and complete. You must inform us immediately of any
              changes to the information that you provide. We may suspend or
              cancel your registration with immediate effect for any reasonable
              purposes or if you breach these terms and conditions.
            </p>
            <p className="mt-10">
              You may cancel your registration at any time by informing us in
              writing to the address at the end of these terms and conditions.
              If you do so, you must immediately stop using the Website.
              Cancellation or suspension of your registration does not affect
              any statutory rights.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold mt-14">
              Links to Other Websites
            </h2>
            <p>
              This Website may contain links to other sites. Unless expressly
              stated, these sites are not under the control of Smile Marketing &
              Consultancy Ltd or that of our affiliates. We assume no
              responsibility for the content of such Websites and disclaim
              liability for any and all forms of loss or damage arising out of
              the use of them.
            </p>
            <p className="mt-10">
              The inclusion of a link to another site on this Website does not
              imply any endorsement of the sites themselves or of those in
              control of them.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold mt-14">
              Privacy Policy and Cookies Policy
            </h2>
            <p className="mt-10">
              Use of the Website is also governed by our Privacy Policy and
              Cookies Policy, which are incorporated into these terms and
              conditions by this reference. To view the Privacy Policy and
              Cookies Policy, please click on the following: Privacy Policy.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold mt-14">
              Availability of the Website and Disclaimers
            </h2>
            <p>
              Any online facilities, tools, services, or information that Smile
              Marketing & Consultancy Ltd makes available through the Website
              (the Service) is provided “as is” and on an “as available” basis.
              We give no warranty that the Service will be free of defects
              and/or faults. To the maximum extent permitted by the law, we
              provide no warranties (express or implied) of fitness for a
              particular purpose, accuracy of information, compatibility, and
              satisfactory quality.
            </p>
            <p className="mt-10">
              Smile Marketing & Consultancy Ltd accepts no liability for any
              disruption or non-availability of the Website.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold mt-14">
              Limitation of Liability
            </h2>
            <p>
              Nothing in these terms and conditions will: (a) limit or exclude
              our or your liability for death or personal injury resulting from
              our or your negligence, as applicable; (b) limit or exclude our or
              your liability for fraud or fraudulent misrepresentation; or (c)
              limit or exclude any of our or your liabilities in any way that is
              not permitted under applicable law.
            </p>
            <p className="mt-10">
              To the maximum extent permitted by law, Smile Marketing &
              Consultancy Ltd accepts no liability for any of the following:
            </p>
            <ul className="list-disc list-inside ml-6">
              <li>
                Any business losses, such as loss of profits, income, revenue,
                anticipated savings, business, contracts, goodwill, or
                commercial opportunities;
              </li>
              <li>Loss or corruption of any data, database, or software;</li>
              <li>Any special, indirect, or consequential loss or damage.</li>
            </ul>
          </section>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold mt-14">General</h2>
            <p>
              You may not transfer any of your rights under these terms and
              conditions to any other person. We may transfer our rights under
              these terms and conditions where we reasonably believe your rights
              will not be affected.
            </p>
            <p className="mt-10">
              These terms and conditions together with the Privacy Policy and
              Cookies Policy contain the whole agreement between the parties.
            </p>
            <p className="mt-10">
              This Agreement shall be governed by and interpreted according to
              the law of England and Wales.
            </p>
          </section>
        </div>
      </Wrapper>
    </div>
  );
};

export default TermsOfUse;
