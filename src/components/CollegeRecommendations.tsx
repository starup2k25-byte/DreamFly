import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { MapPin, Star, GraduationCap, TrendingUp } from "lucide-react";
import { DREAM_JOBS } from "./data/careerData";

interface CollegeRecommendationsProps {
  userProfile: UserProfile;
}

interface College {
  name: string;
  location: string;
  country: string;
  ranking: number;
  minScore: number;
  programs: string[];
  careerRelevance: string[];
}

const COLLEGES_DATA: College[] = [
  // Medical Colleges (for Doctor)
  { name: "All India Institute of Medical Sciences (AIIMS) Delhi", location: "New Delhi", country: "India", ranking: 1, minScore: 95, programs: ["MBBS", "MD", "MS"], careerRelevance: ["doctor", "dentist", "physiotherapist"] },
  { name: "AIIMS Jodhpur", location: "Jodhpur", country: "India", ranking: 2, minScore: 94, programs: ["MBBS", "MD", "MS"], careerRelevance: ["doctor"] },
  { name: "Christian Medical College (CMC) Vellore", location: "Vellore", country: "India", ranking: 3, minScore: 93, programs: ["MBBS", "MD", "MS"], careerRelevance: ["doctor"] },
  { name: "Maulana Azad Medical College", location: "Delhi", country: "India", ranking: 4, minScore: 92, programs: ["MBBS", "MD"], careerRelevance: ["doctor"] },
  { name: "Armed Forces Medical College (AFMC)", location: "Pune", country: "India", ranking: 5, minScore: 93, programs: ["MBBS"], careerRelevance: ["doctor"] },
  { name: "Manipal Academy of Higher Education", location: "Manipal", country: "India", ranking: 8, minScore: 85, programs: ["MBBS", "BDS", "BPT"], careerRelevance: ["doctor", "dentist", "physiotherapist"] },
  { name: "Harvard Medical School", location: "Boston, MA", country: "USA", ranking: 1, minScore: 95, programs: ["MD", "PhD"], careerRelevance: ["doctor"] },
  { name: "Johns Hopkins University", location: "Baltimore, MD", country: "USA", ranking: 2, minScore: 94, programs: ["MD", "PhD"], careerRelevance: ["doctor"] },
  
  // Dental Colleges
  { name: "Maulana Azad Institute of Dental Sciences", location: "Delhi", country: "India", ranking: 1, minScore: 90, programs: ["BDS", "MDS"], careerRelevance: ["dentist"] },
  { name: "Manipal College of Dental Sciences", location: "Manipal", country: "India", ranking: 3, minScore: 85, programs: ["BDS", "MDS"], careerRelevance: ["dentist"] },
  
  // Veterinary Colleges
  { name: "Indian Veterinary Research Institute", location: "Bareilly", country: "India", ranking: 1, minScore: 80, programs: ["BVSc"], careerRelevance: ["veterinarian"] },
  { name: "Madras Veterinary College", location: "Chennai", country: "India", ranking: 2, minScore: 78, programs: ["BVSc"], careerRelevance: ["veterinarian"] },
  
  // Engineering Colleges
  { name: "IIT Bombay", location: "Mumbai", country: "India", ranking: 1, minScore: 95, programs: ["B.Tech", "M.Tech"], careerRelevance: ["engineer-software", "data-scientist", "aerospace-engineer", "mechanical-engineer", "electrical-engineer", "civil-engineer", "robotics-engineer"] },
  { name: "IIT Delhi", location: "New Delhi", country: "India", ranking: 2, minScore: 94, programs: ["B.Tech", "M.Tech"], careerRelevance: ["engineer-software", "data-scientist", "aerospace-engineer", "mechanical-engineer", "electrical-engineer", "civil-engineer", "robotics-engineer"] },
  { name: "IIT Madras", location: "Chennai", country: "India", ranking: 3, minScore: 94, programs: ["B.Tech", "M.Tech"], careerRelevance: ["engineer-software", "data-scientist", "aerospace-engineer", "mechanical-engineer", "electrical-engineer", "civil-engineer", "robotics-engineer"] },
  { name: "IIT Kanpur", location: "Kanpur", country: "India", ranking: 4, minScore: 93, programs: ["B.Tech", "M.Tech"], careerRelevance: ["engineer-software", "data-scientist", "aerospace-engineer", "mechanical-engineer", "electrical-engineer", "civil-engineer", "robotics-engineer"] },
  { name: "IIT Kharagpur", location: "Kharagpur", country: "India", ranking: 5, minScore: 92, programs: ["B.Tech", "M.Tech"], careerRelevance: ["engineer-software", "data-scientist", "aerospace-engineer", "mechanical-engineer", "electrical-engineer", "civil-engineer", "robotics-engineer"] },
  { name: "NIT Trichy", location: "Tiruchirappalli", country: "India", ranking: 8, minScore: 88, programs: ["B.Tech", "M.Tech"], careerRelevance: ["engineer-software", "mechanical-engineer", "electrical-engineer", "civil-engineer"] },
  { name: "BITS Pilani", location: "Pilani", country: "India", ranking: 7, minScore: 90, programs: ["B.E.", "M.Tech"], careerRelevance: ["engineer-software", "mechanical-engineer", "electrical-engineer"] },
  { name: "Massachusetts Institute of Technology (MIT)", location: "Cambridge, MA", country: "USA", ranking: 1, minScore: 95, programs: ["B.S.", "M.S."], careerRelevance: ["engineer-software", "data-scientist", "aerospace-engineer", "mechanical-engineer", "electrical-engineer", "robotics-engineer"] },
  { name: "Stanford University", location: "Stanford, CA", country: "USA", ranking: 2, minScore: 94, programs: ["B.S.", "M.S."], careerRelevance: ["engineer-software", "data-scientist"] },
  { name: "Carnegie Mellon University", location: "Pittsburgh, PA", country: "USA", ranking: 3, minScore: 93, programs: ["B.S.", "M.S."], careerRelevance: ["engineer-software", "data-scientist", "robotics-engineer"] },
  
  // Architecture Colleges
  { name: "School of Planning and Architecture (SPA) Delhi", location: "New Delhi", country: "India", ranking: 1, minScore: 85, programs: ["B.Arch"], careerRelevance: ["architect"] },
  { name: "IIT Roorkee", location: "Roorkee", country: "India", ranking: 2, minScore: 90, programs: ["B.Arch"], careerRelevance: ["architect"] },
  { name: "CEPT University", location: "Ahmedabad", country: "India", ranking: 3, minScore: 82, programs: ["B.Arch"], careerRelevance: ["architect"] },
  
  // Science Colleges
  { name: "St. Stephen's College", location: "Delhi", country: "India", ranking: 1, minScore: 88, programs: ["B.Sc."], careerRelevance: ["biotechnologist", "marine-biologist", "environmental-scientist", "food-technologist", "agricultural-scientist", "geologist", "astronomer", "meteorologist"] },
  { name: "Loyola College", location: "Chennai", country: "India", ranking: 3, minScore: 85, programs: ["B.Sc."], careerRelevance: ["biotechnologist", "environmental-scientist"] },
  
  // Pharmacy Colleges
  { name: "National Institute of Pharmaceutical Education and Research", location: "Mohali", country: "India", ranking: 1, minScore: 82, programs: ["B.Pharm"], careerRelevance: ["pharmacist"] },
  { name: "Jamia Hamdard", location: "Delhi", country: "India", ranking: 3, minScore: 78, programs: ["B.Pharm", "D.Pharm"], careerRelevance: ["pharmacist"] },
  
  // Commerce Colleges
  { name: "Shri Ram College of Commerce (SRCC)", location: "Delhi", country: "India", ranking: 1, minScore: 98, programs: ["B.Com", "B.A. Economics"], careerRelevance: ["chartered-accountant", "investment-banker", "company-secretary", "financial-analyst", "economist", "bank-manager"] },
  { name: "Lady Shri Ram College", location: "Delhi", country: "India", ranking: 2, minScore: 97, programs: ["B.Com", "B.A. Economics"], careerRelevance: ["chartered-accountant", "financial-analyst", "economist"] },
  { name: "Hindu College", location: "Delhi", country: "India", ranking: 3, minScore: 95, programs: ["B.Com"], careerRelevance: ["chartered-accountant", "financial-analyst"] },
  { name: "Christ University", location: "Bangalore", country: "India", ranking: 5, minScore: 90, programs: ["B.Com", "BBA"], careerRelevance: ["chartered-accountant", "marketing-manager", "human-resource-manager", "entrepreneur"] },
  { name: "Symbiosis College of Arts and Commerce", location: "Pune", country: "India", ranking: 6, minScore: 88, programs: ["B.Com", "BBA"], careerRelevance: ["chartered-accountant", "marketing-manager"] },
  
  // Business Schools
  { name: "IIM Ahmedabad", location: "Ahmedabad", country: "India", ranking: 1, minScore: 90, programs: ["MBA"], careerRelevance: ["investment-banker", "marketing-manager", "entrepreneur", "human-resource-manager", "supply-chain-manager"] },
  { name: "IIM Bangalore", location: "Bangalore", country: "India", ranking: 2, minScore: 90, programs: ["MBA"], careerRelevance: ["investment-banker", "marketing-manager", "entrepreneur"] },
  { name: "IIM Calcutta", location: "Kolkata", country: "India", ranking: 3, minScore: 89, programs: ["MBA"], careerRelevance: ["investment-banker", "financial-analyst", "marketing-manager"] },
  { name: "Harvard Business School", location: "Boston, MA", country: "USA", ranking: 1, minScore: 95, programs: ["MBA"], careerRelevance: ["investment-banker", "entrepreneur", "marketing-manager"] },
  { name: "Wharton School, UPenn", location: "Philadelphia, PA", country: "USA", ranking: 2, minScore: 94, programs: ["MBA"], careerRelevance: ["investment-banker", "financial-analyst"] },
  
  // Law Colleges
  { name: "National Law School of India University (NLSIU)", location: "Bangalore", country: "India", ranking: 1, minScore: 95, programs: ["BA LLB", "LLB"], careerRelevance: ["lawyer"] },
  { name: "NALSAR University of Law", location: "Hyderabad", country: "India", ranking: 2, minScore: 93, programs: ["BA LLB"], careerRelevance: ["lawyer"] },
  { name: "National Law University Delhi", location: "Delhi", country: "India", ranking: 3, minScore: 92, programs: ["BA LLB"], careerRelevance: ["lawyer"] },
  { name: "Faculty of Law, Delhi University", location: "Delhi", country: "India", ranking: 5, minScore: 88, programs: ["LLB"], careerRelevance: ["lawyer"] },
  { name: "Harvard Law School", location: "Cambridge, MA", country: "USA", ranking: 1, minScore: 95, programs: ["JD"], careerRelevance: ["lawyer"] },
  
  // Arts & Humanities Colleges
  { name: "Jawaharlal Nehru University (JNU)", location: "Delhi", country: "India", ranking: 1, minScore: 85, programs: ["B.A.", "M.A."], careerRelevance: ["psychologist", "journalist", "social-worker", "historian", "diplomat", "linguist", "political-analyst", "anthropologist", "civil-services"] },
  { name: "Delhi University - Miranda House", location: "Delhi", country: "India", ranking: 2, minScore: 90, programs: ["B.A."], careerRelevance: ["psychologist", "journalist", "historian", "teacher"] },
  { name: "Presidency University", location: "Kolkata", country: "India", ranking: 3, minScore: 85, programs: ["B.A."], careerRelevance: ["historian", "political-analyst"] },
  { name: "Jamia Millia Islamia", location: "Delhi", country: "India", ranking: 5, minScore: 80, programs: ["B.A.", "Mass Communication"], careerRelevance: ["journalist", "publicist"] },
  { name: "Oxford University", location: "Oxford", country: "UK", ranking: 1, minScore: 95, programs: ["BA"], careerRelevance: ["historian", "political-analyst", "diplomat", "psychologist"] },
  { name: "Cambridge University", location: "Cambridge", country: "UK", ranking: 2, minScore: 94, programs: ["BA"], careerRelevance: ["historian", "psychologist", "linguist"] },
  
  // Design Colleges
  { name: "National Institute of Design (NID)", location: "Ahmedabad", country: "India", ranking: 1, minScore: 75, programs: ["B.Des"], careerRelevance: ["ux-designer", "graphic-designer", "fashion-designer", "interior-designer"] },
  { name: "National Institute of Fashion Technology (NIFT)", location: "Delhi", country: "India", ranking: 1, minScore: 72, programs: ["B.Des Fashion"], careerRelevance: ["fashion-designer"] },
  { name: "Srishti Institute of Art, Design and Technology", location: "Bangalore", country: "India", ranking: 3, minScore: 70, programs: ["B.Des"], careerRelevance: ["ux-designer", "graphic-designer", "interior-designer"] },
  { name: "Rhode Island School of Design", location: "Providence, RI", country: "USA", ranking: 1, minScore: 85, programs: ["BFA"], careerRelevance: ["graphic-designer", "interior-designer"] },
  
  // Mass Communication & Film
  { name: "Film and Television Institute of India (FTII)", location: "Pune", country: "India", ranking: 1, minScore: 70, programs: ["Film Direction"], careerRelevance: ["film-director"] },
  { name: "Satyajit Ray Film & Television Institute", location: "Kolkata", country: "India", ranking: 2, minScore: 68, programs: ["Film Direction"], careerRelevance: ["film-director"] },
  { name: "Asian College of Journalism", location: "Chennai", country: "India", ranking: 2, minScore: 75, programs: ["Journalism"], careerRelevance: ["journalist"] },
  { name: "Indian Institute of Journalism & New Media", location: "Bangalore", country: "India", ranking: 3, minScore: 72, programs: ["Journalism"], careerRelevance: ["journalist"] },
  
  // Social Work
  { name: "Tata Institute of Social Sciences (TISS)", location: "Mumbai", country: "India", ranking: 1, minScore: 75, programs: ["BA", "MA Social Work"], careerRelevance: ["social-worker", "counselor"] },
  { name: "Delhi School of Social Work", location: "Delhi", country: "India", ranking: 2, minScore: 72, programs: ["MSW"], careerRelevance: ["social-worker"] },
  
  // Teaching/Education
  { name: "Zakir Husain Delhi College", location: "Delhi", country: "India", ranking: 2, minScore: 75, programs: ["B.Ed"], careerRelevance: ["teacher"] },
  { name: "Regional Institute of Education", location: "Multiple", country: "India", ranking: 3, minScore: 72, programs: ["B.Ed"], careerRelevance: ["teacher"] },
  
  // Music & Arts
  { name: "Berklee College of Music", location: "Boston, MA", country: "USA", ranking: 1, minScore: 70, programs: ["Music"], careerRelevance: ["music-composer"] },
  { name: "Trinity College of Music", location: "London", country: "UK", ranking: 2, minScore: 72, programs: ["Music"], careerRelevance: ["music-composer"] },
  
  // Culinary
  { name: "Institute of Hotel Management (IHM) Delhi", location: "Delhi", country: "India", ranking: 1, minScore: 70, programs: ["Culinary Arts"], careerRelevance: ["chef"] },
  { name: "Culinary Institute of America", location: "New York", country: "USA", ranking: 1, minScore: 75, programs: ["Culinary Arts"], careerRelevance: ["chef"] },
  
  // Sports
  { name: "Lakshmibai National Institute of Physical Education", location: "Gwalior", country: "India", ranking: 1, minScore: 70, programs: ["Sports Science"], careerRelevance: ["sports-coach"] },
  { name: "Netaji Subhas National Institute of Sports", location: "Patiala", country: "India", ranking: 2, minScore: 68, programs: ["Sports Coaching"], careerRelevance: ["sports-coach"] }
];

