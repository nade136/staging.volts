"use client";

import Image from "next/image";

const Hero = () => {
  return (
    <main id="home" className="min-h-screen flex flex-col bg-black pt-20">
      <section className=" border-r border-l min-h-[600px] border-[#9f9f9f4d] mx-auto max-w-[1070px] w-full relative">
        {/* Floating freepik.svg image in left border area */}
        <div className="absolute left-[-150px] bottom-[-190px] z-[999]">
          <Image
            src="/Image/freepik.svg"
            alt="freepik illustration"
            width={500}
            height={500}
          />
        </div>

        <div className="items-center">
          <div className=" text-center mt-20">
            <h1 className="text-5xl lg:text-4xl font-bold">
              Building the Future with
            </h1>
            <br />
            <h1 className="text-2xl lg:text-4xl font-bold">
              Robotics, Education & Innovation
            </h1>
          </div>
          <div className="display flex flex-col mt-10 lg:flex-row">
            <div className="mt-40 relative">
              <span className="text-white border-b border-l border-t border-[#9F9F9F] p-2 w-[470px] z-50 absolute top-0 right-[-500px]">
                <h1 className="ml-20">
                  Provide exceptional Support to university <br /> students
                  across diverse engineering discipline
                </h1>
              </span>

              <span className="text-[#9F9F9FB2] p-2 w-[470px] z-50 absolute top-[80px] right-[-500px]">
                <h1 className="ml-20">
                  Custom engineering services for companies in <br /> the
                  robotic industry.
                </h1>
              </span>

              <div className="text-white p-2 w-[600px] z-50 absolute top-60 left-[550px]">
                <h2 className="text-3xl font-bold [word-spacing:3px]">
                  What We Do?
                </h2>
                <p className="text-base [word-spacing:4px] font-light text-[#9F9F9F] mt-2">
                  Short Overview of Volt Technologies. Sit deleniti <br />
                  consequuntur quo eius aliquid quo eaque rerum et <br />
                  molestiae praesentium? Sed asperiores eligendi nam <br />
                  quibusdam internos aut quisquam tempora
                </p>
              </div>
            </div>

            <div className="flex justify-center items-center relative left-[420px]">
              <Image
                src="/image/freepik-background.svg"
                alt="robot"
                width={350}
                height={350}
              />
            </div>

            <div className="mt-[199px] flex flex-col gap-4 relative">
              <span className="border-b border-t p-1 top-[-90px] right-[-767px] border-[#9F9F9F] w-[350px] absolute z-50   text-center  text-base">
                <h2 className="text-[#9F9F9F] ml-[150px]">RESEARCH</h2>
              </span>

              <span className="border-b p-1 top-[-55px] right-[-768px] border-[#9F9F9F] w-[370px] absolute z-50">
                <h2 className="text-[#9F9F9F]  ml-[210px] text-base">
                  COURSES
                </h2>
              </span>
              <span className="border-b p-1 top-[-20px] right-[-768px] border-[#9F9F9F] w-[371px] absolute z-50">
                <h2 className="text-[#9F9F9F]  ml-[180px] text-base">
                  ENGINEERING
                </h2>
              </span>
              <span className="border-b p-1 top-[10px] right-[-770px] border-[#9f9f9f4d] w-[350px] absolute z-50">
                <h2 className="text-[#9F9F9F]  ml-[200px] text-base">RETAIL</h2>
              </span>
            </div>
          </div>
        </div>
      </section>
      {/* section2  */}
      <section className="py-32 px-8 bg-black">
        <div className="max-w-[1070px] mx-auto">
          {/* First div - let's get the exact shape */}
        </div>
      </section>
    </main>
  );
};

export default Hero;
