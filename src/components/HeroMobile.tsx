"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const HeroMobile = () => {
  return (
    <main className="min-h-screen flex flex-col bg-black pt-10 pb-16 overflow-x-hidden">
      <section className="relative px-4 mx-auto w-full max-w-[480px] overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[344px] z-10">
          <div className="absolute inset-y-0 left-[-10px] border-l border-[#9f9f9f4d] opacity-70"></div>
          <div className="absolute inset-y-0 right-[-10px] border-l border-[#9f9f9f4d] opacity-70"></div>
        </div>
        <motion.h1
          className="text-white text-[22px] leading-[34px] font-bold text-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Building the future with
          <br />
          Robotics, Education &
          <br />
          Innovation
        </motion.h1>
        <motion.div
          className="mt-6 mx-auto max-w-[317px] border border-[#9f9f9f4d] rounded-md p-4 relative"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 220,
            damping: 20,
            delay: 0.15,
          }}
        >
          <motion.div
            className="absolute -top-3 -left-3 w-7 h-7 border border-[#9f9f9f4d] rounded-sm flex items-center justify-center bg-black"
            initial={{ opacity: 0, scale: 0.8, rotate: 8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
              delay: 0.35,
            }}
          >
            <Image
              src="/Image/meteor-robot.svg"
              alt="callout"
              width={20}
              height={20}
              className="w-4 h-4"
            />
          </motion.div>
          <motion.p
            className="text-white text-[11px] leading-[16px] tracking-tight font-semibold"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
          >
            <span className="block whitespace-nowrap">
              Provide exceptional Support to university students
            </span>
            <span className="block whitespace-nowrap">
              across diverse engineering discipline
            </span>
          </motion.p>
        </motion.div>
        <motion.p
          className="mt-3 text-[#9F9F9F] text-xs text-left max-w-[317px] mx-auto mr-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          Custom engineering services for companies in the robotic industry.
        </motion.p>
      </section>

      <section className="px-4 mt-8">
        <motion.div
          className="mx-auto w-full max-w-[360px] flex items-center justify-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/Image/freepik-background.svg"
              alt="robot"
              width={320}
              height={320}
              className="w-[280px] h-auto"
              priority
            />
          </motion.div>
        </motion.div>
      </section>

      <section className="relative px-4 mt-10 overflow-visible pb-20">
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 bottom-[-24px] w-[344px] z-0">
          {/* <div className="absolute inset-y-0 left-[10px]border-l border-[#9f9f9f4d] opacity-70"></div>
          <div className="absolute inset-y-0 right-0 border-l border-[#9f9f9f4d] opacity-70"></div> */}
        </div>
        <div className="mx-auto w-full max-w-[344px] text-center">
          <motion.h2
            className="text-white text-2xl font-bold text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            What We Do?
          </motion.h2>
          <motion.p
            className="text-[#9F9F9F] text-sm mt-3 leading-relaxed text-center"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          >
            Short Overview of Volt Technologies. Sit deleniti consequuntur quo
            eius aliquid quo eaque rerum et molestiae praesentium? Sed
            asperiores eligendi nam quibusdam internos aut quisquam tempora.
          </motion.p>
        </div>
        <motion.div
          className="pointer-events-none absolute top-[250px] left-[-150px] -translate-x-1/2 w-[344px] bottom-0 z-20"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/Image/freepik.svg"
            alt="robot hand"
            width={180}
            height={120}
            className="absolute right-0 bottom-0 w-[160px] h-auto"
          />
        </motion.div>
      </section>

      <section className="px-4 mt-10">
        <div className="mx-auto w-full max-w-[344px]">
          <motion.div
            className="border border-[#9f9f9f4d] rounded-md p-4 bg-[#0b0b0b]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="flex items-stretch gap-2">
              <div className="flex-1 pr-1">
                <h3 className="text-white text-lg font-semibold">
                  Learn from the Best
                </h3>
                <p className="text-[#9F9F9F] text-sm mt-2">
                  Short Paragraph to describe the courses available for sale.
                  Sit deleniti consequuntur quo eius aliquid quo eaque.
                </p>
                <button className="mt-4 inline-flex items-center gap-2 text-[#ffc107] font-semibold">
                  View Courses
                </button>
              </div>
              <div className="w-[130px] rounded-md overflow-hidden shrink-0 self-stretch">
                <Image
                  src="/Image/image.svg"
                  alt="courses"
                  width={260}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 mt-6">
        <div className="mx-auto w-full max-w-[344px]">
          <motion.div
            className="border border-[#9f9f9f4d] rounded-md p-4 bg-[#0b0b0b]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
          >
            <div className="rounded-md overflow-hidden mb-3">
              <Image
                src="/Image/board.svg"
                alt="electronics"
                width={688}
                height={240}
                className="w-full h-[140px] object-cover"
              />
            </div>
            <h3 className="text-white text-lg font-semibold">
              Get All Electronic components with ease
            </h3>
            <p className="text-[#9F9F9F] text-sm mt-2">
              Short Paragraph to describe the courses available for sale. Sit
              deleniti consequuntur quo eius aliquid quo eaque.
            </p>
            <button className="mt-4 inline-flex items-center gap-2 text-[#ffc107] font-semibold">
              Check our Shop
            </button>
          </motion.div>
        </div>
      </section>

      <section className="px-4 mt-6">
        <div className="mx-auto w-full max-w-[344px]">
          <motion.div
            className="border border-[#9f9f9f4d] rounded-md p-4 bg-[#0b0b0b]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.12 }}
          >
            <div className="flex items-stretch gap-2">
              <div className="flex-1 pr-1">
                <h3 className="text-white text-lg font-semibold">
                  Get All Electronic components with ease
                </h3>
                <p className="text-[#9F9F9F] text-sm mt-2">
                  Short Paragraph to describe the courses available for sale.
                  Sit deleniti consequuntur quo eius aliquid quo eaque.
                </p>
                <button className="mt-4 inline-flex items-center gap-2 text-[#ffc107] font-semibold">
                  Learn More
                </button>
              </div>
              <div className="w-[130px] rounded-md overflow-hidden shrink-0 self-stretch">
                <Image
                  src="/Image/Mechanical.svg"
                  alt="mechanical"
                  width={260}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 mt-10">
        <div className="mx-auto w-full max-w-[344px] text-center">
          <h2 className="text-white text-2xl font-bold">How it Works</h2>
        </div>
      </section>

      <section className="px-4 mt-6">
        <motion.div
          className="mx-auto w-full max-w-[344px] border border-[#9f9f9f4d] rounded-md p-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h3 className="text-white font-semibold">Courses</h3>
          <ul className="mt-3 space-y-2 text-[#d6d6d6] text-sm">
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              <span>◀</span>
              <span>Preview the courses to find your interests</span>
            </motion.li>
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.06 }}
            >
              <span>◀</span>
              <span>Select the courses you prefer</span>
            </motion.li>
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.12 }}
            >
              <span>◀</span>
              <span>Register with your details</span>
            </motion.li>
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.18 }}
            >
              <span>◀</span>
              <span>Done! We would send you some follow-up instructions</span>
            </motion.li>
          </ul>
          <button className="mt-4 w-full bg-[#FFC107] text-black font-semibold py-3 rounded-md">
            Preview Courses
          </button>
        </motion.div>
      </section>

      <section className="px-4 mt-6">
        <motion.div
          className="mx-auto w-full max-w-[344px] border border-[#9f9f9f4d] rounded-md p-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h3 className="text-white font-semibold">Electronic Components</h3>
          <ul className="mt-3 space-y-2 text-[#d6d6d6] text-sm">
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              <span>◀</span>
              <span>Search through our catalogue</span>
            </motion.li>
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.06 }}
            >
              <span>◀</span>
              <span>Pick items you would like to purchase</span>
            </motion.li>
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.12 }}
            >
              <span>◀</span>
              <span>Input shipping address and shipping details</span>
            </motion.li>
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.18 }}
            >
              <span>◀</span>
              <span>Get your items in 4–7 business days</span>
            </motion.li>
          </ul>
          <button className="mt-4 w-full bg-[#FFC107] text-black font-semibold py-3 rounded-md">
            Consult Professionals
          </button>
        </motion.div>
      </section>

      <section className="px-4 mt-6 mb-12">
        <motion.div
          className="mx-auto w-full max-w-[344px] border border-[#9f9f9f4d] rounded-md p-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h3 className="text-white font-semibold">Build Machine</h3>
          <ul className="mt-3 space-y-2 text-[#d6d6d6] text-sm">
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              <span>◀</span>
              <span>Pick a service you’re interested in</span>
            </motion.li>
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.06 }}
            >
              <span>◀</span>
              <span>Input product details</span>
            </motion.li>
            <motion.li
              className="flex gap-2"
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.12 }}
            >
              <span>◀</span>
              <span>
                Alternatively book a consultation and get your product running
              </span>
            </motion.li>
          </ul>
          <button className="mt-4 w-full bg-[#FFC107] text-black font-semibold py-3 rounded-md">
            Consult Professionals
          </button>
        </motion.div>
      </section>
    </main>
  );
};

export default HeroMobile;
