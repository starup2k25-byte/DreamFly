import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { MessageSquare, Lightbulb, HelpCircle } from "lucide-react";
import { DREAM_JOBS } from "./data/careerData";

interface InterviewQuestionsProps {
  userProfile: UserProfile;
}

const INTERVIEW_QUESTIONS: Record<string, string[]> = {
  "doctor": [
    "Why did you choose medicine as a career?",
    "What motivates you to become a doctor?",
    "How do you handle stress and long working hours?",
    "Describe a time when you had to make a difficult decision.",
    "What is your understanding of medical ethics?",
    "How would you handle a situation where a patient refuses treatment?",
    "What are your thoughts on doctor-patient confidentiality?",
    "How do you stay updated with the latest medical developments?",
    "Describe a medical case that interests you and why.",
    "How would you handle disagreement with a senior doctor?",
    "What is your approach to patient communication?",
    "How do you deal with the emotional aspects of patient care?",
    "What subspecialty interests you and why?",
    "How would you manage a medical emergency?",
    "What role does empathy play in medicine?",
    "How do you balance professional and personal life?",
    "What challenges do you foresee in your medical career?",
    "How would you contribute to the medical community?",
    "Discuss the importance of teamwork in healthcare.",
    "What is your view on healthcare accessibility in India?"
  ],
  "engineer-software": [
    "Explain the difference between object-oriented and functional programming.",
    "What are the key principles of software design?",
    "Describe your experience with version control systems.",
    "How do you approach debugging a complex problem?",
    "What is your favorite programming language and why?",
    "Explain the concept of time and space complexity.",
    "How would you optimize a slow database query?",
    "What is the difference between SQL and NoSQL databases?",
    "Describe a challenging project you worked on.",
    "How do you stay updated with new technologies?",
    "What are microservices and their advantages?",
    "Explain the concept of RESTful APIs.",
    "How do you ensure code quality and maintainability?",
    "What is your experience with Agile methodologies?",
    "Describe a time when you had to learn a new technology quickly.",
    "How would you handle a production system failure?",
    "What testing strategies do you follow?",
    "Explain the concept of continuous integration/deployment.",
    "How do you prioritize tasks in a project?",
    "What is your approach to documentation?"
  ],
  "data-scientist": [
    "What is the difference between supervised and unsupervised learning?",
    "Explain the bias-variance tradeoff.",
    "How do you handle missing data in a dataset?",
    "What is overfitting and how do you prevent it?",
    "Describe your experience with machine learning algorithms.",
    "What is the difference between classification and regression?",
    "How do you evaluate a machine learning model?",
    "Explain the concept of feature engineering.",
    "What is your experience with deep learning frameworks?",
    "How do you communicate complex data insights to non-technical stakeholders?",
    "Describe a data science project from start to finish.",
    "What is the curse of dimensionality?",
    "How do you handle imbalanced datasets?",
    "What is the difference between bagging and boosting?",
    "Explain the concept of cross-validation.",
    "How do you approach a new data science problem?",
    "What tools and libraries do you use for data analysis?",
    "Describe a time when your model didn't perform as expected.",
    "What is A/B testing and when would you use it?",
    "How do you ensure reproducibility in your work?"
  ],
  "chartered-accountant": [
    "Why did you choose to pursue CA?",
    "Explain the difference between financial accounting and management accounting.",
    "What is your understanding of Ind AS?",
    "How do you handle tight deadlines during audit season?",
    "Describe your experience with taxation.",
    "What is the importance of ethics in accounting?",
    "How would you identify fraudulent financial statements?",
    "What is your knowledge of GST regulations?",
    "Explain the concept of double-entry bookkeeping.",
    "How do you stay updated with changing tax laws?",
    "What is the role of a CA in corporate governance?",
    "Describe a challenging audit situation you faced.",
    "How do you ensure accuracy in financial reporting?",
    "What is your experience with accounting software?",
    "Explain the concept of depreciation and its methods.",
    "How would you advise a client on tax planning?",
    "What is the difference between direct and indirect taxes?",
    "How do you handle disagreements with clients?",
    "What is your understanding of internal controls?",
    "Describe the importance of professional skepticism in auditing."
  ],
  "lawyer": [
    "Why did you choose law as a career?",
    "What area of law interests you the most and why?",
    "How do you handle ethical dilemmas in legal practice?",
    "Describe a recent legal case that caught your attention.",
    "What is your approach to legal research?",
    "How do you balance client advocacy with professional ethics?",
    "Explain the importance of precedent in law.",
    "How would you handle a difficult client?",
    "What is your understanding of constitutional law?",
    "How do you prepare for a court appearance?",
    "What role does negotiation play in legal practice?",
    "How do you stay updated with legal developments?",
    "Describe a challenging legal problem you solved.",
    "What is your experience with legal drafting?",
    "How do you manage multiple cases simultaneously?",
    "What is your view on alternative dispute resolution?",
    "How do you handle losing a case?",
    "What skills are essential for a successful lawyer?",
    "How do you ensure confidentiality in client matters?",
    "What is your understanding of legal aid and pro bono work?"
  ],
  "psychologist": [
    "Why did you choose psychology as a career?",
    "What theoretical approach do you prefer and why?",
    "How do you establish rapport with clients?",
    "Describe your understanding of ethical guidelines in psychology.",
    "How do you handle client confidentiality?",
    "What is your experience with different therapeutic techniques?",
    "How do you deal with transference and countertransference?",
    "What is your approach to assessment and diagnosis?",
    "How do you handle a client in crisis?",
    "What is your understanding of cultural competency?",
    "How do you maintain professional boundaries?",
    "Describe a challenging case you worked on.",
    "How do you practice self-care to avoid burnout?",
    "What is your experience with research in psychology?",
    "How do you stay current with psychological research?",
    "What is your view on medication vs. therapy?",
    "How do you measure therapeutic progress?",
    "What populations are you most interested in working with?",
    "How do you handle ethical dilemmas in practice?",
    "What is your approach to supervision and consultation?"
  ],
  "teacher": [
    "Why did you choose teaching as a profession?",
    "What is your teaching philosophy?",
    "How do you handle classroom management?",
    "Describe your approach to lesson planning.",
    "How do you differentiate instruction for diverse learners?",
    "What is your experience with technology in education?",
    "How do you assess student learning?",
    "How do you handle difficult students or parents?",
    "What methods do you use to engage students?",
    "How do you incorporate feedback into your teaching?",
    "What is your approach to inclusive education?",
    "How do you stay updated with educational best practices?",
    "Describe a successful lesson you taught.",
    "How do you motivate struggling students?",
    "What is your experience with curriculum development?",
    "How do you build relationships with students?",
    "What role does creativity play in your teaching?",
    "How do you handle professional development?",
    "What is your approach to collaborative teaching?",
    "How do you measure your effectiveness as a teacher?"
  ],
  "journalist": [
    "Why did you choose journalism as a career?",
    "What is your understanding of journalistic ethics?",
    "How do you verify sources and information?",
    "Describe your experience with different media formats.",
    "How do you handle deadline pressure?",
    "What is your approach to investigative journalism?",
    "How do you maintain objectivity in reporting?",
    "What story are you most proud of covering?",
    "How do you build and maintain sources?",
    "What is your view on media bias?",
    "How do you handle sensitive or controversial topics?",
    "What is your experience with digital journalism?",
    "How do you engage with your audience?",
    "What role does social media play in modern journalism?",
    "How do you fact-check information?",
    "Describe a challenging story you worked on.",
    "How do you balance speed and accuracy?",
    "What is your understanding of defamation law?",
    "How do you handle criticism of your work?",
    "What trends do you see shaping the future of journalism?"
  ]
};

