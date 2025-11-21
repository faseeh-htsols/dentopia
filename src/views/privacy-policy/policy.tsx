"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Wrapper from "@/components/wrapper";

gsap.registerPlugin(ScrollTrigger);

const Policy = () => {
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
      className={`relative overflow-hidden bg-secondary py-10`}>
      <Wrapper>
        <div className="text-black">
          <h1 className="text-4xl font-bold mb-6 mt-32 text-center">
            PRIVACY NOTICE
          </h1>
          <p className="text-sm text-gray-600 text-center">
            Last updated October 27, 2025
          </p>

          <p className="mt-6">
            Thank you for choosing to be part of our community at Smile
            Marketing & Consultancy Ltd (“Company”, “we”, “us”, or “our”). We
            are committed to protecting your personal information and your right
            to privacy. If you have any questions or concerns about this privacy
            notice, or our practices with regards to your personal information,
            please contact us at
            <a href="mailto:hello@dentopia.marketing" className="text-primary">
              {" "}
              hello@dentopia.marketing
            </a>
            .
          </p>

          <p className="mt-4">
            When you visit our website
            <a
              href="http://www.smile-mc.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary">
              {" "}
              http://www.smile-mc.co.uk
            </a>
            (the “Website”), and more generally, use any of our services (the
            “Services”, which include the Website), we appreciate that you are
            trusting us with your personal information. We take your privacy
            very seriously. In this privacy notice, we seek to explain to you in
            the clearest way possible what information we collect, how we use
            it, and what rights you have in relation to it. We hope you take
            some time to read through it carefully, as it is important. If there
            are any terms in this privacy notice that you do not agree with,
            please discontinue use of our Services immediately.
          </p>

          <p className="mt-4">
            This privacy notice applies to all information collected through our
            Services (which, as described above, includes our Website), as well
            as any related services, sales, marketing or events.
          </p>
          <p>
            Please read this privacy notice carefully as it will help you
            understand what we do with the information that we collect.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">
            TABLE OF CONTENTS
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <a href="#what-info" className="text-primary">
                WHAT INFORMATION DO WE COLLECT?
              </a>
            </li>
            <li>
              <a href="#how-use-info" className="text-primary">
                HOW DO WE USE YOUR INFORMATION?
              </a>
            </li>
            <li>
              <a href="#shared-info" className="text-primary">
                WILL YOUR INFORMATION BE SHARED WITH ANYONE?
              </a>
            </li>
            <li>
              <a href="#cookies" className="text-primary">
                DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?
              </a>
            </li>
            <li>
              <a href="#google-maps" className="text-primary">
                DO WE USE GOOGLE MAPS?
              </a>
            </li>
            <li>
              <a href="#info-duration" className="text-primary">
                HOW LONG DO WE KEEP YOUR INFORMATION?
              </a>
            </li>
            <li>
              <a href="#info-safe" className="text-primary">
                HOW DO WE KEEP YOUR INFORMATION SAFE?
              </a>
            </li>
            <li>
              <a href="#minors" className="text-primary">
                DO WE COLLECT INFORMATION FROM MINORS?
              </a>
            </li>
            <li>
              <a href="#privacy-rights" className="text-primary">
                WHAT ARE YOUR PRIVACY RIGHTS?
              </a>
            </li>
            <li>
              <a href="#dnt" className="text-primary">
                CONTROLS FOR DO-NOT-TRACK FEATURES
              </a>
            </li>
            <li>
              <a href="#california-rights" className="text-primary">
                DO CALIFORNIA RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?
              </a>
            </li>
            <li>
              <a href="#updates" className="text-primary">
                DO WE MAKE UPDATES TO THIS NOTICE?
              </a>
            </li>
            <li>
              <a href="#contact" className="text-primary">
                HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
              </a>
            </li>
          </ul>

          {/* Each section can be similarly structured */}

          <h1 className="text-3xl font-bold my-6">
            1. WHAT INFORMATION DO WE COLLECT?
          </h1>

          <section className="mb-6">
            <h2 className="text-2xl font-semibold mb-4">
              Personal information you disclose to us
            </h2>
            <p className="text-lg">
              <strong>In Short:</strong> We collect information that you provide
              to us.
            </p>
            <p className="mt-4">
              We collect personal information that you voluntarily provide to us
              when you express an interest in obtaining information about us or
              our products and Services, when you participate in activities on
              the Website or otherwise when you contact us.
            </p>
            <p className="mt-4">
              The personal information that we collect depends on the context of
              your interactions with us and the Website, the choices you make
              and the products and features you use. The personal information we
              collect may include the following:
            </p>
            <ul className="list-disc list-inside mt-4">
              <li>Names</li>
              <li>Phone numbers</li>
              <li>Email addresses</li>
              <li>Contact preferences</li>
              <li>Other similar information</li>
            </ul>
            <p className="mt-4">
              All personal information that you provide to us must be true,
              complete, and accurate, and you must notify us of any changes to
              such personal information.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-2xl font-semibold mb-4">
              Information automatically collected
            </h2>
            <p className="text-lg">
              <strong>In Short:</strong> Some information — such as your
              Internet Protocol (IP) address and/or browser and device
              characteristics — is collected automatically when you visit our
              Website.
            </p>
            <p className="mt-4">
              We automatically collect certain information when you visit, use
              or navigate the Website. This information does not reveal your
              specific identity (like your name or contact information) but may
              include device and usage information, such as your IP address,
              browser and device characteristics, operating system, language
              preferences, referring URLs, device name, country, location,
              information about who and when you use our Website, and other
              technical information.
            </p>
            <p className="mt-4">
              This information is primarily needed to maintain the security and
              operation of our Website, and for our internal analytics and
              reporting purposes. Like many businesses, we also collect
              information through cookies and similar technologies.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-2xl font-semibold mb-4">
              The information we collect includes:
            </h2>
            <ul className="list-disc list-inside mt-4">
              <li>
                <strong>Log and Usage Data:</strong> Log and usage data is
                service-related, diagnostic usage and performance information
                our servers automatically collect when you access or use our
                Website and which we record in log files.
              </li>
              <li>
                <strong>Device Data:</strong> We collect device data such as
                information about your computer, phone, tablet or other device
                you use to access the Website.
              </li>
              <li>
                <strong>Location Data:</strong> We collect information data such
                as information about your device’s location, which can be either
                precise or imprecise.
              </li>
            </ul>

            <p className="mt-4">
              You can opt out of allowing us to collect this information either
              by refusing access to the information or by disabling your
              location settings on your device. Note, however, if you choose to
              opt out, you may not be able to use certain aspects of the
              Services.
            </p>
          </section>

          <h1 className="text-3xl font-bold mb-6">
            2. HOW DO WE USE YOUR INFORMATION?
          </h1>

          <p className="text-lg mb-6">
            <strong>In Short:</strong> We process your information for purposes
            based on legitimate business interests, the fulfillment of our
            contract with you, compliance with our legal obligations, and/or
            your consent.
          </p>

          <p className="mb-6">
            We use personal information collected via our Website for a variety
            of business purposes described below. We process your personal
            information for these purposes in reliance on our legitimate
            business interests, in order to enter into or perform a contract
            with you, with your consent, and/or for compliance with our legal
            obligations. We indicate the specific processing grounds we rely on
            next to each purpose listed below.
          </p>

          <section className="mb-6">
            <h2 className="text-2xl font-semibold mb-4">
              We use the information we collect or receive:
            </h2>
            <ul className="list-disc list-inside space-y-4">
              <li>
                <strong>
                  To facilitate account creation and logon process:
                </strong>{" "}
                If you choose to link your account with us to a third-party
                account (such as your Google or Facebook account), we use the
                information you allowed us to collect from those third parties
                to facilitate account creation and logon process for the
                performance of the contract.
              </li>
              <li>
                <strong>To post testimonials:</strong> We post testimonials on
                our Website that may contain personal information. Prior to
                posting a testimonial, we will obtain your consent to use your
                name and the content of the testimonial. If you wish to update
                or delete your testimonial, please contact us at
                hello@dentopia.marketing and be sure to include your name,
                testimonial location, and contact information.
              </li>
              <li>
                <strong>Request feedback:</strong> We may use your information
                to request feedback and to contact you about your use of our
                Website.
              </li>
              <li>
                <strong>To enable user-to-user communications:</strong> We may
                use your information in order to enable user-to-user
                communications with each user’s consent.
              </li>
              <li>
                <strong>To manage user accounts:</strong> We may use your
                information for the purposes of managing our account and keeping
                it in working order.
              </li>
              <li>
                <strong>To send administrative information to you:</strong> We
                may use your personal information to send you product, service
                and new feature information and/or information about changes to
                our terms, conditions, and policies.
              </li>
              <li>
                <strong>To protect our Services:</strong> We may use your
                information as part of our efforts to keep our Website safe and
                secure (for example, for fraud monitoring and prevention).
              </li>
              <li>
                <strong>To enforce our terms, conditions and policies:</strong>{" "}
                We may use your information for business purposes, to comply
                with legal and regulatory requirements, or in connection with
                our contract.
              </li>
              <li>
                <strong>To respond to legal requests and prevent harm:</strong>{" "}
                If we receive a subpoena or other legal request, we may need to
                inspect the data we hold to determine how to respond.
              </li>
              <li>
                <strong>Fulfill and manage your orders:</strong> We may use your
                information to fulfill and manage your orders, payments,
                returns, and exchanges made through the Website.
              </li>
              <li>
                <strong>Administer prize draws and competitions:</strong> We may
                use your information to administer prize draws and competitions
                when you elect to participate in our competitions.
              </li>
              <li>
                <strong>
                  To deliver and facilitate delivery of services to the user:
                </strong>{" "}
                We may use your information to provide you with the requested
                service.
              </li>
              <li>
                <strong>
                  To respond to user inquiries/offer support to users:
                </strong>{" "}
                We may use your information to respond to your inquiries and
                solve any potential issues you might have with the use of our
                Services.
              </li>
              <li>
                <strong>
                  To send you marketing and promotional communications:
                </strong>{" "}
                We and/or our third-party marketing partners may use the
                personal information you send to us for our marketing purposes,
                if this is in accordance with your marketing preferences. You
                can opt-out of our marketing emails at any time (see the
                &quot;WHAT ARE YOUR PRIVACY RIGHTS&quot; section).
              </li>
              <li>
                <strong>Deliver targeted advertising to you:</strong> We may use
                your information to develop and display personalized content and
                advertising (and work with third parties who do so) tailored to
                your interests and/or location and to measure its effectiveness.
              </li>
            </ul>
          </section>

          <h1 className="text-3xl font-bold mb-6">
            3. WILL YOUR INFORMATION BE SHARED WITH ANYONE?
          </h1>

          <p className="text-lg mb-6">
            <strong>In Short:</strong> We only share information with your
            consent, to comply with laws, to provide you with services, to
            protect your rights, or to fulfill business obligations.
          </p>

          <p className="mb-6">
            We may process or share your data that we hold based on the
            following legal basis:
          </p>

          <section className="mb-6">
            <ul className="list-disc list-inside space-y-4">
              <li>
                <strong>Consent:</strong> We may process your data if you have
                given us specific consent to use your personal information in a
                specific purpose.
              </li>
              <li>
                <strong>Legitimate Interests:</strong> We may process your data
                when it is reasonably necessary to achieve our legitimate
                business interests.
              </li>
              <li>
                <strong>Performance of a Contract:</strong> Where we have
                entered into a contract with you, we may process your personal
                information to fulfill the terms of our contract.
              </li>
              <li>
                <strong>Legal Obligations:</strong> We may disclose your
                information where we are legally required to do so in order to
                comply with applicable law, governmental requests, a judicial
                proceeding, court order, or legal process, such as in response
                to a court order or a subpoena (including in response to public
                authorities to meet national security or law enforcement
                requirements).
              </li>
              <li>
                <strong>Vital Interests:</strong> We may disclose your
                information where we believe it is necessary to investigate,
                prevent, or take action regarding potential violations of our
                policies, suspected fraud, situations involving potential
                threats to the safety of any person, illegal activities, or as
                evidence in litigation in which we are involved.
              </li>
              <li>
                <strong>Business Transfers:</strong> We may share or transfer
                your information in connection with, or during negotiations of,
                any merger, sale of company assets, financing, or acquisition of
                all or a portion of our business to another company.
              </li>
            </ul>
          </section>

          <h1 className="text-3xl font-bold mb-6">
            4. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?
          </h1>

          <p className="text-lg mb-6">
            <strong>In Short:</strong> We may use cookies and other tracking
            technologies to collect and store your information.
          </p>
          {/* section */}
          <p className="mb-6">
            We may use cookies and similar tracking technologies (like web
            beacons and pixels) to access or store information. Specific
            information about how we use such technologies and how you can
            refuse certain cookies is set out in our{" "}
            <strong>Cookie Notice</strong>.
          </p>

          <h1 className="text-3xl font-bold mb-6">5. DO WE USE GOOGLE MAPS?</h1>

          <p className="text-lg mb-6">
            <strong>In Short:</strong> Yes, we use Google Maps for the purpose
            of providing better service.
          </p>

          <p className="mb-6">
            This Website uses Google Maps APIs which is subject to Google’s
            Terms of Service. You may find the Google Maps APIs Terms of Service{" "}
            <a
              href="https://developers.google.com/maps/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline">
              here
            </a>
            .
          </p>

          <p className="mb-6">
            To find out more about Google’s Privacy Policy, please refer to this{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline">
              link
            </a>
            .
          </p>

          <h1 className="text-3xl font-bold mb-6">
            6. HOW LONG DO WE KEEP YOUR INFORMATION?
          </h1>

          <p className="text-lg mb-6">
            <strong>In Short:</strong> We keep your information for as long as
            necessary to fulfill the purposes outlined in this privacy notice
            unless otherwise required by law.
          </p>

          <p className="mb-6">
            We will only keep your personal information for as long as it is
            necessary for the purposes set out in this privacy notice, unless a
            longer retention period is required or permitted by law (such as
            tax, accounting, or other legal requirements). No purpose in this
            notice will require us to keep your personal information for longer
            than 6 months.
          </p>

          <p className="mb-6">
            When we have no ongoing legitimate business need to process your
            personal information, we will either delete or anonymize such
            information, or, if this is not possible (for example, because your
            personal information has been stored in backup archives), then we
            will securely store your personal information and isolate it from
            any further processing until deletion is possible.
          </p>

          {/* Section 7 */}
          <h1 className="text-3xl font-bold mb-6">
            7. HOW DO WE KEEP YOUR INFORMATION SAFE?
          </h1>
          <p className="text-lg mb-6">
            <strong>In Short:</strong> We aim to protect your personal
            information through a system of organizational and technical
            security measures.
          </p>
          <p className="mb-6">
            We have implemented appropriate technical and organizational
            security measures designed to protect the security of any personal
            information we process. However, despite our safeguards and efforts
            to secure your information, no electronic transmission over the
            Internet or information storage technology can be guaranteed to be
            100% secure, so we cannot promise or guarantee that hackers,
            cybercriminals, or other unauthorized third parties will not be able
            to defeat our security, and improperly collect, access, steal, or
            modify your information. Although we will do our best to protect
            your personal information, transmission of personal information to
            and from our Website is at your own risk. You should only access the
            Website within a secure environment.
          </p>

          {/* Section 8 */}
          <h1 className="text-3xl font-bold mb-6">
            8. DO WE COLLECT INFORMATION FROM MINORS?
          </h1>
          <p className="text-lg mb-6">
            <strong>In Short:</strong> We do not knowingly collect data from or
            market to children under 18 years of age.
          </p>
          <p className="mb-6">
            We do not knowingly solicit data from or market to children under 18
            years of age. By using the Website, you represent that you are at
            least 18 or that you are the parent or guardian of such a minor and
            consent to such minor dependent’s use of the Website. If we learn
            that personal information from users less than 18 years of age has
            been collected, we will deactivate the account and take reasonable
            measures to promptly delete such data from our records. If you
            become aware of any data we may have collected from children under
            age 18, please contact us at{" "}
            <a
              href="mailto:hello@dentopia.marketing"
              className="text-primary underline">
              hello@dentopia.marketing
            </a>
            .
          </p>

          {/* Section 9 */}
          <h1 className="text-3xl font-bold mb-6">
            9. WHAT ARE YOUR PRIVACY RIGHTS?
          </h1>
          <p className="text-lg mb-6">
            <strong>In Short:</strong> In some regions, such as the European
            Economic Area, you have rights that allow you greater access to and
            control over your personal information. You may review, change, or
            terminate your account at any time.
          </p>
          <p className="mb-6">
            In some regions (like the European Economic Area), you have certain
            rights under applicable data protection laws. These may include the
            right (i) to request access and obtain a copy of your personal
            information, (ii) to request rectification or erasure; (iii) to
            restrict the processing of your personal information; and (iv) if
            applicable, to data portability. In certain circumstances, you may
            also have the right to object to the processing of your personal
            information. To make such a request, please use the contact details
            provided below. We will consider and act upon any request in
            accordance with applicable data protection laws.
          </p>
          <p className="mb-6">
            If we are relying on your consent to process your personal
            information, you have the right to withdraw your consent at any
            time. Please note, however, that this will not affect the lawfulness
            of the processing before its withdrawal, nor will it affect the
            processing of your personal information conducted in reliance on
            lawful processing grounds other than consent.
          </p>
          <p className="mb-6">
            If you are a resident of the European Economic Area and you believe
            we are unlawfully processing your personal information, you also
            have the right to complain to your local data protection supervisory
            authority. You can find their contact details{" "}
            <a
              href="http://ec.europa.eu/justice/data-protection/bodies/authorities/index_en.htm"
              className="text-primary underline"
              target="_blank">
              here
            </a>
            .
          </p>
          <p className="mb-6">
            If you are a resident of Switzerland, the contact details for the
            data protection authorities are available{" "}
            <a
              href="https://www.edoeb.admin.ch/edoeb/en/home.html"
              className="text-primary underline"
              target="_blank">
              here
            </a>
            .
          </p>
          <p className="mb-6">
            <strong>Cookies and similar technologies:</strong> Most Web browsers
            are set to accept cookies by default. If you prefer, you can usually
            choose to set your browser to remove cookies and to reject cookies.
            If you choose to remove cookies or reject cookies, this could affect
            certain features or services of our Website. To opt-out of
            interest-based advertising by advertisers on our Website visit{" "}
            <a
              href="http://www.aboutads.info/choices/"
              className="text-primary underline"
              target="_blank">
              http://www.aboutads.info/choices/
            </a>
            .
          </p>

          {/* Section 10 */}
          <h1 className="text-3xl font-bold mb-6">
            10. CONTROLS FOR DO-NOT-TRACK FEATURES
          </h1>
          <p className="text-lg mb-6">
            Most web browsers and some mobile operating systems and mobile
            applications include a Do-Not-Track (“DNT”) feature or setting you
            can activate to signal your privacy preference not to have data
            about your online browsing activities monitored and collected. At
            this stage, no uniform technology standard for recognizing and
            implementing DNT signals has been finalized. As such, we do not
            currently respond to DNT browser signals or any other mechanism that
            automatically communicates your choice not to be tracked online. If
            a standard for online tracking is adopted that we must follow in the
            future, we will inform you about that practice in a revised version
            of this privacy notice.
          </p>

          {/* Section 11 */}
          <h1 className="text-3xl font-bold mb-6">
            11. DO CALIFORNIA RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?
          </h1>
          <p className="text-lg mb-6">
            <strong>In Short:</strong> Yes, if you are a resident of California,
            you are granted specific rights regarding access to your personal
            information.
          </p>
          <p className="mb-6">
            California Civil Code Section 1798.83, also known as the “Shine The
            Light” law, permits our users who are California residents to
            request and obtain from us, once a year and free of charge,
            information about categories of personal information (if any) we
            disclosed to third parties for direct marketing purposes and the
            names and addresses of all third parties with which we shared
            personal information in the immediately preceding calendar year. If
            you are a California resident and would like to make such a request,
            please submit your request in writing to us using the contact
            information provided below.
          </p>
          <p className="mb-6">
            If you are under 18 years of age, reside in California, and have a
            registered account with the Website, you have the right to request
            removal of unwanted data that you publicly post on the Website. To
            request removal of such data, please contact us using the contact
            information provided below, and include the email address associated
            with your account and a statement that you reside in California. We
            will make sure the data is not publicly displayed on the Website,
            but please be aware that the data may not be completely or
            comprehensively removed from all our systems (e.g. backups, etc.).
          </p>

          {/* Section 12 */}
          <h1 className="text-3xl font-bold mb-6">
            12. DO WE MAKE UPDATES TO THIS NOTICE?
          </h1>
          <p className="text-lg mb-6">
            <strong>In Short:</strong> Yes, we will update this notice as
            necessary to stay compliant with relevant laws.
          </p>
          <p className="mb-6">
            We may update this privacy notice from time to time. The updated
            version will be indicated by an updated “Revised” date and the
            updated version will be effective as soon as it is accessible. If we
            make material changes to this privacy notice, we may notify you
            either by prominently posting a notice of such changes or by
            directly sending you a notification. We encourage you to review this
            privacy notice frequently to be informed of how we are protecting
            your information.
          </p>

          {/* Section 13 */}
          <h1 className="text-3xl font-bold mb-6">
            13. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
          </h1>

          <footer className="mt-8 text-sm text-gray-600">
            <p>
              If you have any questions or comments about this notice, you may
              email us at
              <a
                href="mailto:hello@dentopia.marketing"
                className="text-primary">
                {" "}
                hello@dentopia.marketing
              </a>{" "}
              or by post to:
            </p>
            <ul className="mt-14">
              <li className="mt-10">Smile Marketing & Consultancy Ltd</li>
              <li className="mt-10">Piece Mill</li>
              <li className="mt-10">27 Horton Street</li>
              <li className="mt-10">Halifax, West Yorkshire HX1 1QE</li>
              <li className="mt-10">United Kingdom</li>
            </ul>
          </footer>

          {/* Section for Data Review, Update, or Delete */}
          <h1 className="text-3xl font-bold mt-10 mb-10">
            HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?
          </h1>
          <p className="text-lg mb-6">
            Based on the applicable laws of your country, you may have the right
            to request access to the personal information we collect from you,
            change that information, or delete it in some circumstances. To
            request to review, update, or delete your personal information,
            please submit a request form by clicking{" "}
            <a href="#" className="text-primary underline">
              here
            </a>
            . We will respond to your request within 30 days.
          </p>
          <p className="text-lg mb-6">
            This privacy policy was created using Termly’s Privacy Policy
            Generator.
          </p>
        </div>
      </Wrapper>
    </div>
  );
};

export default Policy;
