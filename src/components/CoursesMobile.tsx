"use client";

import Image from "next/image";
import { Mail, User, Phone } from "lucide-react";
import { useState } from "react";
import { CoursePopup } from "@/components";
import { motion, useReducedMotion } from "framer-motion";

type Course = {
  id: string;
  title: string;
  lessons: number;
  price: string;
  image: string;
  duration?: string;
  description?: string;
  rating?: number;
  students?: number;
  instructor?: string;
  level?: string;
  language?: string;
};

type FullCourse = Required<Omit<Course, "image">> & {
  image: string;
  duration: string;
  description: string;
  rating: number;
  students: number;
  instructor: string;
  level: string;
  language: string;
};

const CoursesMobile = () => {
  const reduce = useReducedMotion();
  const [selectedCourse, setSelectedCourse] = useState<FullCourse | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const open = (course: Course) => {
    const full: FullCourse = {
      id: course.id,
      title: course.title,
      image: course.image,
      lessons: course.lessons,
      price: course.price,
      duration: course.duration ?? "8 weeks",
      description: course.description ?? "Course details",
      rating: typeof course.rating === "number" ? course.rating : 4.8,
      students: typeof course.students === "number" ? course.students : 1000,
      instructor: course.instructor ?? "Volt Instructor",
      level: course.level ?? "Beginner",
      language: course.language ?? "English",
    };
    setSelectedCourse(full);
    setIsPopupOpen(true);
  };
  const close = () => { setSelectedCourse(null); setIsPopupOpen(false); };

  const courses = [
    { id: "1", title: "C++ for Raspberry Pi", lessons: 10, price: "50KD", image: "/Image/c.svg" },
    { id: "2", title: "Python for Raspberry Pi", lessons: 10, price: "50KD", image: "/Image/python.svg" },
    { id: "3", title: "Raspberry Pi core", lessons: 10, price: "50KD", image: "/Image/Raspberry.svg" },
    { id: "4", title: "Raspberry Pi for Computer vision & AI", lessons: 10, price: "70KD", image: "/Image/Raspberry.svg" },
    { id: "5", title: "Raspberry Pi for Human-Computer Interaction", lessons: 10, price: "70KD", image: "/Image/Raspberry.svg" },
    { id: "6", title: "Raspberry Pi for Robotics & Automation", lessons: 10, price: "75KD", image: "/Image/Raspberry.svg" },
  ];

  const Card = ({ c }: { c: Course }) => (
    <motion.div
      className="border border-[#9f9f9f4d] rounded-md p-4 bg-[#0b0b0b]"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-stretch gap-3">
        <div className="w-[64px] h-[64px] rounded-md overflow-hidden shrink-0 bg-black/40 flex items-center justify-center">
          <Image src={c.image} alt={c.title} width={64} height={64} className="w-12 h-12 object-contain" />
        </div>
        <div className="flex-1">
          <h3 className="text-white text-base font-semibold">{c.title}</h3>
          <p className="text-[#9F9F9F] text-xs mt-1">{c.lessons} Lessons | {c.price} per course</p>
          <motion.button
            whileHover={reduce ? undefined : { scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className="mt-3 inline-flex items-center gap-2 text-[#FFC107] font-semibold"
            onClick={() => open({ ...c, duration: "8 weeks", description: "Course details", rating: 4.8, students: 1000, instructor: "", level: "", language: "English" })}
          >
            View Course Details
          </motion.button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <main className="min-h-screen bg-black pt-10 pb-16 overflow-x-hidden">
      <section className="px-4">
        <motion.div
          className="mx-auto w-full max-w-[344px] text-center"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-white text-2xl font-bold leading-snug">Gain Comprehensive knowledge from our courses</h1>
        </motion.div>
      </section>

      <section className="px-4 mt-6">
        <motion.div
          className="mx-auto w-full max-w-[344px]"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-white text-lg font-bold">Beginner Raspberry courses</h2>
          <p className="text-[#9F9F9F] text-sm mt-2">Our beginner-friendly tutorials cover a range of courses that will give you a firm foundation in Robotics Engineering.</p>
          <div className="mt-4 space-y-4">
            <Card c={courses[0]} />
            <Card c={courses[1]} />
            <Card c={courses[2]} />
          </div>
        </motion.div>
      </section>

      <section className="px-4 mt-6">
        <div className="mx-auto w-full max-w-[344px]">
          <div className="border border-[#9f9f9f4d] rounded-md p-4 bg-[#0b0b0b]">
            <p className="text-white text-sm font-semibold">Get all courses for <span className="line-through text-[#9F9F9F]">150KD</span> <span className="text-[#FFC107]">120KD</span></p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['03','17','03'].map((v, i) => (
                <div key={i} className="bg-black border border-[#9f9f9f4d] rounded-md py-3 text-center text-white text-xl font-bold">{v}</div>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-3 text-center text-[#9F9F9F] text-xs">
              <span>Day</span><span>Hour</span><span>Minute</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 mt-8">
        <motion.div
          className="mx-auto w-full max-w-[344px]"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-white text-lg font-bold">Advanced Raspberry Pi courses</h2>
          <p className="text-[#9F9F9F] text-sm mt-2">Get solid cover and gather intense knowledge that would give you a strong edge in the Robotics Industry.</p>
          <div className="mt-4 space-y-4">
            <Card c={courses[3]} />
            <Card c={courses[4]} />
            <Card c={courses[5]} />
          </div>
        </motion.div>
      </section>

      <section className="px-4 mt-10">
        <div className="mx-auto w-full max-w-[344px] text-center">
          <h2 className="text-white text-2xl font-bold">Register Courses</h2>
          <p className="text-[#9F9F9F] text-sm mt-2">Select the course(s) you need. Enjoy discounts when you purchase a bundle.</p>
        </div>
      </section>

      <section className="px-4 mt-6">
        <div className="mx-auto w-full max-w-[344px] space-y-4">
          <div>
            <label className="block text-white text-sm mb-1">Name (s)</label>
            <div className="relative">
              <input className="w-full px-4 py-3 bg-black border border-[#9f9f9f4d] rounded-md text-white" />
              <User className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9F9F9F] w-4 h-4" />
            </div>
          </div>
          <div>
            <label className="block text-white text-sm mb-1">Email</label>
            <div className="relative">
              <input type="email" placeholder="eg. joedo@gmail.com" className="w-full px-4 py-3 bg-black border border-[#9f9f9f4d] rounded-md text-white" />
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9F9F9F] w-4 h-4" />
            </div>
          </div>
          <div>
            <label className="block text-white text-sm mb-1">Phone Number</label>
            <div className="relative">
              <div className="flex">
                <div className="flex items-center px-3 bg-black border border-[#9f9f9f4d] border-r-0 rounded-l-md">
                  <div className="w-7 h-5 mr-2 relative overflow-hidden rounded-[2px]">
                    <div className="absolute top-0 left-0 w-full h-1/3 bg-green-600"></div>
                    <div className="absolute top-1/3 left-0 w-full h-1/3 bg-white"></div>
                    <div className="absolute top-2/3 left-0 w-full h-1/3 bg-red-600"></div>
                    <div className="absolute top-0 left-0 w-1/3 h-full bg-black"></div>
                  </div>
                  <span className="text-white text-sm">+965</span>
                  <span className="ml-1 text-[#9F9F9F]">▼</span>
                </div>
                <input
                  type="tel"
                  placeholder="000 000 0000"
                  className="flex-1 px-4 py-3 bg-black border border-[#9f9f9f4d] rounded-r-md text-white"
                />
              </div>
              <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9F9F9F] w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 mt-8 mb-12">
        <motion.div
          className="mx-auto w-full max-w-[344px]"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="border border-[#9f9f9f4d] rounded-md p-4">
            <h3 className="text-white text-sm font-semibold">BEGINNER BUNDLE <span className="text-[#9F9F9F]">(Get the entire bundle for 120KD)</span></h3>
            <ul className="mt-3 space-y-2 text-[#d6d6d6] text-sm">
              <li>C++ for Raspberry Pi</li>
              <li>Python for Raspberry Pi</li>
              <li>Raspberry Pi Core</li>
            </ul>
          </div>
          <div className="border border-[#9f9f9f4d] rounded-md p-4 mt-4">
            <h3 className="text-white text-sm font-semibold">ADVANCED BUNDLE <span className="text-[#9F9F9F]">(Get the entire bundle for 250KD)</span></h3>
            <ul className="mt-3 space-y-2 text-[#d6d6d6] text-sm">
              <li>Raspberry Pi for Smart systems & IoT</li>
              <li>Raspberry Pi for Computer vision & AI</li>
              <li>Raspberry Pi for Human Computer Interaction</li>
            </ul>
            <motion.button whileHover={reduce ? undefined : { scale: 1.02 }} whileTap={reduce ? undefined : { scale: 0.98 }} className="mt-4 w-full bg-[#FFC107] text-black font-semibold py-3 rounded-md">Send Registration Details</motion.button>
          </div>
        </motion.div>
      </section>

      <CoursePopup isOpen={isPopupOpen} onClose={close} course={selectedCourse} />
    </main>
  );
};

export default CoursesMobile;
