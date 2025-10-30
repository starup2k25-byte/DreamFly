import { useState, useRef, useEffect } from "react";
import { UserProfile } from "../App";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { X, Send, Bot, User } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatAssistantProps {
  userProfile: UserProfile;
  onClose: () => void;
}

export function ChatAssistant({ userProfile, onClose }: ChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hello ${userProfile.name}! I'm your AI career assistant. I can help you with questions about your career path, colleges, study strategies, and much more. What would you like to know?`
    }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Career-related responses
    if (lowerMessage.includes("career") || lowerMessage.includes("job")) {
      return `Based on your dream career as ${userProfile.dreamJob}, I recommend focusing on developing strong skills in the required areas. Check the Career Path tab for detailed requirements including certifications, skills, and education paths.`;
    }

    // College-related responses
    if (lowerMessage.includes("college") || lowerMessage.includes("university")) {
      const avg = userProfile.subjects.reduce((acc, s) => acc + s.marks, 0) / userProfile.subjects.length;
      return `With your current average of ${avg.toFixed(1)}%, you have several college options. Visit the Colleges tab to see personalized recommendations ranked specifically for ${userProfile.dreamJob}. I've included both Indian colleges (like AIIMS, IITs, NITs) and international options.`;
    }

    // Study-related responses
    if (lowerMessage.includes("study") || lowerMessage.includes("improve") || lowerMessage.includes("marks")) {
      const weakSubjects = userProfile.subjects.filter(s => s.marks < 70);
      if (weakSubjects.length > 0) {
        return `I notice you could improve in ${weakSubjects.map(s => s.name).join(", ")}. Check the Study Resources tab for lecture videos and materials. Also, the Study Routine tab can create a personalized timetable for you!`;
      }
      return `Your marks look good! To maintain and improve, check out the Study Resources and Study Routine tabs for personalized learning materials and schedules.`;
    }

    // Skills-related responses
    if (lowerMessage.includes("skill")) {
      return `You currently have ${userProfile.skills.length + userProfile.customSkills.length} skills. For ${userProfile.dreamJob}, you'll need specific technical and soft skills. Check the Career Path tab to see which skills you should develop further!`;
    }

    // Internship-related responses
    if (lowerMessage.includes("internship") || lowerMessage.includes("experience")) {
      return `Great question! I've compiled 15-20 internship opportunities worldwide that align with ${userProfile.dreamJob}. Visit the Internships tab to explore these opportunities and start building real-world experience!`;
    }

    // Roadmap-related responses
    if (lowerMessage.includes("roadmap") || lowerMessage.includes("plan") || lowerMessage.includes("future")) {
      return `Your personalized roadmap from Grade ${userProfile.grade} to ${userProfile.dreamJob} is available in the Roadmap tab! It includes subject selections, target scores, exams to write, and timeline for each grade.`;
    }

    // Quiz-related responses
    if (lowerMessage.includes("quiz") || lowerMessage.includes("test") || lowerMessage.includes("practice")) {
      return `Want to test your knowledge? Head over to the Quizzes tab where you can take chapter-wise quizzes for all your subjects. It's a great way to prepare and identify areas for improvement!`;
    }

    // Motivational responses
    if (lowerMessage.includes("motivat") || lowerMessage.includes("inspire") || lowerMessage.includes("encourage")) {
      const quotes = [
        "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
        "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
        "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
        "Believe you can and you're halfway there. - Theodore Roosevelt"
      ];
      return quotes[Math.floor(Math.random() * quotes.length)];
    }

    // Time management
    if (lowerMessage.includes("time") || lowerMessage.includes("hours") || lowerMessage.includes("schedule")) {
      const avg = userProfile.subjects.reduce((acc, s) => acc + s.marks, 0) / userProfile.subjects.length;
      const recommendedHours = avg < 60 ? 6 : avg < 75 ? 4 : 3;
      return `Based on your current performance, I recommend studying ${recommendedHours} hours per day. Focus more time on subjects where you scored below 70. Create a custom study routine in the Study Routine tab!`;
    }

    // Default response
    return `That's an interesting question! I can help you with:
    
• Career guidance and requirements for ${userProfile.dreamJob}
• College recommendations (Indian & International)
• Study resources and improvement strategies
• Internship opportunities worldwide
• Creating study routines and schedules
• Practice quizzes for all subjects
• Your complete academic roadmap

What would you like to explore?`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const aiResponse: Message = {
        role: "assistant",
        content: getAIResponse(input)
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 500);

    setInput("");
  };

  return (
    <div className="fixed bottom-6 left-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border-2 border-[#001f3f]">
      {/* Header */}
      <div className="bg-[#001f3f] text-white p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="size-6" />
          <div>
            <h3>AI Career Assistant</h3>
            <p className="text-xs text-white/70">Always here to help</p>
          </div>
        </div>
        <Button onClick={onClose} size="sm" variant="ghost" className="text-white hover:bg-white/20">
          <X className="size-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <div className="bg-[#001f3f] text-white rounded-full p-2 size-8 flex items-center justify-center flex-shrink-0">
                  <Bot className="size-4" />
                </div>
              )}
              <div
                className={`rounded-2xl px-4 py-2 max-w-[80%] ${
                  message.role === "user"
                    ? "bg-[#001f3f] text-white"
                    : "bg-gray-100 text-gray-900"
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.content}</p>
              </div>
              {message.role === "user" && (
                <div className="bg-gray-300 rounded-full p-2 size-8 flex items-center justify-center flex-shrink-0">
                  <User className="size-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1"
          />
          <Button onClick={handleSend} className="bg-[#001f3f] hover:bg-[#001f3f]/90">
            <Send className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
