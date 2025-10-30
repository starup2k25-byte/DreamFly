import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { DREAM_JOBS } from "./data/careerData";
import { CheckCircle2, XCircle, Award, BookOpen, Target, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface CareerPathProps {
  userProfile: UserProfile;
}

const COLORS = ["#22c55e", "#ef4444"];

export function CareerPath({ userProfile }: CareerPathProps) {
  const careerDetails = DREAM_JOBS.find(job => job.id === userProfile.dreamJob);

  if (!careerDetails) {
    return <div>Career not found</div>;
  }

  const userSkills = [...userProfile.skills, ...userProfile.customSkills];
  const matchedSkills = careerDetails.requiredSkills.filter(skill => 
    userSkills.some(userSkill => userSkill.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill.toLowerCase()))
  );
  const missingSkills = careerDetails.requiredSkills.filter(skill => 
    !userSkills.some(userSkill => userSkill.toLowerCase().includes(skill.toLowerCase()) && skill.toLowerCase().includes(userSkill.toLowerCase()))
  );

  const skillsData = [
    { name: "Skills You Have", value: matchedSkills.length },
    { name: "Skills to Develop", value: missingSkills.length }
  ];

  const average = userProfile.subjects.reduce((sum, s) => sum + s.marks, 0) / userProfile.subjects.length;

  return (
    <div className="space-y-6">
      {/* Career Overview */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl text-[#001f3f] mb-2">{careerDetails.title}</h2>
            <Badge className="bg-[#001f3f]">{careerDetails.category}</Badge>
            {careerDetails.stream && (
              <Badge variant="outline" className="ml-2">{careerDetails.stream}</Badge>
            )}
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Target Score</p>
            <p className="text-3xl text-[#001f3f]">{careerDetails.targetScore}%</p>
            <p className="text-sm mt-1">Your Avg: {average.toFixed(1)}%</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skills Analysis */}
        <Card className="p-6 bg-white/90 backdrop-blur">
          <h3 className="mb-4 flex items-center gap-2">
            <Target className="size-5 text-[#001f3f]" />
            Skills Analysis
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={skillsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {skillsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>{matchedSkills.length} Skills Acquired</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>{missingSkills.length} Skills to Develop</span>
            </div>
          </div>
        </Card>

        {/* Required Education */}
        <Card className="p-6 bg-white/90 backdrop-blur">
          <h3 className="mb-4 flex items-center gap-2">
            <BookOpen className="size-5 text-[#001f3f]" />
            Required Education
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Education Path</p>
              <p className="mt-1">{careerDetails.requiredEducation}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Key Subjects</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {careerDetails.keySubjects.map((subject, index) => (
                  <Badge key={index} variant="outline">{subject}</Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600">Recommended Stream (11-12)</p>
              <p className="mt-1">{careerDetails.stream || "Any stream"}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Your Skills */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4 flex items-center gap-2">
          <CheckCircle2 className="size-5 text-green-500" />
          Skills You Have
        </h3>
        {matchedSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {matchedSkills.map((skill, index) => (
              <Badge key={index} className="bg-green-500 hover:bg-green-600">
                <CheckCircle2 className="size-3 mr-1" />
                {skill}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">Start building your skills for this career!</p>
        )}
      </Card>

      {/* Skills to Develop */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4 flex items-center gap-2">
          <TrendingUp className="size-5 text-[#001f3f]" />
          Skills to Develop
        </h3>
        {missingSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill, index) => (
              <Badge key={index} variant="outline" className="border-red-500 text-red-500">
                <XCircle className="size-3 mr-1" />
                {skill}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-green-600">Excellent! You have all the required skills!</p>
        )}
      </Card>

      {/* Certifications Required */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4 flex items-center gap-2">
          <Award className="size-5 text-[#001f3f]" />
          Certifications & Qualifications Needed
        </h3>
        <div className="space-y-3">
          {careerDetails.certificates.map((cert, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="bg-[#001f3f] text-white rounded-full size-6 flex items-center justify-center flex-shrink-0 text-sm">
                {index + 1}
              </div>
              <p className="text-sm">{cert}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Performance Insights */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4">Your Progress Towards This Career</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm">Academic Performance</span>
              <span className="text-sm">{average >= careerDetails.targetScore ? "On Track! ✓" : "Need Improvement"}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${average >= careerDetails.targetScore ? 'bg-green-500' : 'bg-yellow-500'}`}
                style={{ width: `${Math.min((average / careerDetails.targetScore) * 100, 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              Current: {average.toFixed(1)}% / Target: {careerDetails.targetScore}%
              {average < careerDetails.targetScore && ` (Need ${(careerDetails.targetScore - average).toFixed(1)}% more)`}
            </p>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm">Skills Development</span>
              <span className="text-sm">
                {matchedSkills.length}/{careerDetails.requiredSkills.length} Skills
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: `${(matchedSkills.length / careerDetails.requiredSkills.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
