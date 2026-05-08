import { useParams } from "react-router-dom"
import { useState } from "react"
import Newsletter from "../Main/section-7/Section7"
import { jobs } from "../../data/jobs"

const details = [
  "Create and edit video content for multi-platform use and distribution for social media channels (Facebook, Youtube, Instagram, Snapchat, IGTV, Facebook Stories and Instagram Stories).",
  "Design & Create highly engaging industry-related content in both photo, gif & video format",
  "Publish Posts on various social media channels",
  "Promote content on social networks and monitor engagement (e.g. comments and shares)",
  "Research industry-related topics",
  "Editing audio and sound design on projects",
  "Engage in opportunities to develop original content and concepts for web and mobile",
  "Create motion graphics and animations using 2D and 3D applications for marketing and promotional usage.",
  "Manage the day-to-day handling of all social media channels such as LinkedIn, Facebook, Twitter, Pinterest, Instagram, Tiktok and YouTube, adapting content to suit different channels",
]

const requirements = [
  "3+ years of experience in a similar role",
  "Strong communication and interpersonal skills",
  "Proficiency in design tools such as Figma, Adobe XD",
  "Experience with modern frameworks and tools",
  "Ability to work independently and in a team",
  "Strong problem-solving skills",
  "Bachelor's degree in relevant field preferred",
]

const responsibilities = [
  "Lead and manage project timelines and deliverables",
  "Collaborate with cross-functional teams",
  "Ensure quality standards are met across all outputs",
  "Report progress to senior management",
  "Mentor junior team members",
  "Conduct research and present findings",
  "Participate in client meetings and presentations",
]

export default function Inner() {
  const { id } = useParams()
  const job = jobs.find(j => j.id === Number(id))
  const [activeTab, setActiveTab] = useState("details")

  if (!job) {
    return (
      <div className="mx-[20px] px-[20px] py-[120px] text-center sm:mx-[50px]">
        <h2 className="text-[32px] font-[600] text-[#232536]">Vakansiya topilmadi</h2>
        <p className="mt-[16px] text-[#5D5F6D]">Bunday id li ish o'rni mavjud emas.</p>
      </div>
    )
  }

  return (
    <>
      <div className="mx-[20px] px-[20px] sm:mx-[50px] xc:mx-[100px] pb-[72px] pt-[72px] sm:px-[50px] lg:pb-[96px] lg:pt-[120px] xc:px-[140px]">
        <div className="flex flex-col items-start justify-between gap-[40px] lg:flex-row">
          <div className="pb-[24px] text-[14px] opacity-[87%] text-[#232536]">
            <p>CAREER AT ETHER</p>
            <h1 className="text-[34px] font-[600] text-[#232536] sm:text-[48px]">{job.title}</h1>
            <p className="mt-[12px] text-[#5D5F6D]">{job.location}</p>
            <p className="text-[#5D5F6D]">{job.salary}</p>
            <button className="mt-[32px] relative flex h-16 w-[182px] items-center justify-between overflow-hidden bg-[#4c4cff] px-5 pl-9 text-white">
              <span className="absolute left-0 top-0 h-[32px] w-[32px]">
                <span className="absolute left-0 top-0 h-[22px] w-[22px] bg-[#ffb067]" />
                <span className="absolute left-[22px] top-0 h-[10px] w-[10px] bg-white/30" />
                <span className="absolute left-0 top-[22px] h-[10px] w-[10px] bg-white/20" />
              </span>
              <span className="text-[18px] font-normal leading-none">Apply Now</span>
              <span className="text-[24px] leading-none">→</span>
            </button>
          </div>
          <div className="relative min-h-[324px] w-full bg-[#FFE0C7] px-[32px] py-[64px] lg:w-[515px] lg:pl-[80px] lg:pt-[82px]">
            <div className="absolute top-0 right-0">
              <img src="/img/shape-background.png" alt="" />
            </div>
            <h4 className="font-[600] text-[24px] text-[#232536]">Job Description</h4>
            <p className="font-[400] mt-[24px] text-[#000000]">Remote, India , 4 to 5 Years Of Experience</p>
            <p className="font-[400] mt-[16px] text-[#000000]">Department: Product Engineering</p>
            <p className="font-[400] mt-[16px] text-[#000000]">Full Time 5 Position Available.</p>
          </div>
        </div>

        <div className="mt-[96px] bg-[#EEF9FA]">
          <div className="flex flex-wrap justify-center gap-[20px] border-b border-[#E0E0E0] sm:gap-[80px]">
            {["details", "requirements", "responsibilities"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative py-[20px] text-[18px] font-[600] capitalize transition-colors ${activeTab === tab ? "text-[#444CFC]" : "text-[#232536]"}`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full bg-[#444CFC]"></span>
                )}
              </button>
            ))}
          </div>

          <div className="px-[20px] py-[40px] sm:px-[48px] lg:px-[140px] lg:py-[48px]">
            <ul className="flex flex-col gap-[20px]">
              {(activeTab === "details" ? details : activeTab === "requirements" ? requirements : responsibilities).map((item, index) => (
                <li key={index} className="flex items-start gap-[12px] text-[#232536] leading-[28px]">
                  <span className="mt-[10px] h-[6px] w-[6px] flex-shrink-0 rounded-full bg-[#232536]"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-[94px]">
          <h2 className="text-[32px] font-[600] text-[#232536] mb-[32px]">Apply Now</h2>
          <div className="flex flex-col gap-[16px]">
            <div className="flex flex-col gap-[16px] sm:flex-row">
              <input type="text" placeholder="First Name" className="w-full bg-[#F5F7FA] px-[24px] py-[20px] text-[#232536] outline-none" />
              <input type="text" placeholder="Last Name" className="w-full bg-[#F5F7FA] px-[24px] py-[20px] text-[#232536] outline-none" />
            </div>
            <div className="flex flex-col gap-[16px] sm:flex-row">
              <input type="email" placeholder="Email Id" className="w-full bg-[#F5F7FA] px-[24px] py-[20px] text-[#232536] outline-none" />
              <input type="text" placeholder="Mobile No" className="w-full bg-[#F5F7FA] px-[24px] py-[20px] text-[#232536] outline-none" />
            </div>
            <textarea
              placeholder="Why do you think you are a good fit for Ether?"
              rows={6}
              className="w-full bg-[#F5F7FA] px-[24px] py-[20px] text-[#232536] outline-none resize-none"
            />
            <div className="flex items-start gap-[12px] mt-[8px]">
              <input type="checkbox" id="privacy" className="mt-[4px] w-[18px] h-[18px] accent-[#444CFC] cursor-pointer flex-shrink-0" />
              <label htmlFor="privacy" className="text-[#5D5F6D] text-[14px] leading-[24px] cursor-pointer">
                I agree to accept the privacy policy. We will add your contact details provided in this form to our system for contacting you regarding your request.
              </label>
            </div>
            <div className="mt-[8px]">
              <button className="mt-[32px] relative flex h-16 w-[251px] items-center justify-between overflow-hidden bg-[#4c4cff] px-5 pl-9 text-white">
                <span className="absolute left-0 top-0 h-[32px] w-[32px]">
                  <span className="absolute left-0 top-0 h-[22px] w-[22px] bg-[#ffb067]" />
                  <span className="absolute left-[22px] top-0 h-[10px] w-[10px] bg-white/30" />
                  <span className="absolute left-0 top-[22px] h-[10px] w-[10px] bg-white/20" />
                </span>
                <span className="text-[18px] font-normal leading-none">Submit Application</span>
                <span className="text-[24px] leading-none">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <Newsletter />
    </>
  )
}
