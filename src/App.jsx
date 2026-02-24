import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// AOS import
import AOS from "aos";
import "aos/dist/aos.css";

// Context
import { AuthProvider } from "./context/AuthContext";

// Home Page Imports
import Signup from "./components/Signup";
import Techlogos from "./components/Techlogos/Techlogos";

import CoupanManagment from "./components/Admin/CouponManagment.jsx";
// Multipages
import HackathonPage from "./Pages/Hackathon/Home";
import ComingSoon from "./Pages/Hackathon/commingsoon.jsx";
import Internship from "./Pages/Internship/internship_program.jsx";
import WhoWeAre from "./Pages/WhoWeAre/WhoWeAre";
import OurOffering from "./Pages/Ouroffering/Ouroffering";
import PrivacyPolicy from "./components/Footer/PrivacyPolicy";
import Blogs from "./Pages/Blogs/Blogs";
// import ContactUs from "./Pages/ContactUs/ContactUs";
import ReferAndEarn from "./Pages/ReferAndEarn/refer-and-earn";

// Hero flow imports
import StepperWrapper from "./components/Hero/StepperWrapper";
import Registration from "./components/Hero/Registration";
import Calender from "./components/Hero/Calender";
import OnlineTest from "./components/Hero/Onlinetest";
import Interview from "./components/Hero/Interview";
import Payment from "./components/Hero/Payment";
import Letter from "./components/Hero/Letter";

// Admin Dashboard imports
import Login from "./Pages/Auth/Login";
import AdminLayout from "./components/Admin/Common/AdminLayout";
import Dashboard from "./components/Admin/Dashboard";
import UserManagement from "./components/Admin/UserManagement/UserManagement";
import Projects from "./components/Admin/Projects";
import Payments from "./components/Admin/Payments";
import Reports from "./components/Admin/Reports";
import AssignPM from "./components/Admin/AssignPM"
import Courses from "./components/Admin/Courses";
import Sidebar from "./components/Admin/Common/Sidebar";
import Topbar from "./components/Admin/Common/Topbar";
import ProjectDetails from "./components/Admin/ProjectDetails";
import TeamTasks from "./components/Admin/TeamTasks.jsx";



// ProtectedRoute
import ProtectedRoute from "./components/ProtectedRoute";



// Internship
import InternshipDashboard from "./components/Admin/internshipstudent/dashboard.jsx"
import ProjectTask from "./components/Admin/internshipstudent/projecttask.jsx"
import InternshipProfile from "./components/Admin/internshipstudent/studentprofile.jsx"


// Student Dashboard import file
import StudentDashboard from "./components/Admin/Student/Dashboard";
import Profile from "./components/Admin/Student/Profile";
import Tasks from "./components/Admin/Student/Tasks";
import PlacementSupport from "./components/Admin/Student/PlacementSupport";
import NoAuth from "./components/Admin/NotAuthorised";
import NewHeader from "./components/Header/NewHeader";
import NewHero from "./components/Hero/NewHero";
import Programs from "./Pages/Program/Programs.jsx";
import Newpages from "./Pages/Newpages/Tp.jsx";
import FeatureHighlights from "./components/FeatureHighlights/FeatureHighlights ";
import LearnerShowcase from "./components/HomeComponents/LearnerShowcase ";
import InternshipRegistration from "./Pages/Internship/internshipform.jsx"
import InternshipCourse from "./Pages/Internship/InternshipCourse"
// Counsellor Dashboard Import File
import CounsellorDashboard from "./components/Admin/Counsellor/CounsellorDashboard";
import CounsellingSessions from "./components/Admin/Counsellor/CounsellingSessions";
import CounsellorStudentManagement from "./components/Admin/Counsellor/CounsellorStudentManagement";
import SalarySheet from "./components/Admin/Counsellor/SalarySheet";
import AttendanceAndLeave from "./components/Admin/Counsellor/AttendanceAndLeave";
import CounsellorLeaveDashboard from "./components/Admin/Counsellor/LeaveDashboardApproveOrReject";
import ReportAndAnalytics from "./components/Admin/Counsellor/ReportAndAnalytics";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import WhatYouWillGet from "./components/HomeComponents/WhatYouWillGet";
import ProgramDetails from "./components/HomeComponents/ProgramDetails ";
import CareerOutcomesSection from "./components/HomeComponents/CareerOutcomesSection ";
import ReviewShowcase from "./components/HomeComponents/ReviewShowcase.jsx";
import BootcampSpotlight from "./components/HomeComponents/BootcampSpotlight .jsx";
import NewFooter from "./components/Footer/NewFooter .jsx";
import CareerDetails from "./Pages/CareerDetails/CareerDetails.jsx";
import ScrollToTop from "./components/Common/ScrollToTop.jsx";
import { ToastContainer } from "react-toastify";
import TermsConditions from "./components/Footer/TermsConditions.jsx";
import ReturnPolicy from "./components/Footer/ReturnPolicy.jsx";
import PaymentPolicy from "./components/Footer/PaymentPolicy.jsx";
import Faq from "./components/Footer/Faq.jsx";
import Career from "./components/Footer/Career.jsx";
import ContactUs from "./components/Footer/ContactUs.jsx";
import CoordinatorDashboard from "./components/Admin/Coordinator/CoordinatorDashboard";

