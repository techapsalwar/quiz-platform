// Animated counter that counts up when visible
import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedCounter({
    end,
    duration = 2,
    suffix = '',
    prefix = '',
    className = '',
    decimals = 0,
}) {
    const counterRef = useRef(null);
    const [displayValue, setDisplayValue] = useState(`${prefix}0${suffix}`);

    useEffect(() => {
        const element = counterRef.current;
        if (!element) return;

        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: element,
                start: "top 90%",
                once: true,
                onEnter: () => {
                    const obj = { value: 0 };
                    gsap.to(obj, {
                        value: end,
                        duration,
                        ease: "power2.out",
                        onUpdate: () => {
                            const formatted = decimals > 0 
                                ? obj.value.toFixed(decimals)
                                : Math.round(obj.value).toLocaleString();
                            setDisplayValue(`${prefix}${formatted}${suffix}`);
                        },
                    });
                },
            });
        });

        return () => ctx.revert();
    }, [end, duration, suffix, prefix, decimals]);

    return (
        <span ref={counterRef} className={className}>{displayValue}
            
        </span>
    );
}
