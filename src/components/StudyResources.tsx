import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Youtube, BookOpen, ExternalLink, TrendingUp } from "lucide-react";
import { DREAM_JOBS } from "./data/careerData";
import { Button } from "./ui/button";

interface StudyResourcesProps {
  userProfile: UserProfile;
}

export function StudyResources({ userProfile }: StudyResourcesProps) {
  const careerDetails = DREAM_JOBS.find(job => job.id === userProfile.dreamJob);
  const weakSubjects = userProfile.subjects.filter(s => s.marks < 70);
  const userSkills = [...userProfile.skills, ...userProfile.customSkills];
  
  const missingSkills = careerDetails?.requiredSkills.filter(skill => 
    !userSkills.some(userSkill => userSkill.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill.toLowerCase()))
  ) || [];

  // Real YouTube lecture resources mapped to subjects
  const getLectureResources = (subject: string) => {
    const subjectLower = subject.toLowerCase();
    
    // Real YouTube channels and playlists for Indian education
    const resourceMap: Record<string, any[]> = {
      physics: [
        { title: "Physics Complete Course - NCERT", platform: "Physics Wallah", type: "Video Series", url: "https://www.youtube.com/results?search_query=physics+wallah+class+11+physics" },
        { title: "Physics Concepts Explained", platform: "Khan Academy", type: "Video Lectures", url: "https://www.khanacademy.org/science/physics" },
        { title: "CBSE Physics Class 11 & 12", platform: "Unacademy", type: "Live Classes", url: "https://unacademy.com/goal/jee-main-and-advanced-preparation/TMOVD/physics" },
        { title: "Physics Important Questions", platform: "Vedantu", type: "Video Lectures", url: "https://www.vedantu.com/physics" },
        { title: "Physics Crash Course", platform: "YouTube - CrashCourse", type: "Video", url: "https://www.youtube.com/c/crashcourse" }
      ],
      chemistry: [
        { title: "Chemistry Complete Course", platform: "Physics Wallah", type: "Video Series", url: "https://www.youtube.com/results?search_query=physics+wallah+chemistry" },
        { title: "Organic Chemistry", platform: "Khan Academy", type: "Video Lectures", url: "https://www.khanacademy.org/science/organic-chemistry" },
        { title: "CBSE Chemistry", platform: "Unacademy", type: "Live Classes", url: "https://unacademy.com/goal/jee-main-and-advanced-preparation/TMOVD/chemistry" },
        { title: "Chemistry NCERT Solutions", platform: "Vedantu", type: "Interactive", url: "https://www.vedantu.com/chemistry" },
        { title: "Chemistry Crash Course", platform: "YouTube", type: "Video", url: "https://www.youtube.com/results?search_query=chemistry+crash+course" }
      ],
      mathematics: [
        { title: "Mathematics Full Course", platform: "Khan Academy", type: "Video Series", url: "https://www.khanacademy.org/math" },
        { title: "Maths Class 11 & 12", platform: "Physics Wallah", type: "Video Lectures", url: "https://www.youtube.com/results?search_query=physics+wallah+maths" },
        { title: "Advanced Mathematics", platform: "BYJU'S", type: "Interactive", url: "https://byjus.com/maths/" },
        { title: "JEE Maths Preparation", platform: "Unacademy", type: "Live Classes", url: "https://unacademy.com/goal/jee-main-and-advanced-preparation/TMOVD/mathematics" },
        { title: "Maths Problem Solving", platform: "YouTube - 3Blue1Brown", type: "Video", url: "https://www.youtube.com/c/3blue1brown" }
      ],
      biology: [
        { title: "Biology Complete NCERT", platform: "Biology by Vedantu", type: "Video Series", url: "https://www.vedantu.com/biology" },
        { title: "NEET Biology", platform: "Physics Wallah", type: "Video Lectures", url: "https://www.youtube.com/results?search_query=physics+wallah+biology" },
        { title: "Biology Concepts", platform: "Khan Academy", type: "Video Lectures", url: "https://www.khanacademy.org/science/biology" },
        { title: "CBSE Biology", platform: "Unacademy", type: "Live Classes", url: "https://unacademy.com/goal/neet-ug/KSCGY/biology" },
        { title: "Biology Crash Course", platform: "YouTube", type: "Video", url: "https://www.youtube.com/results?search_query=biology+crash+course+amoeba+sisters" }
      ],
      english: [
        { title: "English Grammar Complete", platform: "English with Lucy", type: "Video Series", url: "https://www.youtube.com/c/EnglishwithLucy" },
        { title: "CBSE English Literature", platform: "Magnet Brains", type: "Video Lectures", url: "https://www.youtube.com/c/MagnetBrainsEducation" },
        { title: "English Writing Skills", platform: "Grammarly", type: "Interactive", url: "https://www.grammarly.com/blog/category/handbook/" },
        { title: "English Communication", platform: "Learn English Lab", type: "Video Course", url: "https://www.youtube.com/results?search_query=english+communication+course" },
        { title: "Literature Analysis", platform: "CrashCourse", type: "Video", url: "https://www.youtube.com/results?search_query=crash+course+literature" }
      ],
      history: [
        { title: "History Complete Course", platform: "Magnet Brains", type: "Video Series", url: "https://www.youtube.com/results?search_query=magnet+brains+history" },
        { title: "World History", platform: "CrashCourse", type: "Video Lectures", url: "https://www.youtube.com/results?search_query=crash+course+world+history" },
        { title: "Indian History", platform: "Unacademy", type: "Live Classes", url: "https://unacademy.com/goal/upsc-civil-services-examination-ias-preparation/KSCGY/history" },
        { title: "History NCERT", platform: "Study IQ", type: "Video Lectures", url: "https://www.youtube.com/c/StudyIQeducation" },
        { title: "Modern History", platform: "YouTube", type: "Video", url: "https://www.youtube.com/results?search_query=modern+indian+history" }
      ],
      geography: [
        { title: "Geography Complete", platform: "Magnet Brains", type: "Video Series", url: "https://www.youtube.com/results?search_query=magnet+brains+geography" },
        { title: "Physical Geography", platform: "UPSC", type: "Video Lectures", url: "https://www.youtube.com/results?search_query=physical+geography+upsc" },
        { title: "Indian Geography", platform: "Unacademy", type: "Live Classes", url: "https://unacademy.com/goal/upsc-civil-services-examination-ias-preparation/KSCGY/geography" },
        { title: "World Geography", platform: "National Geographic", type: "Interactive", url: "https://www.nationalgeographic.org/education/" },
        { title: "Geography Crash Course", platform: "YouTube", type: "Video", url: "https://www.youtube.com/results?search_query=crash+course+geography" }
      ],
      economics: [
        { title: "Economics Complete Course", platform: "Rajat Arora", type: "Video Series", url: "https://www.youtube.com/results?search_query=rajat+arora+economics" },
        { title: "Microeconomics", platform: "Khan Academy", type: "Video Lectures", url: "https://www.khanacademy.org/economics-finance-domain/microeconomics" },
        { title: "Macroeconomics", platform: "Khan Academy", type: "Video Lectures", url: "https://www.khanacademy.org/economics-finance-domain/macroeconomics" },
        { title: "Indian Economy", platform: "Study IQ", type: "Live Classes", url: "https://www.youtube.com/results?search_query=study+iq+indian+economy" },
        { title: "Economics for UPSC", platform: "Unacademy", type: "Video", url: "https://unacademy.com/goal/upsc-civil-services-examination-ias-preparation/KSCGY/economics" }
      ],
      accountancy: [
        { title: "Accountancy Complete", platform: "Commerce Baba", type: "Video Series", url: "https://www.youtube.com/c/CommerceBaba" },
        { title: "Accounting Basics", platform: "Khan Academy", type: "Video Lectures", url: "https://www.khanacademy.org/economics-finance-domain/core-finance/accounting-and-financial-stateme" },
        { title: "CBSE Accountancy", platform: "Sunil Panda", type: "Video Lectures", url: "https://www.youtube.com/c/SunilPandaCommerce" },
        { title: "Advanced Accounting", platform: "Unacademy", type: "Live Classes", url: "https://unacademy.com/" },
        { title: "Accounting Crash Course", platform: "YouTube", type: "Video", url: "https://www.youtube.com/results?search_query=accounting+crash+course" }
      ],
      "business studies": [
        { title: "Business Studies Complete", platform: "Sunil Panda", type: "Video Series", url: "https://www.youtube.com/results?search_query=sunil+panda+business+studies" },
        { title: "CBSE Business Studies", platform: "Rajat Arora", type: "Video Lectures", url: "https://www.youtube.com/results?search_query=rajat+arora+business+studies" },
        { title: "Management Concepts", platform: "Unacademy", type: "Live Classes", url: "https://unacademy.com/" },
        { title: "Entrepreneurship", platform: "YouTube", type: "Interactive", url: "https://www.youtube.com/results?search_query=entrepreneurship+course" },
        { title: "Business Fundamentals", platform: "Coursera", type: "Video", url: "https://www.coursera.org/browse/business" }
      ]
    };

    // Try to match the subject
    for (const [key, resources] of Object.entries(resourceMap)) {
      if (subjectLower.includes(key) || key.includes(subjectLower)) {
        return resources;
      }
    }

    // Default resources if subject not found
    return [
      { title: `${subject} - Complete Course`, platform: "Khan Academy", type: "Video Series", url: "https://www.khanacademy.org/" },
      { title: `${subject} - NCERT Solutions`, platform: "Vedantu", type: "Video Lectures", url: "https://www.vedantu.com/" },
      { title: `${subject} - Important Topics`, platform: "Unacademy", type: "Live Classes", url: "https://unacademy.com/" },
      { title: `${subject} - Practice Problems`, platform: "BYJU'S", type: "Interactive", url: "https://byjus.com/" },
      { title: `${subject} - Crash Course`, platform: "YouTube", type: "Video", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(subject + " complete course")}` }
    ];
  };

  const getSkillResources = (skill: string) => {
    const skillLower = skill.toLowerCase();
    
    // Real courses for common skills
    const skillMap: Record<string, any[]> = {
      programming: [
        { title: "Python for Beginners", platform: "freeCodeCamp", type: "Course", url: "https://www.freecodecamp.org/learn" },
        { title: "Master Programming", platform: "Codecademy", type: "Video Course", url: "https://www.codecademy.com/" },
        { title: "CS50 - Introduction to CS", platform: "Harvard edX", type: "Certificate Course", url: "https://www.edx.org/course/cs50s-introduction-to-computer-science" },
        { title: "Programming Fundamentals", platform: "Coursera", type: "Workshop", url: "https://www.coursera.org/courses?query=programming" }
      ],
      communication: [
        { title: "Effective Communication", platform: "Coursera", type: "Course", url: "https://www.coursera.org/courses?query=communication" },
        { title: "Public Speaking Masterclass", platform: "Udemy", type: "Video Course", url: "https://www.udemy.com/topic/communication-skills/" },
        { title: "Business Communication", platform: "LinkedIn Learning", type: "Certificate Course", url: "https://www.linkedin.com/learning/topics/communication" },
        { title: "Communication Skills", platform: "YouTube", type: "Workshop", url: "https://www.youtube.com/results?search_query=communication+skills+training" }
      ],
      leadership: [
        { title: "Leadership Fundamentals", platform: "Coursera", type: "Course", url: "https://www.coursera.org/courses?query=leadership" },
        { title: "Becoming a Leader", platform: "LinkedIn Learning", type: "Video Course", url: "https://www.linkedin.com/learning/topics/leadership-and-management" },
        { title: "Leadership Skills", platform: "edX", type: "Certificate Course", url: "https://www.edx.org/learn/leadership" },
        { title: "Team Management", platform: "Udemy", type: "Workshop", url: "https://www.udemy.com/topic/leadership/" }
      ],
      "data analysis": [
        { title: "Data Analysis with Python", platform: "freeCodeCamp", type: "Course", url: "https://www.freecodecamp.org/learn/data-analysis-with-python/" },
        { title: "Excel for Data Analysis", platform: "Coursera", type: "Video Course", url: "https://www.coursera.org/learn/excel-basics-data-analysis-ibm" },
        { title: "Data Analytics", platform: "Google Career Certificates", type: "Certificate Course", url: "https://grow.google/certificates/data-analytics/" },
        { title: "SQL for Data Analysis", platform: "Khan Academy", type: "Workshop", url: "https://www.khanacademy.org/computing/computer-programming/sql" }
      ]
    };

    // Try to match the skill
    for (const [key, resources] of Object.entries(skillMap)) {
      if (skillLower.includes(key) || key.includes(skillLower)) {
        return resources;
      }
    }

    // Default skill resources
    return [
      { title: `${skill} - Beginner Guide`, platform: "Coursera", type: "Course", url: `https://www.coursera.org/courses?query=${encodeURIComponent(skill)}` },
      { title: `Master ${skill}`, platform: "Udemy", type: "Video Course", url: `https://www.udemy.com/courses/search/?q=${encodeURIComponent(skill)}` },
      { title: `${skill} Fundamentals`, platform: "edX", type: "Certificate Course", url: `https://www.edx.org/search?q=${encodeURIComponent(skill)}` },
      { title: `${skill} - Practical Training`, platform: "YouTube", type: "Workshop", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(skill + " tutorial")}` }
    ];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl text-[#001f3f] mb-2">Study Resources</h2>
            <p className="text-gray-600">Personalized learning materials for your growth</p>
          </div>
          <BookOpen className="size-12 text-[#001f3f]/20" />
        </div>
      </Card>

      {/* Weak Subjects Resources */}
      {weakSubjects.length > 0 && (
        <div>
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="size-5 text-[#001f3f]" />
            Resources for Subjects Needing Improvement
          </h3>
          <div className="space-y-6">
            {weakSubjects.map((subject, idx) => (
              <Card key={idx} className="p-6 bg-white/90 backdrop-blur">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-lg text-[#001f3f]">{subject.name}</h4>
                    <p className="text-sm text-gray-600">Current Score: {subject.marks}% | Target: 75%+</p>
                  </div>
                  <Badge variant="outline" className="border-orange-500 text-orange-600">
                    Focus Area
                  </Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {getLectureResources(subject.name).map((resource, ridx) => (
                    <div key={ridx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <Youtube className="size-5 text-red-500 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm">{resource.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">{resource.platform}</Badge>
                          <Badge variant="outline" className="text-xs">{resource.type}</Badge>
                        </div>
                      </div>
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" variant="ghost" className="flex-shrink-0 hover:bg-[#001f3f] hover:text-white">
                          <ExternalLink className="size-4" />
                        </Button>
                      </a>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Skills Development Resources */}
      {missingSkills.length > 0 && (
        <div>
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="size-5 text-[#001f3f]" />
            Resources to Develop Required Skills
          </h3>
          <div className="space-y-6">
            {missingSkills.map((skill, idx) => (
              <Card key={idx} className="p-6 bg-white/90 backdrop-blur">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-lg text-[#001f3f]">{skill}</h4>
                    <p className="text-sm text-gray-600">Essential for {careerDetails?.title}</p>
                  </div>
                  <Badge className="bg-[#001f3f]">
                    Required Skill
                  </Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {getSkillResources(skill).map((resource, ridx) => (
                    <div key={ridx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <BookOpen className="size-5 text-[#001f3f] mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm">{resource.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">{resource.platform}</Badge>
                          <Badge variant="outline" className="text-xs">{resource.type}</Badge>
                        </div>
                      </div>
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" variant="ghost" className="flex-shrink-0 hover:bg-[#001f3f] hover:text-white">
                          <ExternalLink className="size-4" />
                        </Button>
                      </a>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* General Study Resources */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4">Popular Learning Platforms</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: "Khan Academy", desc: "Free courses for all subjects", url: "https://www.khanacademy.org" },
            { name: "Coursera", desc: "University-level courses", url: "https://www.coursera.org" },
            { name: "edX", desc: "MOOCs from top universities", url: "https://www.edx.org" },
            { name: "Udemy", desc: "Practical skill courses", url: "https://www.udemy.com" },
            { name: "NPTEL", desc: "Engineering & Science courses", url: "https://nptel.ac.in" },
            { name: "Unacademy", desc: "Exam prep & learning", url: "https://unacademy.com" }
          ].map((platform, idx) => (
            <Card key={idx} className="p-4 bg-gray-50 hover:shadow-md transition-shadow">
              <h4 className="text-[#001f3f] mb-1">{platform.name}</h4>
              <p className="text-sm text-gray-600 mb-3">{platform.desc}</p>
              <a href={platform.url} target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="outline" className="w-full hover:bg-[#001f3f] hover:text-white">
                  <ExternalLink className="size-3 mr-2" />
                  Visit Platform
                </Button>
              </a>
            </Card>
          ))}
        </div>
      </Card>

      {weakSubjects.length === 0 && missingSkills.length === 0 && (
        <Card className="p-8 bg-white/90 backdrop-blur text-center">
          <p className="text-lg text-green-600 mb-2">🎉 Excellent Performance!</p>
          <p className="text-gray-600">You're doing great in all subjects and have all required skills. Keep up the good work!</p>
        </Card>
      )}
    </div>
  );
}
