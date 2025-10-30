import { useState } from "react";
import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Heart, Phone, ExternalLink, Lightbulb, MessageCircle, AlertCircle, Sparkles, Music, Smile, Sun } from "lucide-react";

interface MentalHealthSupportProps {
  userProfile: UserProfile;
}

export function MentalHealthSupport({ userProfile }: MentalHealthSupportProps) {
  const [concern, setConcern] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = () => {
    if (concern.trim()) {
      setShowSuggestions(true);
    }
  };

  const getSuggestions = () => {
    const lowerConcern = concern.toLowerCase();
    
    if (lowerConcern.includes("stress") || lowerConcern.includes("pressure") || lowerConcern.includes("exam")) {
      return {
        title: "Managing Academic Stress 📚",
        emoji: "🎯",
        tips: [
          "Break your study sessions into 25-minute chunks using the Pomodoro technique ⏰",
          "Practice deep breathing exercises for 5 minutes when feeling overwhelmed 🧘‍♂️",
          "Maintain a consistent sleep schedule of 7-8 hours 😴",
          "Create a realistic study schedule and stick to it 📅",
          "Talk to someone you trust about your concerns 💬",
          "Remember that grades don't define your worth - you're more than a number! ⭐"
        ],
        exercises: [
          "Take a 10-minute walk outside to clear your mind 🚶‍♂️",
          "Try progressive muscle relaxation before bed 😌",
          "Practice mindful meditation for 5 minutes daily 🧘",
          "Write in a journal about your feelings ✍️"
        ]
      };
    } else if (lowerConcern.includes("anxious") || lowerConcern.includes("anxiety") || lowerConcern.includes("worry")) {
      return {
        title: "Managing Anxiety 😰➡️😊",
        emoji: "🌈",
        tips: [
          "Practice the 5-4-3-2-1 grounding technique when anxious 🌟",
          "Challenge negative thoughts with evidence-based thinking 💭",
          "Maintain a regular exercise routine - even dancing counts! 💃",
          "Limit caffeine and sugar intake ☕",
          "Connect with supportive friends and family 👥",
          "Focus on what you can control, let go of what you can't 🎈"
        ],
        exercises: [
          "Box breathing: Inhale for 4, hold for 4, exhale for 4, hold for 4 🔄",
          "Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste 👀",
          "Progressive muscle relaxation from head to toe 💆",
          "Engage in a hobby or activity you enjoy 🎨"
        ]
      };
    } else if (lowerConcern.includes("sad") || lowerConcern.includes("depressed") || lowerConcern.includes("lonely")) {
      return {
        title: "Coping with Difficult Emotions 💙",
        emoji: "🌻",
        tips: [
          "Reach out to friends, family, or a counselor - you don't have to face this alone 🤝",
          "Engage in activities you usually enjoy, even if you don't feel like it 🎮",
          "Maintain a routine with regular sleep, meals, and activities 🔄",
          "Practice self-compassion and avoid self-criticism 💖",
          "Get sunlight and fresh air daily ☀️",
          "Consider joining a support group or talking to a professional 🗣️"
        ],
        exercises: [
          "List 3 things you're grateful for each day 📝",
          "Do one small thing that brings you joy 😊",
          "Reach out to one person you trust 📞",
          "Engage in gentle physical activity like yoga or walking 🧘‍♀️"
        ]
      };
    } else if (lowerConcern.includes("sleep") || lowerConcern.includes("tired") || lowerConcern.includes("insomnia")) {
      return {
        title: "Improving Sleep Quality 😴",
        emoji: "🌙",
        tips: [
          "Maintain a consistent sleep schedule, even on weekends ⏰",
          "Create a relaxing bedtime routine 🛀",
          "Avoid screens 1 hour before bed - yes, including your phone! 📱❌",
          "Keep your bedroom cool, dark, and quiet 🌡️",
          "Avoid caffeine after 2 PM ☕",
          "Exercise regularly, but not close to bedtime 🏃"
        ],
        exercises: [
          "Try the 4-7-8 breathing technique before bed 😮‍💨",
          "Progressive muscle relaxation while lying down 💆",
          "Listen to calming music or white noise 🎵",
          "Read a book (not on a screen) before sleep 📖"
        ]
      };
    } else {
      return {
        title: "General Wellbeing Tips ✨",
        emoji: "🌟",
        tips: [
          "Practice regular self-care and make time for activities you enjoy 🎯",
          "Stay connected with supportive people in your life 👫",
          "Maintain a balanced routine with study, rest, and recreation ⚖️",
          "Set realistic goals and celebrate small achievements 🎉",
          "Don't hesitate to seek help when you need it 🆘",
          "Remember that it's okay to not be okay sometimes 💙"
        ],
        exercises: [
          "Take regular breaks during study sessions ⏸️",
          "Practice mindful breathing for 5 minutes daily 🌬️",
          "Engage in physical activity you enjoy 🏀",
          "Connect with friends or family regularly 💬"
        ]
      };
    }
  };

  const suggestions = showSuggestions ? getSuggestions() : null;

  return (
    <div className="space-y-6">
      {/* Header - Teen Friendly */}
      <Card className="p-6 bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 border-2 border-purple-300 relative overflow-hidden">
        <div className="absolute top-0 right-0 text-6xl opacity-20">💙</div>
        <div className="absolute bottom-0 left-0 text-4xl opacity-20">✨</div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative z-10">
          <div>
            <h2 className="text-2xl md:text-3xl text-[#001f3f] mb-2 flex items-center gap-2">
              <Heart className="size-7 text-pink-500 animate-pulse" />
              Your Wellbeing Corner 💙
            </h2>
            <p className="text-gray-700">Taking care of your mental health is cool, not weak! 🌟</p>
          </div>
          <div className="flex gap-2">
            <Sparkles className="size-8 text-yellow-500 animate-pulse" />
            <Sun className="size-8 text-orange-500" />
          </div>
        </div>
      </Card>

      {/* Quick Mood Boosters */}
      <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300">
        <h3 className="mb-4 flex items-center gap-2">
          <Smile className="size-6 text-yellow-600" />
          Quick Mood Boosters 🚀
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-4 bg-white rounded-lg text-center hover:scale-105 transition-transform cursor-pointer">
            <Music className="size-8 mx-auto mb-2 text-purple-500" />
            <p className="text-sm">Listen to your favorite music 🎵</p>
          </div>
          <div className="p-4 bg-white rounded-lg text-center hover:scale-105 transition-transform cursor-pointer">
            <Smile className="size-8 mx-auto mb-2 text-green-500" />
            <p className="text-sm">Chat with a friend 💬</p>
          </div>
          <div className="p-4 bg-white rounded-lg text-center hover:scale-105 transition-transform cursor-pointer">
            <Sun className="size-8 mx-auto mb-2 text-yellow-500" />
            <p className="text-sm">Get some sunlight ☀️</p>
          </div>
          <div className="p-4 bg-white rounded-lg text-center hover:scale-105 transition-transform cursor-pointer">
            <Sparkles className="size-8 mx-auto mb-2 text-blue-500" />
            <p className="text-sm">Do something creative 🎨</p>
          </div>
        </div>
      </Card>

      {/* Emergency Notice */}
      <Card className="p-4 md:p-6 bg-red-50 border-2 border-red-300">
        <div className="flex items-start gap-3">
          <AlertCircle className="size-6 text-red-600 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="text-red-900 mb-2">⚠️ In Crisis? We're Here For You!</h3>
            <p className="text-sm text-red-800 mb-3">
              If you're having thoughts of self-harm or suicide, please reach out immediately. You matter! 💙
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="tel:112">
                <Badge className="bg-red-600 hover:bg-red-700 cursor-pointer">📞 Emergency: 112</Badge>
              </a>
              <a href="tel:18005990019">
                <Badge className="bg-red-600 hover:bg-red-700 cursor-pointer">📞 KIRAN: 1800-599-0019</Badge>
              </a>
            </div>
          </div>
        </div>
      </Card>

      {/* Share Your Concerns */}
      <Card className="p-6 bg-white/90 backdrop-blur border-2 border-blue-200">
        <h3 className="mb-4 flex items-center gap-2">
          <MessageCircle className="size-5 text-[#001f3f]" />
          What's on your mind? 💭
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          No judgment zone! Share how you're feeling and get personalized tips. 100% anonymous. 🤐
        </p>
        <Textarea
          value={concern}
          onChange={(e) => setConcern(e.target.value)}
          placeholder="E.g., I'm stressed about exams 😰... I feel anxious about my future... Can't sleep properly..."
          className="mb-4 min-h-[120px] border-2 border-blue-200"
        />
        <Button 
          onClick={handleSubmit}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
          disabled={!concern.trim()}
        >
          <Sparkles className="size-4 mr-2" />
          Get Personalized Tips ✨
        </Button>
      </Card>

      {/* Suggestions */}
      {showSuggestions && suggestions && (
        <>
          <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-300">
            <h3 className="mb-4 flex items-center gap-2 text-xl">
              <Lightbulb className="size-6 text-yellow-500" />
              {suggestions.title}
            </h3>
            <div className="space-y-3">
              {suggestions.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-shadow">
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full size-8 flex items-center justify-center flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-sm md:text-base text-gray-700">{tip}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-green-50 to-teal-50 border-2 border-green-300">
            <h3 className="mb-4 flex items-center gap-2">
              <Sparkles className="size-5 text-green-600" />
              Try These Right Now! 🎯
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suggestions.exercises.map((exercise, index) => (
                <div key={index} className="p-4 bg-white rounded-lg border-2 border-green-200 hover:scale-105 transition-transform">
                  <p className="text-sm md:text-base text-gray-700">{exercise}</p>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}

      {/* Professional Help Resources - With Clickable Links */}
      <Card className="p-6 bg-white/90 backdrop-blur border-2 border-purple-200">
        <h3 className="mb-4 flex items-center gap-2">
          <Phone className="size-5 text-[#001f3f]" />
          Need to Talk? Reach Out! 📞
        </h3>
        <p className="text-sm text-gray-600 mb-4">All helplines are confidential and here to support you 💙</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 hover:shadow-lg transition-shadow border-2 border-green-300">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="text-[#001f3f] mb-1">🌟 KIRAN Helpline</h4>
                <Badge className="bg-green-500">24/7 Available</Badge>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">Free mental health support in multiple languages</p>
            <p className="text-lg mb-3 flex items-center gap-2">
              <Phone className="size-4" />
              <span>1800-599-0019</span>
            </p>
            <a href="tel:18005990019" className="block">
              <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                <Phone className="size-3 mr-2" />
                Call Now 📞
              </Button>
            </a>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-lg transition-shadow border-2 border-blue-300">
            <h4 className="text-[#001f3f] mb-1">💙 Vandrevala Foundation</h4>
            <Badge className="bg-blue-500 mb-3">24/7 Available</Badge>
            <p className="text-sm text-gray-600 mb-3">Mental health support and crisis intervention</p>
            <div className="space-y-2 mb-3">
              <p className="text-sm flex items-center gap-2">
                <Phone className="size-4" />
                1860-2662-345
              </p>
              <p className="text-sm flex items-center gap-2">
                <Phone className="size-4" />
                1800-2333-330
              </p>
            </div>
            <div className="flex gap-2">
              <a href="tel:18602662345" className="flex-1">
                <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">
                  <Phone className="size-3 mr-2" />
                  Call
                </Button>
              </a>
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-lg transition-shadow border-2 border-purple-300">
            <h4 className="text-[#001f3f] mb-1">🎓 iCall Helpline</h4>
            <p className="text-sm text-gray-600 mb-3">Professional counseling for students and youth</p>
            <p className="text-sm flex items-center gap-2 mb-2">
              <Phone className="size-4" />
              9152-987-821
            </p>
            <p className="text-xs text-gray-500 mb-3">Mon-Sat: 8 AM - 10 PM</p>
            <a href="tel:9152987821" className="block">
              <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700">
                <Phone className="size-3 mr-2" />
                Call Now 📞
              </Button>
            </a>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-pink-50 to-pink-100 hover:shadow-lg transition-shadow border-2 border-pink-300">
            <h4 className="text-[#001f3f] mb-1">💬 YourDOST</h4>
            <p className="text-sm text-gray-600 mb-3">Online counseling and emotional wellness platform</p>
            <a href="https://yourdost.com" target="_blank" rel="noopener noreferrer" className="block">
              <Button size="sm" className="w-full bg-pink-600 hover:bg-pink-700">
                <ExternalLink className="size-3 mr-2" />
                Visit Website 🌐
              </Button>
            </a>
          </Card>
        </div>
      </Card>

      {/* Online Platforms - With Clickable Links */}
      <Card className="p-6 bg-white/90 backdrop-blur border-2 border-blue-200">
        <h3 className="mb-4 flex items-center gap-2">
          <ExternalLink className="size-5 text-[#001f3f]" />
          Online Mental Health Platforms 🌐
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: "BetterHelp", desc: "Professional online therapy", url: "https://www.betterhelp.com", emoji: "💙" },
            { name: "Talkspace", desc: "Text & video therapy", url: "https://www.talkspace.com", emoji: "💬" },
            { name: "7 Cups", desc: "Free emotional support chat", url: "https://www.7cups.com", emoji: "☕" },
            { name: "Headspace", desc: "Meditation & mindfulness", url: "https://www.headspace.com", emoji: "🧘" },
            { name: "Calm", desc: "Sleep & relaxation app", url: "https://www.calm.com", emoji: "😌" },
            { name: "Sanvello", desc: "Anxiety & depression support", url: "https://www.sanvello.com", emoji: "🌈" }
          ].map((platform, index) => (
            <Card key={index} className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-lg transition-all hover:scale-105">
              <div className="text-3xl mb-2">{platform.emoji}</div>
              <h4 className="text-[#001f3f] mb-2">{platform.name}</h4>
              <p className="text-sm text-gray-600 mb-3">{platform.desc}</p>
              <a href={platform.url} target="_blank" rel="noopener noreferrer" className="block">
                <Button size="sm" variant="outline" className="w-full hover:bg-[#001f3f] hover:text-white">
                  <ExternalLink className="size-3 mr-2" />
                  Check it out
                </Button>
              </a>
            </Card>
          ))}
        </div>
      </Card>

      {/* Self-Care Tips - Teen Friendly */}
      <Card className="p-6 bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-200">
        <h3 className="mb-4 flex items-center gap-2">
          <Sparkles className="size-5 text-orange-500" />
          Daily Self-Care Checklist ✅
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="text-sm text-[#001f3f] flex items-center gap-2">
              <Sun className="size-4" />
              Physical Wellbeing 💪
            </h4>
            <div className="space-y-2">
              {[
                "Sleep 7-8 hours 😴",
                "Move your body for 30 mins 🏃",
                "Eat nutritious meals 🥗",
                "Drink water regularly 💧",
                "Take screen breaks 📱❌"
              ].map((tip, i) => (
                <div key={i} className="flex items-center gap-2 p-2 bg-white rounded hover:bg-orange-100 transition-colors">
                  <input type="checkbox" className="size-4" />
                  <span className="text-sm">{tip}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm text-[#001f3f] flex items-center gap-2">
              <Heart className="size-4" />
              Emotional Wellbeing 💙
            </h4>
            <div className="space-y-2">
              {[
                "Write 3 things you're grateful for 📝",
                "Connect with friends/family 👥",
                "Do something fun 🎮",
                "Practice saying no to stress ❌",
                "Be kind to yourself 💖"
              ].map((tip, i) => (
                <div key={i} className="flex items-center gap-2 p-2 bg-white rounded hover:bg-orange-100 transition-colors">
                  <input type="checkbox" className="size-4" />
                  <span className="text-sm">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Remember */}
      <Card className="p-6 md:p-8 bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 border-2 border-purple-300 relative overflow-hidden">
        <div className="absolute top-0 right-0 text-9xl opacity-10">💙</div>
        <div className="text-center relative z-10">
          <div className="flex justify-center gap-3 mb-4">
            <Heart className="size-12 text-pink-500 animate-pulse" />
            <Sparkles className="size-12 text-yellow-500" />
            <Smile className="size-12 text-green-500" />
          </div>
          <h3 className="text-xl md:text-2xl text-[#001f3f] mb-4">You've Got This! 💪</h3>
          <p className="text-gray-700 max-w-2xl mx-auto mb-4">
            It's totally okay to not be okay sometimes. Your mental health is just as important as your grades. 
            You're not alone in this journey, and asking for help is a sign of strength, not weakness! 🌟
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge className="bg-purple-500 text-white">You Matter 💜</Badge>
            <Badge className="bg-pink-500 text-white">You're Enough 💖</Badge>
            <Badge className="bg-blue-500 text-white">You're Strong 💙</Badge>
            <Badge className="bg-green-500 text-white">You're Loved 💚</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}
