"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Wrapper from "@/components/wrapper";

gsap.registerPlugin(ScrollTrigger);

const Cookie = () => {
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
        <div className="text-black">
          {/* Header */}
          <h1 className="text-3xl font-bold mb-6 mt-32 text-center">
            COOKIES POLICY
          </h1>

          {/* Introduction */}
          <p className="text-lg mb-6 text-center">
            This website, www.smile-mc.co.uk (the “Website”), is operated by
            Smile Marketing & Consultancy Ltd.
          </p>

          {/* What are cookies? */}
          <h2 className="text-2xl font-semibold mb-4">What are cookies?</h2>
          <p className="text-lg mb-6">
            Cookies are small text files that are stored in your web browser
            that allows Smile Marketing & Consultancy Ltd or a third party to
            recognize you. Cookies can be used to collect, store, and share bits
            of information about your activities across websites, including on
            Smile Marketing & Consultancy Ltd&apos;s website. This Cookies
            Policy was created by GDPR Cookies Policy Template Generator and the
            Terms and Conditions Template for www.smile-mc.co.uk.
          </p>

          {/* Purposes of cookies */}
          <h2 className="text-2xl font-semibold mb-4">
            Cookies might be used for the following purposes:
          </h2>
          <ul className="list-disc list-inside mb-6">
            <li>To enable certain functions</li>
            <li>To provide analytics</li>
            <li>To store your preferences</li>
            <li>To enable ad delivery and behavioral advertising</li>
          </ul>

          {/* Types of cookies */}
          <h2 className="text-2xl font-semibold mb-4">
            Types of Cookies We Use
          </h2>
          <p className="text-lg mb-6">
            Smile Marketing & Consultancy Ltd uses both session cookies and
            persistent cookies.
          </p>
          <p className="text-lg mb-4">
            <strong>Session Cookie:</strong> A session cookie is used to
            identify a particular visit to our Website. These cookies expire
            after a short time, or when you close your web browser after using
            our Website. We use these cookies to identify you during a single
            browsing session, such as when you log into our Website.
          </p>
          <p className="text-lg mb-4">
            <strong>Persistent Cookie:</strong> A persistent cookie will remain
            on your devices for a set period of time specified in the cookie. We
            use these cookies where we need to identify you over a longer period
            of time. For example, we would use a persistent cookie if you asked
            that we keep you signed in.
          </p>

          {/* Third-party cookies */}
          <h2 className="text-2xl font-semibold mb-4">
            How do third parties use cookies on the Smile Marketing &
            Consultancy Ltd Website?
          </h2>
          <p className="text-lg mb-6">
            Third-party companies like analytics companies and ad networks
            generally use cookies to collect user information on an anonymous
            basis. They may use that information to build a profile of your
            activities on the Smile Marketing & Consultancy Ltd Website and
            other websites that you’ve visited.
          </p>

          {/* Cookies options */}
          <h2 className="text-2xl font-semibold mb-4">
            What are your cookies options?
          </h2>
          <p className="text-lg mb-6">
            If you don’t like the idea of cookies or certain types of cookies,
            you can change your browser’s settings to delete cookies that have
            already been set and to not accept new cookies. To learn more about
            how to do this, visit the help pages of your browser.
          </p>
          <p className="text-lg mb-6">
            Please note, however, that if you delete cookies or do not accept
            them, you might not be able to use all of the features we offer, you
            may not be able to store your preferences, and some of our pages
            might not display properly.
          </p>

          {/* More information about cookies */}
          <h2 className="text-2xl font-semibold mb-4">
            Where can I find more information about cookies?
          </h2>
          <p className="text-lg mb-6">
            To learn more about cookies, please read “What Are Cookies”.
          </p>
        </div>
      </Wrapper>
    </div>
  );
};

export default Cookie;
