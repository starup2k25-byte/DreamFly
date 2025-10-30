import { useState } from "react";
import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Calendar, Clock, BookOpen, Target, CheckCircle2 } from "lucide-react";
import { getChaptersForGradeAndSubject, getAllSubjectsForGrade } from "./data/chapterData";

interface StudyRoutineProps {
  userProfile: UserProfile;
}

export function StudyRoutine({ userProfile }: StudyRoutineProps) {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedChapter, setSelectedChapter] = useState("");
  const [routineGenerated, setRoutineGenerated] = useState(false);

  const subjects = getAllSubjectsForGrade(userProfile.grade);
  const chapters = selectedSubject ? getChaptersForGradeAndSubject(userProfile.grade, selectedSubject) : [];

  const generateRoutine = () => {
    setRoutineGenerated(true);
  };

  const getStudyPlan = () => {
    if (!selectedChapter) return null;

    // Generate a study plan based on chapter
    const weeklyPlan = [
      {
        day: "Day 1-2",
        topic: "Understanding Core Concepts",
        duration: "2-3 hours/day",
        activities: ["Read NCERT chapter", "Watch video lectures", "Make notes of key points"]
      },
      {
        day: "Day 3-4",
        topic: "Practice Problems & Examples",
        duration: "2-3 hours/day",
        activities: ["Solve NCERT examples", "Practice exercise questions", "Identify difficult areas"]
      },
      {
        day: "Day 5-6",
        topic: "Advanced Problems & Previous Years",
        duration: "3-4 hours/day",
        activities: ["Solve previous year questions", "Practice sample papers", "Work on weak topics"]
      },
      {
        day: "Day 7",
        topic: "Revision & Testing",
        duration: "2 hours",
        activities: ["Quick revision of all topics", "Take a mock test", "Review mistakes"]
      }
    ];

    const importantTopics = [
      `Key formulas and definitions in ${selectedChapter}`,
      `Numerical problems and their applications`,
      `Common mistakes to avoid`,
      `Previous year important questions`,
      `Quick revision points`
    ];

    return { weeklyPlan, importantTopics };
  };

  const plan = getStudyPlan();

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl text-[#001f3f] mb-2">Create Study Routine</h2>
            <p className="text-gray-600">Get a personalized study timetable for any chapter</p>
          </div>
          <Calendar className="size-12 text-[#001f3f]/20" />
        </div>
      </Card>

      {/* Selection */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4">Select Chapter to Study</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm text-gray-600 mb-2 block">Subject</label>
            <Select value={selectedSubject} onValueChange={(value) => {
              setSelectedSubject(value);
              setSelectedChapter("");
              setRoutineGenerated(false);
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Select subject" />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {subjects.map(subject => (
                  <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-2 block">Chapter</label>
            <Select 
              value={selectedChapter} 
              onValueChange={(value) => {
                setSelectedChapter(value);
                setRoutineGenerated(false);
              }}
              disabled={!selectedSubject}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select chapter" />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {chapters.map(chapter => (
                  <SelectItem key={chapter} value={chapter}>{chapter}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            <Button 
              onClick={generateRoutine}
              disabled={!selectedChapter}
              className="w-full bg-[#001f3f] hover:bg-[#001f3f]/90"
            >
              Generate Routine
            </Button>
          </div>
        </div>
      </Card>

      {/* Generated Routine */}
      {routineGenerated && plan && (
        <>
          {/* Weekly Study Plan */}
          <Card className="p-6 bg-white/90 backdrop-blur">
            <h3 className="mb-4 flex items-center gap-2">
              <Calendar className="size-5 text-[#001f3f]" />
              7-Day Study Plan for: {selectedChapter}
            </h3>
            <div className="space-y-4">
              {plan.weeklyPlan.map((day, index) => (
                <Card key={index} className="p-4 bg-gray-50">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-[#001f3f]">{day.day}</h4>
                      <p className="text-gray-700 mt-1">{day.topic}</p>
                    </div>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {day.duration}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Activities:</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {day.activities.map((activity, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="size-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </div>
          </Card>

          {/* Important Topics */}
          <Card className="p-6 bg-white/90 backdrop-blur">
            <h3 className="mb-4 flex items-center gap-2">
              <Target className="size-5 text-[#001f3f]" />
              Important Topics to Cover
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {plan.importantTopics.map((topic, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="bg-[#001f3f] text-white rounded-full size-6 flex items-center justify-center flex-shrink-0 text-sm">
                    {index + 1}
                  </div>
                  <p className="text-sm text-gray-700">{topic}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Daily Schedule */}
          <Card className="p-6 bg-white/90 backdrop-blur">
            <h3 className="mb-4 flex items-center gap-2">
              <Clock className="size-5 text-[#001f3f]" />
              Recommended Daily Schedule
            </h3>
            <div className="space-y-3">
              {[
                { time: "6:00 AM - 7:00 AM", activity: "Morning revision of previous day's topics", type: "Revision" },
                { time: "4:00 PM - 6:00 PM", activity: "Main study session - New topics", type: "Learning" },
                { time: "7:00 PM - 8:30 PM", activity: "Practice problems and exercises", type: "Practice" },
                { time: "9:00 PM - 10:00 PM", activity: "Quick revision and note-making", type: "Revision" }
              ].map((slot, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm text-[#001f3f] min-w-[140px]">{slot.time}</div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">{slot.activity}</p>
                  </div>
                  <Badge variant="outline">{slot.type}</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Study Tips */}
          <Card className="p-6 bg-white/90 backdrop-blur">
            <h3 className="mb-4 flex items-center gap-2">
              <BookOpen className="size-5 text-[#001f3f]" />
              Study Tips for {selectedSubject}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="text-sm text-[#001f3f]">Effective Learning</h4>
                <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                  <li>Use active recall while studying</li>
                  <li>Practice spaced repetition</li>
                  <li>Teach concepts to someone else</li>
                  <li>Make mind maps for complex topics</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm text-[#001f3f]">Stay Focused</h4>
                <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                  <li>Use Pomodoro technique (25min study, 5min break)</li>
                  <li>Minimize distractions (phone, social media)</li>
                  <li>Study in a quiet, well-lit environment</li>
                  <li>Take regular breaks to stay fresh</li>
                </ul>
              </div>
            </div>
          </Card>
        </>
      )}

      {!routineGenerated && (
        <Card className="p-8 bg-white/90 backdrop-blur text-center">
          <BookOpen className="size-12 text-[#001f3f]/30 mx-auto mb-4" />
          <p className="text-gray-600">Select a subject and chapter above to generate your personalized study routine</p>
        </Card>
      )}
    </div>
  );
}
