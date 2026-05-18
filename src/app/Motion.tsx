"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Motion() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.config({
        ignoreMobileResize: true,
      });

      gsap.from("[data-reveal]", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
      });

      gsap.to("[data-float]", {
        y: -12,
        duration: 2.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.18,
      });

      gsap.to(".nav", {
        scrollTrigger: {
          trigger: "body",
          start: "top -80",
          end: "+=1",
          toggleActions: "play none none reverse",
        },
        y: -4,
        backgroundColor: "rgba(9, 23, 15, 0.78)",
        borderColor: "rgba(217, 157, 63, 0.26)",
        boxShadow:
          "inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 20px 50px rgba(9, 23, 15, 0.55)",
        duration: 0.28,
        ease: "power3.out",
      });

      gsap.from(".heroPhoto", {
        scale: 1.14,
        duration: 1.5,
        ease: "power3.out",
      });

      gsap.to(".gainItem svg", {
        scale: 1.08,
        filter: "drop-shadow(0 0 18px rgba(217, 157, 63, 0.44))",
        duration: 1.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.14,
      });

      gsap.to(".button svg, .programCard svg", {
        x: 3,
        duration: 1.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.12,
      });

      gsap.utils.toArray<HTMLElement>(".section").forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
          opacity: 0,
          y: 56,
          duration: 0.85,
          ease: "power3.out",
        });
      });

      const animateGroup = (container: string, items: string, start = "top 84%") => {
        gsap.utils.toArray<HTMLElement>(container).forEach((group) => {
          gsap.fromTo(
            group.querySelectorAll(items),
            {
              autoAlpha: 0,
              y: 42,
              scale: 0.96,
            },
            {
              scrollTrigger: {
                trigger: group,
                start,
                once: true,
              },
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.75,
              ease: "power3.out",
              stagger: 0.09,
              clearProps: "transform,opacity,visibility",
            },
          );
        });
      };

      animateGroup(".gainGrid", ".gainItem", "top 90%");
      animateGroup(".serviceGrid", ".serviceCard");
      animateGroup(".programGrid", ".programCard");
      animateGroup(".testimonialGrid", ".testimonialCard");
      animateGroup(".transformationGrid", ".transformationCard");
      animateGroup(".blogGrid", ".blogCard");
      animateGroup(".certs", "span", "top 88%");
      animateGroup(".bookingForm", "label", "top 86%");
      animateGroup(".contactLinks", "a", "top 88%");

      gsap.utils.toArray<HTMLElement>(".splitHeader").forEach((header) => {
        gsap.fromTo(
          header.children,
          { autoAlpha: 0, y: 38 },
          {
            scrollTrigger: {
              trigger: header,
              start: "top 84%",
              once: true,
            },
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform,opacity,visibility",
          },
        );
      });

      gsap.to(".heroPhoto", {
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
        yPercent: 10,
        scale: 1.08,
        ease: "none",
      });

      gsap.to(".gainBand", {
        scrollTrigger: {
          trigger: ".gainBand",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
        backgroundPosition: "80% 50%",
        ease: "none",
      });

      gsap.utils.toArray<HTMLElement>(".coachPhoto, .clientPhoto, .progressPhoto").forEach((image) => {
        gsap.fromTo(
          image,
          { backgroundPosition: "50% 42%" },
          {
            scrollTrigger: {
              trigger: image,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
            backgroundPosition: "50% 62%",
            ease: "none",
          },
        );
      });

      gsap.from(".bookingForm, .contactForm, .contact iframe", {
        scrollTrigger: {
          trigger: ".booking",
          start: "top 78%",
          once: true,
        },
        clipPath: "inset(0 0 18% 0 round 8px)",
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
      });

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return null;
}