import CollegeOutreach from "./components/Admin/Coordinator/CollegeOutreach.jsx";
import StudentOnboarding from "./components/Admin/Coordinator/StudentOnboarding.jsx";
import FollowUps from "./components/Admin/Coordinator/FollowUps.jsx";
import FeedbackReports from "./components/Admin/Coordinator/FeedbackReports.jsx";
import EODReports from "./components/Admin/Coordinator/EODReports.jsx";
import Communication from "./components/Admin/Coordinator/Communication.jsx";
import SeminarRegistration from "./components/Hero/SeminarRegistration.jsx";
import ThankYou from "./components/Hero/ThankYou.jsx";
import EmployerDashboard from "./components/Admin/Employer/EmployerDashboard.jsx";
import JobPosting from "./components/Admin/Employer/JobPosting.jsx";
import Candidates from "./components/Admin/Employer/Candidates.jsx";
import Support from "./components/Admin/Employer/Support.jsx";
import CompanyDashboard from "./components/Admin/Employer/companyproject.jsx"
import StudentSubmissionsFeedbackPage from "./components/Admin/Employer/studentsubmission.jsx"
//Mentor Dashboard import
import MentorDashboard from "./components/Admin/Mentor/Dashboard.jsx";
import MentorMaterials from "./components/Admin/Mentor/Materials";
import MentorSession from "./components/Admin/Mentor/Sessions";
import MentorCalender from "./components/Admin/Mentor/Calendar";
import MentorFeedback from "./components/Admin/Mentor/Feedback";

import HRDashboard from "./components/Admin/HRManagement/HRDashboard.jsx";
import Recruitment from "./components/Admin/HRManagement/Recruitment/Recruitment.jsx";
import Interviews from "./components/Admin/HRManagement/Interviews/Interviews.jsx";
import ProjectTracking from "./components/Admin/HRManagement/ProjectTracking.jsx";
import PlacementDrives from "./components/Admin/HRManagement/PlacementDrives.jsx";
import OfferManagement from "./components/Admin/HRManagement/OfferManagement.jsx";
import StudentPlacements from "./components/Admin/HRManagement/StudentPlacements.jsx";
import ReportsAnalytics from "./components/Admin/HRManagement/ReportsAnalytics.jsx";
import NotificationsCommunication from "./components/Admin/HRManagement/NotificationsCommunication.jsx";
import PMDashboard from "./components/Admin/ProjectManagement/PMDashboard.jsx";
import PMProjects from "./components/Admin/ProjectManagement/PM_Projects.jsx";
import PMSubmissions from "./components/Admin/ProjectManagement/PMSubmission.jsx";
import PMStudents from "./components/Admin/ProjectManagement/PMStudents.jsx";
import PMAnalyticsDashboard from "./components/Admin/ProjectManagement/PMAnalyticsDashboard.jsx";
import PM_InternshipManage from "./components/Admin/ProjectManagement/PM_InternshipManage.jsx";
import StudentsManagement from "./components/Admin/HRManagement/StudentsManagement.jsx";
import LeaveRequest from "./components/Admin/Employee/LeaveRequest.jsx";
import AttendenceDetails from "./components/Admin/Employee/AttendenceDetails.jsx";
import MarkAttendence from "./components/Admin/Employee/MarkAttendence.jsx";
import ForgotPassword from "./Pages/Auth/ForgotPassword.jsx";
import PM_ProjectDetails from "./components/Admin/ProjectManagement/PM_ProjectDetails.jsx"
import PM_TeamTasks from "./components/Admin/ProjectManagement/PM_TeamTask.jsx";
import { LiaTheaterMasksSolid } from "react-icons/lia";
import PaymentPage from "./Pages/Internship/paymentpage.jsx";


let sessData = null;

try {
  const stored = sessionStorage.getItem("userData");
  if (stored) {
    sessData = JSON.parse(stored);
  }
} catch (e) {
  console.error("Invalid sessionStorage data", e);
}


