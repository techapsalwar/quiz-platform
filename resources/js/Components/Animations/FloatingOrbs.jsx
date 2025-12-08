// Floating decorative orbs with parallax effect
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export default function FloatingOrbs({ className = '' }) {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const orbs = container.querySelectorAll('.orb');
        
        const ctx = gsap.context(() => {
            orbs.forEach((orb, i) => {
                // Random floating animation
                gsap.to(orb, {
                    y: `random(-30, 30)`,
                    x: `random(-20, 20)`,
                    duration: `random(4, 6)`,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: i * 0.5,
                });

                // Subtle scale pulse
                gsap.to(orb, {
                    scale: `random(0.9, 1.1)`,
                    duration: `random(3, 5)`,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: i * 0.3,
                });
            });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
            {/* Purple orb - top left */}
            <div className="orb absolute -top-20 -left-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20" />
            
            {/* Indigo orb - top right */}
            <div className="orb absolute -top-40 right-20 w-80 h-80 bg-indigo-500 rounded-full blur-3xl opacity-15" />
            
            {/* Pink orb - bottom left */}
            <div className="orb absolute bottom-20 -left-20 w-72 h-72 bg-pink-500 rounded-full blur-3xl opacity-15" />
            
            {/* Blue orb - bottom right */}
            <div className="orb absolute -bottom-20 right-40 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-10" />
            
            {/* Center accent */}
            <div className="orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-purple-500 via-indigo-500 to-pink-500 rounded-full blur-3xl opacity-5" />
        </div>
    );
}
