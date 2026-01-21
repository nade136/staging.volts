"use client";

import Image from "next/image";
import { Mail, User, Phone } from "lucide-react";
import { useState } from "react";
import { CoursePopup } from "@/components";

type FullCourse = {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  lessons: number;
  price: string;
  rating: number;
  students: number;
  instructor: string;
  level: string;
  language: string;
};

const CoursesDesktop = () => {
  const [selectedCourse, setSelectedCourse] = useState<FullCourse | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleCourseClick = (course: FullCourse) => {
    setSelectedCourse(course);
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedCourse(null);
  };

  const courses = [
    {
      id: "1",
      title: "C++ for Raspberry Pi",
      description:
        "Learn C++ programming specifically for Raspberry Pi development. This comprehensive course covers everything from basic syntax to advanced concepts like GPIO control, sensor interfacing, and real-time programming.",
      image: "/Image/c.svg",
      duration: "8 weeks",
      lessons: 10,
      price: "50KD",
      rating: 4.8,
      students: 1250,
      instructor: "Dr. Sarah Johnson",
      level: "Beginner",
      language: "English",
    },
    {
      id: "2",
      title: "Python for Raspberry Pi",
      description:
        "Master Python programming for Raspberry Pi projects. Learn to build IoT applications, control hardware, and create interactive projects using Python libraries and frameworks.",
      image: "/Image/python.svg",
      duration: "6 weeks",
      lessons: 8,
      price: "45KD",
      rating: 4.9,
      students: 2100,
      instructor: "Prof. Michael Chen",
      level: "Beginner",
      language: "English",
    },
    {
      id: "3",
      title: "Raspberry Pi Core",
      description:
        "Fundamental course covering Raspberry Pi basics, Linux commands, system administration, and basic electronics. Perfect for complete beginners.",
      image: "/Image/Raspberry.svg",
      duration: "4 weeks",
      lessons: 6,
      price: "35KD",
      rating: 4.7,
      students: 1800,
      instructor: "Dr. Emily Rodriguez",
      level: "Beginner",
      language: "English",
    },
    {
      id: "4",
      title: "Raspberry Pi for Smart Systems & IoT",
      description:
        "Advanced course covering IoT development, smart home automation, sensor networks, and cloud integration using Raspberry Pi. Learn to build connected systems and deploy IoT solutions.",
      image: "/Image/Raspberry.svg",
      duration: "10 weeks",
      lessons: 12,
      price: "75KD",
      rating: 4.9,
      students: 950,
      instructor: "Prof. David Kim",
      level: "Advanced",
      language: "English",
    },
    {
      id: "5",
      title: "Raspberry Pi for Computer Vision & AI",
      description:
        "Master computer vision and AI applications on Raspberry Pi. Learn OpenCV, machine learning, object detection, facial recognition, and neural network deployment on edge devices.",
      image: "/Image/Raspberry.svg",
      duration: "12 weeks",
      lessons: 15,
      price: "85KD",
      rating: 4.8,
      students: 750,
      instructor: "Dr. Lisa Wang",
      level: "Advanced",
      language: "English",
    },
    {
      id: "6",
      title: "Raspberry Pi for Human-Computer Interaction",
      description:
        "Explore gesture recognition, voice control, wearable tech, and assistive technologies using Raspberry Pi. Build interactive systems that respond to human input and behavior.",
      image: "/Image/Raspberry.svg",
      duration: "8 weeks",
      lessons: 10,
      price: "65KD",
      rating: 4.7,
      students: 600,
      instructor: "Dr. Michael Torres",
      level: "Advanced",
      language: "English",
    },
  ];

  return (
    <main className="min-h-screen bg-black pt-20">
      <section className="py-16 px-8">
        <div className="max-w-[1200px] pt-10 mx-auto text-center">
          <h1 className="text-white text-4xl font-bold">
            Gain Comprehensive knowledge <br /> from our courses.
          </h1>
        </div>
      </section>

      <section className="pt-5">
        <div className="max-w-[1200px] border border-[#5e5b5bce] p-10  mx-auto">
          <div className=" mx-auto">
            <h2 className="text-white text-2xl font-bold mb-4">Beginner Raspberry Pi courses</h2>
            <p className="text-[#9F9F9F] text-lg mb-8 max-w-3xl">
              Our Beginner-friendly tutorials range of <br /> courses that will give you a firm foundation in <br /> Robotics Engineering.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* C++ for Raspberry Pi */}
              <div
                className="bg-[#1e1e1e] h-[300px] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a] transition-colors"
                onClick={() => handleCourseClick(courses[0])}
              >
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <Image src="/Image/c.svg" alt="C++ Logo" width={60} height={60} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-white text-xl font-light mb-4">C++ for Raspberry Pi</h3>
                <p className="text-[#9F9F9F] text-xs mb-8 max-w-3xl">10 Lessons | 50KD per course</p>
                <button
                  className="text-[#FFB202] px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCourseClick(courses[0]);
                  }}
                >
                  View course details
                </button>
              </div>

              {/* Python for Raspberry Pi */}
              <div
                className="bg-[#1e1e1e] h-[300px] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a] transition-colors"
                onClick={() => handleCourseClick(courses[1])}
              >
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <Image src="/Image/python.svg" alt="Python Logo" width={60} height={60} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-white text-xl font-light mb-4">Python for Raspberry Pi</h3>
                <p className="text-[#9F9F9F] text-xs mb-8 max-w-3xl">10 Lessons | 50KD per course</p>
                <button
                  className=" text-[#FFB202]  px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCourseClick(courses[1]);
                  }}
                >
                  View course details
                </button>
              </div>

              {/* Raspberry Pi Core */}
              <div
                className="bg-[#1e1e1e] h-[300px] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a] transition-colors"
                onClick={() => handleCourseClick(courses[2])}
              >
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <Image src="/Image/raspberry.svg" alt="Raspberry Pi Logo" width={60} height={60} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-white text-xl font-light mb-4">Raspberry Pi Core</h3>
                <p className="text-[#9F9F9F] text-xs mb-8 max-w-3xl">10 Lessons | 50KD per course</p>
                <button
                  className="text-[#FFB202] px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCourseClick(courses[2]);
                  }}
                >
                  View course details
                </button>
              </div>
            </div>

            <div className="">
              <p className="text-white text-xl font-bold mb-2">Set all courses for 120KD</p>
              <p className="text-[#FFB202] text-lg">03 17 03</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#000]">
        <div className="max-w-[1200px] border border-[#5e5b5bce] p-10  mx-auto">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-white text-2xl font-bold mb-4">Advanced Raspberry Pi courses</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-3xl">
              Get solid cover and gather intense knowledge that would give you a strong edge in the Robotics Industry.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Smart Systems & IoT */}
              <div
                className="bg-[#1e1e1e] h-[300px] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a] transition-colors"
                onClick={() => handleCourseClick(courses[3])}
              >
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <Image src="/Image/raspberry.svg" alt="Raspberry Pi Logo" width={60} height={60} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-white text-xl font-light mb-4">Raspberry Pi for Smart Systems & IoT</h3>
                <p className="text-[#9F9F9F] text-xs mb-8 max-w-3xl">10 Lessons | 50KD per course</p>
                <button
                  className="text-[#FFB202] py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCourseClick(courses[3]);
                  }}
                >
                  View course details
                </button>
              </div>

              {/* Computer Vision & AI */}
              <div
                className="bg-[#1e1e1e] h-[300px] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a] transition-colors"
                onClick={() => handleCourseClick(courses[4])}
              >
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <Image src="/Image/raspberry.svg" alt="Raspberry Pi Logo" width={60} height={60} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-white text-xl font-light mb-4">Raspberry Pi for Computer Vision & AI</h3>
                <p className="text-[#9F9F9F] text-xs mb-8 max-w-3xl">10 Lessons | 50KD per course</p>
                <button
                  className="text-[#FFB202] py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCourseClick(courses[4]);
                  }}
                >
                  View course details
                </button>
              </div>

              {/* Human-Computer Interaction */}
              <div
                className="bg-[#1e1e1e] h-[300px] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a] transition-colors"
                onClick={() => handleCourseClick(courses[5])}
              >
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <Image src="/Image/raspberry.svg" alt="Raspberry Pi Logo" width={60} height={60} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-white text-xl font-light mb-4">Raspberry Pi for Human-Computer Interaction</h3>
                <p className="text-[#9F9F9F] text-xs mb-8 max-w-3xl">10 Lessons | 50KD per course</p>
                <button
                  className="text-[#FFB202] py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCourseClick(courses[5]);
                  }}
                >
                  View course details
                </button>
              </div>
            </div>

            <div className="flex items-start gap-20 mb-8">
              <div className="bg-[#1e1e1e] h-[300px] p-6 rounded-lg w-full md:w-1/3">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <Image src="Image/raspberry.svg" alt="Raspberry Pi Logo" width={60} height={60} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-white text-xl font-light mb-4">Raspberry Pi Advanced Programming</h3>
                <p className="text-[#9F9F9F] text-xs mb-8 max-w-3xl">10 Lessons | 50KD per course</p>
                <button className="text-[#FFB202] py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity">View course details</button>
              </div>

              <div className="mt-20">
                <p className="text-[#9F9F9F] text-xl font-light mb-2">
                  Get all courses for <span className="line-through">280KD</span> 250KD
                </p>
                <p className="text-[#FFB202] text-lg">03 17 03</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-[1200px]  p-10 mx-auto">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-white text-2xl font-bold text-center mb-4">Register Course</h2>
            <p className="text-[#9F9F9F] text-lg text-center mb-8">
              Select the course(s) you need. Enjoy Discounts when u purchase a bundle.
            </p>
          </div>
          <div className="flex gap-6">
            <div className="flex-1">
              <label className="block text-white text-sm font-medium mb-2">Name (s)</label>
              <div className="relative group">
                <input type="text" placeholder="" className="w-full px-6 py-4 pr-12 bg-black border border-[#5e5b5bce] rounded-lg text-white hover:bg-white hover:text-black hover:border-[#FFB202] focus:outline-none focus:border-[#FFB202] text-lg h-16" />
                <User className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#9F9F9F] group-hover:text-[#FFB202] w-5 h-5" />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-white text-sm font-medium mb-2">Email</label>
              <div className="relative group">
                <input type="email" placeholder="Type Email here" className="w-full px-6 py-4 pr-12 bg-black border border-[#5e5b5bce] rounded-lg text-white hover:bg-white hover:text-black hover:border-[#FFB202] focus:outline-none focus:border-[#FFB202] text-lg h-16" />
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#9F9F9F] group-hover:text-[#FFB202] w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="mt-10">
            <label className="block text-white text-sm font-medium mb-2">Phone Number</label>
            <div className="relative group">
              <div className="flex">
                <div className="flex items-center px-3 bg-black border border-[#5e5b5bce] border-r-0 rounded-l-lg group-hover:border-[#FFB202]">
                  <div className="w-8 h-6 mr-2 relative overflow-hidden rounded-sm">
                    <div className="absolute top-0 left-0 w-full h-1/3 bg-green-600"></div>
                    <div className="absolute top-1/3 left-0 w-full h-1/3 bg-white"></div>
                    <div className="absolute top-2/3 left-0 w-full h-1/3 bg-red-600"></div>
                    <div className="absolute top-0 left-0 w-1/3 h-full bg-black"></div>
                  </div>
                  <span className="text-white text-sm">+965</span>
                  <span className="ml-1 text-[#9F9F9F] group-hover:text-[#FFB202]">▼</span>
                </div>
                <input type="tel" placeholder="739920 44" className="flex-1 px-4 py-4 pr-12 bg-black border border-[#5e5b5bce] rounded-r-lg text-white hover:bg-white hover:text-black hover:border-[#FFB202] focus:outline-none focus:border-[#FFB202] text-lg h-16" />
              </div>
              <Phone className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#9F9F9F] group-hover:text-[#FFB202] w-5 h-5" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-6">
        <div className="max-w-[1200px]  rounded-lg  mx-auto">
          <form>
            <div className="flex gap-8 justify-center items-center">
              <div className="w-1/2 h-80 rounded-lg p-4">
                <div className="w-20 h-20 border border-[#5e5b5bce] p-4">
                  <Image src="/Image/meteor-robot.svg" alt="courses" width={120} height={120} className="w-10 h-30 object-cover" />
                </div>
                <div className="flex items-center border border-[#5e5b5bce] p-4">
                  <h1 className="text-white text-base font-bold">
                    BEGINNER BUNDLE <span className="text-[#9F9F9F]">(Get the entire bundle for 120KD)</span>
                  </h1>
                </div>
                <div className="ml-5 mt-8">
                  <div className="flex items-center mb-4">
                    <input type="checkbox" className="w-4 h-4 text-black bg-black border-[#5e5b5bce] rounded focus:ring-[#FFB202] checked:bg-[#FFB202] checked:border-[#FFB202] checked:text-black mr-3" />
                    <p className="text-[#FDFDFD] text-sm cursor-pointer hover:text-[#FFB202] transition-colors" onClick={() => handleCourseClick(courses[0])}>C++ for Raspberry Pi</p>
                  </div>
                  <div className="flex items-center mb-4">
                    <input type="checkbox" className="w-4 h-4 text-black bg-black border-[#5e5b5bce] rounded focus:ring-[#FFB202] checked:bg-[#FFB202] checked:border-[#FFB202] checked:text-black mr-3" />
                    <p className="text-[#FDFDFD] text-sm cursor-pointer hover:text-[#FFB202] transition-colors" onClick={() => handleCourseClick(courses[1])}>Python for Raspberry Pi</p>
                  </div>
                  <div className="flex items-center mb-4">
                    <input type="checkbox" className="w-4 h-4 text-black bg-black border-[#5e5b5bce] rounded focus:ring-[#FFB202] checked:bg-[#FFB202] checked:border-[#FFB202] checked:text-black mr-3" />
                    <p className="text-[#FDFDFD] text-sm cursor-pointer hover:text-[#FFB202] transition-colors" onClick={() => handleCourseClick(courses[2])}>Raspberry Pi Core</p>
                  </div>
                </div>
                <div className="ml-5 mt-8">
                  <div className="flex items-center">
                    <input type="checkbox" className="w-4 h-4 text-black bg-black border-[#5e5b5bce] rounded focus:ring-[#FFB202] checked:bg-[#FFB202] checked:border-[#FFB202] checked:text-black mr-3" />
                    <p className="text-[#FDFDFD] text-sm">Select All</p>
                  </div>
                </div>
              </div>
              <div className="w-1/2 h-80 rounded-lg p-4">
                <div className="w-20 h-20 border border-[#5e5b5bce] p-4">
                  <Image src="/Image/meteor-robot.svg" alt="courses" width={120} height={120} className="w-10 h-30 object-cover" />
                </div>
                <div className="flex items-center border border-[#5e5b5bce] p-4">
                  <h1 className="text-white text-base font-bold">
                    ADVANCED BUNDLE <span className="text-[#9F9F9F]">(Get the entire bundle for 250KD)</span>
                  </h1>
                </div>
                <div className="ml-5 mt-8">
                  <div className="flex items-center mb-4">
                    <input type="checkbox" className="w-4 h-4 text-black bg-black border-[#5e5b5bce] rounded focus:ring-[#FFB202] checked:bg-[#FFB202] checked:border-[#FFB202] checked:text-black mr-3" />
                    <p className="text-[#FDFDFD] text-sm cursor-pointer hover:text-[#FFB202] transition-colors" onClick={() => handleCourseClick(courses[0])}>C++ for Raspberry Pi</p>
                  </div>
                  <div className="flex items-center mb-4">
                    <input type="checkbox" className="w-4 h-4 text-black bg-black border-[#5e5b5bce] rounded focus:ring-[#FFB202] checked:bg-[#FFB202] checked:border-[#FFB202] checked:text-black mr-3" />
                    <p className="text-[#FDFDFD] text-sm cursor-pointer hover:text-[#FFB202] transition-colors" onClick={() => handleCourseClick(courses[1])}>Python for Raspberry Pi</p>
                  </div>
                  <div className="flex items-center mb-4">
                    <input type="checkbox" className="w-4 h-4 text-black bg-black border-[#5e5b5bce] rounded focus:ring-[#FFB202] checked:bg-[#FFB202] checked:border-[#FFB202] checked:text-black mr-3" />
                    <p className="text-[#FDFDFD] text-sm cursor-pointer hover:text-[#FFB202] transition-colors" onClick={() => handleCourseClick(courses[2])}>Raspberry Pi Core</p>
                  </div>
                </div>
                <div className="ml-5 mt-8">
                  <div className="flex items-center">
                    <input type="checkbox" className="w-4 h-4 text-black bg-black border-[#5e5b5bce] rounded focus:ring-[#FFB202] checked:bg-[#FFB202] checked:border-[#FFB202] checked:text-black mr-3" />
                    <p className="text-[#FDFDFD] text-sm">Select All</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center mt-20">
              <button type="submit" className="bg-[#FFB202] text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#FFB202]/90 transition-colors">
                Send Registration Details
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-white text-3xl font-bold text-center mb-4">Meet Our Tutors</h2>
          <p className="text-gray-300 text-lg text-center mb-12">We have the best of the best, handpicked just for our students.</p>
        </div>
        <div className="flex justify-center items-center gap-9">
          <div className=" border border-[#9f9f9f4d] justify-center w-full max-w-[350px] h-[550px]">
            <Image src="/Image/Bakel1.svg" alt="courses" width={120} height={120} className="w-[270px] h-[270px] object-contain ml-[-5px] mt-[5px]" priority />
            <div className="ml-10 mt-8">
              <h1 className="text-white text-2xl font-bold">Bakel Bakel</h1>
              <div className="text-[#9F9F9F] mt-4 text-sm font-light">
                <p className="text-[#9F9F9F] text-sm font-light leading-relaxed">
                  Erasmus scholar from Universidade de <br /> Coruña, Bakel has 4+ years of experience <br /> in Robotics Engineering and has <br />
                  delivered impressive projects worldwide.
                </p>
                <div className="flex space-x-4 mt-6">
                  <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-white text-sm">in</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-600 rounded flex items-center justify-center">
                    <span className="text-white text-sm">@</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="border border-[#9f9f9f4d] justify-center w-full max-w-[350px] h-[550px]">
            <Image src="/Image/Bakel2.svg" alt="courses" width={300} height={300} className="w-full h-[280px] object-contain mt-[-22px]" priority />
            <div className="ml-10 mt-12">
              <h1 className="text-white text-2xl font-bold">Bakel Bakel</h1>
              <div className="text-[#9F9F9F] mt-4 text-sm font-light">
                <p className="text-[#9F9F9F] text-sm font-light leading-relaxed">
                  Erasmus scholar from Universidade de <br /> Coruña, Bakel has 4+ years of experience <br /> in Robotics Engineering and has <br />
                  delivered impressive projects worldwide.
                </p>
                <div className="flex space-x-4 mt-6">
                  <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                    <span className="text-white text-sm">⚡</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-600 rounded flex items-center justify-center">
                    <span className="text-white text-sm">🌐</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CoursePopup isOpen={isPopupOpen} onClose={handleClosePopup} course={selectedCourse} />
    </main>
  );
};

export default CoursesDesktop;