export function InterviewQuestions({ userProfile }: InterviewQuestionsProps) {
  const careerDetails = DREAM_JOBS.find(job => job.id === userProfile.dreamJob);
  const questions = INTERVIEW_QUESTIONS[userProfile.dreamJob] || [
    "Tell me about yourself.",
    "Why are you interested in this field?",
    "What are your strengths and weaknesses?",
    "Where do you see yourself in 5 years?",
    "Why should we hire you?",
    "Describe a challenge you've overcome.",
    "What motivates you?",
    "How do you handle stress?",
    "What are your salary expectations?",
    "Do you have any questions for us?",
    "Describe your work style.",
    "How do you prioritize tasks?",
    "What is your greatest achievement?",
    "How do you handle criticism?",
    "What makes you unique?",
    "Describe a time you showed leadership.",
    "How do you work in a team?",
    "What are your career goals?",
    "Why did you choose this career path?",
    "What value can you bring to our organization?"
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl text-[#001f3f] mb-2">Interview Preparation</h2>
            <p className="text-gray-600">Common interview questions for {careerDetails?.title}</p>
          </div>
          <MessageSquare className="size-12 text-[#001f3f]/20" />
        </div>
      </Card>

      {/* Tips */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
        <h3 className="mb-3 flex items-center gap-2">
          <Lightbulb className="size-5 text-[#001f3f]" />
          Interview Preparation Tips
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm text-[#001f3f] mb-2">Before the Interview</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Research the company/organization thoroughly</li>
              <li>Practice answers to common questions</li>
              <li>Prepare questions to ask the interviewer</li>
              <li>Review your resume and experiences</li>
              <li>Plan your outfit and route in advance</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm text-[#001f3f] mb-2">During the Interview</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Arrive 10-15 minutes early</li>
              <li>Maintain good eye contact and posture</li>
              <li>Use the STAR method for behavioral questions</li>
              <li>Be honest and authentic</li>
              <li>Ask thoughtful questions</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Questions */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4 flex items-center gap-2">
          <HelpCircle className="size-5 text-[#001f3f]" />
          Common Interview Questions ({questions.length})
        </h3>
        <div className="space-y-3">
          {questions.map((question, index) => (
            <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <Badge className="bg-[#001f3f] flex-shrink-0 mt-1">Q{index + 1}</Badge>
              <p className="text-sm md:text-base text-gray-700 flex-1">{question}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* STAR Method */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4">The STAR Method for Behavioral Questions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="text-[#001f3f] mb-2"><strong>S</strong>ituation</h4>
              <p className="text-sm text-gray-700">Describe the context and background of the situation</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="text-[#001f3f] mb-2"><strong>T</strong>ask</h4>
              <p className="text-sm text-gray-700">Explain the challenge or responsibility you had</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h4 className="text-[#001f3f] mb-2"><strong>A</strong>ction</h4>
              <p className="text-sm text-gray-700">Detail the specific actions you took to address it</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="text-[#001f3f] mb-2"><strong>R</strong>esult</h4>
              <p className="text-sm text-gray-700">Share the outcomes and what you learned</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
