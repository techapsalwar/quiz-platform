// Button with magnetic hover effect
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export default function MagneticButton({
    children,
    className = '',
    strength = 0.4,
    as: Component = 'button',
    ...props
}) {
    const buttonRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const button = buttonRef.current;
        const content = contentRef.current;
        if (!button || !content) return;

        const handleMouseMove = (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(button, {
                x: x * strength * 0.3,
                y: y * strength * 0.3,
                duration: 0.3,
                ease: "power2.out",
            });

            gsap.to(content, {
                x: x * strength,
                y: y * strength,
                duration: 0.3,
                ease: "power2.out",
            });
        };

        const handleMouseLeave = () => {
            gsap.to([button, content], {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.4)",
            });
        };

        button.addEventListener('mousemove', handleMouseMove);
        button.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            button.removeEventListener('mousemove', handleMouseMove);
            button.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [strength]);

    return (
        <Component
            ref={buttonRef}
            className={`relative inline-flex items-center justify-center ${className}`}
            {...props}
        >
            <span ref={contentRef} className="relative z-10 flex items-center gap-2">
                {children}
            </span>
        </Component>
    );
}
