import React, { useState, useEffect } from "react";
import { Mail, Phone, BookOpen, Video, Users, Send, Headphones, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import API from "../../../api";
import { toast } from "react-toastify";

const sectionVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };
const itemVariants = { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }, exit: { opacity: 0, x: 20, transition: { duration: 0.3 } } };
const contentVariants = { hidden: { opacity: 0, height: 0 }, visible: { opacity: 1, height: "auto", transition: { opacity: { duration: 0.3, delay: 0.1 }, height: { duration: 0.4 } } } };

const CATEGORIES = ["Technical Issue", "Account Question", "Billing", "Feature Request", "Job Posting Help", "Candidate Management", "Other"];
const PRIORITIES = ["Low", "Medium", "High", "Urgent"];
const FAQS = [
  {
    question: "How do I create a new job posting?",
    answer:
      "Go to the Job Postings section and click on 'Create New Posting'. Fill in all required details such as title, description, skills, and salary, then publish the job."
  },
  {
    question: "Can I edit a published job posting?",
    answer:
      "Yes. You can edit a published job posting by opening it from the Job Postings list and selecting 'Edit Details'. If changes are not saving, please try again later as temporary server issues may affect updates."
  },
  {
    question: "How do I shortlist candidates?",
    answer:
      "Currently, candidates can be shortlisted individually from the candidate list. Bulk shortlisting is not available yet, but it is planned for a future update."
  },
  {
    question: "Can I schedule interviews?",
    answer:
      "Interview scheduling is not available at the moment. You can contact shortlisted candidates directly via email or phone. Interview scheduling support will be added in a future release."
  }
];

