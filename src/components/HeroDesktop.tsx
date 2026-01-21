"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const HeroDesktop = () => {
  const reduce = useReducedMotion();
  return (
    <main className="min-h-screen flex flex-col bg-black pt-20">
      <section className=" border-r border-l min-h-[600px] px-4 border-[#9f9f9f4d] mx-auto max-w-[1070px] w-full relative">
        {/* Floating freepik.svg image in left border area */}
        <motion.div
          className="block absolute left-[-150px] bottom-[-190px] z-[999]"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={reduce ? undefined : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/Image/freepik.svg"
            alt="freepik illustration"
            width={500}
            height={500}
          />
        </motion.div>

        <div className="items-center">
          <motion.div
            className=" text-center mt-20"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-3xl md:text-5xl font-bold">
              Building the Future with
            </h1>
            <br />
            <h1 className="text-xl md:text-4xl font-bold">
              Robotics, Education & Innovation
            </h1>
          </motion.div>
          <div className="display flex lg:flex-row mt-10">
            <div className="mt-40 relative">
              <div className="block w-20 h-20 border absolute top-[-40px] right-[-126px] border-[#5e5b5bce] p-4">
                <Image
                  src="/Image/meteor-robot.svg"
                  alt="courses"
                  width={120}
                  height={120}
                  className="w-10 h-30 object-cover"
                />
              </div>
              <span className="block text-white border-b border-l border-t border-[#9f9f9f4d] p-2 w-[437px] z-50 absolute top-10 right-[-483px]">
                <h1 className="ml-5">
                  Provide exceptional Support to university <br /> students
                  across diverse engineering discipline
                </h1>
              </span>

              <span className="block text-[#9F9F9FB2] p-2 w-[470px] z-50 absolute top-[110px] right-[-500px]">
                <h1 className="ml-9">
                  Custom engineering services for companies in the <br />{" "}
                  robotic industry.
                </h1>
              </span>

              <motion.div
                className="block text-white p-2 w-[600px] z-50 absolute top-60 left-[550px]"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="text-3xl font-bold [word-spacing:3px]">
                  What We Do?
                </h2>
                <p className="text-base [word-spacing:4px] font-light text-[#9F9F9F] mt-2">
                  Short Overview of Volt Technologies. Sit deleniti <br />
                  consequuntur quo eius aliquid quo eaque rerum et <br />
                  molestiae praesentium? Sed asperiores eligendi nam <br />
                  quibusdam internos aut quisquam tempora
                </p>
              </motion.div>
            </div>

            <motion.div
              className="flex justify-center items-center relative left-0 md:left-[420px]"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={reduce ? undefined : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/Image/freepik-background.svg"
                alt="robot"
                width={350}
                height={350}
              />
            </motion.div>

            <motion.div
              className="mt-[220px] flex flex-col gap-4 relative"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block border-b border-t p-1 top-[-90px] right-[-700px] border-[#9f9f9f4d] w-[318px] absolute z-50   text-center  text-base">
                <h2 className="text-[#9F9F9F] ml-[150px]">RESEARCH</h2>
              </span>

              <span className="block border-b p-1 top-[-55px] right-[-701px] border-[#9f9f9f4d] w-[340px] absolute z-50">
                <h2 className="text-[#9F9F9F]  ml-[210px] text-base">
                  COURSES
                </h2>
              </span>
              <span className="block border-b p-1 top-[-20px] right-[-700px] border-[#9f9f9f4d] w-[347px] absolute z-50">
                <h2 className="text-[#9F9F9F]  ml-[180px] text-base">
                  ENGINEERING
                </h2>
              </span>
              <span className="block border-b p-1 top-[10px] right-[-700px] border-[#9f9f9f4d] w-[347px] absolute z-50">
                <h2 className="text-[#9F9F9F]  ml-[200px] text-base">RETAIL</h2>
              </span>
            </motion.div>
          </div>
        </div>
      </section>
      {/* section2  */}

      <section className="flex justify-center items-center pt-80">
        <motion.div
          className="flex items-center border border-[#9f9f9f4d] justify-center w-full max-w-[1085px] h-auto md:h-[450px] mx-auto"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-1/2 h-full mt-16 flex flex-col justify-start p-6">
            <h1 className="text-white text-2xl md:text-3xl ml-5 font-bold mb-8 md:mb-14">
              Learn from the Best
            </h1>
            <p className="text-[#9F9F9F] text-base md:text-2xl font-light mb-8 md:mb-14 ml-5 leading-relaxed">
              Short Paragraph to describe the <br /> courses available for sale.
              Sit <br /> deleniti consequuntur quo eius aliquid quo eaque
            </p>
            <span className="font-bold ml-5 text-[#FFB202] text-2xl transition-colors">
              View Courses →
            </span>
          </div>
          <div className="w-1/2 h-full flex items-center justify-center">
            <Image
              src="/Image/image.svg"
              alt="image"
              width={500}
              height={450}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </section>
      {/* section 3 */}
      <section>
        <motion.div
          className="flex gap-4 mt-10 justify-center items-center max-w-[1085px] mx-auto"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-1/2 h-full border border-white mx-auto flex flex-col justify-center items-center">
            <div className="mt-10 mb-10 ml-10">
              <h1 className="text-white text-2xl md:text-3xl  font-bold mb-8 md:mb-14">
                Get all electronic <br /> components with ease
              </h1>
              <p className="text-[#9F9F9F] text-base md:text-2xl font-light mb-8 md:mb-14  leading-relaxed">
                Short Paragraph to describe the <br /> courses available for
                sale. Sit <br /> deleniti consequuntur quo eius aliquid quo
                eaque
              </p>
              <span className="font-bold  text-[#FFB202] text-2xl transition-colors">
                View Courses →
              </span>
            </div>
            <div className="w-full h-full flex items-center justify-center">
              <Image
                src="/Image/board.svg"
                alt="image"
                width={500}
                height={450}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="w-1/2 h-full mx-auto flex border border-white flex-col justify-center items-center">
            <div className="mt-10 mb-10 ml-10">
              <h1 className="text-white text-2xl md:text-3xl  font-bold mb-8 md:mb-14">
                Let us build <br /> machines for you.{" "}
              </h1>
              <p className="text-[#9F9F9F] text-base md:text-2xl font-light mb-8 md:mb-14  leading-relaxed">
                Short Paragraph to describe the <br /> courses available for
                sale. Sit <br /> deleniti consequuntur quo eius aliquid quo
                eaque
              </p>
              <span className="font-bold  text-[#FFB202] text-2xl transition-colors">
                View Courses →
              </span>
            </div>
            <div className="w-full h-full flex items-center justify-center">
              <Image
                src="/Image/Mechanical.svg"
                alt="image"
                width={500}
                height={450}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </section>
      <section>
        <motion.div
          className="max-w-[1085px] mt-32 mx-auto"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* header */}
          <div className="border border-[#9f9f9f4d] p-10  ">
            <h1 className="text-white text-3xl font-normal">How It Works</h1>
          </div>
          <div className="border border-[#9f9f9f4d] border-r flex ">
            <div className="border-r w-1/3 p-6 md:p-10 border-b border-[#9f9f9f4d]">
              <h1 className="text-white text-xl font-bold">Courses</h1>
            </div>
            <div className="border-r w-1/3 p-6 md:p-10 border-b border-[#9f9f9f4d]">
              <h1 className="text-white text-xl font-normal">
                Electronic Components
              </h1>
            </div>
            <div className="border-r w-1/3 p-6 md:p-10 border-b border-[#9f9f9f4d]">
              <h1 className="text-white text-xl font-normal">Build Machine</h1>
            </div>
          </div>
          {/* ***************** */}
          <div className="border  border-[#9f9f9f4d] flex  flex-col md:flex-row ">
            <div className="border-r w-1/3 p-6 md:p-10 border-[#9f9f9f4d]">
              <div className="space-y-8">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Preview the courses to find <br /> your interests
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Select the courses you prefer
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Register with your details.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Done! We would send you some follow-up instructions
                  </p>
                </div>
              </div>
              <div className="mt-10">
                <button className="w-full md:w-auto bg-[#FFB202] text-black font-semibold px-6 py-3 rounded">
                  Preview Courses
                </button>
              </div>
            </div>
            {/* ***************** */}
            <div className="border-r w-1/3 p-6 md:p-10  border-[#9f9f9f4d]">
              <div className="space-y-8">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Search through our catalogue
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Pick Items you would like to purchase
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Input shipping address and purchase details
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Get your items in 4-7 business days.
                  </p>
                </div>
              </div>
              <div className="mt-10">
                <button className="w-full md:w-auto bg-[#FFB202] text-black font-semibold px-6 py-3 rounded">
                  Check our Shop
                </button>
              </div>
            </div>
            {/* ***************** */}
            <div className="border-r w-1/3 p-6 md:p-10 border-[#9f9f9f4d]">
              <div className="space-y-8">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Pick a service you&apos;re interested in
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Input product details
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="#9F9F9F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-white text-base font-bold">
                    Alternatively, book a consultation and get your product
                    running.
                  </p>
                </div>
              </div>
              <div className="mt-10">
                <button className="w-full md:w-auto bg-[#FFB202] text-black font-semibold px-6 py-3 rounded">
                  Consult Professionals
                </button>
              </div>
            </div>
          </div>
          {/* ***************** */}
        </motion.div>
      </section>
    </main>
  );
};

export default HeroDesktop;
