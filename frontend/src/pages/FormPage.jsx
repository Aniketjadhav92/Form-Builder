import React, { useState, useRef, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  Settings,
  Eye,
  FileText,
  LayoutTemplate,
  Download,
  Plus,
  Type,
  Mail,
  AlignLeft,
  CheckSquare,
  Trash2,
  GripVertical,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  ChevronRight,
  Palette,
  Sparkles,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  List,
  Table,
  Image as ImageIconLucide,
  Code,
  FileText as FileIcon,
  Quote,
  Columns,
  Calendar,
  Layers,
  Film,
  Volume2,
  ToggleLeft,
  Minus,
  Search,
  ArrowDown,
  ArrowUp,
  Copy,
  AlignCenter,
  AlignRight,
  Maximize2,
  Minimize2,
  Upload,
  Smartphone,
  Monitor,
  CheckCircle2,
  ShieldCheck,
  Sparkle,
  Lock
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "@/lib/api";

const OPTION_TYPES = ["radio", "checkbox", "dropdown", "multi-select", "ranking"];
const MULTI_TYPES = ["checkbox", "multi-select", "ranking"];

const FONT_STACKS = {
  Lexend: "Lexend, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
  Inter: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
  Roboto: "Roboto, ui-sans-serif, system-ui, 'Segoe UI', Arial, sans-serif",
  Poppins: "Poppins, ui-sans-serif, system-ui, 'Segoe UI', sans-serif",
  System: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
};

const numPx = (v, d) => parseInt(v, 10) || d;

const isHexDark = (hex) => {
  if (!hex || typeof hex !== "string") return false;
  let c = hex.replace("#", "").trim();
  if (c.length === 3) c = c.split("").map((x) => x + x).join("");
  if (c.length !== 6) return false;
  const r = parseInt(c.slice(0, 2), 16) || 0;
  const g = parseInt(c.slice(2, 4), 16) || 0;
  const b = parseInt(c.slice(4, 6), 16) || 0;
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
};

const readAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

/* ------------------------------------------------------------------ */
/*  Templates catalog (module level so it is not rebuilt every render) */
/* ------------------------------------------------------------------ */

const unsplash = (photo) => `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=600&q=80`;

const tpl = (id, category, title, creator, downloads, photo, description, subDescription, footerDescription, buttonText, blocks) => ({
  id,
  category,
  title,
  creator,
  downloads,
  imageUrl: unsplash(photo),
  description,
  subDescription,
  footerDescription,
  buttonText,
  blocks: blocks.map(([type, label], i) => ({ id: i + 1, type, label, value: "" }))
});

const TEMPLATES_CATALOG = [
  tpl("registration", "Creators", "Registration Form Template", "Marie Martens", "108115", "1517245386807-bb43f82c33c4",
    "This Registration Form Template allows you to collect registrations in a clear and structured way for events, programs, or online access.",
    "The template includes common registration form fields such as name, email address, professional information, and can be easily customized.",
    "This free registration form template helps you manage signups efficiently and reduce manual follow up.", "Register",
    [["heading2", "Let's start with your personal details"], ["text", "First Name *"], ["text", "Last Name *"], ["email", "Email address *"], ["text", "Phone number *"], ["heading2", "Where do you work? *"], ["text", "Company"], ["text", "Job Title *"]]),
  tpl("contact", "Personal", "Contact Form Template", "Marie Martens", "97175", "1516321318423-f06f85e504b3",
    "This Contact Form Template lets visitors and customers get in touch effortlessly with quick inquiry blocks.",
    "Featuring name, phone number, email, and detailed message containers.",
    "Streamline your customer support inbox instantly.", "Submit",
    [["heading2", "Contact form"], ["text", "First Name"], ["text", "Last Name"], ["text", "Phone number"], ["email", "Email"], ["textarea", "Your question"]]),
  tpl("lead-generation", "Marketing", "Lead Generation Form Template", "Marie Martens", "64517", "1460925895917-afdab827c52f",
    "Capture inbound leads and grow your subscriber base with high conversion layouts.",
    "Includes clean contact fields and customized value propositions.",
    "Turn traffic into pipeline.", "Give it to me",
    [["heading2", "Lead generation form"], ["text", "First name"], ["text", "Last name"], ["email", "Email"]]),
  tpl("customer-feedback", "Product", "Customer Feedback Form Template", "Marie Martens", "36213", "1551836022-d5d88e9218df",
    "Collect precise ratings and feedback across your product pages and onboarding flows.",
    "Designed for product managers and customer success teams.",
    "Build what your users actually want.", "Send feedback",
    [["heading2", "Feedback form"], ["text", "How would you rate us on the landing page?"], ["text", "How would you rate onboarding?"], ["textarea", "Anything else you'd like to say?"]]),
  tpl("trivia", "Personal", "Online Trivia Quiz Template", "Marie Martens", "30467", "1606326608606-aa0b62935f2b",
    "Engage your community with interactive multiple-choice trivia and instant quizzes.",
    "Fully customizable blocks with image supports and emoji options.",
    "Boost engagement on social channels.", "Submit quiz",
    [["heading2", "Online Trivia Quiz"], ["checkbox", "Tiny shrimps 🦐"], ["checkbox", "Red berries 🍓"], ["checkbox", "Spicy peppers 🌶️"]]),
  tpl("web-project", "Office", "Web Project Intake Questionnaire", "Andrea Grasso", "29796", "1507238691740-187a5b1d37b8",
    "Gather critical project assets and specifications before kickoff.",
    "Professional dark theme aesthetic layout.",
    "Streamline client onboarding.", "Submit intake",
    [["heading2", "Web Project Intake Questionnaire"], ["text", "First Name"], ["text", "Last Name"], ["email", "Email Address"]]),
  tpl("personality-quiz", "Personal", "Personality Quiz Template", "Marie Martens", "27399", "1543269865-cbf427effbad",
    "Find out what makes your audience tick with fun interactive branching quiz questions.",
    "Engaging layouts tailored for viral reach.",
    "Delight your visitors instantly.", "See results",
    [["heading2", "What's your go-to superfood?"], ["checkbox", "Blueberries"], ["checkbox", "Avocado"]]),
  tpl("customer-satisfaction", "Product", "Customer Satisfaction Survey Template", "Marie Martens", "22172", "1573496359142-b8d87734a5a2",
    "Measure CSAT scores and collect actionable feedback seamlessly.",
    "Simple and structured rating scales.",
    "Improve customer retention metrics.", "Submit survey",
    [["heading2", "Customer satisfaction"], ["checkbox", "How often do you use the product or service?"], ["text", "How satisfied are you with the overall quality?"]]),
  tpl("job-application", "HR", "Job Application Template", "Fabio Basile", "19627", "1586281380349-632531db7ed4",
    "Hiring top talent? Use this template to collect resumes, cover letters, and applicant details.",
    "Streamlined applicant tracking workflow.",
    "Find your next star employee faster.", "Apply now",
    [["heading2", "Job application"], ["text", "Full Name"], ["email", "Email Address"], ["textarea", "Cover Letter / Statement"]]),
  tpl("event-feedback", "Creators", "Event Feedback Form Template", "Marie Martens", "18450", "1511578314322-379afb476865",
    "Collect reviews and ratings after webinars, workshops, or physical conferences.",
    "Understand attendee sentiment instantly.",
    "Make your next event even better.", "Submit review",
    [["heading2", "Event Feedback"], ["text", "How would you rate the speaker sessions?"], ["textarea", "What was your biggest takeaway?"]]),
  tpl("newsletter-signup", "Marketing", "Newsletter Subscription Template", "Template Author", "15920", "1563986768609-322da13575f3",
    "Grow your email audience with minimalist, high-converting subscription blocks.",
    "Frictionless sign-up flow.",
    "Build your creator business.", "Subscribe",
    [["heading2", "Join our weekly newsletter"], ["text", "Your Name"], ["email", "Your Email Address"]]),
  tpl("support-ticket", "Office", "Support Ticket Form", "Template Author", "14210", "1486312338219-ce68d2c6f44d",
    "Log customer issues with severity ratings, attachments, and order IDs.",
    "Keep your help desk organized.",
    "Resolve tickets faster.", "Create ticket",
    [["heading2", "Submit a support ticket"], ["email", "Your Email"], ["text", "Order ID or Account Number"], ["textarea", "Describe the issue"]]),
  tpl("bug-report", "Product", "Bug Report Template", "Template Author", "12800", "1555066931-4365d14bab8c",
    "Empower QA testers and users to report software bugs with reproducible steps.",
    "Detailed issue logging structure.",
    "Ship cleaner code.", "Submit bug",
    [["heading2", "Report a Bug"], ["text", "Bug Title / Summary"], ["textarea", "Steps to reproduce"]]),
  tpl("sponsorship-request", "Marketing", "Sponsorship Request Form", "Template Author", "11500", "1556761175-b413da4baf72",
    "Evaluate inbound partnership and sponsorship opportunities efficiently.",
    "Budget and timeline collection.",
    "Monetize your content.", "Send proposal",
    [["heading2", "Sponsorship Inquiry"], ["text", "Company / Brand Name"], ["email", "Contact Email"], ["textarea", "Proposed budget & partnership goals"]]),
  tpl("podcast-guest", "Creators", "Podcast Guest Application", "Template Author", "10240", "1478737270239-2f02b77fc618",
    "Screen podcast guest pitches, topics, and promotional links.",
    "Streamline guest booking.",
    "Produce amazing episodes.", "Apply as guest",
    [["heading2", "Podcast Guest Pitch"], ["text", "Full Name & Bio"], ["text", "Proposed Episode Topic"], ["email", "Email Address"]]),
  tpl("course-evaluation", "Creators", "Course Evaluation Form", "Template Author", "9810", "1524178232363-1fb2b075b655",
    "Gather feedback from students on online courses and training materials.",
    "Measure educational impact and satisfaction.",
    "Improve curriculum quality.", "Submit evaluation",
    [["heading2", "Course Evaluation"], ["text", "Course Name"], ["textarea", "What module did you find most valuable?"]]),
  tpl("client-onboarding", "Office", "Client Onboarding Questionnaire", "Template Author", "9540", "1552581234-26160f608093",
    "Collect essential credentials, access, and brand guidelines from new agency clients.",
    "Kick off projects smoothly.",
    "Avoid back-and-forth emails.", "Submit details",
    [["heading2", "Client Onboarding"], ["text", "Business Name"], ["text", "Website URL"], ["textarea", "Main project goals"]]),
  tpl("social-giveaway", "Marketing", "Social Media Giveaway Form", "Template Author", "9120", "1611162617474-5b21e879e113",
    "Run viral sweepstakes and giveaways with proof of share submissions.",
    "Grow your social following rapidly.",
    "Collect valid entry data.", "Enter giveaway",
    [["heading2", "Giveaway Entry Form"], ["text", "Instagram or Twitter Handle"], ["email", "Email Address"]]),
  tpl("beta-tester", "Product", "Beta Tester Application", "Template Author", "8760", "1531482615713-2afd69097998",
    "Recruit power users to test upcoming software releases and features.",
    "Device specs and technical background collection.",
    "Build a loyal tester community.", "Apply for beta",
    [["heading2", "Beta Tester Application"], ["text", "Operating System & Device"], ["textarea", "Why do you want early access?"]]),
  tpl("freelance-proposal", "Office", "Freelance Project Proposal Request", "Template Author", "8410", "1454165804606-c3d57bc86b40",
    "Qualify inbound freelance leads with scope and budget questionnaires.",
    "Filter out low-budget inquiries.",
    "Land high-paying clients.", "Request proposal",
    [["heading2", "Project Scope & Proposal"], ["text", "Estimated Budget Range"], ["textarea", "Project timeline and deliverables"]]),
  tpl("employee-satisfaction", "HR", "Employee Satisfaction Survey", "Template Author", "7990", "1522071820081-009f0129c71c",
    "Measure team morale, company culture, and workplace well-being anonymously.",
    "Foster an open and supportive workplace.",
    "Improve employee retention.", "Submit feedback",
    [["heading2", "Employee Pulse Survey"], ["text", "How supported do you feel by your manager?"], ["textarea", "What can we improve?"]]),
  tpl("performance-review", "HR", "Performance Review Form", "Template Author", "7530", "1573497019940-1c28c88b4f3e",
    "Structured self-evaluations and peer reviews for quarterly check-ins.",
    "Track career growth and key milestones.",
    "Streamline reviews.", "Submit review",
    [["heading2", "Performance Review"], ["text", "Employee Name"], ["textarea", "Key achievements this quarter"]]),
  tpl("time-off-request", "HR", "Time Off Request Form", "Template Author", "7210", "1506784983877-45594efa4cbe",
    "Manage vacation days, sick leaves, and personal time-off requests seamlessly.",
    "Automate calendar approvals.",
    "Keep track of team availability.", "Submit request",
    [["heading2", "Time Off Request"], ["text", "Dates requested"], ["textarea", "Reason for time off"]]),
  tpl("remote-work-setup", "HR", "Remote Work Setup Request", "Template Author", "6890", "1593062096033-9a26b09da705",
    "Approve ergonomic equipment, monitors, and home office stipends.",
    "Equip your remote workforce.",
    "Streamline equipment ordering.", "Submit request",
    [["heading2", "Remote Setup Stipend"], ["text", "Item requested"], ["text", "Estimated Cost"]]),
  tpl("exit-interview", "HR", "Exit Interview Survey", "Template Author", "6450", "1521791136064-7986c2920216",
    "Gather constructive feedback from departing employees to improve retention.",
    "Confidential feedback collection.",
    "Understand turnover drivers.", "Submit exit form",
    [["heading2", "Exit Interview"], ["textarea", "Primary reason for leaving"], ["textarea", "Suggestions for company culture"]]),
  tpl("webinar-registration", "Marketing", "Webinar Registration Form", "Template Author", "6120", "1515187029135-18ee286d815b",
    "Sign up attendees for live educational webinars and virtual masterclasses.",
    "Automate reminders and ticket access.",
    "Drive event attendance.", "Save my seat",
    [["heading2", "Webinar Sign Up"], ["text", "Full Name"], ["email", "Email Address"]]),
  tpl("workshop-rsvp", "Creators", "Workshop RSVP Form", "Template Author", "5980", "1531482615713-2afd69097998",
    "Collect RSVPs and dietary needs for physical community workshops.",
    "Accurate headcount tracking.",
    "Manage event logistics easily.", "RSVP Now",
    [["heading2", "Workshop RSVP"], ["text", "Your Name"], ["checkbox", "Will you attend in person?"]]),
  tpl("hackathon-registration", "Creators", "Hackathon Registration Form", "Template Author", "5740", "1504384308090-c894fdcc538d",
    "Register solo hackers or entire teams for coding competitions and hackathons.",
    "Team roster and skill level collection.",
    "Organize memorable tech events.", "Register team",
    [["heading2", "Hackathon Registration"], ["text", "Team Name"], ["text", "Team Lead Email"]]),
  tpl("conference-ticket", "Creators", "Conference Ticket Order Form", "Template Author", "5420", "1475721027785-f74eccf877e2",
    "Sell tickets or register attendees for multi-day professional conferences.",
    "Tiered ticket passes and workshop add-ons.",
    "Seamless check-in management.", "Buy ticket",
    [["heading2", "Conference Pass Registration"], ["text", "Attendee Name"], ["email", "Ticket Delivery Email"]]),
  tpl("volunteer-application", "Personal", "Volunteer Application Form", "Template Author", "5190", "1559027615-cd4628902d4a",
    "Onboard passionate volunteers for non-profits, charities, and community events.",
    "Availability and skill matching.",
    "Mobilize community support.", "Become a volunteer",
    [["heading2", "Volunteer Sign Up"], ["text", "Full Name"], ["textarea", "Areas of interest / Skills"]]),
  tpl("product-preorder", "Marketing", "Product Pre-Order Form", "Template Author", "4920", "1523275335684-37898b6baf30",
    "Secure early reservations and deposits for upcoming hardware or product launches.",
    "Validate market demand instantly.",
    "Boost pre-launch revenue.", "Pre-order now",
    [["heading2", "Pre-Order Reservation"], ["text", "Shipping Address"], ["email", "Confirmation Email"]]),
  tpl("ecommerce-return", "Product", "E-Commerce Return Request", "Template Author", "4710", "1472851294608-062f824d29cc",
    "Streamline merchandise returns, exchanges, and refund processing.",
    "Order number and reason tracking.",
    "Keep customers happy.", "Submit return",
    [["heading2", "Return & Exchange Portal"], ["text", "Order Number"], ["textarea", "Reason for return"]]),
  tpl("affiliate-application", "Marketing", "Affiliate Program Application", "Template Author", "4500", "1557804506-669a67965ba0",
    "Screen prospective affiliate partners, influencers, and brand promoters.",
    "Traffic source and audience size vetting.",
    "Scale your affiliate network.", "Join affiliate program",
    [["heading2", "Affiliate Application"], ["text", "Website / Social Media Profile"], ["textarea", "How do you plan to promote us?"]]),
  tpl("brand-ambassador", "Marketing", "Brand Ambassador Intake Form", "Template Author", "4280", "1515378791036-0648a3ef77b2",
    "Recruit student ambassadors and content creators for your brand.",
    "Engagement metrics collection.",
    "Build grassroots brand awareness.", "Apply now",
    [["heading2", "Brand Ambassador Application"], ["text", "Instagram / TikTok Handle"], ["textarea", "Tell us about yourself"]]),
  tpl("pricing-calculator", "Marketing", "Pricing Calculator Quote Form", "Template Author", "4100", "1554224155-8d04cb21cd6c",
    "Provide instant custom pricing estimates based on selected add-ons and scope.",
    "Interactive quote generation.",
    "Close enterprise deals faster.", "Get custom quote",
    [["heading2", "Instant Quote Calculator"], ["text", "Project Scope & Requirements"], ["email", "Where should we send the quote?"]]),
  tpl("restaurant-reservation", "Personal", "Restaurant Table Reservation", "Template Author", "3950", "1517248135467-4c7edcad34c4",
    "Accept table bookings, party sizes, and dietary requests for dining.",
    "Manage seating schedules effortlessly.",
    "Delight hungry guests.", "Book table",
    [["heading2", "Table Reservation"], ["text", "Party Size"], ["text", "Date & Time"]]),
  tpl("hotel-booking", "Personal", "Hotel Booking Inquiry Form", "Template Author", "3720", "1566073771259-6a8506099945",
    "Handle room reservations, check-in dates, and special requests for hospitality.",
    "Seamless reservation workflow.",
    "Maximize occupancy rates.", "Check availability",
    [["heading2", "Hotel Reservation Inquiry"], ["text", "Check-in / Check-out Dates"], ["text", "Room Type"]]),
  tpl("real-estate-viewing", "Office", "Real Estate Viewing Request", "Template Author", "3590", "1560518883-ce09059eeffa",
    "Schedule home viewings and open house tours for real estate agents.",
    "Qualified buyer screening.",
    "Sell properties faster.", "Schedule viewing",
    [["heading2", "Property Viewing Request"], ["text", "Property Address"], ["text", "Preferred Date & Time"]]),
  tpl("interior-design", "Office", "Interior Design Consultation Form", "Template Author", "3420", "1618221195710-dd6b41faaea6",
    "Collect style preferences, room dimensions, and budgets for design projects.",
    "Client style questionnaire.",
    "Create gorgeous spaces.", "Book consultation",
    [["heading2", "Design Consultation Intake"], ["text", "Room type to renovate"], ["textarea", "Describe your aesthetic style"]]),
  tpl("wedding-rsvp", "Personal", "Wedding RSVP Form", "Template Author", "3290", "1519741497674-611481863552",
    "Collect guest attendance, plus-ones, and meal choices for weddings.",
    "Stress-free wedding planning.",
    "Celebrate your special day.", "Send RSVP",
    [["heading2", "Wedding RSVP"], ["text", "Guest Full Name"], ["checkbox", "Will you attend?"]]),
  tpl("birthday-party", "Personal", "Birthday Party Invitation Form", "Template Author", "3100", "1530103862676-de8c9debad1d",
    "Send out interactive invitations and track headcount for birthday celebrations.",
    "Fun party planning workflow.",
    "Throw an unforgettable party.", "RSVP",
    [["heading2", "Birthday Party RSVP"], ["text", "Your Name"], ["text", "Dietary restrictions"]]),
  tpl("personal-training", "Personal", "Personal Training Assessment", "Template Author", "2980", "1517838277536-f5f99be501cd",
    "Evaluate fitness goals, medical history, and workout experience for training clients.",
    "Comprehensive fitness intake.",
    "Transform client health.", "Submit assessment",
    [["heading2", "Fitness Assessment"], ["text", "Primary fitness goal"], ["textarea", "Previous injuries or limitations"]]),
  tpl("nutrition-coaching", "Personal", "Nutrition Coaching Intake Form", "Template Author", "2840", "1498837167922-ddd27525d352",
    "Log dietary habits, allergies, and nutritional goals for coaching clients.",
    "Detailed dietary questionnaire.",
    "Guide healthy eating habits.", "Submit intake",
    [["heading2", "Nutrition Intake Form"], ["textarea", "Typical daily food intake"], ["text", "Food allergies or restrictions"]]),
  tpl("therapy-intake", "Personal", "Therapy Intake Questionnaire", "Template Author", "2710", "1573497620053-ea5300f94f21",
    "Secure and confidential intake form for mental health practitioners and therapists.",
    "HIPAA-ready structure.",
    "Support client well-being.", "Submit questionnaire",
    [["heading2", "Confidential Intake Form"], ["text", "Emergency Contact Name"], ["textarea", "What brings you in today?"]]),
  tpl("pet-adoption", "Personal", "Pet Adoption Application Form", "Template Author", "2590", "1543466835-00a7907e9de1",
    "Screen prospective pet owners for animal shelters and rescue organizations.",
    "Housing and pet experience vetting.",
    "Find rescue pets loving homes.", "Apply to adopt",
    [["heading2", "Pet Adoption Application"], ["text", "Do you own or rent your home?"], ["textarea", "Experience with pets"]]),
  tpl("driving-lesson", "Personal", "Driving Lesson Booking Form", "Template Author", "2420", "1449965408869-eaa3f722e40d",
    "Book driving instruction slots and package deals for driving schools.",
    "License and scheduling workflow.",
    "Teach safe driving skills.", "Book lesson",
    [["heading2", "Driving Lesson Booking"], ["text", "Learner Permit Number"], ["text", "Preferred Lesson Time"]]),
  tpl("photography-booking", "Creators", "Photography Session Booking", "Template Author", "2310", "1516035069371-29a1b244cc32",
    "Book portrait, wedding, and commercial photography sessions.",
    "Location and package selection.",
    "Capture stunning moments.", "Book session",
    [["heading2", "Photography Booking"], ["text", "Session Type (Portrait/Wedding)"], ["text", "Preferred Date"]]),
  tpl("music-lesson", "Creators", "Music Lesson Enrollment Form", "Template Author", "2190", "1511671782779-c97d3d27a1d4",
    "Enroll students in guitar, piano, vocal, and music theory lessons.",
    "Instrument and skill level intake.",
    "Inspire musical talent.", "Enroll now",
    [["heading2", "Music Lesson Enrollment"], ["text", "Instrument of Interest"], ["text", "Student Age & Experience"]]),
  tpl("it-helpdesk", "Office", "IT Help Desk Request Form", "Template Author", "2050", "1526374965328-7f61d4dc18c5",
    "Internal IT ticket logging for hardware failures, software access, and wifi issues.",
    "Rapid IT support routing.",
    "Keep internal systems running.", "Submit IT ticket",
    [["heading2", "IT Help Desk Ticket"], ["text", "Employee Name & Department"], ["textarea", "Describe technical problem"]]),
  tpl("software-license", "Office", "Software License Request Form", "Template Author", "1920", "1551288049-bebda4e38f71",
    "Request licenses for developer tools, SaaS subscriptions, and design software.",
    "Budget approval workflow.",
    "Manage software procurement.", "Request license",
    [["heading2", "Software License Request"], ["text", "Software Tool Name"], ["textarea", "Business justification"]]),
  tpl("hardware-inventory", "Office", "Hardware Inventory Survey", "Template Author", "1810", "1581091226825-a6a2a5aee158",
    "Audit office laptops, peripherals, and equipment across remote and hybrid staff.",
    "Asset tracking questionnaire.",
    "Maintain accurate inventory.", "Submit survey",
    [["heading2", "Hardware Inventory Audit"], ["text", "Laptop Serial Number"], ["checkbox", "Do you have working peripherals?"]])
];

const TEMPLATE_CATEGORIES = ["All", "Creators", "Product", "Marketing", "HR", "Office", "Personal"];

/* ------------------------------------------------------------------ */
/*  Slash command / block catalogs                                    */
/* ------------------------------------------------------------------ */

const QUESTION_BLOCKS = [
  { type: "text", label: "Short answer", icon: Type, description: "Single line input for names or quick responses", category: "Questions" },
  { type: "textarea", label: "Long answer", icon: AlignLeft, description: "Multi-line text area for detailed responses", category: "Questions" },
  { type: "radio", label: "Multiple choice", icon: CheckSquare, description: "Select one option from a list", category: "Questions" },
  { type: "checkbox", label: "Checkboxes", icon: CheckSquare, description: "Select multiple options", category: "Questions" },
  { type: "dropdown", label: "Dropdown", icon: ChevronRight, description: "Select from a dropdown menu", category: "Questions" },
  { type: "multi-select", label: "Multi-select", icon: Layers, description: "Select multiple items from dropdown", category: "Questions" },
  { type: "number", label: "Number", icon: Heading1, description: "Numeric input field", category: "Questions" },
  { type: "email", label: "Email", icon: Mail, description: "Validated email address collector", category: "Questions" },
  { type: "link", label: "Link", icon: ArrowRight, description: "Website URL input", category: "Questions" },
  { type: "file", label: "File upload", icon: Upload, description: "Upload documents or files", category: "Questions" },
  { type: "date", label: "Date", icon: Calendar, description: "Date picker field", category: "Questions" },
  { type: "time", label: "Time", icon: Calendar, description: "Time selection field", category: "Questions" },
  { type: "linear-scale", label: "Linear scale", icon: Minus, description: "Rating scale from 1 to 5 or 10", category: "Questions" },
  { type: "matrix", label: "Matrix", icon: Table, description: "Grid of rows and columns", category: "Questions" },
  { type: "rating", label: "Rating", icon: Sparkles, description: "Star or icon rating field", category: "Questions" },
  { type: "payment", label: "Payment", icon: FileIcon, description: "Collect payments via Stripe", category: "Questions" },
  { type: "signature", label: "Signature", icon: Type, description: "Draw or type a signature", category: "Questions" },
  { type: "ranking", label: "Ranking", icon: List, description: "Order items by preference", category: "Questions" }
];

const ADVANCED_BLOCKS = [
  { type: "calculated", label: "Calculated fields", icon: Code, description: "Perform calculations dynamically", category: "Advanced fields" },
  { type: "hidden", label: "Hidden fields", icon: FileText, description: "Pass parameters via URL", category: "Advanced fields" },
  { type: "recaptcha", label: "reCAPTCHA", icon: Check, description: "Bot protection verification", category: "Advanced fields" },
  { type: "country", label: "Respondent's country", icon: Columns, description: "Automatically detect respondent country", category: "Advanced fields" }
];

const MEDIA_BLOCKS = [
  { type: "audio", label: "Audio", icon: Volume2, description: "Embed an audio recording", category: "Embed blocks" },
  { type: "video", label: "Embed anything", icon: Film, description: "Embed video, map, or external content", category: "Embed blocks" },
  { type: "image", label: "Image", icon: ImageIconLucide, description: "Upload or embed an image", category: "Embed blocks" }
];

const LAYOUT_BLOCKS = [
  { type: "heading1", label: "Heading 1", icon: Heading1, description: "Big section heading (#)", category: "Layout blocks" },
  { type: "heading2", label: "Heading 2", icon: Heading2, description: "Medium section heading (##)", category: "Layout blocks" },
  { type: "heading3", label: "Heading 3", icon: Heading3, description: "Small section heading (###)", category: "Layout blocks" },
  { type: "heading4", label: "Heading 4", icon: Heading4, description: "Mini section heading (####)", category: "Layout blocks" },
  { type: "todo", label: "To-do list", icon: List, description: "Track tasks with a to-do list", category: "Layout blocks" },
  { type: "toggle", label: "Toggle list", icon: ToggleLeft, description: "Toggles to hide and show content", category: "Layout blocks" },
  { type: "callout", label: "Callout", icon: FileIcon, description: "Make writing stand out with color", category: "Layout blocks" },
  { type: "quote", label: "Quote", icon: Quote, description: "Capture a quote", category: "Layout blocks" },
  { type: "divider", label: "Divider", icon: Minus, description: "Visually divide blocks", category: "Layout blocks" }
];

const ALL_COMMANDS = [...QUESTION_BLOCKS, ...ADVANCED_BLOCKS, ...MEDIA_BLOCKS, ...LAYOUT_BLOCKS];
const BLOCK_ICON_MAP = ALL_COMMANDS.reduce((acc, c) => ({ ...acc, [c.type]: c.icon }), {});
const QUESTION_TYPE_SET = new Set(QUESTION_BLOCKS.map((q) => q.type));

const PREVIEW_DESCRIPTION = "Please complete all required fields below. Your responses are encrypted and secure.";

/* ------------------------------------------------------------------ */
/*  Phone frame for the mobile preview                                */
/* ------------------------------------------------------------------ */

function PhoneFrame({ scale, screenBg, dark, children }) {
  const W = 390;
  const H = 844;
  const B = 11;
  const fg = dark ? "#ffffff" : "#0f172a";

  return (
    <div style={{ width: (W + B * 2) * scale, height: (H + B * 2) * scale }} className="shrink-0">
      <div
        className="relative bg-slate-900 ring-1 ring-slate-600 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        style={{
          width: W + B * 2,
          height: H + B * 2,
          padding: B,
          borderRadius: 58,
          transform: `scale(${scale})`,
          transformOrigin: "top left"
        }}
      >
        {/* hardware buttons */}
        <span className="absolute -left-[3px] top-[118px] w-[3px] h-[28px] rounded-l bg-slate-600" />
        <span className="absolute -left-[3px] top-[170px] w-[3px] h-[56px] rounded-l bg-slate-600" />
        <span className="absolute -left-[3px] top-[238px] w-[3px] h-[56px] rounded-l bg-slate-600" />
        <span className="absolute -right-[3px] top-[190px] w-[3px] h-[92px] rounded-r bg-slate-600" />

        {/* screen */}
        <div className="relative w-full h-full overflow-hidden" style={{ borderRadius: 47, backgroundColor: screenBg }}>
          {/* status bar */}
          <div
            className="absolute top-0 inset-x-0 z-30 flex items-end justify-between px-8 pb-2"
            style={{ height: 54, backgroundColor: screenBg, color: fg }}
          >
            <span className="text-[15px] font-semibold tracking-tight leading-none">9:41</span>
            <div className="absolute left-1/2 -translate-x-1/2 top-[11px] w-[118px] h-[34px] rounded-full bg-black" />
            <div className="flex items-center gap-1.5">
              <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
                <rect x="0" y="8" width="3" height="4" rx="1" />
                <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                <rect x="10" y="3" width="3" height="9" rx="1" />
                <rect x="15" y="0" width="3" height="12" rx="1" />
              </svg>
              <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M1.5 4.2a10 10 0 0 1 14 0" />
                <path d="M4 7a6.4 6.4 0 0 1 9 0" />
                <circle cx="8.5" cy="10" r="1" fill="currentColor" stroke="none" />
              </svg>
              <div className="relative flex items-center">
                <div className="w-[25px] h-[12px] rounded-[4px] border border-current opacity-90 p-[1.5px]">
                  <div className="w-full h-full rounded-[2px] bg-current" />
                </div>
                <div className="w-[2px] h-[4px] rounded-r bg-current ml-[1px] opacity-70" />
              </div>
            </div>
          </div>

          {/* scrolling page */}
          <div
            className="phone-scroll absolute inset-x-0 overflow-y-auto overscroll-contain"
            style={{ top: 54, bottom: 30 }}
          >
            {children}
          </div>

          {/* home indicator zone */}
          <div className="absolute bottom-0 inset-x-0 z-20" style={{ height: 30, backgroundColor: screenBg }} />
          <div
            className="absolute bottom-[8px] left-1/2 -translate-x-1/2 w-[134px] h-[5px] rounded-full z-30"
            style={{ backgroundColor: fg, opacity: 0.85 }}
          />
        </div>
      </div>
    </div>
  );
}