const ChevronDownIcon = ({ isOpen }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transition-transform duration-300 ${isOpen ? 'rotate-180 text-orange-600' : 'rotate-0'}`} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const Support = () => {
    const [tickets, setTickets] = useState([]);

    const fetchTickets = async () => {
        try {
            const userData = sessionStorage.getItem("userData");
            if (!userData) return;

            const employer_id = JSON.parse(userData).id;

            const res = await API.post("/auth/support-ticket", { 
                employer_id: employer_id 
            });
            
            if (res.data.status) {
                setTickets(res.data.data);
            }
        } catch (err) {
            console.error("Fetch Error:", err);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, []);

    return (
        <motion.div initial="hidden" animate="visible" variants={sectionVariants} className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Support Center</h1>
                <p className="text-gray-600 mt-1 mb-8">Get help with your employer account</p>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div className="lg:col-span-2 space-y-8" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                        <SubmitRequestForm refresh={fetchTickets} />
                        <MySupportTickets tickets={tickets} />
                        <FrequentlyAskedQuestions faqs={FAQS} />
                    </motion.div>

                    <motion.div className="lg:col-span-1 space-y-8" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                        <ContactInformation />
                        <HelpResources />
                        <ResponseTime />
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

const SubmitRequestForm = ({ refresh }) => {
    const [formData, setFormData] = useState({
        subject: '',
        category: CATEGORIES[0],
        priority: PRIORITIES[1],
        description: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const userData = sessionStorage.getItem("userData");
            if (!userData) {
                toast.error("User not found. Please login again.");
                return;
            }

            const employer_id = JSON.parse(userData).id;

            const res = await API.post("/auth/support-ticket", {
                ...formData,
                employer_id: employer_id
            });

            if (res.data.status) {
                toast.success("Ticket submitted successfully!");
                setFormData({ subject: '', category: CATEGORIES[0], priority: PRIORITIES[1], description: '' });
                refresh(); 
            }
        } catch (err) {
            toast.error("Submission failed.");
            console.error("Submit Error:", err);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center space-x-3 mb-4">
                <div className="bg-orange-500 p-2 rounded-md"><MessageSquare className="w-6 h-6 text-white" /></div>
                <h2 className="text-xl font-semibold text-gray-800">Submit a Support Request</h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block">
                    <span className="text-gray-700 font-medium">Subject *</span>
                    <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Brief description" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-orange-500" required />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                        <span className="text-gray-700 font-medium">Category *</span>
                        <select name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 p-2 border bg-white">
                            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </label>
                    <label className="block">
                        <span className="text-gray-700 font-medium">Priority</span>
                        <select name="priority" value={formData.priority} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 p-2 border bg-white">
                            {PRIORITIES.map(prio => <option key={prio} value={prio}>{prio}</option>)}
                        </select>
                    </label>
                </div>
                <label className="block">
                    <span className="text-gray-700 font-medium">Description *</span>
                    <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Detail your issue..." rows="4" className="mt-1 block w-full rounded-md border-gray-300 p-2 border resize-y" required></textarea>
                </label>
                <button type="submit" className="w-full flex justify-center items-center py-2 px-4 rounded-md text-white bg-orange-600 hover:bg-orange-700 transition">
                    <Send className="w-5 h-5 mr-2 "/> Submit Request
                </button>
            </form>
        </div>
    );
};


const MySupportTickets = ({ tickets }) => {
    const getBadgeStyle = (value) => {
        const v = value?.toLowerCase();
        if (v === 'resolved') return 'bg-green-100 text-green-800';
        if (v === 'open') return 'bg-yellow-100 text-yellow-800';
        if (v === 'in progress' || v === 'in_progress') return 'bg-blue-100 text-blue-800';
        if (v === 'urgent' || v === 'high') return 'bg-red-100 text-red-800';
        return 'bg-gray-100 text-gray-700';
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">My Support Tickets</h2>
            <div className="space-y-4">
                <AnimatePresence>
                    {tickets && tickets.length > 0 ? (
                        tickets.map((ticket, index) => (
                            <motion.div key={ticket.id} variants={itemVariants} initial="hidden" animate="visible" exit="exit" transition={{ delay: index * 0.1 }} className="border border-gray-200 p-4 rounded-md hover:shadow-md transition duration-200">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-medium text-gray-800 pr-4 break-words">{ticket.subject}</h3> 
                                    <div className="flex space-x-2 text-xs font-medium shrink-0">
                                        <span className={`px-2 py-0.5 rounded-full ${getBadgeStyle(ticket.ticket_status)} capitalize`}>
                                            {ticket.ticket_status?.replace('_', ' ')}
                                        </span>
                                        <span className={`px-2 py-0.5 rounded-full ${getBadgeStyle(ticket.priority)} capitalize`}>
                                            {ticket.priority}
                                        </span>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 mb-3">{ticket.description}</p>
                                <div className="flex items-center text-xs text-gray-500 space-x-4">
                                    <span>{new Date(ticket.created_at).toLocaleDateString()}</span>
                                    <span className="font-semibold">{ticket.category}</span>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <p className="text-gray-500 text-center py-4">No tickets found.</p>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

const FrequentlyAskedQuestions = ({ faqs }) => {
    const [openIndex, setOpenIndex] = useState(null); 
    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center space-x-2 mb-6"><span className="text-xl text-orange-500 font-bold">?</span><h2 className="text-xl font-semibold text-gray-800">Frequently Asked Questions</h2></div>
            <div className="space-y-3">
                {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200 last:border-b-0">
                        <button className="w-full flex justify-between items-center py-3 text-left text-gray-700 hover:text-orange-600 transition" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                            <span className="font-medium">{faq.question}</span>
                            <ChevronDownIcon isOpen={openIndex === index} />
                        </button>
                        <AnimatePresence>
                            {openIndex === index && (
                                <motion.div key="content" initial="hidden" animate="visible" exit="hidden" variants={contentVariants} className="overflow-hidden">
                                    <div className="pb-3 text-sm text-gray-600 leading-relaxed">
                                        {faq.answer}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </div>
    );
};

const ContactInformation = () => (
    <div style={{ background: 'linear-gradient(111.7deg, rgba(255, 191, 146, 0.2) 0%, rgba(255, 192, 147, 0.2)75%, rgba(225, 135, 249, 0.2) 100%)', backgroundColor: '#f8f4f2' }} className=" p-4 rounded-lg shadow">
        <div className="flex items-center space-x-2 mb-4"><Headphones className='w-5 h-5 text-orange-600'/><h3 className="text-lg font-semibold text-gray-800">Contact Information</h3></div>
        <div className="space-y-3 ">
            <div className="flex items-center space-x-3"><div className='bg-gray-50 p-2 rounded-md' ><Mail className="w-5 h-5 text-orange-500" /></div><div><p className="text-sm font-medium text-gray-800">Email Support</p><p className="text-sm text-gray-600">support@buildupbootcamp.com</p></div></div>
            <div className="flex items-center space-x-3"><div className='bg-gray-50 p-2 rounded-md'><Phone className="w-5 h-5 text-orange-500" /></div><div><p className="text-sm font-medium text-gray-800">Phone Support</p><p className="text-sm text-gray-600">+1 (555) 123-4567</p></div></div>
        </div>
    </div>
);

const HelpResources = () => (
    <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Help Resources</h3>
        <ul className="space-y-3">
            <li className="flex items-center space-x-3"><BookOpen className="w-5 h-5 text-green-600" /><div><p className="font-medium text-gray-700">Documentation</p></div></li>
            <li className="flex items-center space-x-3"><Video className="w-5 h-5 text-blue-600" /><div><p className="font-medium text-gray-700">Video Tutorials</p></div></li>
            <li className="flex items-center space-x-3"><Users className="w-5 h-5 text-purple-600" /><div><p className="font-medium text-gray-700">Community Forum</p></div></li>
        </ul>
    </div>
);

const ResponseTime = () => (
    <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Response Time</h3>
        <div className="space-y-2">
            {[{p:"Urgent", t:"2-4 hours"}, {p:"High", t:"4-8 hours"}, {p:"Medium", t:"12-24 hours"}, {p:"Low", t:"24-48 hours"}].map((item) => (
                <div key={item.p} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{item.p}</span><span className="font-medium text-gray-800">{item.t}</span>
                </div>
            ))}
        </div>
    </div>
);

export default Support;