"use client";
import { DoctorInformation } from "../doctors";

import { useState } from "react";

export const AppointmentPanel = ({
  onClose,
  doctor,
}: {
  onClose: () => void;
  doctor: DoctorInformation;
}) => {
  const dates = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM"];
  const [selectedDate, setSelectedDate] = useState(0);
  return (
    // Fixed container for the panel and overlay
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-black opacity-50 transition-opacity duration-500"
        onClick={onClose}
      ></div>

      {/* Panel Content (Slides in from right) */}
      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md">
          <div className="h-full flex flex-col bg-white dark:bg-zinc-800 shadow-xl">
            {/* Header */}
            <div className="px-4 py-6 sm:px-6 border-b border-gray-200 dark:border-zinc-700">
              <div className="flex items-start justify-between">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Schedule Your Appointment with {doctor.name}
                </h2>
                <button
                  type="button"
                  className="ml-3 h-7 w-7 rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white transition duration-150"
                  onClick={onClose}
                >
                  <span className="sr-only">Close panel</span>
                  {/* Close Icon (X) */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Body Content (Mock Form/Schedule) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Please select your preferred date and time below.
              </p>

              {/* Mock Date Picker */}
              <div className="space-y-2">
                <label
                  htmlFor="date"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Date
                </label>
                <input
                  type="date"
                  id="date"
                  className="w-full p-2 border border-gray-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-gray-800 dark:text-white"
                  defaultValue={new Date().toISOString().substring(0, 10)}
                />
              </div>

              {/* Mock Time Slots */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Available Times
                </label>
                <div className="flex flex-wrap gap-2">
                  {dates.map((time, dateIndex) => (
                    <button
                      key={time}
                      className={`px-3 py-1 text-sm rounded-full border border-blue-500  hover:bg-blue-100 dark:hover:bg-blue-900 transition duration-150 cursor-pointer transition-colors ${
                        selectedDate === dateIndex
                          ? "bg-blue-500 text-white"
                          : "text-blue-600 dark:text-blue-400"
                      }`}
                      onClick={() => setSelectedDate(dateIndex)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer / Action */}
            <div className="p-4 border-t border-gray-200 dark:border-zinc-700">
              <button
                className="w-full py-2 px-4 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150"
                onClick={onClose}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
