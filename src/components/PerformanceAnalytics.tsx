import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, BookOpen, Target, Lightbulb } from "lucide-react";

interface PerformanceAnalyticsProps {
  userProfile: UserProfile;
}

const COLORS = ["#001f3f", "#003366", "#0056b3", "#0077cc", "#33a1fd"];

const motivationalQuotes = [
  "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Education is the most powerful weapon which you can use to change the world. - Nelson Mandela"
];

export function PerformanceAnalytics({ userProfile }: PerformanceAnalyticsProps) {
  const calculateStats = () => {
    const totalMarks = userProfile.subjects.reduce((sum, s) => sum + s.marks, 0);
    const average = totalMarks / userProfile.subjects.length;
    const weakSubjects = userProfile.subjects.filter(s => s.marks < 70).sort((a, b) => a.marks - b.marks);
    const strongSubjects = userProfile.subjects.filter(s => s.marks >= 85).sort((a, b) => b.marks - a.marks);
    
    return { average, weakSubjects, strongSubjects };
  };

  const { average, weakSubjects, strongSubjects } = calculateStats();

  const getRecommendedStudyHours = (avg: number): number => {
    if (avg < 60) return 6;
    if (avg < 75) return 4;
    return 3;
  };

  const studyHours = getRecommendedStudyHours(average);

  // Prepare data for bar chart
  const barChartData = userProfile.subjects.map(s => ({
    subject: s.name.length > 15 ? s.name.substring(0, 12) + "..." : s.name,
    marks: s.marks,
    fullName: s.name
  }));

  // Prepare data for pie chart
  const pieChartData = userProfile.subjects.map(s => ({
    name: s.name.length > 15 ? s.name.substring(0, 12) + "..." : s.name,
    value: s.marks,
    fullName: s.name
  }));

  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

  return (
    <div className="space-y-6">
      {/* Motivational Quote */}
      <Card className="p-6 bg-gradient-to-r from-[#001f3f]/10 to-[#003366]/10 border-2 border-[#001f3f]/20">
        <div className="flex items-start gap-3">
          <Lightbulb className="size-6 text-[#001f3f] mt-1 flex-shrink-0" />
          <div>
            <p className="text-lg italic text-gray-700">&quot;{randomQuote}&quot;</p>
          </div>
        </div>
      </Card>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Average Score</p>
              <p className="text-3xl mt-2">{average.toFixed(1)}%</p>
            </div>
            <div className="bg-[#001f3f]/10 p-3 rounded-full">
              <Target className="size-6 text-[#001f3f]" />
            </div>
          </div>
          <Progress value={average} className="mt-4" />
        </Card>

        <Card className="p-6 bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Study Hours/Day</p>
              <p className="text-3xl mt-2">{studyHours} hrs</p>
            </div>
            <div className="bg-[#001f3f]/10 p-3 rounded-full">
              <BookOpen className="size-6 text-[#001f3f]" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-4">Recommended based on your performance</p>
        </Card>

        <Card className="p-6 bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Subjects</p>
              <p className="text-3xl mt-2">{userProfile.subjects.length}</p>
            </div>
            <div className="bg-[#001f3f]/10 p-3 rounded-full">
              <TrendingUp className="size-6 text-[#001f3f]" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            {strongSubjects.length} strong, {weakSubjects.length} need focus
          </p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Subject-wise Performance */}
        <Card className="p-6 bg-white/90 backdrop-blur">
          <h3 className="mb-4 flex items-center gap-2">
            Subject-wise Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" angle={-45} textAnchor="end" height={80} />
              <YAxis domain={[0, 100]} />
              <Tooltip content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white p-3 border border-gray-300 rounded shadow">
                      <p className="text-sm">{payload[0].payload.fullName}</p>
                      <p className="text-sm font-bold">Marks: {payload[0].value}%</p>
                    </div>
                  );
                }
                return null;
              }} />
              <Legend />
              <Bar dataKey="marks" fill="#001f3f" name="Marks (%)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Pie Chart - Marks Distribution */}
        <Card className="p-6 bg-white/90 backdrop-blur">
          <h3 className="mb-4">Marks Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white p-3 border border-gray-300 rounded shadow">
                      <p className="text-sm">{payload[0].payload.fullName}</p>
                      <p className="text-sm font-bold">{payload[0].value}%</p>
                    </div>
                  );
                }
                return null;
              }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Focus Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subjects Needing Improvement */}
        <Card className="p-6 bg-white/90 backdrop-blur">
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingDown className="size-5 text-red-500" />
            Focus Areas (Below 70%)
          </h3>
          {weakSubjects.length > 0 ? (
            <div className="space-y-3">
              {weakSubjects.map((subject, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">{subject.name}</span>
                    <span className="text-sm">{subject.marks}%</span>
                  </div>
                  <Progress value={subject.marks} className="h-2" />
                  <p className="text-xs text-gray-600">
                    Recommended: {6 - Math.floor(subject.marks / 20)} extra hours/week
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Great job! All subjects are performing well.</p>
          )}
        </Card>

        {/* Strong Subjects */}
        <Card className="p-6 bg-white/90 backdrop-blur">
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="size-5 text-green-500" />
            Strong Subjects (85%+)
          </h3>
          {strongSubjects.length > 0 ? (
            <div className="space-y-3">
              {strongSubjects.map((subject, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">{subject.name}</span>
                    <span className="text-sm">{subject.marks}%</span>
                  </div>
                  <Progress value={subject.marks} className="h-2" />
                  <p className="text-xs text-green-600">
                    Excellent! Keep up the good work.
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Work on improving your marks to reach the excellence zone (85%+).</p>
          )}
        </Card>
      </div>

      {/* Study Tips */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4">Study Tips & Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">Time Management</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Study {studyHours} hours daily with breaks</li>
              <li>Focus more on subjects below 70%</li>
              <li>Use Pomodoro technique (25min study, 5min break)</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">Study Strategy</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Practice previous year question papers</li>
              <li>Make concise notes for quick revision</li>
              <li>Join study groups for weak subjects</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">Health & Wellness</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Get 7-8 hours of sleep daily</li>
              <li>Exercise for 30 minutes daily</li>
              <li>Stay hydrated and eat healthy</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">Exam Preparation</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Start revision 2 weeks before exams</li>
              <li>Solve mock tests regularly</li>
              <li>Identify and work on weak topics</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
