import React, {useEffect, useState} from 'react';
import { ArrowLeft, Download, Globe, Mail, Linkedin, Phone } from 'lucide-react';
import { FaGithub } from "react-icons/fa";
import API from "../../../api";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";



const CVPage = ({ onBack, studentId  }) => {

    //console.log("cvPage sessData", sessData);

    const [sessData, setSessData] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [courses, setcourse] = useState([]);
    const selectedCourse = courses.find(
    (course) => Number(course.id) === Number(sessData?.course_id)
    );

// const selectedCourse = courses.find(
//   (course) => Number(course.id) === Number(sessData.course_id)
// );

useEffect(() => {

    const fetchData = async () => {
      try {
        let studentData;

        /*  EMPLOYER FLOW (View CV) */
        if (studentId) {
          const res = await API.post("/auth/student/cv", {
            student_id: studentId
          });
          if (!res.data.status) return;
          studentData = res.data.data;
        }
        /*  STUDENT FLOW (Own CV) */
        else {
          if (!sessionStorage.userData) return;
          studentData = JSON.parse(sessionStorage.userData);
        }

        /*  Date format */
        if (studentData?.joining_date) {
            const date = new Date(studentData.joining_date);
            const day = String(date.getUTCDate()).padStart(2, '0');
            const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // Month is 0-indexed
            const year = date.getUTCFullYear();
            studentData.joining_date = `${day}-${month}-${year}`;
        }

        setSessData(studentData);
      // Fetch Tasks
        const tasksData = await API.post("/project/getTasks", {
        student_id: studentData.id,
        });
        setTasks(tasksData.data.data || []);

      // Fetch Courses
        const courseData = await API.post("/content/courses", {
        student_id: studentData.id,
        });
        setcourse(courseData.data.data || []);

    //   const tasksData = await API.post("/project/getTasks", {
    //     student_id: sessData.id,
    //   });
    //   setTasks(tasksData.data.data);

    //   // Fetch Courses
    //   const courseData = await API.post("/content/courses", {
    //     student_id: sessData.id,
    //   });
    //   setcourse(courseData.data.data);

    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };


    fetchData();
  }, [studentId]);
// 
    //console.log('task user', tasks);

    const printRef = useRef(null);

const handleDownload = useReactToPrint({
  contentRef: printRef,
  documentTitle: `${sessData?.fullname || "CV"}`,
});

 if (!sessData) {
    return <div className="p-10 text-center">Loading CV...</div>;
  }

    // Helper for splitting responsibilities into a list
    const renderResponsibilities = (text) => {
        if (!text) return null;
        return text.split('\n').map((line, index) => line.trim() && <li key={index}>{line}</li>);
    };

    return (
        <div className=" w-full ">
            <div className="w-full mx-auto"
                style={{ fontFamily: "Times New Roman, serif" }}>
                {/* --- CV Content --- */}
                <div
                    ref={printRef}
                    id="cv-content"
                    className="bg-white p-4 sm:p-12"
                     style={{ fontFamily: "Times New Roman, serif" }}
                    >

                    {/* --- PROFESSIONAL CV FORMAT (VIEW MODE) --- */}
                    <>
                        <header className="text-center">
                            <h1 className="text-4xl font-bold text-gray-900">{sessData.fullname}</h1>
                            <h2 className="text-xl font-medium text-gray-900">{sessData.address}</h2>
                            <div className="flex justify-center items-center space-x-5 text-base text-gray-700">
                                {sessData.email && <a href={`mailto:${sessData.email}`} className="flex items-center space-x-2 hover:text-orange-500"><Mail size={14} /><span>{sessData.email}</span></a>}
                                {sessData.contact_number && <div className="flex items-center space-x-2"><Phone size={14} /><span>{sessData.contact_number}</span></div>}
                                {sessData.github_id && <div className="flex items-center space-x-2"><FaGithub size={14} /><span>{sessData.github_id}</span></div>}
                                {sessData.linkedin_id && <div className="flex items-center space-x-2"><Linkedin size={14} /><span>{sessData.linkedin_id}</span></div>}
                            </div>
                        </header>

                        <section>
                            <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 mt-3 mb-1 uppercase">Career Objectives</h2>
                            <div className="text-base text-gray-700 ">
                                <p>{sessData.career_objective}</p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 mt-3 mb-1 uppercase">Education</h2>
                            <div className="mb-3">
                                <div className="flex justify-between items-end">
                                    <h3 className="text-md font-semibold text-gray-800">{sessData.university}</h3>
                                    <p className="text-base text-gray-700">{sessData.graduation_year}</p>
                                </div>
                                <div className="flex justify-between items-end">
                                    <p className="text-base  text-gray-700">{sessData.qualification} in {sessData.specialization}</p>
                                    {sessData.cgpa && <p className="text-base text-gray-700">CGPA: {sessData.cgpa}</p>}
                                </div>
                                {/* {sessData.cgpa && <p className="text-xs text-gray-500">CGPA: {sessData.cgpa}</p>} */}
                            </div>
                        </section>
                        
                        <section>
                            <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 mt-3 mb-1 uppercase">
                                Skills
                            </h2>

                            {/* Technical Skills  */}
                            <p className="text-base text-gray-800 mb-2">
                                <span className="font-semibold">Technical Skills:</span>{" "}
                                {sessData.program_lang}
                            </p>

                            {/* Soft Skills  */}
                            <p className="text-base text-gray-800">
                                <span className="font-semibold">Soft Skills:</span>{" "}
                                Adaptability, Problem Solving, Teamwork
                            </p>
                        </section>

                        {/* Heading */}
                        <section>
                            <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300  mt-3 mb-1 uppercase">
                                Experience
                            </h2>

                            {/* Role + Date */}
                            <div className="flex justify-between">
                                <div>
                                {selectedCourse && (
                                    <p className="text-base text-gray-800">
                                        <span className="font-semibold">Role Name:</span>{" "}
                                        {selectedCourse.category} Intern  
                                    </p>
                                    )}
                                <p className=" text-base text-gray-800">Buildupbootcamp</p>
                                </div>

                                <div className="text-right text-base">
                                <p>{sessData.joining_date}{" "}to Present</p>
                                {selectedCourse && (
                                <p className="text-right text-base">({selectedCourse.mode}){" "}Lucknow</p>
                                )}
                                </div>
                            </div>

                            {/* Bullet Points */}
                            <ul className="list-disc ml-5 mt-2 text-base text-gray-800 space-y-1">
                                <li>Achieved X% growth for XYZ using A, B, and C skills.</li>
                                <li>Led XYZ which led to X% of improvement in ABC.</li>
                                <li>Developed XYZ that did A, B, and C using X, Y, and Z.</li>
                            </ul>

                            </section>
                        <section>
                            <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 mt-3 mb-1 uppercase"> Projects</h2>
                            {tasks?.map((task, index) => (
                                <div key={index} className=" ">
                                    <h3 className="text-base font-semibold text-gray-800">{(index+1)+'. '+task.projects.title}</h3>
                                    <p className="text-base text-gray-700">{task.projects.description}</p>
                                </div>
                            ))}
                        </section>
                        <section>
                            <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300  mt-3 mb-1 uppercase"> Extra-Curricular Activities and Certificate</h2>
                            {sessData.extra_certification && (
                            <ul className=" list-disc list-inside text-base text-gray-700">
                                {sessData.extra_certification
                                .split(/\r?\n|\. /)
                                .map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                            )}
                        </section>
                    </>
                </div>

                {/* --- Action Buttons --- */}
                <div className="bg-gray-100 p-4 flex justify-end items-center space-x-2 sticky bottom-0 z-10 print:hidden border-t border-gray-200">
                    <button onClick={onBack} className="flex items-center space-x-2 bg-white py-2 px-4 rounded-lg shadow-sm hover:bg-gray-200 transition text-gray-800"><ArrowLeft size={18} /><span>Back</span></button>
                    <button onClick={handleDownload} className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg shadow-sm transition"><Download size={18} /><span>Download</span></button>
                </div>
            </div>
        </div>
    );
};

export default CVPage;