import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { MapPin, Target, GraduationCap, Award, Briefcase, TrendingUp } from "lucide-react";
import { DREAM_JOBS } from "./data/careerData";

interface RoadmapProps {
  userProfile: UserProfile;
}

export function Roadmap({ userProfile }: RoadmapProps) {
  const careerDetails = DREAM_JOBS.find(job => job.id === userProfile.dreamJob);
  const currentGrade = parseInt(userProfile.grade);

  const getRoadmapSteps = () => {
    const steps = [];

    // Current grade
    if (currentGrade === 9) {
      steps.push({
        phase: "Grade 9 (Current)",
        duration: "Now",
        icon: MapPin,
        color: "bg-blue-500",
        tasks: [
          "Focus on building strong fundamentals in all subjects",
          "Target 85%+ in all subjects",
          "Develop good study habits and time management",
          "Explore your interests and career options",
          "Join extracurricular activities"
        ]
      });
      steps.push({
        phase: "Grade 10",
        duration: "Next Year",
        icon: Target,
        color: "bg-blue-400",
        tasks: [
          `Target Score: ${careerDetails?.targetScore}%+ in Board Exams`,
          "Complete NCERT thoroughly for all subjects",
          "Practice previous 10 years question papers",
          "Decide on stream based on career goal",
          "Start preparing for entrance exams if required"
        ]
      });
    } else if (currentGrade === 10) {
      steps.push({
        phase: "Grade 10 (Current)",
        duration: "Now",
        icon: MapPin,
        color: "bg-blue-500",
        tasks: [
          `Target Score: ${careerDetails?.targetScore}%+ in Board Exams`,
          "Focus heavily on Board exam preparation",
          "Complete all NCERT and reference books",
          "Practice sample papers weekly",
          `Choose ${careerDetails?.stream || 'appropriate stream'} for Grade 11`
        ]
      });
    }

    if (currentGrade <= 10) {
      steps.push({
        phase: "Grade 11",
        duration: currentGrade === 9 ? "In 2 years" : "Next Year",
        icon: BookOpen,
        color: "bg-green-500",
        tasks: [
          `Stream: ${careerDetails?.stream || 'As per career'}`,
          `Key Subjects: ${careerDetails?.keySubjects.join(', ')}`,
          `Maintain ${careerDetails?.targetScore || 85}%+ average`,
          "Start entrance exam preparation (if applicable)",
          "Build strong conceptual understanding",
          "Join coaching/online courses if needed"
        ]
      });

      steps.push({
        phase: "Grade 12",
        duration: currentGrade === 9 ? "In 3 years" : currentGrade === 10 ? "In 2 years" : "Next Year",
        icon: GraduationCap,
        color: "bg-green-400",
        tasks: [
          `Target Board Exam Score: ${careerDetails?.targetScore}%+`,
          "Prepare intensively for entrance exams",
          "Focus on subjects critical for entrance exams",
          "Take multiple mock tests",
          "Apply to colleges (start in Grade 12)",
          "Complete entrance exam applications"
        ]
      });
    }

    if (currentGrade === 11) {
      steps.push({
        phase: "Grade 11 (Current)",
        duration: "Now",
        icon: MapPin,
        color: "bg-blue-500",
        tasks: [
          `Key Subjects: ${careerDetails?.keySubjects.join(', ')}`,
          `Maintain ${careerDetails?.targetScore}%+ average`,
          "Build strong foundation for Grade 12",
          "Start entrance exam preparation",
          "Join relevant coaching if needed"
        ]
      });
      steps.push({
        phase: "Grade 12",
        duration: "Next Year",
        icon: GraduationCap,
        color: "bg-blue-400",
        tasks: [
          `Target Board Exam Score: ${careerDetails?.targetScore}%+`,
          "Intensive entrance exam preparation",
          "Take multiple mock tests monthly",
          "Apply to top colleges",
          "Complete all entrance exam applications"
        ]
      });
    }

    if (currentGrade === 12) {
      steps.push({
        phase: "Grade 12 (Current)",
        duration: "Now",
        icon: MapPin,
        color: "bg-blue-500",
        tasks: [
          `Target Board Exam Score: ${careerDetails?.targetScore}%+`,
          "Final push for entrance exams",
          "Complete college applications",
          "Prepare for interviews if required",
          "Stay focused and manage stress"
        ]
      });
    }

    // Higher Education
    steps.push({
      phase: "Undergraduate Studies",
      duration: currentGrade <= 10 ? "After Grade 12" : "Soon",
      icon: Award,
      color: "bg-purple-500",
      tasks: [
        `Pursue: ${careerDetails?.requiredEducation}`,
        `Focus on: ${careerDetails?.keySubjects.join(', ')}`,
        "Maintain high GPA/percentage",
        "Participate in projects and internships",
        "Build relevant skills and network",
        "Consider research opportunities"
      ]
    });

    // Certifications
    steps.push({
      phase: "Certifications & Qualifications",
      duration: "During/After UG",
      icon: Award,
      color: "bg-purple-400",
      tasks: careerDetails?.certificates || []
    });

    // Career Start
    steps.push({
      phase: careerDetails?.title || "Career",
      duration: "Final Goal",
      icon: Briefcase,
      color: "bg-[#001f3f]",
      tasks: [
        "Start professional career",
        "Gain practical experience",
        "Continue learning and upskilling",
        "Build professional network",
        "Aim for leadership roles",
        "Consider specialization/higher studies if needed"
      ]
    });

    return steps;
  };

  const roadmapSteps = getRoadmapSteps();

  // Calculate exam roadmap
  const getExamRoadmap = () => {
    const exams = [];

    if (careerDetails?.id === "doctor" || careerDetails?.id === "dentist") {
      exams.push({ name: "NEET UG", when: "After Grade 12", importance: "Mandatory" });
      if (careerDetails?.id === "doctor") {
        exams.push({ name: "NEET PG", when: "After MBBS", importance: "For Specialization" });
      }
    } else if (careerDetails?.category === "Science" && careerDetails?.stream?.includes("PCM")) {
      exams.push({ name: "JEE Main", when: "After Grade 12", importance: "For NITs, IIITs" });
      exams.push({ name: "JEE Advanced", when: "After JEE Main", importance: "For IITs" });
      if (careerDetails?.id === "architect") {
        exams.push({ name: "NATA/JEE Main Paper 2", when: "After Grade 12", importance: "For Architecture" });
      }
    } else if (careerDetails?.id === "lawyer") {
      exams.push({ name: "CLAT", when: "After Grade 12", importance: "For NLUs" });
      exams.push({ name: "AILET", when: "After Grade 12", importance: "For NLU Delhi" });
    } else if (careerDetails?.category === "Commerce") {
      if (careerDetails?.id === "chartered-accountant") {
        exams.push({ name: "CA Foundation", when: "After Grade 12", importance: "Entry to CA" });
        exams.push({ name: "CA Intermediate", when: "After Foundation", importance: "Second Level" });
        exams.push({ name: "CA Final", when: "After Intermediate + Articleship", importance: "Final Qualification" });
      } else {
        exams.push({ name: "CUET/University Entrance", when: "After Grade 12", importance: "For Top Colleges" });
        exams.push({ name: "CAT/XAT/GMAT", when: "After Graduation", importance: "For MBA" });
      }
    } else if (careerDetails?.id === "civil-services") {
      exams.push({ name: "UPSC Civil Services", when: "After Graduation", importance: "Mandatory" });
      exams.push({ name: "State PSC", when: "After Graduation", importance: "Alternative" });
    } else {
      exams.push({ name: "University/College Entrance", when: "After Grade 12", importance: "For Admission" });
      exams.push({ name: "Professional Certifications", when: "During/After Degree", importance: "Skill Development" });
    }

    return exams;
  };

  const examRoadmap = getExamRoadmap();

  const Icon = TrendingUp;

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl text-[#001f3f] mb-2">Your Complete Roadmap</h2>
            <p className="text-gray-600">From Grade {userProfile.grade} to {careerDetails?.title}</p>
          </div>
          <Icon className="size-12 text-[#001f3f]/20" />
        </div>
      </Card>

      {/* Timeline */}
      <div className="space-y-4">
        {roadmapSteps.map((step, index) => {
          const StepIcon = step.icon;
          return (
            <Card key={index} className="p-6 bg-white/90 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className={`${step.color} p-3 rounded-lg flex-shrink-0`}>
                  <StepIcon className="size-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl text-[#001f3f]">{step.phase}</h3>
                    <Badge variant="outline">{step.duration}</Badge>
                  </div>
                  <div className="space-y-2">
                    {step.tasks.map((task, tidx) => (
                      <div key={tidx} className="flex items-start gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#001f3f] mt-1.5 flex-shrink-0"></div>
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {index < roadmapSteps.length - 1 && (
                <div className="ml-7 mt-3 border-l-2 border-dashed border-gray-300 h-4"></div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Exam Roadmap */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4 flex items-center gap-2">
          <Award className="size-5 text-[#001f3f]" />
          Important Examinations to Prepare For
        </h3>
        <div className="space-y-3">
          {examRoadmap.map((exam, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h4 className="text-[#001f3f]">{exam.name}</h4>
                <p className="text-sm text-gray-600 mt-1">Timeline: {exam.when}</p>
              </div>
              <Badge className={exam.importance === "Mandatory" ? "bg-red-500" : "bg-blue-500"}>
                {exam.importance}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Success Tips */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4">Keys to Success</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">Academic Excellence</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Consistent study and practice</li>
              <li>Focus on understanding concepts, not memorization</li>
              <li>Regular revision and self-assessment</li>
              <li>Seek help when stuck on topics</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">Skill Development</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Develop required technical and soft skills</li>
              <li>Take online courses and certifications</li>
              <li>Participate in competitions and projects</li>
              <li>Build a strong portfolio of work</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">Practical Experience</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Seek internships and hands-on opportunities</li>
              <li>Work on real-world projects</li>
              <li>Network with professionals</li>
              <li>Join relevant clubs and organizations</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">Personal Growth</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Stay physically and mentally healthy</li>
              <li>Develop leadership and teamwork skills</li>
              <li>Stay updated with industry trends</li>
              <li>Never stop learning and growing</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}

const BookOpen = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>
);
