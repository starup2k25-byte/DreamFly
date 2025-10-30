import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Briefcase, MapPin, Clock, ExternalLink, Globe } from "lucide-react";
import { DREAM_JOBS } from "./data/careerData";
import { Button } from "./ui/button";
import { INTERNSHIPS_BY_CAREER, DEFAULT_INTERNSHIPS, type Internship } from "./data/internshipsData";

interface InternshipsProps {
  userProfile: UserProfile;
}

export function Internships({ userProfile }: InternshipsProps) {
  const careerDetails = DREAM_JOBS.find(job => job.id === userProfile.dreamJob);
  
  // Get career-specific internships or default ones
  const internships = INTERNSHIPS_BY_CAREER[userProfile.dreamJob] || DEFAULT_INTERNSHIPS;

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl text-[#001f3f] mb-2">Internship Opportunities</h2>
            <p className="text-gray-600">Build real-world experience for {careerDetails?.title}</p>
          </div>
          <Briefcase className="size-12 text-[#001f3f]/20" />
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <Card className="p-3 md:p-4 bg-white/90 backdrop-blur">
          <p className="text-xs md:text-sm text-gray-600">Total Opportunities</p>
          <p className="text-xl md:text-2xl text-[#001f3f] mt-1">{internships.length}</p>
        </Card>
        <Card className="p-3 md:p-4 bg-white/90 backdrop-blur">
          <p className="text-xs md:text-sm text-gray-600">Indian Companies</p>
          <p className="text-xl md:text-2xl text-[#001f3f] mt-1">
            {internships.filter(i => i.country === "India").length}
          </p>
        </Card>
        <Card className="p-3 md:p-4 bg-white/90 backdrop-blur">
          <p className="text-xs md:text-sm text-gray-600">International</p>
          <p className="text-xl md:text-2xl text-[#001f3f] mt-1">
            {internships.filter(i => i.country !== "India" && i.country !== "Global").length}
          </p>
        </Card>
        <Card className="p-3 md:p-4 bg-white/90 backdrop-blur">
          <p className="text-xs md:text-sm text-gray-600">Remote Options</p>
          <p className="text-xl md:text-2xl text-[#001f3f] mt-1">
            {internships.filter(i => i.location === "Remote" || i.type === "Remote").length}
          </p>
        </Card>
      </div>

      {/* Internship Listings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {internships.map((internship, index) => (
          <Card key={index} className="p-4 md:p-5 bg-white/90 backdrop-blur hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-3 gap-2">
              <div className="flex-1 min-w-0">
                <h4 className="text-[#001f3f] mb-1 break-words">{internship.title}</h4>
                <p className="text-sm md:text-base text-gray-700 truncate">{internship.company}</p>
              </div>
              <Badge className="bg-[#001f3f] flex-shrink-0 text-xs">{internship.type}</Badge>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600 flex-wrap">
                <MapPin className="size-3 md:size-4 flex-shrink-0" />
                <span className="flex-1 min-w-0">{internship.location}, {internship.country}</span>
                {internship.country !== "India" && internship.country !== "Global" && (
                  <Badge variant="outline" className="ml-auto flex-shrink-0 text-xs">
                    <Globe className="size-3 mr-1" />
                    International
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600">
                <Clock className="size-3 md:size-4 flex-shrink-0" />
                <span>{internship.duration}</span>
              </div>
            </div>

            <p className="text-xs md:text-sm text-gray-700 mb-3 line-clamp-2">{internship.description}</p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t">
              <div className="text-xs text-gray-600 flex-1 min-w-0">
                <span className="block text-gray-700">Eligibility:</span>
                <span className="break-words">{internship.eligibility}</span>
              </div>
              <a href={internship.applyUrl} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 w-full sm:w-auto">
                <Button size="sm" variant="outline" className="w-full hover:bg-[#001f3f] hover:text-white">
                  <ExternalLink className="size-3 mr-1" />
                  Apply
                </Button>
              </a>
            </div>
          </Card>
        ))}
      </div>

      {/* Tips */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <h3 className="mb-4">Internship Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">Application Tips</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Start applying 2-3 months in advance</li>
              <li>Customize your resume for each application</li>
              <li>Highlight relevant coursework and projects</li>
              <li>Prepare a strong cover letter</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm text-[#001f3f]">During Internship</h4>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Be proactive and ask questions</li>
              <li>Network with professionals</li>
              <li>Document your learning and projects</li>
              <li>Request a letter of recommendation</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}