// Layout wrapper
function LayoutWrapper({ children, onSignupClick, showSignup, setShowSignup }) {
  const location = useLocation();

  // sab dashboards ke base paths
  const dashboardRoutes = [
    "/admin",
    "/student",
    "/mentor",
    "/employer",
    "/hr",
    "/counsellor",
    "/coordinator",
    "/pm",
    "/internshipstudent",
  ];

  // check karna current path dashboard route hai ya nahi
  const isDashboardRoute = dashboardRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  const isHackathonPage = location.pathname === "/hackathon";

  return (
    <>
      <ToastContainer />
      {!isDashboardRoute && !isHackathonPage && (
        <>
          {/* <Header onSignupClick={onSignupClick} /> */}
          <NewHeader onSignupClick={onSignupClick} />
          <div className="mt-[70px] md:mt-[90px]"></div>
        </>
      )}

      {children}

      {!isDashboardRoute && !isHackathonPage && <NewFooter />}

      {showSignup && <Signup onClose={() => setShowSignup(false)} />}
    </>
  );
}

function App() {
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false, offset: 100 });
  }, []);

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <LayoutWrapper
          onSignupClick={() => setShowSignup(true)}
          showSignup={showSignup}
          setShowSignup={setShowSignup}
        >
          <Routes>
            {/* Home Page */}
            <Route
              path="/"
              element={
                <>
                  <NewHero />
                  <FeatureHighlights />
                  <div id="learnershowcase">
                    <LearnerShowcase />
                  </div>

                  <WhatYouWillGet />
                  <Techlogos />
                  <ProgramDetails />
                  <CareerOutcomesSection />
                  <ReviewShowcase />
                  <BootcampSpotlight />
                </>
              }
            />

            {/* Other Pages */}
            <Route
              path="/coming-soon/:application_no"
              element={<ComingSoon />}
            />
            <Route
              path="/Seminarregistration"
              element={<SeminarRegistration />}
            />
             <Route path="/internship-register" element={<InternshipRegistration />} />
            <Route path="/internship_course" element={<InternshipCourse />} />
            <Route path="/internship/payment" element={<PaymentPage />} />
            <Route path="/ThankYou" element={<ThankYou />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route path="/return" element={<ReturnPolicy />} />
            <Route path="/paymentt" element={<PaymentPolicy />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/internship_program" element={<Internship />} />
            <Route path="/about-us" element={<WhoWeAre />} />
            <Route path="/hackathon" element={<HackathonPage />} />
            <Route path="/our-program" element={<Programs />} />
            <Route path="/tp" element={<Newpages />} />
            <Route path="/career-details" element={<CareerDetails />} />
            <Route path="/offering" element={<OurOffering />} />
            <Route path="/blogs" element={<Blogs />} />
            {/* <Route path="/contactUs" element={<ContactUs />} /> */}
            <Route path="/refer-and-earn" element={<ReferAndEarn />} />

            {/* Hero flow */}
            <Route path="/" element={<StepperWrapper />}>
              <Route path="registration" element={<Registration />} />
              <Route path="calender" element={<Calender />} />
              <Route path="online-test" element={<OnlineTest />} />
              <Route path="interview" element={<Interview />} />
              <Route path="payment" element={<Payment />} />
              <Route path="offer-letter" element={<Letter />} />
            </Route>
            {/* Admin login */}
            {/* <Route path="/admin" element={<Login />} /> */}
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/admin/login" element={<Login />} />
            {/* Admin dashboard and protected routes */}
            <Route
              path="/admin"
              element={
                sessionStorage.length === 0 ? <Login /> : <AdminLayout />
              }
            >
              {sessData && sessData.role_id === 1 && (
                <>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="users" element={<UserManagement />} />
                  <Route path="courses" element={<Courses />} />
                  <Route path="projects" element={<Projects />} />
                  <Route path="payments" element={<Payments />} />
                  <Route path="assign-pm" element={<AssignPM />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="coupon" element={<CoupanManagment />} />
                  <Route path="sidebar" element={<Sidebar />} />
                  <Route path="topbar" element={<Topbar />} />
                  <Route path="projects/:projectId" element={<ProjectDetails />} />
                 <Route path="projects/:projectId/team/:teamId" element={<TeamTasks/>} />
                   
                </>
              )}

              {/* Mentor Dashboard Routing Start */}
              {sessData && sessData.role_id === 3 && (
                <Route path="mentor">
                  <Route
                    path="mentor-dashboard"
                    element={<MentorDashboard />}
                  />
                  <Route path="materials" element={<MentorMaterials />} />
                  <Route path="sessions" element={<MentorSession />} />
                  <Route path="calendar" element={<MentorCalender />} />
                  <Route path="feedback" element={<MentorFeedback />} />
                </Route>
              )}
              {/* Mentor Dashboard Routing End */}

              {/* Student Dashboard Routing Start */}
              {sessData && sessData.role_id === 2 && sessData.step === 6 && (
                <Route path="student">
                  <Route path="dashboard" element={<StudentDashboard />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="task" element={<Tasks />} />
                  <Route path="placement" element={<PlacementSupport />} />
                </Route>
              )}
              {/* Student Dashboard Routing End */}

            {/* Internship Dashboard Routing Start */}
              {sessData && sessData.role_id === 10 &&  (
                <Route path="internshipstudent">
                  <Route path="dashboard" element={<InternshipDashboard />} />
                  <Route path="student-profile" element={<InternshipProfile />} />
                  <Route path="project-task" element={<ProjectTask />} />
                </Route>
              )}

            {/* Internship Dashboard Routing End */}

              {/* Coordinator Dashboard Routing Start */}
              {sessData && sessData.role_id === 7 && (
                <Route path="coordinator">
                  <Route path="dashboard" element={<CoordinatorDashboard />} />
                  <Route
                    path="college-outreach"
                    element={<CollegeOutreach />}
                  />
                  <Route
                    path="student-onboarding"
                    element={<StudentOnboarding />}
                  />
                  <Route path="followups" element={<FollowUps />} />
                  <Route path="communication" element={<Communication />} />
                  <Route path="eod-reports" element={<EODReports />} />
                  <Route
                    path="feedback-reports"
                    element={<FeedbackReports />}
                  />
                </Route>
              )}
              {/* Coordinator Dashboard Routing End */}

              {sessData && sessData.role_id === 6 && (
                <>
                  <Route path="users" element={<UserManagement />} />
                
                  <Route path="counsellor">
                    <Route path="counsellor-dashboard" element={<CounsellorDashboard />} />
                    <Route path="counsellor-Student" element={<CounsellorStudentManagement />} />
                    <Route path="counsellor-sessions" element={<CounsellingSessions />} />
                    <Route path="counsellor-attendanceandleave" element={<AttendanceAndLeave />} />
                    <Route path="leave-approve-or-reject" element={<CounsellorLeaveDashboard />} />
                    <Route path="counsellor-salarysheet" element={<SalarySheet />} />
                    <Route path="counsellor-report" element={<ReportAndAnalytics />} />
                  </Route>
                </>
              )}
              {/* catch-all for unmatched routes */}

              {sessData && sessData.role_id === 4 && (
                <Route path="employer">
                  <Route path="employer-dashboard"
                    element={<EmployerDashboard />}
                  />
                  <Route path="employer-jobposting" element={<JobPosting />} />
                  <Route path="employer-candidates" element={<Candidates />} />
                  <Route path="employer-support" element={<Support />} /> 
              <Route path="employer-CompanyDashboard" element={<CompanyDashboard />} />
              <Route path="employer-StudentSubmissionsFeedbackPage" element={<StudentSubmissionsFeedbackPage />} />
                </Route>
              )}


              {sessData && sessData.role_id === 5 && (
                <Route path="hr">
                  <Route path="" element={<HRDashboard />} />
                  <Route path="recruitment" element={<Recruitment />} />
                  <Route path="interview" element={<Interviews />} />
                  <Route path="project" element={<ProjectTracking />} />
                  <Route path="drive" element={<PlacementDrives />} />
                  <Route path="offer" element={<OfferManagement/>}/>
                  <Route path="placement" element={<StudentPlacements />} />
                  <Route path="reports" element={<ReportsAnalytics />} />
                  <Route path="notification" element={<NotificationsCommunication />} />
                  <Route path="student" element={<StudentsManagement/>}/>
                </Route>
              )}

              {sessData && sessData.role_id === 8 && (
                <Route path="pm">
                  <Route path="" element={<PMDashboard />} />
                  <Route path="projects" element={<PMProjects/>}/>
                  <Route path="projects" element={<PMProjects />} />
    

                 <Route path="projects/:projectId" element={<PM_ProjectDetails />} />
                  <Route path="manageinternship" element={<PM_InternshipManage/>}/>
                 <Route path="projects/:projectId/team/:teamId" element={<PM_TeamTasks />} />
                  <Route path="submission" element={<PMSubmissions/>}/>
                  <Route path="student" element={<PMStudents />} />
                  <Route path="analyticsboard" element={<PMAnalyticsDashboard />} />
                </Route>
              )}
                <Route path="employee">
                  <Route path="Leaverequest" element={<LeaveRequest />} />
                  <Route path="AttendenceDetails" element={<AttendenceDetails/>}/>
                  <Route path="markAttendence" element={<MarkAttendence/>}/>
                </Route>

              <Route path="*" element={<NoAuth />} />
            </Route>
          </Routes>
        </LayoutWrapper>
      </Router>
    </AuthProvider>
  );
}

export default App;
