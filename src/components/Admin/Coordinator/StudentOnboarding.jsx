import React, { useState, useEffect } from "react";
import { FaUserGraduate } from "react-icons/fa6"; 
import { Mail, Phone, Calendar, BookOpen, Loader } from "lucide-react"; 
import API from "../../../api"; 
import { toast } from "react-toastify"; 

// Configuration for Enrolled status (based on CoordinatorDashboard logic)
const ENROLLED_STEP = 6;

const StudentOnboarding = () => {
  const [loading, setLoading] = useState(true);
  const [enrolledStudents, setEnrolledStudents] = useState([]);

  // Get User Data from Session (Required for API call)
  const sessData = JSON.parse(sessionStorage.getItem("userData") || "{}");

  /**
   * Fetches all leads and filters for enrolled students (step === 6),
   * then maps to show user details, not lead details.
   */
  const fetchEnrolledStudents = async () => {
    if (!sessData.id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const userId = sessData.id;

      // Use the same API endpoint as the dashboard to get all leads
      const leadsRes = await API.post("/auth/getLeads", { user_id: userId });

      const leads = leadsRes.data.status ? leadsRes.data.data : [];

      // Filter for ACTIVE leads (status = 1) AND Enrolled (users.step = 6)
      const activeEnrolledStudents = leads.filter(
        (lead) => lead.status === 1 && lead.users && lead.users.step === ENROLLED_STEP
      );

      // Map data to extract specific User and Course details
      const studentData = activeEnrolledStudents.map((lead) => ({
        id: lead.id,
        name: lead.users?.fullname || "N/A",
        email: lead.users?.email || "N/A",
        phone: lead.users?.contact_number || "N/A",
        // Extract Course Title
        course: lead.users?.courses?.title || "N/A",
        // Use the creation date of the course object as the enrollment date proxy
        enrollmentDate: lead.users?.courses?.created_at || "N/A", 
        
        // Include other potential fields from the 'users' object if needed
        applicationNumber: lead.users?.application_number || "N/A",
        graduationYear: lead.users?.graduation_year || "N/A",
      }));

      setEnrolledStudents(studentData);
      console.log("Enrolled Students Data:", studentData);

    } catch (error) {
      console.error("Student Onboarding Fetch Error:", error);
      toast.error("Failed to load enrolled student data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrolledStudents();
  }, []);

  // Format Helper for dates
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    // Ensure dateString is correctly formatted before using toLocaleDateString
    try {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    } catch (e) {
        return "Invalid Date";
    }
  };

  return (
    <div className=" min-h-screen space-y-6 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            Enrolled Students List
          </h2>
          <p className="text-gray-600">
            Current students who have completed the enrollment process (Step 6).
          </p>
        </div>
        <div className="bg-orange-500 text-center p-3 rounded-xl shadow-sm min-w-[150px]">
          <p className="text-white font-semibold">Total Enrolled</p>
          <p className="text-3xl font-semibold text-white">
            {loading ? <Loader className="animate-spin h-6 w-6 inline-block" /> : enrolledStudents.length}
          </p>
        </div>
      </div>

      {/* Enrolled Students List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center p-10">
            <Loader className="animate-spin h-8 w-8 text-green-600 mx-auto mb-3" />
            <p className="text-gray-500">Loading enrolled students...</p>
          </div>
        ) : enrolledStudents.length > 0 ? (
          enrolledStudents.map((student) => (
            <div
              key={student.id}
              className="bg-white border-l-4 border-blue-500 shadow-sm rounded-lg p-5 transition hover:shadow-lg"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {student.name}
                  </h3>
                  <span className="text-sm text-white bg-green-500 px-3 py-1 rounded-full mt-1 inline-block">
                    Enrolled
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 flex items-center gap-1 justify-end">
                    <Calendar size={14} /> Enrollment Date:
                  </p>
                  <p className="font-medium text-gray-700">
                    {formatDate(student.enrollmentDate)}
                  </p>
                </div>
              </div>

              {/* Contact and Course Details */}
              <div className="grid sm:grid-cols-3 mt-4 gap-4 text-gray-700 text-sm">
                <p className="flex items-center gap-2 p-2">
                  <BookOpen size={16} className="text-blue-500" />
                  <strong>Course:</strong> {student.course}
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={16} className="text-orange-500" />
                  <strong>Phone:</strong> {student.phone}
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={16} className="text-red-500" />
                  <strong>Email:</strong> {student.email}
                </p>
                {/* Adding application number for verification */}
                <p className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-purple-600 w-4 h-4 flex items-center justify-center border rounded-full">#</span>
                    <strong>App. No:</strong> {student.applicationNumber}
                </p>
                <p className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-cyan-600 w-4 h-4 flex items-center justify-center border rounded-full">🎓</span>
                    <strong>Grad. Year:</strong> {student.graduationYear}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-10 text-center bg-white rounded-xl shadow-sm border border-gray-100">
            <FaUserGraduate className="text-gray-400 h-10 w-10 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">
              No enrolled students found for your account.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentOnboarding;
