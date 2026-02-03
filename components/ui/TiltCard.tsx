import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "motion/react";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({ children, className = "" }) => {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring animation for the tilt
    const xSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const ySpring = useSpring(y, { stiffness: 300, damping: 30 });

    const transform = useMotionTemplate`perspective(1000px) rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Calculate rotation range (e.g., -20 to 20 degrees)
        const rX = ((mouseY / height) - 0.5) * -20; // RotateX: negative when mouse is at bottom? No, check logic.
        // If mouse at top (0), (0 - 0.5) * -20 = 10. RotateX 10deg tips top towards viewer.
        // We want "pushing" effect usually.
        // Use standard behavior: Mouse top -> top goes away (RotateX > 0) or top comes close?
        // Let's do: Mouse follows the cursor (looks at cursor).
        // Mouse Top-Left: Card looks at Top-Left.
        // RotateX should be positive (bottom away, top close) or negative (top away).
        // Let's simple "look at" effect.
        // Mouse Top (y=0) -> RotateX = 10. (Top comes to viewer).
        // Mouse Bottom (y=1) -> RotateX = -10. (Bottom comes to viewer).

        const rY = ((mouseX / width) - 0.5) * 20;
        // Mouse Left (x=0) -> RotateY = -10. (Left comes to viewer? No, Left away? RotateY -deg turns left away).

        x.set(rX);
        y.set(rY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transform,
                transformStyle: "preserve-3d",
            }}
            className={`relative ${className}`}
        >
            <div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}>
                {children}
            </div>
        </motion.div>
    );
};
