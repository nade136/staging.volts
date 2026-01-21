"use client";

import React from "react";
import Image from "next/image";
import { X, Clock, Users, Star, Play } from "lucide-react";

interface CoursePopupProps {
  isOpen: boolean;
  onClose: () => void;
  course: {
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
  } | null;
}
export const CoursePopup: React.FC<CoursePopupProps> = ({
  isOpen,
  onClose,
  course,
}) => {
  if (!isOpen || !course) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1e1e1e] rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <h2 className="text-white text-2xl font-bold">{course.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Course Image and Info */}
            <div>
              <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Course Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#2a2a2a] p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-[#FFB202]" />
                    <span className="text-white font-semibold">Duration</span>
                  </div>
                  <p className="text-gray-400">{course.duration}</p>
                </div>

                <div className="bg-[#2a2a2a] p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-[#FFB202]" />
                    <span className="text-white font-semibold">Students</span>
                  </div>
                  <p className="text-gray-400">
                    {course.students.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(course.rating)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-400"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-white font-semibold">
                  {course.rating}
                </span>
                <span className="text-gray-400">
                  ({course.students} reviews)
                </span>
              </div>
            </div>

            {/* Right Column - Course Details */}
            <div>
              <div className="mb-6">
                <h3 className="text-white text-xl font-semibold mb-3">
                  About This Course
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {course.description}
                </p>
              </div>

              {/* Course Info */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">Instructor:</span>
                  <span className="text-white">{course.instructor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Level:</span>
                  <span className="text-white">{course.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Language:</span>
                  <span className="text-white">{course.language}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Lessons:</span>
                  <span className="text-white">{course.lessons} lessons</span>
                </div>
              </div>

              {/* Price and Enroll Button */}
              <div className="border-t border-gray-700 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-white text-2xl font-bold">
                    {course.price}
                  </span>
                  <span className="text-gray-400 text-sm">per course</span>
                </div>

                <button className="w-full bg-[#FFB202] text-black py-3 px-6 rounded-lg font-semibold hover:bg-[#e6a000] transition-colors flex items-center justify-center gap-2">
                  <Play className="w-5 h-5" />
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
