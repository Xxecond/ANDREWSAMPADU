"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiTailwindcss,
} from "react-icons/si";

const aboutText = `Hi, I'm Andrews Ampadu, an I.T graduate from the University of Cape Coast focused on full-stack web development. I have a solid knowledge of Next.js, React, Node.js, Express, TypeScript, and Tailwind CSS, and experience with Git/GitHub for version control. Alongside coding, I also use Adobe Photoshop for UI designs and creative assets, giving me both developer and designer perspectives. I specialize in scalable, user-friendly applications and adapt quickly to modern frameworks and backend technologies.`;

function Typewriter({ fullText }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || text.length >= fullText.length) return;

    const timeout = setTimeout(() => {
      setText(fullText.slice(0, text.length + 1));
    }, 30);

    return () => clearTimeout(timeout);
  }, [inView, text, fullText]);

  return (
    <span ref={ref} className="text-lg leading-relaxed">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default function About() {
  const leftBox = useRef(null);
  const rightBox = useRef(null);

  useEffect(() => {
    const left = leftBox.current;
    const right = rightBox.current;
    if (!left || !right) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove(
              "opacity-0",
              "-translate-x-6",
              "translate-x-6"
            );
            entry.target.classList.add("opacity-100", "translate-x-0");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(left);
    observer.observe(right);

    return () => observer.disconnect();
  }, []);

  const stacks = [
    { id: 1, icon: SiNextdotjs, color: "text-black" },
    { id: 2, icon: SiReact, color: "text-blue-500" },
    { id: 3, icon: SiNodedotjs, color: "text-emerald-600" },
    { id: 4, icon: SiExpress, color: "text-zinc-800" },
    { id: 5, icon: SiTypescript, color: "text-blue-600" },
    { id: 6, icon: SiTailwindcss, color: "text-cyan-400" },
  ];

  return (
    <section className="w-full flex gap-4 overflow-hidden">
      <div
        ref={leftBox}
        className="relative hidden md:block w-1/2 min-h-[75dvh] rounded-xl transition-all duration-1000 ease-out opacity-0 -translate-x-6"
      >
        <Image
          src="/assets/him.jpg"
          alt="aboutMePic"
          fill
          sizes="45vw"
          className="rounded-xl"
        />
      </div>

      <div
        ref={rightBox}
        className="flex flex-col justify-between p-4 min-h-[75dvh] w-full md:w-1/2 bg-white rounded-xl transition-all duration-1000 ease-out opacity-0 translate-x-6"
      >
        <div className="flex-1 flex items-center min-h-[260px] overflow-y-auto">
          <p className="text-black text-left md:text-xl lg:text-2xl leading-tight tracking-tight lg:leading-relaxed xl:leading-loose xl:tracking-wide">
            <Typewriter fullText={aboutText} />
          </p>
        </div>

        <ul className="flex justify-end items-center w-full space-x-5 pt-4">
          {stacks.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <Icon
                  className={`text-2xl md:text-xl lg:text-3xl ${item.color}`}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}