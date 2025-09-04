"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { theme } from "@/utils/colors";

export type Props = {
  label: string;
  variant: "primary" | "secondary";
};
export default function Button(props: Props) {
  const container = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const handleMouseOver = contextSafe(() => {
    if (props.variant == "primary") {
      gsap.to(container.current, {
        scale: 1.1,
        backgroundColor: theme.purple,
        color: theme.white,
        cursor: "pointer",
        duration: 0.3,
        ease: "power1.inOut",
        opacity: 0.8,
      });
    } else {
      gsap.to(container.current, {
        opacity: 0.8,
        cursor: "pointer",
        scale: 1.1,
        backgroundColor: theme.white,
        border: "1px solid" + theme.white,
        color: theme.bgMain,
        duration: 0.3,
        ease: "power1.inOut",
      });
    }
  });

  const handleMouseLeave = contextSafe(() => {
    if (props.variant == "primary") {
      gsap.to(container.current, {
        scale: 1,
        backgroundColor: theme.greenMain,
        color: theme.bgMain,
        duration: 0.3,
        ease: "power1.inOut",
      });
    } else {
      gsap.to(container.current, {
        scale: 1,
        backgroundColor: theme.bgMain,
        color: theme.greenMain,
        border: `1px solid ${theme.greenMain}`,
        duration: 0.3,
        ease: "power1.inOut",
      });
    }
  });

  const style =
    props.variant == "primary"
      ? "text-bg-main bg-green-main btn-anim-primary"
      : "bg-bg-main text-green-main border-green-main border-1 btn-anim-secondary";
  return (
    <button
      ref={container}
      onMouseEnter={handleMouseOver}
      onMouseLeave={handleMouseLeave}
      className={`p-3 btn-primary rounded-lg font-bold w-1/2 ${style}`}
    >
      {props.label}
    </button>
  );
}
