import { useEffect, useState } from 'react';
import { motion, Variants } from 'motion/react';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [cursorVariant, setCursorVariant] = useState("default");

    useEffect(() => {
        const mouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY
            });
        };

        window.addEventListener("mousemove", mouseMove);

        return () => {
            window.removeEventListener("mousemove", mouseMove);
        };
    }, []);

    useEffect(() => {
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;

            // Check for text elements
            const isText = ['P', 'SPAN', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LI', 'LABEL'].includes(target.tagName) ||
                (target.tagName === 'DIV' && target.innerText.length > 0 && target.children.length === 0);

            // Check for interactive elements
            const isInteractive = ['BUTTON', 'A', 'INPUT', 'TEXTAREA', 'SELECT', 'VIDEO'].includes(target.tagName) ||
                target.closest('button') ||
                target.closest('a') ||
                target.getAttribute('role') === 'button' ||
                target.classList.contains('cursor-pointer'); // added generic check

            if (isInteractive || isText) {
                setCursorVariant("hover");
            } else {
                setCursorVariant("default");
            }
        };

        window.addEventListener("mouseover", handleMouseOver);
        return () => {
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, []);

    const variants: Variants = {
        default: {
            x: mousePosition.x - 10,
            y: mousePosition.y - 10,
            height: 20,
            width: 20,
            backgroundColor: "#00FF85", // vitta.green
            border: "0px solid transparent",
            opacity: 1,
            transition: {
                type: "spring",
                mass: 0.3,
                stiffness: 800,
                damping: 30
            }
        },
        hover: {
            height: 50,
            width: 50,
            x: mousePosition.x - 25,
            y: mousePosition.y - 25,
            backgroundColor: "rgba(0, 255, 133, 0)", // Transparent
            border: "2px solid #00FF85", // vitta.green border
            opacity: 1,
            transition: {
                type: "spring",
                mass: 0.4,
                stiffness: 500,
                damping: 28
            }
        }
    };

    return (
        <>
            {/* Main Cursor Circle */}
            <motion.div
                className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
                variants={variants}
                animate={cursorVariant}
            />

            {/* Secondary dot that always stays in center for precision - keeping it as it adds usable precision */}
            <motion.div
                className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] bg-white mix-blend-mode-difference"
                style={{
                    width: 4,
                    height: 4,
                    x: mousePosition.x - 2,
                    y: mousePosition.y - 2,
                }}
            />
        </>
    );
};

export default CustomCursor;