export function CollegeRecommendations({ userProfile }: CollegeRecommendationsProps) {
  const average = userProfile.subjects.reduce((sum, s) => sum + s.marks, 0) / userProfile.subjects.length;
  const careerDetails = DREAM_JOBS.find(job => job.id === userProfile.dreamJob);
  
  // Filter colleges by career relevance
  const relevantColleges = COLLEGES_DATA.filter(college => 
    college.careerRelevance.includes(userProfile.dreamJob)
  ).sort((a, b) => {
    // First sort by country (India first)
    if (a.country === "India" && b.country !== "India") return -1;
    if (a.country !== "India" && b.country === "India") return 1;
    // Then by ranking
    return a.ranking - b.ranking;
  });

  // Categorize by eligibility
  const eligible = relevantColleges.filter(c => average >= c.minScore);
  const stretch = relevantColleges.filter(c => average < c.minScore && average >= c.minScore - 10);
  const aspirational = relevantColleges.filter(c => average < c.minScore - 10);

  return (
    <div className="space-y-6">
      {/* Overview */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl text-[#001f3f] mb-2">College Recommendations for {careerDetails?.title}</h2>
            <p className="text-gray-600">Based on your marks and career goal</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Your Average</p>
            <p className="text-3xl text-[#001f3f]">{average.toFixed(1)}%</p>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-green-50 border-green-200">
          <div className="flex items-center gap-3">
            <div className="bg-green-500 p-2 rounded-lg">
              <GraduationCap className="size-5 text-white" />
            </div>
            <div>
              <p className="text-2xl text-green-700">{eligible.length}</p>
              <p className="text-sm text-green-600">Eligible Colleges</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-yellow-50 border-yellow-200">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-500 p-2 rounded-lg">
              <TrendingUp className="size-5 text-white" />
            </div>
            <div>
              <p className="text-2xl text-yellow-700">{stretch.length}</p>
              <p className="text-sm text-yellow-600">Stretch Goals</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Star className="size-5 text-white" />
            </div>
            <div>
              <p className="text-2xl text-blue-700">{aspirational.length}</p>
              <p className="text-sm text-blue-600">Dream Colleges</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Eligible Colleges */}
      {eligible.length > 0 && (
        <div>
          <h3 className="mb-4 flex items-center gap-2">
            <GraduationCap className="size-5 text-green-500" />
            Eligible Colleges (You meet the requirements!)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {eligible.map((college, index) => (
              <Card key={index} className="p-4 bg-white/90 backdrop-blur border-2 border-green-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="text-[#001f3f]">{college.name}</h4>
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                      <MapPin className="size-3" />
                      <span>{college.location}, {college.country}</span>
                    </div>
                  </div>
                  <Badge className="bg-green-500 flex-shrink-0">Eligible</Badge>
                </div>
                <div className="space-y-2 mt-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Min. Score Required</span>
                    <span className="text-green-600">{college.minScore}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Your Score</span>
                    <span>{average.toFixed(1)}% ✓</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {college.programs.map((program, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">{program}</Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Stretch Colleges */}
      {stretch.length > 0 && (
        <div>
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="size-5 text-yellow-500" />
            Stretch Goal Colleges (Improve by {stretch[0] ? (stretch[0].minScore - average).toFixed(1) : '0'}%+)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stretch.map((college, index) => (
              <Card key={index} className="p-4 bg-white/90 backdrop-blur border-2 border-yellow-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="text-[#001f3f]">{college.name}</h4>
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                      <MapPin className="size-3" />
                      <span>{college.location}, {college.country}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-yellow-500 text-yellow-600 flex-shrink-0">Stretch</Badge>
                </div>
                <div className="space-y-2 mt-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Min. Score Required</span>
                    <span className="text-yellow-600">{college.minScore}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Gap to Fill</span>
                    <span className="text-orange-600">+{(college.minScore - average).toFixed(1)}%</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {college.programs.map((program, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">{program}</Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Dream Colleges */}
      {aspirational.length > 0 && (
        <div>
          <h3 className="mb-4 flex items-center gap-2">
            <Star className="size-5 text-blue-500" />
            Dream Colleges (Long-term Goals)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aspirational.slice(0, 6).map((college, index) => (
              <Card key={index} className="p-4 bg-white/90 backdrop-blur border-2 border-blue-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="text-[#001f3f]">{college.name}</h4>
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                      <MapPin className="size-3" />
                      <span>{college.location}, {college.country}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-blue-500 text-blue-600 flex-shrink-0">Dream</Badge>
                </div>
                <div className="space-y-2 mt-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Min. Score Required</span>
                    <span className="text-blue-600">{college.minScore}%</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {college.programs.map((program, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">{program}</Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {relevantColleges.length === 0 && (
        <Card className="p-8 bg-white/90 backdrop-blur text-center">
          <p className="text-gray-600">College recommendations are being updated for this career. Please check back soon!</p>
        </Card>
      )}
    </div>
  );
}
