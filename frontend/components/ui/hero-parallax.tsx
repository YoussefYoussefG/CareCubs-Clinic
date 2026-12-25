"use client";
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import Link from "next/link";
import AvatarFallback from "@/components/AvatarFallback";
import { formatFullName } from "@/utils/formatFuncs";

interface ParallaxProduct {
  id: number;
  title: string;
  link: string;
  thumbnail: string | null;
}

export const HeroParallax = ({ products }: { products: ParallaxProduct[] }) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 600]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -600]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [12, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.35, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [10, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0, 140]),
    springConfig
  );

  return (
    <div
      ref={ref}
      className="bg-gradient-to-b from-slate-50 via-teal-50/30 to-white h-[108rem] pt-10 pb-24 overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className="mt-8"
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-10 mb-10">
          {firstRow.map((product, idx) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={`r1-${product.id}-${idx}`}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row mb-10 space-x-10">
          {secondRow.map((product, idx) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={`r2-${product.id}-${idx}`}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-10">
          {thirdRow.map((product, idx) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={`r3-${product.id}-${idx}`}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  return (
    <div className="max-w-7xl relative mx-auto pt-12 pb-8 md:pt-16 md:pb-12 px-6 lg:px-12 w-full left-0 top-0 z-20">
      <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold tracking-wide uppercase mb-5">
        Pediatric Healthcare
      </span>
      <h1 className="text-4xl md:text-7xl font-bold text-slate-900 leading-tight">
        Your child <br />
        <span className="text-teal-600">Deserves the best</span>
      </h1>
      <p className="max-w-2xl text-base md:text-xl mt-6 text-slate-600 leading-relaxed">
        Our team of highly professional pediatricians will look after your child, so you can be sure your child is in good hands.
      </p>
      <div className="mt-8 flex items-center gap-4">
        <Link
          href="/Signup"
          className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-3 px-7 rounded-full shadow-lg shadow-teal-500/25 transition-all hover:-translate-y-0.5"
        >
          Book an Appointment
        </Link>
        <Link
          href="#doctors"
          className="px-6 py-3 rounded-full border border-slate-300 bg-white/80 text-slate-700 font-semibold hover:border-teal-500 hover:text-teal-700 transition-colors"
        >
          Meet Our Doctors
        </Link>
      </div>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: ParallaxProduct;
  translate: MotionValue<number>;
}) => {
  return (
    <motion.div
      style={{ x: translate }}
      whileHover={{ y: -12 }}
      className="group/product h-80 w-[24rem] relative flex-shrink-0 rounded-2xl overflow-hidden shadow-lg bg-slate-100 border border-slate-200/70"
    >
      <Link href={product.link} className="block w-full h-full">
        <AvatarFallback
          src={product.thumbnail}
          width={480}
          height={360}
          sizes="(max-width: 768px) 100vw, 384px"
          className="object-cover object-top h-full w-full text-6xl"
          alt={product.title}
          name={product.title}
        />
      </Link>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/10 to-transparent opacity-60 group-hover/product:opacity-90 transition-opacity pointer-events-none" />
      <h2 className="absolute bottom-4 left-4 text-white font-semibold text-lg drop-shadow pointer-events-none">
        {formatFullName(product.title)}
      </h2>
    </motion.div>
  );
};
