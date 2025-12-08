// GSAP Animation Utilities for Nexus Quiz
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

// Register plugins (free since Webflow acquisition)
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Performance defaults for 60fps
gsap.defaults({
    force3D: true,
    ease: "power3.out",
});

// Custom eases
export const customEases = {
    smooth: "power2.inOut",
    bounce: "back.out(1.7)",
    elastic: "elastic.out(1, 0.3)",
    snappy: "power4.out",
};

// Hero section animation timeline
export const createHeroTimeline = (container) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    tl.from(container.querySelector(".hero-badge"), {
        y: -30,
        opacity: 0,
        duration: 0.8,
    })
    .from(container.querySelector(".hero-title"), {
        y: 60,
        opacity: 0,
        duration: 1,
    }, "-=0.4")
    .from(container.querySelector(".hero-subtitle"), {
        y: 40,
        opacity: 0,
        duration: 0.8,
    }, "-=0.6")
    .from(container.querySelectorAll(".hero-cta"), {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
    }, "-=0.4")
    .from(container.querySelectorAll(".hero-stat"), {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
    }, "-=0.3")
    .from(container.querySelector(".hero-visual"), {
        y: 80,
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
    }, "-=0.8");
    
    return tl;
};

// Scroll reveal batch animation
export const initScrollReveal = () => {
    ScrollTrigger.batch(".scroll-reveal", {
        onEnter: (elements) => {
            gsap.fromTo(elements,
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power3.out",
                    clearProps: "transform",
                }
            );
        },
        start: "top 85%",
    });
};

// Stagger children animation
export const initStaggerReveal = () => {
    ScrollTrigger.batch(".stagger-reveal", {
        onEnter: (batch) => {
            batch.forEach(container => {
                const children = container.querySelectorAll(".stagger-item");
                gsap.fromTo(children,
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: "power3.out",
                    }
                );
            });
        },
        start: "top 80%",
    });
};

// Counter animation
export const animateCounter = (element, endValue, duration = 2) => {
    const obj = { value: 0 };
    gsap.to(obj, {
        value: endValue,
        duration,
        ease: "power2.out",
        onUpdate: () => {
            element.textContent = Math.round(obj.value).toLocaleString();
        },
    });
};

// Floating animation
export const createFloatingAnimation = (element, options = {}) => {
    const { yAmount = 15, duration = 3, delay = 0 } = options;
    return gsap.to(element, {
        y: yAmount,
        duration,
        delay,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
    });
};

// Parallax scroll effect
export const initParallax = () => {
    gsap.utils.toArray("[data-parallax]").forEach(element => {
        const speed = parseFloat(element.dataset.parallax) || 0.5;
        gsap.to(element, {
            yPercent: -30 * speed,
            ease: "none",
            scrollTrigger: {
                trigger: element.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        });
    });
};

// Magnetic button effect
export const createMagneticEffect = (element, strength = 0.3) => {
    const handleMouseMove = (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(element, {
            x: x * strength,
            y: y * strength,
            duration: 0.3,
            ease: "power2.out",
        });
    };
    
    const handleMouseLeave = () => {
        gsap.to(element, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.3)",
        });
    };
    
    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
        element.removeEventListener("mousemove", handleMouseMove);
        element.removeEventListener("mouseleave", handleMouseLeave);
    };
};

// Text typing animation
export const typeText = (element, text, duration = 2) => {
    return gsap.to(element, {
        duration,
        text: { value: text, delimiter: "" },
        ease: "none",
    });
};

// Section reveal with pin
export const createPinnedSection = (trigger, content, options = {}) => {
    const { start = "top top", end = "+=100%" } = options;
    return ScrollTrigger.create({
        trigger,
        start,
        end,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        animation: gsap.from(content, {
            opacity: 0,
            y: 100,
        }),
    });
};

// Cleanup function
export const cleanupScrollTriggers = () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
};

export default {
    createHeroTimeline,
    initScrollReveal,
    initStaggerReveal,
    animateCounter,
    createFloatingAnimation,
    initParallax,
    createMagneticEffect,
    typeText,
    createPinnedSection,
    cleanupScrollTriggers,
    customEases,
};
