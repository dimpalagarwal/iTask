import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import { Calendar, Moon, Sun } from "lucide-react";
import "react-datepicker/dist/react-datepicker.css";

const Navbar = ({ selectedDate, setSelectedDate }) => {
    const [open, setOpen] = useState(false);

    const formattedDate = selectedDate.toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    return (
        <nav className="sticky top-0 z-50 flex justify-around items-center bg-red-400 h-12 px-3 sm:px-6">
            <div className="flex items-center gap-2">
                <img src="./iTask.png" alt="logo" width={30} />
                <span className="text-lg font-semibold text-white ">iTask</span>
            </div>

            <span className="text-white text-sm font-medium">
                📅 {formattedDate}
            </span>
            <div className="relative">
                <button onClick={() => setOpen(!open)} className="p-2 rounded-lg bg-white hover:bg-gray-100 cursor-pointer">
                    <Calendar size={20} />
                </button>

                {open && (
                    <div className="absolute right-0 mt-2 z-50 bg-white rounded-xl shadow-lg p-3">
                        <DatePicker
                            inline
                            selected={selectedDate}
                            onChange={(d) => {
                                setSelectedDate(d);
                                setOpen(false);
                            }}
                            formatWeekDay={(name) => name.slice(0, 3)}
                            renderCustomHeader={({
                                monthDate,
                                decreaseMonth,
                                increaseMonth,
                            }) => (
                                <div className="flex items-center justify-between mb-2">
                                    <button
                                        onClick={decreaseMonth}
                                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                                    >
                                        ‹
                                    </button>

                                    <span className="font-semibold text-sm">
                                        {monthDate.toLocaleString("en-US", {
                                            month: "long",
                                            year: "numeric",
                                        })}
                                    </span>

                                    <button
                                        onClick={increaseMonth}
                                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                                    >
                                        ›
                                    </button>
                                </div>
                            )}
                            dayClassName={(d) => {
                                if (d.toDateString() === selectedDate.toDateString()) {
                                    return "bg-blue-600 text-white rounded-full";
                                }
                                return "hover:bg-gray-100 rounded-full";
                            }}
                        />
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
