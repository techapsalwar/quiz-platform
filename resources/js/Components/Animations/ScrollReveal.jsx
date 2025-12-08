// Reusable scroll-triggered reveal component
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({ 
    children, 
    className = '',
    animation = 'fade-up',
    delay = 0,
    duration = 0.8,
    stagger = 0,
    once = true,
}) {
    const elementRef = useRef(null);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;

        const animations = {
            'fade-up': { y: 60, opacity: 0 },
            'fade-down': { y: -60, opacity: 0 },
            'fade-left': { x: 60, opacity: 0 },
            'fade-right': { x: -60, opacity: 0 },
            'zoom-in': { scale: 0.8, opacity: 0 },
            'zoom-out': { scale: 1.2, opacity: 0 },
            'flip': { rotateX: 90, opacity: 0 },
        };

        const from = animations[animation] || animations['fade-up'];

        const ctx = gsap.context(() => {
            gsap.from(element, {
                ...from,
                duration,
                delay,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: once ? "play none none none" : "play reverse play reverse",
                },
            });
        });

        return () => ctx.revert();
    }, [animation, delay, duration, once]);

    return (
        <div ref={elementRef} className={className}>
            {children}
        </div>
    );
}
