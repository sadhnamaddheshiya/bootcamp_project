import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, MessageSquare, Send, Video, X, 
  Github, Calendar, Clock, ThumbsUp, 
  ExternalLink, FileText, Layout, PlayCircle,
  User, Check, Rocket
} from 'lucide-react';
import API from "../../../api";
import { io } from "socket.io-client";
import { useRef } from "react";

const ProjectWorkspace = () => {
  const [activeTab, setActiveTab] = useState('Project');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [requestStatus, setRequestStatus] = useState('none');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [projectData, setProjectData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);
const [newMessage, setNewMessage] = useState("");
const [conversationId, setConversationId] = useState(null);

const socketRef = useRef(null);

  const sessUserData = JSON.parse(sessionStorage.getItem("userData") || "{}");


  useEffect(() => {

    console.log("Session User:", sessUserData);

    if (!sessUserData?.id) {
      setLoading(false);
      return;
    }

    if (sessUserData.role_id !== 10) {
      setLoading(false);
      return;
    }

    loadProject();

  }, []);


  const loadProject = async () => {
    try {

      console.log("Calling API for:", sessUserData.id);

      const res = await API.post("/project/student-project", {
        student_id: Number(sessUserData.id)
      });

      console.log("API Response:", res.data);

      if (res.data.status) {
        setProjectData(res.data.data);
      } else {
        setProjectData(null);
      }
if (res.data.status && res.data.data) {
  setProjectData(res.data.data);

  const convoRes = await API.post("/project/get-conversation", {
    student_id: sessUserData.id,
    project_id: res.data.data.id
  });

  if (convoRes.data.status) {
    setConversationId(convoRes.data.conversation_id);
    setMessages(convoRes.data.messages);
  }
}

    } catch (error) {
      console.error("Project Load Error:", error);
    } finally {
      setLoading(false);
    }
  };
useEffect(() => {

  if (!conversationId) return;

  socketRef.current = io("http://localhost:5000");

  socketRef.current.emit("joinRoom", conversationId);

  socketRef.current.on("receiveMessage", (msg) => {
    setMessages(prev => [...prev, msg]);
  });

  return () => {
    socketRef.current.disconnect();
  };

}, [conversationId]);

const sendMessage = () => {

  if (!newMessage.trim()) return;

  socketRef.current.emit("sendMessage", {
    conversation_id: conversationId,
    sender_id: sessUserData.id,
    message: newMessage
  });

  setNewMessage("");
};

if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center font-bold text-orange-600">
      Loading Project...
    </div>
  );
}

if (!projectData) {
  return (
    <div className="min-h-screen flex items-center justify-center text-gray-400 font-bold">
      No project assigned yet.
    </div>
  );
}