export default function FormPage() {
  const { formId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");

  const [blocks, setBlocks] = useState([]);

  // Slash Commands Menu State
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const [activeBlockIndex, setActiveBlockIndex] = useState(null);
  const [slashQuery, setSlashQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Question card UI state
  const [showBlockPicker, setShowBlockPicker] = useState(false);
  const [openTypePickerBlockId, setOpenTypePickerBlockId] = useState(null);
  const [openActionBlockId, setOpenActionBlockId] = useState(null);
  const [draggedBlockIndex, setDraggedBlockIndex] = useState(null);
  const [dragOverBlockIndex, setDragOverBlockIndex] = useState(null);

  // Publishing vs respondent submission
  const [isPublishing, setIsPublishing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [publishedUrl, setPublishedUrl] = useState("");
  const [isSubmittedState, setIsSubmittedState] = useState(false);

  // Modals
  const [activeModal, setActiveModal] = useState(null);
  const [previewTemplate, setPreviewTemplate] = useState(null);

  // Live preview (device switcher + interactive testing)
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [previewFormValues, setPreviewFormValues] = useState({});
  const [previewErrors, setPreviewErrors] = useState({});
  const [isPreviewSubmitted, setIsPreviewSubmitted] = useState(false);
  const [previewScale, setPreviewScale] = useState(1);

  // Template gallery
  const [templateSearch, setTemplateSearch] = useState("");
  const [templateCategory, setTemplateCategory] = useState("All");

  // Customizer
  const [isStyleDrawerOpen, setIsStyleDrawerOpen] = useState(false);
  const [styles, setStyles] = useState({
    theme: "Light",
    font: "Lexend",
    background: "#ffffff",
    text: "#0f172a",
    accent: "#2d5bff",
    buttonBgColor: "#2d5bff",
    buttonTextColor: "#ffffff",
    pageWidth: "700px",
    baseFontSize: "16px",
    logoWidth: "80px",
    logoHeight: "80px",
    logoRadius: "9999px",
    logoUrl: "",
    coverHeight: "180px",
    coverUrl: "",
    inputWidth: "100%",
    inputHeight: "42px",
    inputBgColor: "#ffffff",
    inputPlaceholderColor: "#94a3b8",
    inputBorderColor: "#e2e8f0",
    inputBorderWidth: "1px",
    inputRadius: "12px",
    inputMarginBottom: "12px",
    inputHorizontalPadding: "14px",
    buttonWidth: "auto",
    buttonHeight: "36px",
    buttonAlignment: "left",
    buttonFontSize: "13px",
    buttonRadius: "10px",
    buttonVerticalMargin: "12px",
    buttonHorizontalPadding: "14px",
    customCss: "/* Add custom CSS rules here */\n.tally-block {\n  \n}"
  });

  const [formSettings, setFormSettings] = useState({
    collectEmail: true,
    limitOneResponse: false,
    syncToNotion: true,
    redirectUrl: "",
    successMessage: "Your response has been successfully submitted."
  });

  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const logoFileRef = useRef(null);
  const coverFileRef = useRef(null);
  const menuRef = useRef(null);

  const [activeFormId] = useState(() => {
    if (formId && formId !== "new") return formId;
    return Math.random().toString(36).substring(2, 24);
  });

  const [urlToken] = useState(() => {
    const tokenKey = `loya_token_${activeFormId}`;
    let savedToken = localStorage.getItem(tokenKey);
    if (!savedToken) {
      const params = new URLSearchParams(window.location.search);
      savedToken = params.get("t") || Math.random().toString(36).substring(2, 12);
      localStorage.setItem(tokenKey, savedToken);
    }
    return savedToken;
  });

  const [formSuffix] = useState(() => {
    const suffixKey = `loya_form_suffix_${activeFormId}`;
    let saved = localStorage.getItem(suffixKey);
    if (!saved) {
      saved = Math.random().toString(36).substring(2, 6);
      localStorage.setItem(suffixKey, saved);
    }
    return saved;
  });

  const [formSlug, setFormSlug] = useState(() => {
    const slugKey = `loya_form_slug_${activeFormId}`;
    return localStorage.getItem(slugKey) || `untitled-${formSuffix}`;
  });

  useEffect(() => {
    const cleanTitle = (title || "").trim();
    if (!cleanTitle || cleanTitle === "Untitled Form") return;

    const slugKey = `loya_form_slug_${activeFormId}`;
    const baseSlug = cleanTitle.toLowerCase().replace(/[^a-z0-9]/g, "-") || "form";
    const lockedSlug = `${baseSlug}-${formSuffix}`;

    localStorage.setItem(slugKey, lockedSlug);
    setFormSlug(lockedSlug);
  }, [title, activeFormId, formSuffix]);

  useEffect(() => {
    const newPath = `/builder/${activeFormId}/${formSlug}?t=${urlToken}`;
    window.history.replaceState(null, "", newPath);
  }, [activeFormId, formSlug, urlToken]);

  // Close slash menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowSlashMenu(false);
      }
    };
    if (showSlashMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showSlashMenu]);

  const filteredCommands = ALL_COMMANDS.filter(
    (c) =>
      c.label.toLowerCase().includes(slashQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(slashQuery.toLowerCase())
  );

  // Keep the highlighted slash command visible while navigating with arrow keys
  useEffect(() => {
    if (!showSlashMenu) return;
    const el = document.querySelector(`[data-slash-index="${selectedIndex}"]`);
    if (el) el.scrollIntoView({ block: "nearest" });
  }, [selectedIndex, showSlashMenu]);

  // Close the per-question action row when tapping elsewhere (touch devices)
  useEffect(() => {
    if (openActionBlockId === null) return undefined;
    const closeActionsOutside = (event) => {
      if (
        !event.target.closest("[data-question-action-controls]") &&
        !event.target.closest("[data-question-drag-handle]")
      ) {
        setOpenActionBlockId(null);
      }
    };
    document.addEventListener("pointerdown", closeActionsOutside);
    return () => document.removeEventListener("pointerdown", closeActionsOutside);
  }, [openActionBlockId]);

  // Preview modal: fit the phone to the viewport + Escape to close
  useEffect(() => {
    if (activeModal !== "preview") return undefined;
    const calc = () => {
      const byHeight = (window.innerHeight - 190) / 866;
      const byWidth = (window.innerWidth - 32) / 412;
      setPreviewScale(Math.max(0.45, Math.min(1, byHeight, byWidth)));
    };
    const onKey = (e) => {
      if (e.key === "Escape") closePreview();
    };
    calc();
    window.addEventListener("resize", calc);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", calc);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeModal, previewDevice]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedDraft = localStorage.getItem("pendingPublishDraft");
    const pendingTemplate = localStorage.getItem("pendingTemplate");

    if (token && savedDraft) {
      const parsedDraft = JSON.parse(savedDraft);
      setTitle(parsedDraft.title);
      setBlocks(parsedDraft.blocks || []);
      if (parsedDraft.settings) setFormSettings(parsedDraft.settings);
      if (parsedDraft.styles) setStyles(parsedDraft.styles);

      localStorage.removeItem("pendingPublishDraft");
    }
    if (token && pendingTemplate && !location.state?.template) {
      try {
        const template = JSON.parse(pendingTemplate);
        setTitle(template.title || "Untitled Form");
        setBlocks((template.blocks || []).map((block, index) => ({ ...block, id: block.id || `${Date.now()}-${index}`, value: "" })));
      } catch {
        // Ignore malformed temporary handoff data and keep a blank builder.
      } finally {
        localStorage.removeItem("pendingTemplate");
      }
    }
  }, [location.state]);

  useEffect(() => {
    const template = location.state?.template;
    if (!template) return;
    setTitle(template.title || "Untitled Form");
    setBlocks((template.blocks || []).map((block, index) => ({ ...block, id: block.id || `${Date.now()}-${index}`, value: "" })));
    navigate(location.pathname, { replace: true, state: null });
  }, []);

  const filteredTemplates = TEMPLATES_CATALOG.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(templateSearch.toLowerCase()) ||
      t.creator.toLowerCase().includes(templateSearch.toLowerCase());
    const matchesCategory = templateCategory === "All" || t.category === templateCategory;
    return matchesSearch && matchesCategory;
  });

  const isDark = styles.theme === "Dark" || isHexDark(styles.background);
  const fontFamily = FONT_STACKS[styles.font] || FONT_STACKS.Lexend;

  const updateStyle = (key, value) => {
    if (key === "theme") {
      if (value === "Dark") {
        setStyles((prev) => ({
          ...prev,
          theme: value,
          background: "#0f172a",
          text: "#f8fafc",
          inputBgColor: "#1e293b",
          inputBorderColor: "#334155"
        }));
      } else {
        setStyles((prev) => ({
          ...prev,
          theme: value,
          background: "#ffffff",
          text: "#0f172a",
          inputBgColor: "#ffffff",
          inputBorderColor: "#e2e8f0"
        }));
      }
    } else {
      setStyles((prev) => ({ ...prev, [key]: value }));
    }
  };

  // Data URLs (not blob URLs) so uploads survive drafts, publishing and previews
  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    updateStyle("logoUrl", await readAsDataUrl(file));
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    updateStyle("coverUrl", await readAsDataUrl(file));
  };

  const handleStartFromScratch = () => addNewBlock();

  const handleApplyTemplate = (template) => {
    setTitle(template.title);
    setBlocks(template.blocks.map((b, idx) => ({ ...b, id: Date.now() + idx })));
    setPreviewTemplate(null);
    setActiveModal(null);
    setStatusMessage(`Applied '${template.title}' successfully!`);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target.result.trim();
        let importedBlocks = [];

        if (file.name.endsWith(".json") || content.startsWith("{") || content.startsWith("[")) {
          const parsed = JSON.parse(content);
          const rawList = Array.isArray(parsed) ? parsed : parsed.questions || parsed.blocks || [];

          importedBlocks = rawList.map((item, idx) => ({
            id: Date.now() + idx,
            type: item.type || "text",
            label: item.label || item.question || item.text || `Question ${idx + 1}`,
            value: ""
          }));
        } else {
          const lines = content.split("\n").filter((line) => line.trim() !== "");
          importedBlocks = lines.map((line, idx) => ({
            id: Date.now() + idx,
            type: "text",
            label: line.replace(/,/g, " ").trim(),
            value: ""
          }));
        }

        if (importedBlocks.length > 0) {
          setTitle(`Imported: ${file.name.replace(/\.[^/.]+$/, "")}`);
          setBlocks(importedBlocks);
          setActiveModal(null);
          setStatusMessage(`Successfully imported ${importedBlocks.length} questions from ${file.name}!`);
        } else {
          alert("No questions could be parsed from the uploaded file.");
        }
      } catch (err) {
        alert("Invalid file format. Please ensure valid JSON syntax.");
      }
    };

    reader.readAsText(file);
    e.target.value = "";
  };

  // Shared keyboard handling while the slash menu is open
  const handleSlashNavigation = (e) => {
    if (e.key === "Escape") {
      setShowSlashMenu(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(filteredCommands.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(filteredCommands.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        handleSelectCommand(filteredCommands[selectedIndex].type);
      }
    } else if (e.key === "Backspace") {
      // Deleting the "/" itself closes the menu
      if (slashQuery === "") {
        setShowSlashMenu(false);
      } else {
        setSlashQuery((prev) => prev.slice(0, -1));
        setSelectedIndex(0);
      }
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      setSlashQuery((prev) => prev + e.key);
      setSelectedIndex(0);
    }
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === "/") {
      const rect = e.target.getBoundingClientRect();
      setMenuPosition({ top: rect.bottom + 8, left: rect.left });
      setSlashQuery("");
      setSelectedIndex(0);
      setActiveBlockIndex(null);
      setShowSlashMenu(true);
    } else if (showSlashMenu) {
      handleSlashNavigation(e);
    }
  };

  const handleBlockKeyDown = (e, index) => {
    if (e.key === "/") {
      const rect = e.target.getBoundingClientRect();
      setMenuPosition({ top: rect.bottom + 8, left: rect.left });
      setSlashQuery("");
      setSelectedIndex(0);
      setActiveBlockIndex(index);
      setShowSlashMenu(true);
    } else if (showSlashMenu && activeBlockIndex === index) {
      handleSlashNavigation(e);
    }
  };

  const handleSelectCommand = (type) => {
    setShowSlashMenu(false);
    setSlashQuery("");

    if (type === "ai") {
      setStatusMessage("AI Question Generator triggered successfully!");
      return;
    }
    if (activeBlockIndex !== null && blocks[activeBlockIndex]) {
      changeBlockType(activeBlockIndex, type, true);
    } else {
      setTitle((prev) => prev.replace(/\/[^/]*$/, "").trim());
      addNewBlock(blocks.length, type);
    }
  };

  const addNewBlock = (insertIndex = blocks.length, type = "text") => {
    const hasOptions = OPTION_TYPES.includes(type);
    const newBlock = {
      id: Date.now(),
      type,
      label: "",
      value: "",
      required: false,
      options: hasOptions ? ["Option 1", "Option 2"] : undefined
    };
    const updated = [...blocks];
    updated.splice(insertIndex, 0, newBlock);
    setBlocks(updated);
    setShowSlashMenu(false);
    setShowBlockPicker(false);
  };

  const changeBlockType = (index, type, cleanLabel = false) => {
    setBlocks((prev) =>
      prev.map((b, i) => {
        if (i !== index) return b;
        const next = { ...b, type };
        if (cleanLabel) next.label = (b.label || "").replace(/\/[^/]*$/, "").trim();
        if (OPTION_TYPES.includes(type)) {
          next.options = b.options?.length ? b.options : ["Option 1", "Option 2"];
        }
        return next;
      })
    );
    setOpenTypePickerBlockId(null);
  };

  const updateBlockLabel = (index, newLabel) => {
    setBlocks((prev) => prev.map((b, i) => (i === index ? { ...b, label: newLabel } : b)));
  };


  const toggleRequired = (index) => {
    setBlocks((prev) => prev.map((b, i) => (i === index ? { ...b, required: !b.required } : b)));
  };

  const duplicateBlock = (index) => {
    setBlocks((prev) => {
      const source = prev[index];
      if (!source) return prev;
      const copy = {
        ...source,
        id: Date.now(),
        label: source.label ? `${source.label} (Copy)` : "",
        options: source.options ? [...source.options] : undefined
      };
      const next = [...prev];
      next.splice(index + 1, 0, copy);
      return next;
    });
  };

  const moveBlock = (index, direction) => {
    setBlocks((prev) => {
      const target = direction === "up" ? index - 1 : index + 1;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const updateBlockOption = (blockIndex, optIndex, newValue) => {
    setBlocks((prev) =>
      prev.map((b, i) => {
        if (i !== blockIndex) return b;
        const options = [...(b.options || ["Option 1", "Option 2"])];
        options[optIndex] = newValue;
        return { ...b, options };
      })
    );
  };

  const addBlockOption = (blockIndex) => {
    setBlocks((prev) =>
      prev.map((b, i) => {
        if (i !== blockIndex) return b;
        const options = [...(b.options || ["Option 1", "Option 2"])];
        options.push(`Option ${options.length + 1}`);
        return { ...b, options };
      })
    );
  };

  const removeBlockOption = (blockIndex, optIndex) => {
    setBlocks((prev) =>
      prev.map((b, i) => {
        if (i !== blockIndex || !b.options || b.options.length <= 1) return b;
        return { ...b, options: b.options.filter((_, oi) => oi !== optIndex) };
      })
    );
  };

  const removeBlock = (index) => {
    setBlocks((prev) => prev.filter((_, i) => i !== index));
  };

  /* ---------------- Drag & drop reordering ---------------- */
  const handleBlockDragStart = (e, index) => {
    e.stopPropagation();
    setDraggedBlockIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", `block-${index}`);
  };

  const handleBlockDragOver = (e, index) => {
    if (draggedBlockIndex === null) return;
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
    if (dragOverBlockIndex !== index) setDragOverBlockIndex(index);
  };

  const handleBlockDrop = (e, targetIndex) => {
    if (draggedBlockIndex === null) return;
    e.preventDefault();
    e.stopPropagation();
    if (draggedBlockIndex !== targetIndex) {
      setBlocks((prev) => {
        const next = [...prev];
        const [moved] = next.splice(draggedBlockIndex, 1);
        next.splice(targetIndex, 0, moved);
        return next;
      });
    }
    setDraggedBlockIndex(null);
    setDragOverBlockIndex(null);
  };

  const handleBlockDragEnd = (e) => {
    e.stopPropagation();
    setDraggedBlockIndex(null);
    setDragOverBlockIndex(null);
  };

  const handlePublishForm = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first to publish your form.");
      const pendingDraft = { title, blocks, settings: formSettings, styles, formId: activeFormId };
      localStorage.setItem("pendingPublishDraft", JSON.stringify(pendingDraft));
      navigate("/login");
      return;
    }

    if (blocks.length === 0) {
      alert("Please add at least one question block before publishing your form.");
      return;
    }

    setIsPublishing(true);
    setStatusMessage("");
    setPublishedUrl("");

    const payload = {
      formId: activeFormId,
      title: title.trim() || "Untitled Form",
      blocks: blocks,
      settings: formSettings,
      styles: styles
    };

    // Uploaded cover/logo images are embedded as data URLs; very large ones can exceed the server body limit
    const payloadSize = JSON.stringify(payload).length;
    if (payloadSize > 4_000_000) {
      setStatusMessage("Error: the form is too large to publish (" + (payloadSize / 1_000_000).toFixed(1) + " MB). Use smaller cover/logo images or paste image URLs.");
      setIsPublishing(false);
      return;
    }

    try {
      const data = await api.publishForm(payload);
      if (data?.success) {
        setStatusMessage("Form published successfully! Your form is now live.");
        if (data.url) setPublishedUrl(data.url);
      } else {
        setStatusMessage(data?.error || data?.message || "Error publishing form layout.");
      }
    } catch (err) {
      console.error("publishForm failed:", err);
      const detail = err?.message && err.message !== "Failed to fetch" ? err.message : "";
      setStatusMessage(
        detail
          ? `Error publishing form: ${detail}`
          : "Error connecting to server for publishing. Check that the API server is running and reachable (see the browser console / Network tab)."
      );
    } finally {
      setIsPublishing(false);
    }
  };

  /* ---------------- Preview helpers ---------------- */
  const openPreview = () => {
    localStorage.setItem("previewFormData", JSON.stringify({ title, blocks, styles, formSettings }));
    setIsPreviewSubmitted(false);
    setPreviewErrors({});
    setActiveModal("preview");
  };

  function closePreview() {
    setActiveModal(null);
    setIsPreviewSubmitted(false);
    setPreviewFormValues({});
    setPreviewErrors({});
  }

  const setPreviewValue = (id, value) => {
    setPreviewFormValues((prev) => ({ ...prev, [id]: value }));
    setPreviewErrors((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
  };

  const togglePreviewMulti = (id, opt) => {
    setPreviewFormValues((prev) => {
      const cur = Array.isArray(prev[id]) ? prev[id] : [];
      return { ...prev, [id]: cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt] };
    });
    setPreviewErrors((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
  };

  const handlePreviewSubmit = () => {
    const errs = {};
    blocks.forEach((b) => {
      if (!b.required || !QUESTION_TYPE_SET.has(b.type)) return;
      const v = previewFormValues[b.id];
      const empty = Array.isArray(v) ? v.length === 0 : !String(v ?? "").trim();
      if (empty) errs[b.id] = true;
    });
    setPreviewErrors(errs);
    if (Object.keys(errs).length === 0) setIsPreviewSubmitted(true);
  };

  const renderPreviewBlock = (block, i, m) => {
    const v = previewFormValues[block.id];
    const err = previewErrors[block.id];
    const opts = block.options && block.options.length ? block.options : ["Option 1", "Option 2"];

    const inputStyle = {
      width: "100%",
      height: m ? 44 : styles.inputHeight,
      borderRadius: styles.inputRadius,
      borderWidth: styles.inputBorderWidth,
      borderStyle: "solid",
      borderColor: err ? "#f43f5e" : styles.inputBorderColor,
      backgroundColor: styles.inputBgColor,
      color: styles.text,
      padding: `0 ${styles.inputHorizontalPadding}`,
      fontSize: m ? 15 : 14
    };

    const sizes = { heading1: m ? 26 : 32, heading2: m ? 21 : 25, heading3: m ? 18 : 21, heading4: m ? 16 : 18 };

    // Layout blocks (no label/field wrapper)
    if (block.type.startsWith("heading")) {
      return (
        <div style={{ fontSize: sizes[block.type] || 20, fontWeight: 800, lineHeight: 1.25, marginTop: i === 0 ? 0 : 8 }}>
          {block.label || "Heading"}
        </div>
      );
    }
    if (block.type === "divider") return <hr style={{ borderColor: styles.inputBorderColor, opacity: 0.8 }} />;
    if (block.type === "quote") {
      return (
        <blockquote className="italic opacity-80" style={{ borderLeft: `4px solid ${styles.accent}`, paddingLeft: 12, fontSize: m ? 14 : 15 }}>
          {block.label || "Quote"}
        </blockquote>
      );
    }
    if (block.type === "callout") {
      return (
        <div
          className="flex items-start gap-2"
          style={{ backgroundColor: `${styles.accent}14`, border: `1px solid ${styles.accent}33`, borderRadius: styles.inputRadius, padding: 12, fontSize: m ? 13 : 14 }}
        >
          <span>💡</span>
          <span>{block.label || "Callout"}</span>
        </div>
      );
    }
    if (block.type === "todo") {
      return (
        <label className="flex items-center gap-2 cursor-pointer" style={{ fontSize: m ? 14 : 14 }}>
          <input type="checkbox" style={{ accentColor: styles.accent }} className="w-4 h-4" />
          <span>{block.label || "To-do item"}</span>
        </label>
      );
    }
    if (block.type === "toggle") {
      return (
        <details style={{ border: `1px solid ${styles.inputBorderColor}`, borderRadius: styles.inputRadius, padding: "10px 12px", fontSize: m ? 14 : 14 }}>
          <summary className="cursor-pointer font-semibold">{block.label || "Toggle"}</summary>
        </details>
      );
    }
    if (block.type === "hidden" || block.type === "calculated") return null;

    const optionRow = (opt, idx, selected, onClick, kind) => (
      <button
        key={idx}
        type="button"
        onClick={onClick}
        className="fp-preview-option w-full flex items-center gap-3 text-left transition"
        style={{
          padding: m ? "12px 14px" : "10px 14px",
          borderRadius: styles.inputRadius,
          border: `1px solid ${selected ? styles.accent : styles.inputBorderColor}`,
          backgroundColor: selected ? `${styles.accent}12` : styles.inputBgColor,
          fontSize: m ? 15 : 14,
          color: styles.text
        }}
      >
        <span
          className="shrink-0 flex items-center justify-center"
          style={{
            width: 18,
            height: 18,
            borderRadius: kind === "radio" ? 999 : 5,
            border: `1.5px solid ${selected ? styles.accent : styles.inputBorderColor}`,
            backgroundColor: selected ? styles.accent : "transparent",
            color: styles.buttonTextColor
          }}
        >
          {selected && <Check className="w-3 h-3" strokeWidth={3} />}
        </span>
        <span className="font-medium">{opt}</span>
      </button>
    );

    let field = null;
    switch (block.type) {
      case "text":
      case "email":
      case "link":
      case "number":
      case "date":
      case "time":
        field = (
          <input
            type={{ email: "email", link: "url", number: "number", date: "date", time: "time" }[block.type] || "text"}
            value={v || ""}
            onChange={(e) => setPreviewValue(block.id, e.target.value)}
            placeholder={{ email: "name@company.com", link: "https://example.com", number: "0" }[block.type] || "Type your answer here..."}
            className="fp-preview-input outline-none transition"
            style={inputStyle}
          />
        );
        break;
      case "textarea":
        field = (
          <textarea
            rows={m ? 4 : 3}
            value={v || ""}
            onChange={(e) => setPreviewValue(block.id, e.target.value)}
            placeholder="Type your detailed response here..."
            className="fp-preview-input outline-none resize-none transition"
            style={{ ...inputStyle, height: "auto", padding: "12px 14px" }}
          />
        );
        break;
      case "radio":
        field = <div className="space-y-2">{opts.map((opt, idx) => optionRow(opt, idx, v === opt, () => setPreviewValue(block.id, opt), "radio"))}</div>;
        break;
      case "checkbox":
      case "multi-select":
      case "ranking":
        field = (
          <div className="space-y-2">
            {opts.map((opt, idx) =>
              optionRow(opt, idx, Array.isArray(v) && v.includes(opt), () => togglePreviewMulti(block.id, opt), "check")
            )}
          </div>
        );
        break;
      case "dropdown":
        field = (
          <select
            value={v || ""}
            onChange={(e) => setPreviewValue(block.id, e.target.value)}
            className="fp-preview-input outline-none transition"
            style={inputStyle}
          >
            <option value="">Select an option...</option>
            {opts.map((opt, idx) => (
              <option key={idx} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
        break;
      case "linear-scale":
        field = (
          <div className="flex items-center justify-between gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPreviewValue(block.id, n)}
                className="flex-1 font-semibold transition"
                style={{
                  height: m ? 44 : 40,
                  borderRadius: styles.inputRadius,
                  border: `1px solid ${v === n ? styles.accent : styles.inputBorderColor}`,
                  backgroundColor: v === n ? styles.accent : styles.inputBgColor,
                  color: v === n ? styles.buttonTextColor : styles.text,
                  fontSize: 14
                }}
              >
                {n}
              </button>
            ))}
          </div>
        );
        break;
      case "rating":
        field = (
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPreviewValue(block.id, n)}
                style={{ fontSize: m ? 30 : 28, lineHeight: 1, color: n <= (v || 0) ? styles.accent : styles.inputBorderColor }}
                aria-label={`${n} star`}
              >
                ★
              </button>
            ))}
          </div>
        );
        break;
      case "file":
      case "image":
        field = (
          <label
            className="flex flex-col items-center justify-center gap-1 cursor-pointer text-center"
            style={{ border: `1.5px dashed ${styles.inputBorderColor}`, borderRadius: styles.inputRadius, padding: m ? "22px 12px" : "20px 12px", fontSize: 13, opacity: 0.85 }}
          >
            <Upload className="w-5 h-5" style={{ color: styles.accent }} />
            <span>{v ? v : block.type === "image" ? "Tap to choose an image" : "Tap to choose a file"}</span>
            <input
              type="file"
              accept={block.type === "image" ? "image/*" : undefined}
              className="hidden"
              onChange={(e) => setPreviewValue(block.id, e.target.files?.[0]?.name || "")}
            />
          </label>
        );
        break;
      case "country":
        field = (
          <select value={v || ""} onChange={(e) => setPreviewValue(block.id, e.target.value)} className="fp-preview-input outline-none" style={inputStyle}>
            <option value="">🌍 Select country...</option>
            {["India", "United States", "United Kingdom", "Canada", "Australia", "Germany", "France"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        );
        break;
      case "matrix":
      case "payment":
      case "signature":
      case "recaptcha":
      case "audio":
      case "video":
        field = (
          <div
            className="flex items-center justify-center text-center"
            style={{ border: `1.5px dashed ${styles.inputBorderColor}`, borderRadius: styles.inputRadius, padding: "18px 12px", fontSize: 13, opacity: 0.75 }}
          >
            {{
              matrix: "📊 Matrix grid",
              payment: "💳 Secure payment",
              signature: "✍️ Sign here",
              recaptcha: "🛡️ reCAPTCHA verification",
              audio: "🔊 Audio player",
              video: "🎥 Embedded content"
            }[block.type]}
          </div>
        );
        break;
      default:
        field = (
          <input
            type="text"
            value={v || ""}
            onChange={(e) => setPreviewValue(block.id, e.target.value)}
            placeholder="Your answer..."
            className="fp-preview-input outline-none transition"
            style={inputStyle}
          />
        );
    }

    return (
      <div>
        <label className="block font-semibold" style={{ fontSize: m ? 14 : 14, marginBottom: 8 }}>
          {block.label || `Question ${i + 1}`}
          {block.required && <span style={{ color: "#f43f5e", marginLeft: 3 }}>*</span>}
        </label>
        {field}
        {err && <p className="text-[12px] mt-1.5" style={{ color: "#f43f5e" }}>This field is required.</p>}
      </div>
    );
  };

  const renderPreviewForm = (m) => {
    const coverH = m ? Math.min(numPx(styles.coverHeight, 180), 150) : numPx(styles.coverHeight, 180);
    const logoW = m ? Math.min(numPx(styles.logoWidth, 80), 64) : numPx(styles.logoWidth, 80);
    const logoH = m ? Math.min(numPx(styles.logoHeight, 80), 64) : numPx(styles.logoHeight, 80);
    const padX = m ? 18 : 0;
    const hasBanner = Boolean(styles.coverUrl || styles.logoUrl);

    const logoEl = styles.logoUrl && (
      <div
        className="overflow-hidden shadow-lg bg-white"
        style={{ width: logoW, height: logoH, borderRadius: styles.logoRadius, border: `3px solid ${styles.background}` }}
      >
        <img src={styles.logoUrl} alt="Logo" className="w-full h-full object-cover" />
      </div>
    );

    return (
      <div style={{ fontFamily, color: styles.text, fontSize: m ? 15 : 16 }}>
        <style>{`
          .fp-preview-input::placeholder { color: ${styles.inputPlaceholderColor}; }
          .fp-preview-input:focus { border-color: ${styles.accent} !important; box-shadow: 0 0 0 3px ${styles.accent}22; }
          .fp-preview-option:active { transform: scale(0.99); }
        `}</style>

        {hasBanner && (
          <div className="relative" style={{ marginBottom: styles.logoUrl ? logoH / 2 + 12 : 8 }}>
            {styles.coverUrl ? (
              <div className="w-full overflow-hidden" style={{ height: coverH, borderRadius: m ? 0 : 16 }}>
                <img src={styles.coverUrl} alt="Cover" className="w-full h-full object-cover" />
              </div>
            ) : (
              <div style={{ paddingTop: 16, paddingLeft: padX }}>{logoEl}</div>
            )}
            {styles.coverUrl && styles.logoUrl && (
              <div className="absolute z-10" style={{ left: m ? 18 : 24, bottom: -(logoH / 2) }}>
                {logoEl}
              </div>
            )}
          </div>
        )}

        {isPreviewSubmitted ? (
          <div className="text-center space-y-4" style={{ padding: m ? "48px 24px" : "56px 24px" }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-lg" style={{ backgroundColor: styles.accent, color: styles.buttonTextColor }}>
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-extrabold tracking-tight" style={{ fontSize: m ? 20 : 22 }}>Response recorded</h3>
            <p className="opacity-70 leading-relaxed mx-auto" style={{ fontSize: 13, maxWidth: 320 }}>
              {formSettings.successMessage || "Your response has been successfully submitted."}
            </p>
            <button
              type="button"
              onClick={() => { setIsPreviewSubmitted(false); setPreviewFormValues({}); setPreviewErrors({}); }}
              className="font-semibold border cursor-pointer transition hover:opacity-75"
              style={{ borderColor: styles.inputBorderColor, borderRadius: styles.buttonRadius, height: 38, padding: "0 16px", fontSize: 13 }}
            >
              Test again
            </button>
          </div>
        ) : (
          <div style={{ padding: m ? `8px ${padX}px 28px` : "8px 0 40px" }}>
            <div style={{ paddingBottom: m ? 16 : 20, marginBottom: m ? 18 : 24, borderBottom: `1px solid ${styles.inputBorderColor}` }}>
              <h1 className="font-extrabold tracking-tight break-words" style={{ fontSize: m ? 24 : 30, lineHeight: 1.2 }}>
                {title || "Untitled Form"}
              </h1>
              <p className="opacity-60 leading-relaxed" style={{ fontSize: m ? 13 : 13, marginTop: 6 }}>{PREVIEW_DESCRIPTION}</p>
            </div>

            {blocks.length === 0 ? (
              <div className="text-center border-2 border-dashed rounded-2xl opacity-60" style={{ borderColor: styles.inputBorderColor, padding: "36px 16px", fontSize: 13 }}>
                <FileText className="w-7 h-7 mx-auto mb-2 opacity-60" style={{ color: styles.accent }} />
                <p className="font-semibold">No questions added yet.</p>
                <p className="text-[11px] mt-1">Add blocks in the editor to see them here.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: m ? 20 : 24 }}>
                {blocks.map((b, i) => {
                  const node = renderPreviewBlock(b, i, m);
                  return node ? <div key={b.id}>{node}</div> : null;
                })}

                <div style={{ paddingTop: 4 }}>
                  <button
    type="button"
    onClick={handlePreviewSubmit}
    className="font-semibold shadow-md cursor-pointer transition active:scale-95 inline-flex items-center justify-center gap-1.5 bg-primary-600 hover:bg-primary-500 text-white"
    style={{
      backgroundColor: 'var(--primary, #2563eb)', 
      color: styles.buttonTextColor,
      borderRadius: styles.buttonRadius,
      height: m ? 46 : styles.buttonHeight,
      padding: `0 ${m ? 20 : numPx(styles.buttonHorizontalPadding, 14)}px`,
      fontSize: m ? 15 : styles.buttonFontSize,
      width: m ? "100%" : "auto"
    }}
  >
    <span>Submit</span>
    <ArrowRight className="w-4 h-4" />
  </button>
                  <div className="flex items-center justify-center gap-1.5 opacity-50 font-medium" style={{ fontSize: 10, marginTop: 18 }}>
                    <ShieldCheck className="w-3.5 h-3.5" style={{ color: styles.accent }} />
                    <span>Secured form · responses are encrypted</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // Plain icon buttons for the in-card question actions
  const toolbarBtn =
    "w-7 h-7 rounded-md flex items-center justify-center cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed opacity-55 hover:opacity-100 hover:bg-slate-500/10";

  // Compact grid-of-types card (used by "Add question" and the per-question type picker)
  const renderTypePickerCard = (onPick, selectedType) => (
    <div
      onClick={(e) => e.stopPropagation()}
      className="slash-command-scroll rounded-2xl shadow-2xl border p-2 grid grid-cols-2 gap-1 max-h-80 overflow-y-auto"
      style={{ backgroundColor: styles.inputBgColor, borderColor: styles.inputBorderColor, color: styles.text }}
    >
      <div
        className="col-span-2 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider border-b flex items-center justify-between sticky top-0 z-10"
        style={{ borderColor: styles.inputBorderColor, backgroundColor: styles.inputBgColor }}
      >
        <span className="opacity-50">Select Question Type</span>
        <span className="font-mono" style={{ color: styles.accent }}>{ALL_COMMANDS.length} types</span>
      </div>
      {ALL_COMMANDS.map((item) => {
        const ItemIcon = item.icon || Type;
        const isSelected = selectedType === item.type;
        return (
          <button
            key={item.type}
            type="button"
            onClick={() => onPick(item.type)}
            className="flex items-center gap-2 p-2 rounded-xl text-left transition font-semibold cursor-pointer text-xs border"
            style={{
              backgroundColor: isSelected ? `${styles.accent}14` : "transparent",
              color: isSelected ? styles.accent : styles.text,
              borderColor: isSelected ? `${styles.accent}45` : "transparent"
            }}
            onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.backgroundColor = `${styles.accent}0d`; }}
            onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.backgroundColor = "transparent"; }}
          >
            <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border" style={{ backgroundColor: `${styles.accent}14`, color: styles.accent, borderColor: `${styles.accent}30` }}>
              <ItemIcon className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold truncate">{item.label}</span>
              <span className="block text-[9px] opacity-55 truncate max-w-[96px]">{item.description}</span>
            </div>
          </button>
        );
      })}
    </div>
  );

  // Footer buttons (Add question + Submit): compact and identical in size
  const footerBtnStyle = {
    backgroundColor: styles.buttonBgColor,
    color: styles.buttonTextColor,
    borderRadius: styles.buttonRadius,
    height: styles.buttonHeight,
    padding: `0 ${styles.buttonHorizontalPadding}`,
    fontSize: styles.buttonFontSize
  };
  const footerBtnClass =
    "inline-flex items-center justify-center gap-1.5 font-semibold whitespace-nowrap leading-none transition-all shadow-sm cursor-pointer hover:opacity-95 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

  const logoSizeStyle = { width: styles.logoWidth, height: styles.logoHeight, borderRadius: styles.logoRadius };

  return (
    <div
      onClick={() => {
        setShowBlockPicker(false);
        setOpenTypePickerBlockId(null);
        setOpenActionBlockId(null);
      }}
      className="min-h-screen relative overflow-x-hidden antialiased transition-colors duration-200 form-builder"
      style={{ backgroundColor: styles.background, color: styles.text, fontFamily }}
    >
      <style>{styles.customCss}</style>
      <style>{`
        .form-builder input::placeholder, .form-builder textarea::placeholder { color: ${styles.inputPlaceholderColor}; }
        .slash-command-scroll { scrollbar-width: thin; scrollbar-color: ${styles.accent}66 transparent; }
        .slash-command-scroll::-webkit-scrollbar { width: 6px; }
        .slash-command-scroll::-webkit-scrollbar-track { background: transparent; }
        .slash-command-scroll::-webkit-scrollbar-thumb { background: ${styles.accent}66; border-radius: 999px; }
        .slash-command-scroll::-webkit-scrollbar-thumb:hover { background: ${styles.accent}; }
        .phone-scroll { scrollbar-width: none; -ms-overflow-style: none; }
        .phone-scroll::-webkit-scrollbar { width: 0; height: 0; display: none; }
        ${isDark ? `
          .theme-customization-drawer { color: #f8fafc !important; }
          .theme-customization-drawer.bg-white,
          .theme-customization-drawer .bg-white { background-color: #1e293b !important; }
          .theme-customization-drawer .bg-slate-50,
          .theme-customization-drawer .bg-slate-100 { background-color: #1e293b !important; }
          .theme-customization-drawer input:not([type="color"]),
          .theme-customization-drawer select,
          .theme-customization-drawer textarea { background-color: #1e293b !important; border-color: #334155 !important; color: #f8fafc !important; color-scheme: dark; }
          .theme-customization-drawer input[type="color"] { color-scheme: dark; }
          .theme-customization-drawer [class*="border-slate-"] { border-color: #334155 !important; }
          .theme-customization-drawer [class*="text-slate-"] { color: #f8fafc !important; }
        ` : ""}
      `}</style>

      {/* Hidden file inputs for cover and logo upload */}
      <input type="file" ref={logoFileRef} onChange={handleLogoUpload} accept="image/*" className="hidden" />
      <input type="file" ref={coverFileRef} onChange={handleCoverUpload} accept="image/*" className="hidden" />

      {/* Ambient glow */}

      {/* Top floating header */}
      <header
        className="sticky top-0 z-30 w-full border-b px-2.5 sm:px-8 py-2.5 sm:py-3 transition-all shadow-2xs"
        style={{ backgroundColor: `${styles.background}ee`, borderColor: styles.inputBorderColor }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 shrink">
            <button
              onClick={() => {
                setBlocks([]);
                setTitle("");
                setActiveModal(null);
                setIsSubmittedState(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
                navigate("/");
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-xl transition cursor-pointer border shadow-2xs hover:bg-primary-50 hover:text-primary-600 shrink-0"
              style={{ borderColor: styles.inputBorderColor }}
              title="Back"
            >
              <ArrowLeft className="w-3 h-3 opacity-70" />
              <span className="hidden sm:inline">BACK</span>
            </button>

            <span className="opacity-40 hidden sm:inline">/</span>

            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="px-2 py-0.5 rounded-md text-[9px] font-bold tracking-wider uppercase shrink-0"
                style={{ backgroundColor: `${styles.accent}15`, color: styles.accent, borderColor: `${styles.accent}30`, borderWidth: "1px" }}
              >
                Draft
              </span>
              <span className="opacity-40 hidden sm:inline">/</span>
              <span className="text-xs font-semibold truncate max-w-[90px] sm:max-w-[180px]">{title || "Untitled Form"}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setIsStyleDrawerOpen(!isStyleDrawerOpen)}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-xl transition-all cursor-pointer border shadow-2xs"
              style={{
                borderColor: isStyleDrawerOpen ? styles.accent : styles.inputBorderColor,
                backgroundColor: isStyleDrawerOpen ? `${styles.accent}15` : "transparent",
                color: isStyleDrawerOpen ? styles.accent : styles.text
              }}
              title="Customize Style"
            >
              <Palette className="w-3.5 h-3.5" style={{ color: styles.accent }} />
              <span className="hidden md:inline">Customize</span>
            </button>

            <button
              onClick={() => setActiveModal("settings")}
              className="p-2 rounded-xl transition cursor-pointer border shadow-2xs opacity-80 hover:opacity-100"
              style={{ borderColor: styles.inputBorderColor }}
              title="Form Settings"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={openPreview}
              className="p-2 sm:px-3 sm:py-1.5 text-xs font-medium rounded-xl transition cursor-pointer flex items-center gap-1.5 border shadow-2xs opacity-90 hover:opacity-100"
              style={{ borderColor: styles.inputBorderColor }}
              title="Preview Form"
            >
              <Eye className="w-3.5 h-3.5 opacity-70" />
              <span className="hidden sm:inline">Preview</span>
            </button>

            <button
              onClick={handlePublishForm}
              disabled={isPublishing}
              style={{ backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor }}
              className="font-semibold px-3 py-1.5 rounded-xl transition-all shadow-md hover:opacity-95 cursor-pointer disabled:opacity-50 text-xs flex items-center gap-1 active:scale-95"
            >
              <span>{isPublishing ? "..." : "Publish"}</span>
              {!isPublishing && <ArrowRight className="w-3 h-3 hidden md:inline" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main canvas */}
      <div className="relative flex justify-center w-full min-h-[calc(100vh-61px)]">
        <main
          className={`w-full px-4 sm:px-6 pt-6 sm:pt-10 pb-28 sm:pb-36 transition-all duration-300 ${isStyleDrawerOpen ? "lg:mr-80" : ""}`}
          style={{ maxWidth: styles.pageWidth, fontSize: styles.baseFontSize }}
          ref={editorRef}
        >
          {/* Cover photo and overlapping logo */}
          {(styles.coverUrl || styles.logoUrl) && (
            <div className={`relative group/cover ${styles.coverUrl && styles.logoUrl ? "mb-14" : "mb-6"}`}>
              {styles.coverUrl && (
                <div
                  className="w-full overflow-hidden rounded-2xl shadow-sm border relative group cursor-pointer"
                  style={{ height: styles.coverHeight, borderColor: styles.inputBorderColor }}
                  onClick={() => coverFileRef.current?.click()}
                >
                  <img src={styles.coverUrl} alt="Cover Banner" className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.02]" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="px-3.5 py-1.5 bg-white/90 text-slate-900 rounded-xl text-xs font-semibold shadow-lg flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-primary-600" /> Edit cover photo
                    </span>
                  </div>
                </div>
              )}

              {styles.logoUrl && (
                <div className={styles.coverUrl ? "absolute -bottom-7 left-6 z-20" : "relative"}>
                  <div
                    onClick={() => logoFileRef.current?.click()}
                    className="shadow-md border-2 overflow-hidden bg-white cursor-pointer group/logo relative flex items-center justify-center"
                    style={{ borderColor: styles.background, ...logoSizeStyle }}
                    title="Change profile logo"
                  >
                    <img src={styles.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/logo:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <Upload className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Status toast */}
          <AnimatePresence>
            {statusMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mb-8 p-3.5 rounded-2xl text-xs font-medium flex items-center justify-between gap-3 border shadow-sm ${
                  statusMessage.includes("Error") || statusMessage.includes("Failed")
                    ? "bg-red-50 text-red-700 border-red-200"
                    : "bg-primary-50 text-primary-900 border-primary-200"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {statusMessage.includes("Error") || statusMessage.includes("Failed") ? (
                    <X className="w-4 h-4 text-red-600 shrink-0" />
                  ) : (
                    <Check className="w-4 h-4 text-primary-600 shrink-0" />
                  )}
                  <span className="break-words">
                    {statusMessage}
                    {publishedUrl && (
                      <>
                        {" "}
                        <a href={publishedUrl} target="_blank" rel="noreferrer" className="underline font-semibold">
                          Open form
                        </a>
                      </>
                    )}
                  </span>
                </div>
                <button onClick={() => setStatusMessage("")} className="text-slate-400 hover:text-slate-600 cursor-pointer shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Title */}
          <div className="mb-6 sm:mb-8 group">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleTitleKeyDown}
              placeholder="Untitled Form (type '/' for commands)"
              className="w-full text-2xl sm:text-3xl font-bold border-none outline-none bg-transparent tracking-tight focus:ring-0 p-0 transition cursor-text"
              style={{ color: styles.text }}
            />
            <p className="text-xs opacity-50 mt-1.5" style={{ color: styles.text }}>
              Give your form a clear title to identify submissions. Type <code className="px-1 py-0.5 rounded font-mono">/</code> for commands.
            </p>
          </div>

          {/* Blank state */}
          {blocks.length === 0 && !isSubmittedState && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6"
            >
              {[
                { onClick: handleStartFromScratch, icon: FileText, title: "Start from scratch", body: (<>Type <code className="px-1 py-0.5 rounded font-mono text-[10px]" style={{ color: styles.accent, backgroundColor: `${styles.accent}14` }}>/</code> for commands</>) },
                { onClick: () => setActiveModal("templates"), icon: LayoutTemplate, title: "Use Template", body: "Pre-built forms ready to use" },
                { onClick: () => setActiveModal("import"), icon: Download, title: "Import Form", body: "Load fields from JSON or CSV" }
              ].map((card) => {
                const CardIcon = card.icon;
                return (
                  <button
                    key={card.title}
                    onClick={card.onClick}
                    className="group flex flex-col gap-4 p-4 border rounded-2xl transition-all duration-200 hover:shadow-md hover:border-primary-500 text-left cursor-pointer shadow-2xs"
                    style={{ backgroundColor: styles.inputBgColor, borderColor: styles.inputBorderColor, color: styles.text }}
                  >
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center border group-hover:scale-105 transition" style={{ backgroundColor: `${styles.accent}14`, color: styles.accent, borderColor: `${styles.accent}30` }}>
                      <CardIcon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold group-hover:text-primary-600 transition">{card.title}</h4>
                        <ChevronRight className="w-3.5 h-3.5 opacity-50 group-hover:translate-x-0.5 transition" />
                      </div>
                      <p className="text-[11px] opacity-60">{card.body}</p>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          )}

          {/* Question blocks or submission confirmation */}
          {isSubmittedState ? (
            <div className="text-center py-16 space-y-4 border rounded-2xl p-8 shadow-sm" style={{ borderColor: styles.inputBorderColor, backgroundColor: styles.inputBgColor, color: styles.text }}>
              <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Thank you!</h3>
              <p className="text-xs opacity-70">{formSettings.successMessage || "Your response has been successfully submitted."}</p>
              <button
                onClick={() => setIsSubmittedState(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl border cursor-pointer transition shadow-2xs"
                style={{ borderColor: styles.inputBorderColor }}
              >
                Submit another response
              </button>
            </div>
          ) : (
            <div className="flex flex-col pt-4 my-2" style={{ gap: `max(${styles.inputMarginBottom || "12px"}, 16px)` }}>
              <AnimatePresence>
                {blocks.map((block, index) => {
                  const BlockIcon = BLOCK_ICON_MAP[block.type] || Type;
                  const isOptionType = OPTION_TYPES.includes(block.type);
                  const canRequire = QUESTION_TYPE_SET.has(block.type);
                  const toolbarVisible = openActionBlockId === block.id;
                  const isBlockDragged = draggedBlockIndex === index;
                  const isBlockTarget = draggedBlockIndex !== null && dragOverBlockIndex === index && draggedBlockIndex !== index;
                  const fieldStyle = {
                    width: styles.inputWidth,
                    maxWidth: "100%",
                    height: styles.inputHeight,
                    borderRadius: styles.inputRadius,
                    borderColor: styles.inputBorderColor,
                    borderWidth: styles.inputBorderWidth,
                    backgroundColor: styles.background,
                    color: styles.text,
                    paddingLeft: styles.inputHorizontalPadding,
                    paddingRight: styles.inputHorizontalPadding
                  };

                  return (
                    <motion.div
                      key={block.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      onDragOver={(e) => handleBlockDragOver(e, index)}
                      onDrop={(e) => handleBlockDrop(e, index)}
                      className={`group relative min-w-0 border p-3.5 sm:p-4 transition-all shadow-2xs hover:shadow-sm flex flex-col gap-2.5 ${
                        isBlockDragged ? "opacity-30 scale-[0.99]" : isBlockTarget ? "ring-2 ring-primary-400 ring-inset" : ""
                      }`}
                      style={{ backgroundColor: styles.inputBgColor, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }}
                    >
                      {/* Header row */}
                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-2 gap-y-1 min-w-0">
                        <div
                          draggable={true}
                          onDragStart={(e) => handleBlockDragStart(e, index)}
                          onDragEnd={handleBlockDragEnd}
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenActionBlockId((current) => (current === block.id ? null : block.id));
                          }}
                          data-question-drag-handle
                          aria-expanded={toolbarVisible}
                          className="cursor-grab active:cursor-grabbing p-1 -ml-1 rounded-md transition shrink-0 opacity-50 hover:opacity-100"
                          style={toolbarVisible ? { color: styles.accent, opacity: 1 } : undefined}
                          title="Drag to reorder · click for actions"
                        >
                          <GripVertical className="w-4 h-4" />
                        </div>

                        <div className="relative shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenTypePickerBlockId((current) => (current === block.id ? null : block.id));
                            }}
                            className="w-7 h-7 rounded-lg flex items-center justify-center border transition cursor-pointer hover:scale-105"
                            style={{ backgroundColor: `${styles.accent}14`, color: styles.accent, borderColor: `${styles.accent}30` }}
                            title="Change question type"
                            aria-label="Change question type"
                          >
                            <BlockIcon className="w-3.5 h-3.5" />
                          </button>

                          {openTypePickerBlockId === block.id && (
                            <div className="absolute left-0 top-9 z-50 w-72 max-w-[calc(100vw-48px)]">
                              {renderTypePickerCard((type) => changeBlockType(index, type), block.type)}
                            </div>
                          )}
                        </div>

                        <input
                          type="text"
                          value={block.label}
                          placeholder="Type question here... (Type '/' for commands)"
                          onKeyDown={(e) => handleBlockKeyDown(e, index)}
                          onChange={(e) => updateBlockLabel(index, e.target.value)}
                          className="flex-1 min-w-[8rem] sm:min-w-0 text-sm font-semibold outline-none bg-transparent focus:ring-0 border-none px-1 py-1 cursor-text truncate"
                          style={{ color: styles.text }}
                        />

                        {block.required && canRequire && (
                          <span className="text-rose-500 font-bold text-sm shrink-0 leading-none select-none" title="Required question">*</span>
                        )}

                        {/* In-card actions */}
                        <div
                          data-question-action-controls
                          onClick={(e) => e.stopPropagation()}
                          className={`flex items-center gap-0.5 shrink-0 transition-opacity duration-150 max-sm:w-full max-sm:justify-end ${
                            toolbarVisible
                              ? "opacity-100 pointer-events-auto"
                              : "max-sm:hidden sm:opacity-0 sm:pointer-events-none sm:group-hover:opacity-100 sm:group-hover:pointer-events-auto sm:group-focus-within:opacity-100 sm:group-focus-within:pointer-events-auto"
                          }`}
                          style={{ color: styles.text }}
                        >
                          {canRequire && (
                            <button
                              type="button"
                              onClick={() => toggleRequired(index)}
                              className={`w-7 h-7 rounded-md flex items-center justify-center text-base font-black leading-none pt-1 transition cursor-pointer ${
                                block.required ? "text-rose-600" : "opacity-50 hover:opacity-100 hover:bg-slate-500/10"
                              }`}
                              title={block.required ? "Required (click to make optional)" : "Optional (click to mark as required)"}
                            >
                              *
                            </button>
                          )}
                          <button type="button" onClick={() => duplicateBlock(index)} className={toolbarBtn} title="Duplicate question">
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          <span className="w-px h-4 mx-1 opacity-20" style={{ backgroundColor: styles.text }} />

                          <button type="button" disabled={index === 0} onClick={() => moveBlock(index, "up")} className={toolbarBtn} title="Move up">
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button type="button" disabled={index === blocks.length - 1} onClick={() => moveBlock(index, "down")} className={toolbarBtn} title="Move down">
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>

                          <span className="w-px h-4 mx-1 opacity-20" style={{ backgroundColor: styles.text }} />

                          <button
                            type="button"
                            onClick={() => removeBlock(index)}
                            className="w-7 h-7 rounded-md flex items-center justify-center cursor-pointer transition opacity-55 hover:opacity-100 hover:text-rose-600 hover:bg-rose-500/10"
                            title="Delete question"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Answer area */}
                      <div className="min-w-0 max-w-full pl-8">
                        {block.type === "text" && (
                          <input
                            type="text"
                            value=""
                            placeholder="Respondent answer preview"
                            disabled
                            style={fieldStyle}
                            className="text-xs border outline-none cursor-not-allowed opacity-70"
                          />
                        )}
                        {block.type === "textarea" && (
                          <textarea
                            rows={2}
                            value=""
                            placeholder="Respondent long-answer preview"
                            disabled
                            style={{ ...fieldStyle, height: "auto", padding: styles.inputHorizontalPadding }}
                            className="text-xs border resize-none outline-none cursor-not-allowed opacity-70"
                          />
                        )}

                        {isOptionType && (
                          <div className="space-y-1.5 text-xs" style={{ color: styles.text }}>
                            <div className="text-[11px] font-bold uppercase tracking-wider flex items-center justify-between opacity-60">
                              <span>Options ({(block.options || []).length})</span>
                              <button
                                type="button"
                                onClick={() => addBlockOption(index)}
                                className="hover:underline flex items-center gap-1 font-bold text-xs cursor-pointer"
                                style={{ color: styles.accent, opacity: 1 }}
                              >
                                <Plus className="w-3 h-3" /> Add Option
                              </button>
                            </div>
                            <div className="space-y-1.5">
                              {(block.options || ["Option 1", "Option 2"]).map((opt, optIdx) => (
                                <div key={optIdx} className="flex items-center gap-2 group/opt">
                                  {block.type === "radio" && <input type="radio" name={`block-${block.id}`} className="cursor-pointer shrink-0 w-3.5 h-3.5" style={{ accentColor: styles.accent }} />}
                                  {block.type === "checkbox" && <input type="checkbox" className="rounded cursor-pointer shrink-0 w-3.5 h-3.5" style={{ accentColor: styles.accent }} />}
                                  {block.type === "dropdown" && <span className="opacity-50 font-mono text-[10px] shrink-0 w-3.5 text-center">{optIdx + 1}</span>}
                                  {block.type === "multi-select" && <span className="opacity-50 font-mono text-[10px] shrink-0 w-3.5 text-center">❖</span>}
                                  {block.type === "ranking" && <span className="opacity-50 font-mono text-[10px] shrink-0 w-3.5 text-center">{optIdx + 1}</span>}

                                  <input
                                    type="text"
                                    value={opt}
                                    onChange={(e) => updateBlockOption(index, optIdx, e.target.value)}
                                    className="flex-1 min-w-0 px-3 py-1.5 text-xs font-medium outline-none border transition focus:border-primary-500"
                                    style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor, borderRadius: styles.inputRadius }}
                                  />

                                  {(block.options || []).length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() => removeBlockOption(index, optIdx)}
                                      className="opacity-50 hover:opacity-100 hover:text-red-500 transition p-1 cursor-pointer"
                                      title="Remove option"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {block.type === "number" && <input type="number" placeholder="0.00" disabled style={fieldStyle} className="text-xs border cursor-not-allowed outline-none" />}
                        {block.type === "email" && <input type="email" placeholder="name@company.com" disabled style={fieldStyle} className="text-xs border cursor-not-allowed outline-none" />}
                        {block.type === "link" && <input type="url" placeholder="https://example.com" disabled style={fieldStyle} className="text-xs border cursor-not-allowed outline-none" />}
                        {block.type === "file" && <div className="border border-dashed rounded-xl px-3 py-3 text-center text-xs opacity-70" style={{ borderColor: styles.inputBorderColor }}>📁 Click or drag file to upload</div>}
                        {block.type === "date" && <input type="date" disabled className="text-xs border px-3 py-2 rounded-xl cursor-not-allowed opacity-70" style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor }} />}
                        {block.type === "time" && <input type="time" disabled className="text-xs border px-3 py-2 rounded-xl cursor-not-allowed opacity-70" style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor }} />}
                        {block.type === "linear-scale" && (
                          <div className="flex items-center justify-between text-xs py-2 px-4 border rounded-xl opacity-80" style={{ backgroundColor: styles.background, borderColor: styles.inputBorderColor }}>
                            <span>1 (Min)</span>
                            {[1, 2, 3, 4, 5].map((n) => (
                              <label key={n} className="flex flex-col items-center gap-1"><input type="radio" disabled /><span>{n}</span></label>
                            ))}
                            <span>5 (Max)</span>
                          </div>
                        )}
                        {block.type === "matrix" && <div className="border rounded-xl px-3 py-2.5 text-xs opacity-80" style={{ borderColor: styles.inputBorderColor }}>📊 Matrix Grid (Rows x Columns)</div>}
                        {block.type === "rating" && <div className="flex gap-1 text-base" style={{ color: styles.accent }}>★★★★★</div>}
                        {block.type === "payment" && <div className="border rounded-xl px-3 py-2.5 text-xs flex items-center gap-2" style={{ borderColor: styles.inputBorderColor, backgroundColor: `${styles.accent}0d` }}>💳 Stripe Secure Payment Widget ($0.00)</div>}
                        {block.type === "signature" && <div className="border border-dashed rounded-xl px-3 py-5 text-center text-xs opacity-60" style={{ borderColor: styles.inputBorderColor, backgroundColor: styles.background }}>✍️ Sign here (Click to draw)</div>}
                        {block.type === "calculated" && <div className="bg-slate-900 text-primary-400 font-mono text-[11px] px-3 py-2.5 rounded-xl">ƒx Calculated Field Formula Result</div>}
                        {block.type === "hidden" && <div className="bg-slate-100 text-slate-600 font-mono text-[11px] px-3 py-2 rounded-xl border">🔒 Hidden Field (Parameter passed via URL)</div>}
                        {block.type === "recaptcha" && <div className="border rounded-xl px-3 py-2.5 text-xs flex items-center gap-2" style={{ borderColor: styles.inputBorderColor, backgroundColor: styles.background }}>🛡️ reCAPTCHA Verification Widget</div>}
                        {block.type === "country" && <select disabled className="w-full text-xs px-3 py-2 border rounded-xl cursor-not-allowed opacity-70" style={{ backgroundColor: styles.background, color: styles.text, borderColor: styles.inputBorderColor }}><option>🌍 Select Country...</option></select>}
                        {block.type === "audio" && <div className="border rounded-xl px-3 py-2.5 text-center text-xs opacity-70" style={{ borderColor: styles.inputBorderColor }}>🔊 Audio Player Placeholder</div>}
                        {block.type === "video" && <div className="border rounded-xl px-3 py-3 text-center text-xs opacity-70" style={{ borderColor: styles.inputBorderColor }}>🎥 Embed Anything Container</div>}
                        {block.type === "image" && <div className="border border-dashed rounded-xl px-3 py-3 text-center text-xs opacity-70" style={{ borderColor: styles.inputBorderColor }}>🖼️ Image Upload Container Block</div>}
                        {block.type === "heading1" && <div className="text-2xl font-bold" style={{ color: styles.text }}>{block.label || "Heading 1"}</div>}
                        {block.type === "heading2" && <div className="text-xl font-bold" style={{ color: styles.text }}>{block.label || "Heading 2"}</div>}
                        {block.type === "heading3" && <div className="text-lg font-bold" style={{ color: styles.text }}>{block.label || "Heading 3"}</div>}
                        {block.type === "heading4" && <div className="text-base font-bold" style={{ color: styles.text }}>{block.label || "Heading 4"}</div>}
                        {block.type === "todo" && (
                          <div className="flex items-center gap-2 text-xs" style={{ color: styles.text }}>
                            <input type="checkbox" className="rounded" style={{ accentColor: styles.accent }} />
                            <span className="line-through opacity-50">To-do item sample</span>
                          </div>
                        )}
                        {block.type === "toggle" && <div className="border rounded-xl px-3 py-2 text-xs opacity-80" style={{ borderColor: styles.inputBorderColor }}>▶ Toggle list container</div>}
                        {block.type === "callout" && <div className="border rounded-xl px-3 py-2.5 text-xs flex items-center gap-2" style={{ borderColor: styles.inputBorderColor, backgroundColor: `${styles.accent}15` }}><span>💡</span> Callout block notification note</div>}
                        {block.type === "quote" && <blockquote className="border-l-4 pl-3 italic text-xs opacity-80" style={{ borderColor: styles.accent }}>"Sample quote block text placeholder..."</blockquote>}
                        {block.type === "divider" && <hr className="my-1 opacity-30" style={{ borderColor: styles.inputBorderColor }} />}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {/* Bottom action footer: compact Add question (left) and Submit (right) */}
          {!isSubmittedState && (
            <div
              className="mt-6 border-t"
              style={{
                borderColor: styles.inputBorderColor,
                paddingTop: `max(${styles.buttonVerticalMargin || "12px"}, 16px)`
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="relative">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowBlockPicker((open) => !open);
                    }}
                    style={footerBtnStyle}
                    className={footerBtnClass}
                  >
                    <Plus className="w-3.5 h-3.5 shrink-0" />
                    <span>Add question</span>
                  </button>

                  {showBlockPicker && (
                    <div className="absolute left-0 bottom-full mb-2 z-50 w-80 max-w-[calc(100vw-32px)]">
                      {renderTypePickerCard((type) => addNewBlock(blocks.length, type))}
                    </div>
                  )}
                </div>

                <div className="hidden sm:block text-[11px] font-semibold opacity-50 text-center">
                  {blocks.length} {blocks.length === 1 ? "question" : "questions"} in form
                </div>

                <span className="text-[11px] font-semibold opacity-50 text-right">
                  Configure questions here; respondents submit from the published form.
                </span>
              </div>
            </div>
          )}
        </main>

        {/* Slash command card */}
        {showSlashMenu && (
          <div
            ref={menuRef}
            className="fixed z-50 w-80 max-w-[calc(100vw-16px)] rounded-2xl shadow-2xl border p-2 text-xs overflow-hidden flex flex-col"
            style={{
              top: Math.max(8, Math.min(menuPosition.top, window.innerHeight - 372)),
              left: Math.max(8, Math.min(menuPosition.left, window.innerWidth - 336)),
              backgroundColor: styles.inputBgColor,
              borderColor: styles.inputBorderColor,
              color: styles.text
            }}
          >
            <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider border-b flex items-center justify-between shrink-0" style={{ borderColor: styles.inputBorderColor }}>
              <span className="opacity-50">Select Question Type</span>
              <span className="font-mono" style={{ color: styles.accent }}>{filteredCommands.length} types</span>
            </div>
            <div className="slash-command-scroll max-h-72 overflow-y-auto grid grid-cols-2 auto-rows-min gap-1 content-start pt-1 pr-1">
              {filteredCommands.length === 0 && (
                <div className="col-span-2 px-3 py-4 text-center text-[11px] opacity-50">No matching question types.</div>
              )}
              {filteredCommands.map((cmd, idx) => {
                const IconComponent = cmd.icon || Type;
                return (
                  <button
                    key={cmd.type}
                    type="button"
                    data-slash-index={idx}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelectCommand(cmd.type)}
                    className="w-full flex items-center gap-2 p-2 rounded-xl text-left transition font-semibold cursor-pointer text-xs border"
                    style={{
                      backgroundColor: selectedIndex === idx ? `${styles.accent}14` : "transparent",
                      color: selectedIndex === idx ? styles.accent : styles.text,
                      borderColor: selectedIndex === idx ? `${styles.accent}45` : "transparent"
                    }}
                  >
                    <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border" style={{ backgroundColor: `${styles.accent}14`, color: styles.accent, borderColor: `${styles.accent}30` }}>
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-bold truncate">{cmd.label}</span>
                      <span className="block text-[9px] opacity-55 truncate">{cmd.description}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Customization drawer */}
        <AnimatePresence>
          {isStyleDrawerOpen && (
            <motion.div
              initial={{ x: 320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="theme-customization-drawer fixed right-0 top-[61px] w-80 max-w-full bg-white border-l border-slate-200/80 shadow-2xl h-[calc(100vh-61px)] z-40 flex flex-col text-xs text-slate-800"
            >
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
                <span className="font-bold text-slate-900 text-sm">Customize</span>
                <button
                  onClick={() => setIsStyleDrawerOpen(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer p-1 rounded-md hover:bg-slate-100 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="space-y-1.5">
                  <label className="font-medium text-slate-500 block text-[11px]">Theme</label>
                  <div className="relative">
                    <select
                      value={styles.theme}
                      onChange={(e) => updateStyle("theme", e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-white text-slate-800 outline-none cursor-pointer appearance-none shadow-2xs"
                    >
                      <option value="Light">Light</option>
                      <option value="Dark">Dark</option>
                    </select>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5 rotate-90 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-medium text-slate-500 block text-[11px]">Font</label>
                  <div className="relative">
                    <select
                      value={styles.font}
                      onChange={(e) => updateStyle("font", e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-white text-slate-800 outline-none cursor-pointer appearance-none shadow-2xs"
                    >
                      <option value="Inter">Inter</option>
                      <option value="Roboto">Roboto</option>
                      <option value="Lexend">Lexend</option>
                      <option value="Poppins">Poppins</option>
                      <option value="System">System-ui</option>
                    </select>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5 rotate-90 pointer-events-none" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-medium text-slate-500 block text-[11px]">Background</label>
                    <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                      <input type="color" value={styles.background} onChange={(e) => updateStyle("background", e.target.value)} className="w-4 h-4 rounded border-0 cursor-pointer p-0 shrink-0" />
                      <input type="text" value={styles.background} onChange={(e) => updateStyle("background", e.target.value)} className="w-full text-xs outline-none bg-transparent font-mono" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-slate-500 block text-[11px]">Text</label>
                    <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                      <input type="color" value={styles.text} onChange={(e) => updateStyle("text", e.target.value)} className="w-4 h-4 rounded border-0 cursor-pointer p-0 shrink-0" />
                      <input type="text" value={styles.text} onChange={(e) => updateStyle("text", e.target.value)} className="w-full text-xs outline-none bg-transparent font-mono" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-medium text-slate-500 block text-[11px]">Button background</label>
                    <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                      <input type="color" value={styles.buttonBgColor} onChange={(e) => updateStyle("buttonBgColor", e.target.value)} className="w-4 h-4 rounded border-0 cursor-pointer p-0 shrink-0" />
                      <input type="text" value={styles.buttonBgColor} onChange={(e) => updateStyle("buttonBgColor", e.target.value)} className="w-full text-xs outline-none bg-transparent font-mono" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-slate-500 block text-[11px]">Button text</label>
                    <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                      <input type="color" value={styles.buttonTextColor} onChange={(e) => updateStyle("buttonTextColor", e.target.value)} className="w-4 h-4 rounded border-0 cursor-pointer p-0 shrink-0" />
                      <input type="text" value={styles.buttonTextColor} onChange={(e) => updateStyle("buttonTextColor", e.target.value)} className="w-full text-xs outline-none bg-transparent font-mono" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-medium text-slate-500 block text-[11px]">Accent</label>
                  <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                    <input type="color" value={styles.accent} onChange={(e) => updateStyle("accent", e.target.value)} className="w-4 h-4 rounded border-0 cursor-pointer p-0 shrink-0" />
                    <input type="text" value={styles.accent} onChange={(e) => updateStyle("accent", e.target.value)} className="w-full text-xs outline-none bg-transparent font-mono" />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-xs">Advanced</span>
                  <span className="px-2 py-0.5 bg-primary-50 text-primary-600 rounded-full text-[10px] font-bold tracking-wide">Pro</span>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-800 text-xs">Layout</h4>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Page width</label>
                      <input type="text" value={styles.pageWidth} onChange={(e) => updateStyle("pageWidth", e.target.value)} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Base font size</label>
                      <input type="text" value={styles.baseFontSize} onChange={(e) => updateStyle("baseFontSize", e.target.value)} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 items-end">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Logo</label>
                      <div onClick={() => logoFileRef.current?.click()} className="w-9 h-9 border border-slate-200 rounded-xl flex items-center justify-center bg-slate-50 cursor-pointer hover:bg-slate-100 transition overflow-hidden shadow-2xs" title="Upload Logo">
                        {styles.logoUrl ? <img src={styles.logoUrl} alt="Logo preview" className="w-full h-full object-cover" /> : <ImageIconLucide className="w-4 h-4 text-slate-400" />}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Width</label>
                      <input type="text" value={styles.logoWidth} onChange={(e) => updateStyle("logoWidth", e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Height</label>
                      <input type="text" value={styles.logoHeight} onChange={(e) => updateStyle("logoHeight", e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Radius</label>
                      <input type="text" value={styles.logoRadius} onChange={(e) => updateStyle("logoRadius", e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <input type="text" value={styles.logoUrl.startsWith("data:") ? "" : styles.logoUrl} onChange={(e) => updateStyle("logoUrl", e.target.value)} placeholder={styles.logoUrl.startsWith("data:") ? "Uploaded image (saved)" : "Or paste Logo Image URL..."} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-[11px] outline-none bg-white shadow-2xs font-mono text-slate-600" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 items-end pt-2">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Cover Banner</label>
                      <div onClick={() => coverFileRef.current?.click()} className="w-full h-8 border border-slate-200 rounded-xl flex items-center justify-center bg-slate-50 cursor-pointer hover:bg-slate-100 transition overflow-hidden shadow-2xs" title="Upload Cover">
                        {styles.coverUrl ? <img src={styles.coverUrl} alt="Cover preview" className="w-full h-full object-cover" /> : <div className="flex items-center gap-1.5 text-[11px] text-slate-500"><Upload className="w-3.5 h-3.5 text-slate-400" /><span>Upload Banner</span></div>}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Height</label>
                      <input type="text" value={styles.coverHeight} onChange={(e) => updateStyle("coverHeight", e.target.value)} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <input type="text" value={styles.coverUrl.startsWith("data:") ? "" : styles.coverUrl} onChange={(e) => updateStyle("coverUrl", e.target.value)} placeholder={styles.coverUrl.startsWith("data:") ? "Uploaded image (saved)" : "Or paste Cover Image URL..."} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-[11px] outline-none bg-white shadow-2xs font-mono text-slate-600" />
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h4 className="font-semibold text-slate-800 text-xs">Inputs</h4>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Width</label>
                      <div className="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden shadow-2xs">
                        <button type="button" onClick={() => updateStyle("inputWidth", "100%")} className="p-1.5 hover:bg-slate-50 border-r border-slate-200 text-slate-500" title="Full width"><Maximize2 className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => updateStyle("inputWidth", "75%")} className="p-1.5 hover:bg-slate-50 border-r border-slate-200 text-slate-500" title="75% width"><Minimize2 className="w-3.5 h-3.5" /></button>
                        <input type="text" value={styles.inputWidth} onChange={(e) => updateStyle("inputWidth", e.target.value)} className="w-full px-2 py-1.5 text-xs outline-none bg-transparent" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Height</label>
                      <input type="text" value={styles.inputHeight} onChange={(e) => updateStyle("inputHeight", e.target.value)} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Background</label>
                      <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                        <input type="color" value={styles.inputBgColor} onChange={(e) => updateStyle("inputBgColor", e.target.value)} className="w-4 h-4 rounded border-0 cursor-pointer p-0" />
                        <input type="text" value={styles.inputBgColor} onChange={(e) => updateStyle("inputBgColor", e.target.value)} className="w-full text-xs outline-none bg-transparent font-mono" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Placeholder</label>
                      <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                        <input type="color" value={styles.inputPlaceholderColor} onChange={(e) => updateStyle("inputPlaceholderColor", e.target.value)} className="w-4 h-4 rounded border-0 cursor-pointer p-0" />
                        <input type="text" value={styles.inputPlaceholderColor} onChange={(e) => updateStyle("inputPlaceholderColor", e.target.value)} className="w-full text-xs outline-none bg-transparent font-mono" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Border</label>
                      <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                        <input type="color" value={styles.inputBorderColor} onChange={(e) => updateStyle("inputBorderColor", e.target.value)} className="w-3.5 h-3.5 rounded border-0 cursor-pointer p-0" />
                        <input type="text" value={styles.inputBorderColor} onChange={(e) => updateStyle("inputBorderColor", e.target.value)} className="w-full text-[10px] outline-none bg-transparent font-mono" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Width</label>
                      <input type="text" value={styles.inputBorderWidth} onChange={(e) => updateStyle("inputBorderWidth", e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Radius</label>
                      <input type="text" value={styles.inputRadius} onChange={(e) => updateStyle("inputRadius", e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Margin bottom</label>
                      <input type="text" value={styles.inputMarginBottom} onChange={(e) => updateStyle("inputMarginBottom", e.target.value)} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Horizontal padding</label>
                      <input type="text" value={styles.inputHorizontalPadding} onChange={(e) => updateStyle("inputHorizontalPadding", e.target.value)} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h4 className="font-semibold text-slate-800 text-xs">Buttons</h4>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Width</label>
                      <div className="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden shadow-2xs">
                        <button type="button" onClick={() => updateStyle("buttonWidth", "auto")} className="p-1.5 hover:bg-slate-50 border-r border-slate-200 text-slate-500" title="Auto"><ArrowRight className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => updateStyle("buttonWidth", "100%")} className="p-1.5 hover:bg-slate-50 border-r border-slate-200 text-slate-500" title="Full"><Maximize2 className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => updateStyle("buttonWidth", "fit-content")} className="p-1.5 hover:bg-slate-50 border-r border-slate-200 text-slate-500" title="Hug"><Minimize2 className="w-3.5 h-3.5" /></button>
                        <input type="text" value={styles.buttonWidth} onChange={(e) => updateStyle("buttonWidth", e.target.value)} className="w-full px-2 py-1.5 text-xs outline-none bg-transparent" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Height</label>
                      <input type="text" value={styles.buttonHeight} onChange={(e) => updateStyle("buttonHeight", e.target.value)} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Alignment</label>
                      <div className="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden shadow-2xs">
                        <button type="button" onClick={() => updateStyle("buttonAlignment", "left")} className={`p-1.5 flex-1 hover:bg-slate-50 border-r border-slate-200 flex justify-center ${styles.buttonAlignment === "left" ? "bg-primary-50 text-primary-600" : "text-slate-500"}`}><AlignLeft className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => updateStyle("buttonAlignment", "center")} className={`p-1.5 flex-1 hover:bg-slate-50 border-r border-slate-200 flex justify-center ${styles.buttonAlignment === "center" ? "bg-primary-50 text-primary-600" : "text-slate-500"}`}><AlignCenter className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => updateStyle("buttonAlignment", "right")} className={`p-1.5 flex-1 hover:bg-slate-50 flex justify-center ${styles.buttonAlignment === "right" ? "bg-primary-50 text-primary-600" : "text-slate-500"}`}><AlignRight className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Font size</label>
                      <input type="text" value={styles.buttonFontSize} onChange={(e) => updateStyle("buttonFontSize", e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Corner radius</label>
                      <input type="text" value={styles.buttonRadius} onChange={(e) => updateStyle("buttonRadius", e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Background</label>
                      <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                        <input type="color" value={styles.buttonBgColor} onChange={(e) => updateStyle("buttonBgColor", e.target.value)} className="w-4 h-4 rounded border-0 cursor-pointer p-0" />
                        <input type="text" value={styles.buttonBgColor} onChange={(e) => updateStyle("buttonBgColor", e.target.value)} className="w-full text-xs outline-none bg-transparent font-mono" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Text</label>
                      <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-2 py-1.5 bg-white shadow-2xs">
                        <input type="color" value={styles.buttonTextColor} onChange={(e) => updateStyle("buttonTextColor", e.target.value)} className="w-4 h-4 rounded border-0 cursor-pointer p-0" />
                        <input type="text" value={styles.buttonTextColor} onChange={(e) => updateStyle("buttonTextColor", e.target.value)} className="w-full text-xs outline-none bg-transparent font-mono" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Vertical margin</label>
                      <input type="text" value={styles.buttonVerticalMargin} onChange={(e) => updateStyle("buttonVerticalMargin", e.target.value)} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-medium block">Horizontal padding</label>
                      <input type="text" value={styles.buttonHorizontalPadding} onChange={(e) => updateStyle("buttonHorizontalPadding", e.target.value)} className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs outline-none bg-white shadow-2xs" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800 text-xs">Custom CSS</span>
                    <span className="px-2 py-0.5 bg-primary-50 text-primary-600 rounded-full text-[10px] font-bold tracking-wide">Pro</span>
                  </div>
                  <div className="bg-slate-900 rounded-xl p-3 text-primary-400 font-mono text-[11px] shadow-inner space-y-1">
                    <span className="text-primary-400">&lt;style&gt;</span>
                    <textarea
                      rows={4}
                      value={styles.customCss}
                      onChange={(e) => updateStyle("customCss", e.target.value)}
                      className="w-full bg-transparent outline-none resize-none text-slate-200 font-mono"
                    />
                    <span className="text-primary-400">&lt;/style&gt;</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* MODALS */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 text-slate-900">
            {activeModal === "templates" && !previewTemplate && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                className="bg-white rounded-3xl shadow-2xl border border-slate-200/80 max-w-6xl w-full relative overflow-hidden flex flex-col h-[90vh]"
              >
                <div className="px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between border-b border-slate-100 bg-white sticky top-0 z-20">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center font-bold">
                      <LayoutTemplate className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-sm tracking-tight text-slate-800">Templates Gallery</span>
                  </div>
                  <button
                    onClick={() => setActiveModal(null)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full transition cursor-pointer"
                  >
                    <span>Close</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-5 sm:px-16 py-8 sm:py-10 space-y-8 sm:space-y-10">
                  <div className="text-center max-w-2xl mx-auto space-y-3">
                    <h1 className="text-2xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Explore form & survey templates</h1>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      Explore, pick, and customize templates to your needs.
                    </p>

                    <div className="pt-2 max-w-md mx-auto">
                      <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                        <input
                          type="text"
                          value={templateSearch}
                          onChange={(e) => setTemplateSearch(e.target.value)}
                          placeholder="Search templates..."
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-full text-xs sm:text-sm outline-none focus:bg-white focus:border-slate-400 transition shadow-2xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 flex-wrap pb-2">
                    {TEMPLATE_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setTemplateCategory(cat)}
                        className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-full transition cursor-pointer shadow-2xs ${
                          templateCategory === cat
                            ? "bg-primary-600 text-white shadow-sm"
                            : "bg-white text-slate-500 border border-slate-200 hover:border-slate-300 hover:text-slate-800"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 pb-12">
                    {filteredTemplates.length === 0 ? (
                      <div className="col-span-full text-center py-16 text-sm text-slate-400 font-medium">
                        No templates found matching your search.
                      </div>
                    ) : (
                      filteredTemplates.map((template) => (
                        <div
                          key={template.id}
                          onClick={() => setPreviewTemplate(template)}
                          className="group bg-white border border-slate-200 hover:border-primary-400 rounded-3xl overflow-hidden transition-all duration-200 hover:shadow-xl cursor-pointer flex flex-col justify-between"
                        >
                          <div className="h-52 overflow-hidden relative bg-slate-100 border-b border-slate-100">
                            <img src={template.imageUrl} alt={template.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          </div>

                          <div className="p-5 flex items-center justify-between gap-3 bg-white">
                            <div className="min-w-0">
                              <h3 className="text-sm font-bold text-slate-900 group-hover:text-primary-600 transition truncate">{template.title}</h3>
                              <p className="text-xs text-slate-500 mt-0.5 truncate">{template.creator}</p>
                            </div>
                            <div className="flex items-center gap-1 text-xs font-semibold text-slate-400 shrink-0">
                              <ArrowDown className="w-3.5 h-3.5" />
                              <span>{template.downloads}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeModal === "templates" && previewTemplate && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-4xl w-full relative overflow-hidden flex flex-col h-[90vh]"
              >
                <div className="px-5 sm:px-8 py-4 flex items-center justify-between gap-3 border-b border-slate-100 bg-white sticky top-0 z-20 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 min-w-0">
                    <button onClick={() => setPreviewTemplate(null)} className="hover:text-slate-900 cursor-pointer font-semibold transition shrink-0">
                      Templates
                    </button>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-slate-900 font-bold truncate">{previewTemplate.title}</span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button onClick={() => setActiveModal(null)} className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer transition">
                      Close
                    </button>
                    <button
                      onClick={() => handleApplyTemplate(previewTemplate)}
                      className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-4 py-2 rounded-xl text-xs sm:text-sm transition cursor-pointer shadow-md flex items-center gap-1.5"
                    >
                      <span>Use this template</span>
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-5 sm:px-24 py-10 sm:py-12 space-y-8 bg-white text-slate-800">
                  <div className="space-y-4 max-w-2xl">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{previewTemplate.title}</h1>
                    <p className="text-base sm:text-lg text-slate-700 italic leading-relaxed">{previewTemplate.description}</p>
                    {previewTemplate.subDescription && <p className="text-sm sm:text-base text-slate-600 italic leading-relaxed">{previewTemplate.subDescription}</p>}
                    {previewTemplate.footerDescription && <p className="text-sm sm:text-base text-slate-600 italic leading-relaxed">{previewTemplate.footerDescription}</p>}
                  </div>

                  <hr className="border-slate-100 my-6" />

                  <div className="space-y-6 pt-4 max-w-2xl">
                    <div className="space-y-4">
                      {previewTemplate.blocks.map((b, idx) =>
                        b.type.startsWith("heading") ? (
                          <h2 key={idx} className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight pt-2">{b.label}</h2>
                        ) : (
                          <div key={idx} className="space-y-1">
                            <label className="text-xs font-semibold text-slate-700 block">{b.label}</label>
                            <input type="text" disabled placeholder={b.label} className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-400 cursor-not-allowed shadow-2xs" />
                          </div>
                        )
                      )}
                    </div>

                    <div className="pt-6">
                      <button
                        onClick={() => handleApplyTemplate(previewTemplate)}
                        className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition cursor-pointer flex items-center gap-2 shadow-md"
                      >
                        <span>{previewTemplate.buttonText || "Submit"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeModal === "import" && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 relative">
                <div className="flex items-center justify-between mb-5 border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 text-base">Import Questions</h3>
                  <button onClick={() => setActiveModal(null)} className="p-1 text-slate-400 hover:text-slate-600 rounded-xl cursor-pointer transition"><X className="w-4 h-4" /></button>
                </div>
                <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".csv,.json" className="hidden" />
                <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-slate-200 hover:border-primary-400 hover:bg-primary-50/30 rounded-2xl p-6 text-center mb-4 bg-slate-50/50 cursor-pointer transition">
                  <Download className="w-6 h-6 text-primary-500 mx-auto mb-2 pointer-events-none" />
                  <p className="text-xs font-medium text-slate-700 pointer-events-none">Click to upload CSV or JSON file</p>
                </div>
              </motion.div>
            )}

            {activeModal === "settings" && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 relative max-h-[85vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-5 border-b border-slate-100 pb-3 sticky top-0 bg-white z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                      <Settings className="w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">Form Settings</h3>
                  </div>
                  <button onClick={() => setActiveModal(null)} className="p-1 text-slate-400 hover:text-slate-600 rounded-xl cursor-pointer transition"><X className="w-4 h-4" /></button>
                </div>

                <div className="space-y-4 text-xs">
                  {[
                    { key: "collectEmail", title: "Collect Email Addresses", body: "Require respondents to provide an email address" },
                    { key: "limitOneResponse", title: "Limit to 1 response", body: "Restrict respondents to submit only once" },
                    { key: "syncToNotion", title: "Sync responses to Notion", body: "Automatically push new submissions to Notion database" }
                  ].map((row) => (
                    <label key={row.key} className="flex items-center justify-between gap-3 p-3.5 border border-slate-200/80 rounded-2xl cursor-pointer hover:bg-slate-50 transition shadow-2xs">
                      <div>
                        <p className="font-semibold text-slate-900">{row.title}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{row.body}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={formSettings[row.key]}
                        onChange={(e) => setFormSettings({ ...formSettings, [row.key]: e.target.checked })}
                        className="rounded border-slate-300 text-primary-600 focus:ring-0 cursor-pointer w-4 h-4 accent-primary-600 shrink-0"
                      />
                    </label>
                  ))}

                  <div className="space-y-1.5 p-3.5 border border-slate-200/80 rounded-2xl shadow-2xs">
                    <label className="font-semibold text-slate-900 block">Redirect on submission URL</label>
                    <p className="text-[11px] text-slate-400">Send users to an external website after submitting</p>
                    <input
                      type="url"
                      value={formSettings.redirectUrl}
                      onChange={(e) => setFormSettings({ ...formSettings, redirectUrl: e.target.value })}
                      placeholder="https://example.com/thank-you"
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-slate-50/50 focus:bg-white transition mt-1 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5 p-3.5 border border-slate-200/80 rounded-2xl shadow-2xs">
                    <label className="font-semibold text-slate-900 block">Custom Success Message</label>
                    <p className="text-[11px] text-slate-400">Message shown to users immediately after submission</p>
                    <textarea
                      rows={2}
                      value={formSettings.successMessage}
                      onChange={(e) => setFormSettings({ ...formSettings, successMessage: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-slate-50/50 focus:bg-white transition mt-1 resize-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 mt-6 pt-3 border-t border-slate-100">
                  <button onClick={() => setActiveModal(null)} className="px-4 py-2 text-xs font-semibold border border-slate-200 text-slate-700 rounded-xl cursor-pointer hover:bg-slate-50 transition">Cancel</button>
                  <button
                    onClick={() => {
                      setActiveModal(null);
                      setStatusMessage("Settings saved successfully!");
                      setTimeout(() => setStatusMessage(""), 4000);
                    }}
                    className="px-4 py-2 text-xs font-semibold bg-primary-600 hover:bg-primary-700 text-white rounded-xl cursor-pointer transition shadow-sm"
                  >
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}

            {/* LIVE PREVIEW: desktop browser window / true phone frame */}
            {activeModal === "preview" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 14 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full max-w-6xl h-[calc(100vh-24px)] sm:h-[calc(100vh-48px)] flex flex-col rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-slate-100"
              >
                {/* Top bar */}
                <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3 bg-white border-b border-slate-200 shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-sm shrink-0" style={{ backgroundColor: styles.accent, color: styles.buttonTextColor }}>
                      <Sparkle className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs tracking-wide text-slate-900 truncate">Live Respondent View</h4>
                      <p className="text-[10px] text-slate-500 truncate">Test interactivity before publishing</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <div className="flex items-center rounded-xl p-1 border border-slate-200 bg-slate-50 text-xs">
                      {[
                        { key: "desktop", label: "Desktop", icon: Monitor },
                        { key: "mobile", label: "Mobile", icon: Smartphone }
                      ].map(({ key, label, icon: DevIcon }) => (
                        <button
                          key={key}
                          onClick={() => setPreviewDevice(key)}
                          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer"
                          style={
                            previewDevice === key
                              ? { backgroundColor: styles.buttonBgColor, color: styles.buttonTextColor }
                              : { color: "#64748b" }
                          }
                        >
                          <DevIcon className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">{label}</span>
                        </button>
                      ))}
                    </div>

                    <button onClick={closePreview} className="p-2 rounded-xl cursor-pointer transition text-slate-500 hover:text-slate-900 hover:bg-slate-100" title="Close preview (Esc)">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Stage */}
                <div
                  className="flex-1 min-h-0 flex items-center justify-center overflow-auto p-3 sm:p-6"
                  style={{ background: "radial-gradient(circle at 50% 0%, #e2e8f0 0%, #cbd5e1 100%)" }}
                >
                  {previewDevice === "mobile" ? (
                    <PhoneFrame scale={previewScale} screenBg={styles.background} dark={isDark}>
                      {renderPreviewForm(true)}
                    </PhoneFrame>
                  ) : (
                    <div className="w-full max-w-4xl h-full flex flex-col rounded-2xl overflow-hidden border border-slate-300 shadow-2xl bg-white">
                      <div className="h-10 shrink-0 flex items-center gap-3 px-4 bg-slate-100 border-b border-slate-200">
                        <div className="flex gap-1.5">
                          <span className="w-3 h-3 rounded-full bg-red-400" />
                          <span className="w-3 h-3 rounded-full bg-amber-400" />
                          <span className="w-3 h-3 rounded-full bg-green-400" />
                        </div>
                        <div className="flex-1 max-w-md mx-auto h-6 rounded-md bg-white border border-slate-200 text-[11px] text-slate-500 flex items-center px-3 gap-1.5 min-w-0">
                          <Lock className="w-3 h-3 shrink-0" />
                          <span className="truncate">forms.app/f/{formSlug}</span>
                        </div>
                      </div>
                      <div className="flex-1 overflow-y-auto" style={{ backgroundColor: styles.background }}>
                        <div className="mx-auto w-full" style={{ maxWidth: Math.min(numPx(styles.pageWidth, 700), 720), padding: "28px 24px 0" }}>
                          {renderPreviewForm(false)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
