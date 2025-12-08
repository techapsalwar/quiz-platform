// Text with staggered character/word reveal animation
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedText({
    children,
    className = '',
    type = 'words', // 'chars', 'words', 'lines'
    animation = 'fade-up',
    stagger = 0.05,
    duration = 0.8,
    delay = 0,
    scrollTrigger = true,
    as: Component = 'div',
}) {
    const textRef = useRef(null);

    useEffect(() => {
        const element = textRef.current;
        if (!element) return;

        const text = element.textContent;
        let elements = [];

        // Split text based on type
        if (type === 'chars') {
            element.innerHTML = text.split('').map(char => 
                char === ' ' ? ' ' : `<span class="inline-block">${char}</span>`
            ).join('');
            elements = element.querySelectorAll('span');
        } else if (type === 'words') {
            element.innerHTML = text.split(' ').map(word => 
                `<span class="inline-block">${word}</span>`
            ).join(' ');
            elements = element.querySelectorAll('span');
        }

        const animations = {
            'fade-up': { y: 40, opacity: 0 },
            'fade-down': { y: -40, opacity: 0 },
            'scale': { scale: 0, opacity: 0 },
            'rotate': { rotateY: 90, opacity: 0, transformOrigin: "left" },
        };

        const from = animations[animation] || animations['fade-up'];

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: scrollTrigger ? {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none none",
                } : undefined,
            });

            tl.from(elements, {
                ...from,
                duration,
                stagger,
                delay,
                ease: "power3.out",
            });
        });

        return () => ctx.revert();
    }, [children, type, animation, stagger, duration, delay, scrollTrigger]);

    return (
        <Component ref={textRef} className={className}>
            {children}
        </Component>
    );
}