const weeklyProjectTasks = projectData ? [
  {
    week: "Project Overview",
    title: projectData.title,
    status: projectData.stage || "Planning",
    skills: projectData.tech_stack
      ? JSON.parse(projectData.tech_stack).map(t => ({ name: t }))
      : [{ name: projectData.description || "" }]
  }
] : [];

  return (
    <div className="min-h-screen bg-[#fffcf9] relative overflow-x-hidden">
      
      {/* Main Content Area */}
      {/* Added responsive max-width and padding for mobile/desktop */}
      <div className={`w-full max-w-7xl mx-auto p-4 md:p-8 lg:p-12 transition-all duration-500 ${isChatOpen ? 'lg:pr-[400px] opacity-50 blur-[2px]' : ''}`}>
        
        {/* Header Section - Wrapped for mobile */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-10">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight">My Internship</h1>
            <p className="text-gray-400 font-bold text-sm md:text-sm uppercase tracking-widest mt-1">Progress Tracker</p>
          </div>
          
          <button 
            onClick={() => setActiveTab('Submission')}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-orange-500 text-white px-6 md:px-8 py-3.5 rounded-2xl font-black text-sm hover:bg-orange-600 transition-all shadow-lg shadow-orange-100 active:scale-95 group"
          >
            <Rocket size={18} className="group-hover:-translate-y-1 transition-transform" />
            <span>SUBMIT PROJECT</span>
          </button>
        </div>

        {/* Navigation Tabs - Scrollable on very small screens */}
        <div className="flex items-center p-1.5 bg-gray-200/30 rounded-2xl w-full sm:w-fit mb-8 border border-gray-100 overflow-x-auto no-scrollbar">
          {['Project', 'Submission'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 sm:flex-none px-6 md:px-10 py-3 rounded-xl text-sm md:text-sm font-black transition-all whitespace-nowrap ${
                activeTab === tab 
                ? 'bg-white text-orange-600 shadow-md' 
                : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="w-full">
          {activeTab === 'Project' ? (
            <div className="space-y-4 md:space-y-6">
              {weeklyProjectTasks.map((item, index) => (
                <div key={index} className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-orange-50 p-5 md:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex space-x-4 md:space-x-6 items-start">
                    <div className={`mt-1 w-5 h-5 md:w-6 md:h-6 shrink-0 rounded-full border-4 ${item.status === 'Completed' ? 'border-orange-500 bg-orange-500' : 'border-orange-200'}`}></div>
                    <div>
                      <h4 className="text-lg md:text-xl font-black text-gray-800">{item.title}</h4>
                      
                        <p className="text-base md:text-base  text-gray-800">{projectData.description}</p>
                      {/* Subskills wrapped for small screens */}
                      <div className="flex flex-wrap gap-3 md:gap-4 mt-2">
                        {item.skills.map((t, i) => (
                          <span key={i} className="text-[10px] md:text-sm font-bold text-gray-400 flex items-center italic">
                            <PlayCircle size={12} className="mr-1 text-orange-300 shrink-0" /> {t.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-[9px] md:text-[10px] font-black bg-orange-50 text-orange-500 px-3 py-1 rounded-full uppercase self-end md:self-center">
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Submission Page - Adjusted for mobile width */
            <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 border border-orange-100 shadow-sm max-w-2xl mx-auto text-center w-full">
              {!isSubmitted ? (
                <>
                  <div className="bg-orange-50 w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-3xl flex items-center justify-center mx-auto mb-6 text-orange-500">
                    <FileText size={32} />
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-gray-800 mb-2">Final Project Submission</h2>
                  <p className="text-gray-400 font-medium mb-8 md:mb-10 text-sm md:text-sm px-4">Provide your project links below for final review.</p>
                  
                  <div className="space-y-4 text-left">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">GitHub Repository</label>
                      <div className="relative">
                        <Github className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                        <input type="text" placeholder="https://github.com/..." className="w-full bg-gray-50 rounded-2xl py-3 md:py-4 pl-12 pr-4 text-sm md:text-sm font-bold outline-none focus:ring-2 focus:ring-orange-100" />
                      </div>
                    </div>
                    <div className="space-y-2 pb-6 md:pb-8">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Live Demo URL</label>
                      <div className="relative">
                        <ExternalLink className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                        <input type="text" placeholder="https://..." className="w-full bg-gray-50 rounded-2xl py-3 md:py-4 pl-12 pr-4 text-sm md:text-sm font-bold outline-none focus:ring-2 focus:ring-orange-100" />
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsSubmitted(true)}
                      className="w-full bg-orange-500 text-white py-4 md:py-5 rounded-2xl font-black text-sm md:text-sm uppercase tracking-widest shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all active:scale-95"
                    >
                      Confirm Submission
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-6 md:py-10 animate-in zoom-in duration-300">
                  <div className="bg-green-100 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                    <Check size={32} strokeWidth={4} />
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-gray-800 mb-2">Successfully Submitted!</h2>
                  <p className="text-gray-400 font-medium text-sm md:text-sm px-4 md:px-10">Your project has been sent to the manager. You will be notified shortly.</p>
                  <button onClick={() => setIsSubmitted(false)} className="mt-8 text-orange-500 font-black text-[10px] md:text-sm uppercase tracking-widest hover:underline">Edit Submission</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* --- SIDE CHAT PANEL --- */}
      {/* Width adjusted for mobile (w-full on mobile, w-96 on desktop) */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-in-out border-l border-orange-50 ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-orange-50/30">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500 flex items-center justify-center text-white">
              <User size={20} />
            </div>
            <div>
              <p className="font-black text-gray-800 text-sm">Project Manager</p>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></div>
                <span className="text-[10px] font-black text-green-600 uppercase">Available</span>
              </div>
            </div>
          </div>
          <button onClick={() => setIsChatOpen(false)} className="p-2 hover:bg-white rounded-xl text-gray-400">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 h-[calc(100%-180px)] overflow-y-auto space-y-6">
          <div className="bg-orange-50/50 rounded-3xl p-5 border border-orange-100">
            <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-2">Sync Up</p>
            <h5 className="font-black text-gray-800 text-sm md:text-sm mb-4">Stuck on a task? Request a 15-min call.</h5>
            <button 
              onClick={() => setRequestStatus('pending')}
              className="w-full bg-white text-orange-600 border border-orange-100 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center space-x-2"
            >
              <Video size={14} />
              <span>Request Meeting</span>
            </button>
          </div>
          <div className="flex flex-col gap-3 h-full overflow-y-auto">

  {messages.length === 0 ? (
    <div className="text-center text-gray-400 text-sm mt-10">
      No messages yet.
    </div>
  ) : (
    messages.map((msg) => (
      <div
        key={msg.id}
        className={`p-3 rounded-2xl text-sm font-medium max-w-[75%] ${
          msg.sender_id === sessUserData.id
            ? "bg-orange-500 text-white self-end"
            : "bg-gray-200 text-gray-800 self-start"
        }`}
      >
        {msg.message}
      </div>
    ))
  )}

</div>

        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 bg-white border-t border-gray-50">
          <div className="flex items-center space-x-2 bg-gray-50 p-2 rounded-2xl border border-gray-100">
            <input
  value={newMessage}
  onChange={(e) => setNewMessage(e.target.value)}
  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
  placeholder="Type a message..."
  className="flex-1 bg-transparent px-3 py-2 text-sm font-bold outline-none"
/>

<button onClick={sendMessage} className="bg-orange-500 text-white p-2.5 rounded-xl">
  <Send size={16} />
</button>

          </div>
        </div>
      </div>

      {/* --- FLOATING CHAT ICON --- */}
      {/* {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-14 h-14 md:w-16 md:h-16 bg-orange-500 rounded-2xl md:rounded-3xl shadow-xl flex items-center justify-center text-white hover:scale-110 transition-all z-40 group"
        >
          <div className="absolute -top-1 -right-1 bg-red-500 text-[9px] font-black w-5 h-5 rounded-full border-2 border-white flex items-center justify-center shadow-sm">1</div>
          <MessageSquare size={24} className="md:size-28 group-hover:rotate-12 transition-transform" />
        </button>
      )} */}

      {/* --- REFINED FLOATING CHAT ICON --- */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-14 h-14 md:w-16 md:h-16 bg-orange-500 rounded-2xl md:rounded-[1.75rem] shadow-[0_15px_40px_-10px_rgba(249,115,22,0.5)] flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all duration-300 z-40 group"
        >
          {/* Notification Badge with Pulse */}
          <div className="absolute -top-1.5 -right-1.5 flex h-5 w-5 md:h-6 md:w-6">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 md:h-6 md:w-6 bg-red-500 border-2 border-white text-[9px] md:text-[10px] font-black items-center justify-center shadow-sm">
              1
            </span>
          </div>

          {/* Corrected Icon Size */}
          <MessageSquare 
            size={26} 
            className="md:w-7 md:h-7 group-hover:rotate-6 transition-transform duration-300" 
          />
        </button>
      )}

    </div>
  );
};

export default ProjectWorkspace;

