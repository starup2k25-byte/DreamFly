import { useState } from "react";
import { UserProfile } from "../App";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { LogOut, MessageCircle } from "lucide-react";
import { ChatAssistant } from "./ChatAssistant";
import { CareerPath } from "./CareerPath";
import { CollegeRecommendations } from "./CollegeRecommendations";
import { StudyResources } from "./StudyResources";
import { Internships } from "./Internships";
import { StudyRoutine } from "./StudyRoutine";
import { Quizzes } from "./Quizzes";
import { PerformanceAnalytics } from "./PerformanceAnalytics";
import { Roadmap } from "./Roadmap";
import { LiveClock } from "./LiveClock";
import { InterviewQuestions } from "./InterviewQuestions";
import { MentalHealthSupport } from "./MentalHealthSupport";
import { NotesUpload } from "./NotesUpload";

interface DashboardProps {
  userProfile: UserProfile;
  onReset: () => void;
  onLogout?: () => void;
}

export function Dashboard({ userProfile, onReset, onLogout }: DashboardProps) {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001f3f] to-[#003366] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute top-10 left-20 text-9xl animate-pulse">📚</div>
        <div className="absolute top-40 right-10 text-7xl animate-bounce">🎓</div>
        <div className="absolute bottom-20 left-10 text-8xl">🚀</div>
        <div className="absolute bottom-40 right-20 text-6xl animate-pulse">💡</div>
        <div className="absolute top-1/2 right-1/2 text-7xl">🌟</div>
        <div className="absolute top-1/4 left-1/3 text-5xl animate-bounce">✨</div>
        <div className="absolute bottom-1/3 right-1/4 text-6xl">🎯</div>
      </div>
      
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg width="40" height="40" viewBox="0 0 40 40">
              <path d="M20 8 L17 18 L20 16 L23 18 Z" fill="white" />
              <path d="M20 16 L20 5" stroke="white" strokeWidth="1.5" strokeDasharray="2,2" />
            </svg>
            <div>
              <h1 className="text-white text-xl">
                <span className="bg-white text-[#001f3f] px-2 py-1 rounded">Dream</span>
                <span className="ml-1">Fly</span>
              </h1>
              <p className="text-white/70 text-sm">Welcome, {userProfile.name}!</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <LiveClock />
            <Button onClick={onLogout || onReset} variant="ghost" className="text-white hover:bg-white/20">
              <LogOut className="size-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <div className="overflow-x-auto">
            <TabsList className="bg-white/10 backdrop-blur-md border border-white/20 p-1 inline-flex w-auto min-w-full">
              <TabsTrigger value="overview" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Overview
              </TabsTrigger>
              <TabsTrigger value="career" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Career
              </TabsTrigger>
              <TabsTrigger value="colleges" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Colleges
              </TabsTrigger>
              <TabsTrigger value="resources" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Resources
              </TabsTrigger>
              <TabsTrigger value="internships" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Internships
              </TabsTrigger>
              <TabsTrigger value="routine" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Routine
              </TabsTrigger>
              <TabsTrigger value="quiz" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Quizzes
              </TabsTrigger>
              <TabsTrigger value="roadmap" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Roadmap
              </TabsTrigger>
              <TabsTrigger value="interview" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Interview
              </TabsTrigger>
              <TabsTrigger value="mental" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Mental Health
              </TabsTrigger>
              <TabsTrigger value="notes" className="data-[state=active]:bg-white data-[state=active]:text-[#001f3f] text-xs md:text-sm whitespace-nowrap">
                Notes Upload
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-6">
            <PerformanceAnalytics userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="career">
            <CareerPath userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="colleges">
            <CollegeRecommendations userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="resources">
            <StudyResources userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="internships">
            <Internships userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="routine">
            <StudyRoutine userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="quiz">
            <Quizzes userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="roadmap">
            <Roadmap userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="interview">
            <InterviewQuestions userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="mental">
            <MentalHealthSupport userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="notes">
            <NotesUpload userProfile={userProfile} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Chat Assistant */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 left-6 bg-white text-[#001f3f] rounded-full p-4 shadow-2xl hover:scale-110 transition-transform z-50"
        >
          <MessageCircle className="size-6" />
        </button>
      )}

      {chatOpen && (
        <ChatAssistant
          userProfile={userProfile}
          onClose={() => setChatOpen(false)}
        />
      )}
    </div>
  );
}