import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card } from "./ui/card";
import { Plus, Trash2, Send } from "lucide-react";
import { UserProfile } from "../App";
import { DREAM_JOBS, PREDEFINED_SKILLS } from "./data/careerData";
import { getAllSubjectsForGrade } from "./data/chapterData";
import { Checkbox } from "./ui/checkbox";

interface MainPageProps {
  onProfileComplete: (profile: UserProfile) => void;
}

export function MainPage({ onProfileComplete }: MainPageProps) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [gender, setGender] = useState("");
  const [dreamJob, setDreamJob] = useState("");
  const [subjects, setSubjects] = useState<Array<{ name: string; marks: number }>>([
    { name: "", marks: 0 }
  ]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkills, setCustomSkills] = useState<string[]>([]);
  const [customSkillInput, setCustomSkillInput] = useState("");

  const addSubject = () => {
    setSubjects([...subjects, { name: "", marks: 0 }]);
  };

  const removeSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const updateSubject = (index: number, field: "name" | "marks", value: string | number) => {
    const updated = [...subjects];
    updated[index] = { ...updated[index], [field]: value };
    setSubjects(updated);
  };

  const addCustomSkill = () => {
    if (customSkillInput.trim()) {
      setCustomSkills([...customSkills, customSkillInput.trim()]);
      setCustomSkillInput("");
    }
  };

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleSubmit = () => {
    if (name && grade && gender && dreamJob && subjects.some(s => s.name && s.marks > 0)) {
      onProfileComplete({
        name,
        grade,
        gender,
        dreamJob,
        subjects: subjects.filter(s => s.name && s.marks > 0),
        skills: selectedSkills,
        customSkills
      });
    }
  };

  const getSubjectOptions = () => {
    if (!grade) return [];
    return getAllSubjectsForGrade(grade);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001f3f] via-[#003366] to-[#004080] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl opacity-10 animate-pulse">📚</div>
        <div className="absolute top-40 right-20 text-5xl opacity-10 animate-bounce">🎓</div>
        <div className="absolute bottom-40 left-20 text-7xl opacity-10">🚀</div>
        <div className="absolute bottom-20 right-10 text-6xl opacity-10 animate-pulse">💡</div>
        <div className="absolute top-1/2 left-1/4 text-5xl opacity-10">🌟</div>
        <div className="absolute top-1/3 right-1/3 text-4xl opacity-10 animate-bounce">✨</div>
      </div>
      
      <div className="w-full max-w-2xl relative z-10"
        style={{
          animation: "fadeIn 1s ease-in"
        }}
      >
        {/* Logo and Title */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <h1 className="text-6xl text-white">
                <span className="text-[#001f3f] bg-white px-4 py-2 rounded-lg inline-block shadow-lg">Dream</span>
                <span className="text-white ml-2">Fly</span>
              </h1>
              <svg width="60" height="60" viewBox="0 0 60 60" className="absolute -top-8 -right-16">
                <path
                  d="M30 10 L25 25 L30 22 L35 25 Z"
                  fill="#001f3f"
                  stroke="#001f3f"
                  strokeWidth="1"
                />
                <path
                  d="M30 22 L30 5"
                  stroke="#001f3f"
                  strokeWidth="1.5"
                  strokeDasharray="3,3"
                />
              </svg>
            </div>
          </div>
          <p className="text-white/80 text-xl">Your Personal Career & Academic Guide</p>
        </div>

        {/* Main Form */}
        <Card className="max-w-4xl mx-auto p-8 bg-white/95 backdrop-blur">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <Label htmlFor="grade">Current Grade</Label>
                <Select value={grade} onValueChange={setGrade}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent>
                    {["9", "10", "11", "12"].map(g => (
                      <SelectItem key={g} value={g}>Grade {g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="dreamJob">Dream Career</Label>
                <Select value={dreamJob} onValueChange={setDreamJob}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your dream career" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {DREAM_JOBS.map(job => (
                      <SelectItem key={job.id} value={job.id}>{job.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Subjects and Marks */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <Label>Subjects & Marks</Label>
                <Button onClick={addSubject} size="sm" variant="outline">
                  <Plus className="size-4 mr-1" /> Add Subject
                </Button>
              </div>
              <div className="space-y-3">
                {subjects.map((subject, index) => (
                  <div key={index} className="flex gap-3">
                    <Select
                      value={subject.name}
                      onValueChange={(value) => updateSubject(index, "name", value)}
                    >
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[200px]">
                        {getSubjectOptions().map(subj => (
                          <SelectItem key={subj} value={subj}>{subj}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      type="number"
                      placeholder="Marks"
                      min="0"
                      max="100"
                      value={subject.marks || ""}
                      onChange={(e) => updateSubject(index, "marks", parseInt(e.target.value) || 0)}
                      className="w-24"
                    />
                    {subjects.length > 1 && (
                      <Button
                        onClick={() => removeSubject(index)}
                        size="sm"
                        variant="ghost"
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Current Skills */}
            <div>
              <Label className="mb-3 block">Your Current Skills</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                {PREDEFINED_SKILLS.map(skill => (
                  <div key={skill} className="flex items-center space-x-2">
                    <Checkbox
                      id={skill}
                      checked={selectedSkills.includes(skill)}
                      onCheckedChange={() => toggleSkill(skill)}
                    />
                    <label htmlFor={skill} className="text-sm cursor-pointer">
                      {skill}
                    </label>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-4">
                <Input
                  placeholder="Add custom skill..."
                  value={customSkillInput}
                  onChange={(e) => setCustomSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addCustomSkill()}
                />
                <Button onClick={addCustomSkill} size="sm">
                  <Plus className="size-4" />
                </Button>
              </div>
              {customSkills.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {customSkills.map((skill, i) => (
                    <div key={i} className="bg-[#001f3f] text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {skill}
                      <button onClick={() => setCustomSkills(customSkills.filter((_, idx) => idx !== i))}>
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button
              onClick={handleSubmit}
              className="w-full bg-[#001f3f] hover:bg-[#001f3f]/90 text-white"
              size="lg"
            >
              <Send className="size-4 mr-2" />
              Start Your Journey
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}