import { useState } from "react";
import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Upload, FileText, Image as ImageIcon, Download, Eye, Trash2, Heart, Share2, Filter } from "lucide-react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";

interface NotesUploadProps {
  userProfile: UserProfile;
}

interface UploadedNote {
  id: string;
  title: string;
  description: string;
  subject: string;
  grade: string;
  type: "pdf" | "image";
  fileName: string;
  fileUrl: string;
  uploadedBy: string;
  uploadDate: Date;
  likes: number;
  downloads: number;
}

export function NotesUpload({ userProfile }: NotesUploadProps) {
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDescription, setUploadDescription] = useState("");
  const [uploadSubject, setUploadSubject] = useState("");
  const [uploadGrade, setUploadGrade] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filterSubject, setFilterSubject] = useState("all");
  const [filterGrade, setFilterGrade] = useState("all");

  // Mock data - In real app, this would come from a database
  const [uploadedNotes, setUploadedNotes] = useState<UploadedNote[]>([
    {
      id: "1",
      title: "Physics Chapter 1 - Motion",
      description: "Complete notes with diagrams and formulas",
      subject: "Physics",
      grade: "11",
      type: "pdf",
      fileName: "physics_motion_notes.pdf",
      fileUrl: "#",
      uploadedBy: "Rahul Kumar",
      uploadDate: new Date("2025-01-15"),
      likes: 45,
      downloads: 120
    },
    {
      id: "2",
      title: "Chemistry Organic Reactions",
      description: "Mind maps for all organic chemistry reactions",
      subject: "Chemistry",
      grade: "12",
      type: "image",
      fileName: "organic_chemistry.jpg",
      fileUrl: "#",
      uploadedBy: "Priya Sharma",
      uploadDate: new Date("2025-01-18"),
      likes: 32,
      downloads: 85
    },
    {
      id: "3",
      title: "Mathematics Calculus Notes",
      description: "Detailed derivations and solved examples",
      subject: "Mathematics",
      grade: "12",
      type: "pdf",
      fileName: "calculus_notes.pdf",
      fileUrl: "#",
      uploadedBy: "Amit Patel",
      uploadDate: new Date("2025-01-20"),
      likes: 67,
      downloads: 145
    },
    {
      id: "4",
      title: "Biology Cell Structure Diagram",
      description: "Detailed labeled diagrams of cell organelles",
      subject: "Biology",
      grade: "11",
      type: "image",
      fileName: "cell_structure.png",
      fileUrl: "#",
      uploadedBy: "Sneha Reddy",
      uploadDate: new Date("2025-01-19"),
      likes: 28,
      downloads: 92
    },
    {
      id: "5",
      title: "English Grammar Rules",
      description: "Complete grammar rules with examples",
      subject: "English",
      grade: "10",
      type: "pdf",
      fileName: "grammar_rules.pdf",
      fileUrl: "#",
      uploadedBy: "Arjun Singh",
      uploadDate: new Date("2025-01-17"),
      likes: 41,
      downloads: 103
    }
  ]);

  const subjects = ["Physics", "Chemistry", "Mathematics", "Biology", "English", "History", "Geography", "Economics", "Accountancy", "Business Studies", "Computer Science"];
  const grades = ["9", "10", "11", "12"];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!uploadTitle || !uploadSubject || !uploadGrade || !selectedFile) {
      alert("Please fill all required fields and select a file");
      return;
    }

    const newNote: UploadedNote = {
      id: Date.now().toString(),
      title: uploadTitle,
      description: uploadDescription,
      subject: uploadSubject,
      grade: uploadGrade,
      type: selectedFile.type.includes("pdf") ? "pdf" : "image",
      fileName: selectedFile.name,
      fileUrl: URL.createObjectURL(selectedFile),
      uploadedBy: userProfile.name,
      uploadDate: new Date(),
      likes: 0,
      downloads: 0
    };

    setUploadedNotes([newNote, ...uploadedNotes]);
    
    // Reset form
    setUploadTitle("");
    setUploadDescription("");
    setUploadSubject("");
    setUploadGrade("");
    setSelectedFile(null);
    setShowUploadForm(false);
    
    alert("Notes uploaded successfully! 🎉");
  };

  const handleLike = (id: string) => {
    setUploadedNotes(notes => 
      notes.map(note => 
        note.id === id ? { ...note, likes: note.likes + 1 } : note
      )
    );
  };

  const handleDownload = (id: string) => {
    setUploadedNotes(notes => 
      notes.map(note => 
        note.id === id ? { ...note, downloads: note.downloads + 1 } : note
      )
    );
  };

  const filteredNotes = uploadedNotes.filter(note => {
    if (filterSubject !== "all" && note.subject !== filterSubject) return false;
    if (filterGrade !== "all" && note.grade !== filterGrade) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl text-[#001f3f] mb-2 flex items-center gap-2">
              <FileText className="size-7 text-blue-600" />
              Community Notes & Resources 📚
            </h2>
            <p className="text-gray-600">Share and access study materials uploaded by students like you!</p>
          </div>
          <Button 
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Upload className="size-4 mr-2" />
            Upload Notes
          </Button>
        </div>
      </Card>

      {/* Upload Form */}
      {showUploadForm && (
        <Card className="p-6 bg-white border-2 border-blue-300">
          <h3 className="mb-4 flex items-center gap-2">
            <Upload className="size-5 text-[#001f3f]" />
            Upload Your Notes
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="E.g., Physics Chapter 3 Notes"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="subject">Subject *</Label>
                <Select value={uploadSubject} onValueChange={setUploadSubject}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map(subject => (
                      <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="grade">Grade *</Label>
                <Select value={uploadGrade} onValueChange={setUploadGrade}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent>
                    {grades.map(grade => (
                      <SelectItem key={grade} value={grade}>Class {grade}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="file">Upload File (PDF or Image) *</Label>
                <Input
                  id="file"
                  type="file"
                  accept=".pdf,image/*"
                  onChange={handleFileSelect}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={uploadDescription}
                onChange={(e) => setUploadDescription(e.target.value)}
                placeholder="Add a brief description of your notes..."
                className="mt-1"
                rows={3}
              />
            </div>

            {selectedFile && (
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Selected file:</strong> {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <Button onClick={handleUpload} className="bg-[#001f3f] hover:bg-[#001f3f]/90">
                <Upload className="size-4 mr-2" />
                Upload
              </Button>
              <Button onClick={() => setShowUploadForm(false)} variant="outline">
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <Card className="p-4 bg-white">
          <p className="text-sm text-gray-600">Total Notes</p>
          <p className="text-2xl text-[#001f3f] mt-1">{uploadedNotes.length}</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-sm text-gray-600">Total Downloads</p>
          <p className="text-2xl text-[#001f3f] mt-1">{uploadedNotes.reduce((sum, note) => sum + note.downloads, 0)}</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-sm text-gray-600">Total Likes</p>
          <p className="text-2xl text-[#001f3f] mt-1">{uploadedNotes.reduce((sum, note) => sum + note.likes, 0)}</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-sm text-gray-600">Your Uploads</p>
          <p className="text-2xl text-[#001f3f] mt-1">
            {uploadedNotes.filter(note => note.uploadedBy === userProfile.name).length}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 bg-white">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="size-5 text-[#001f3f]" />
          <h3>Filter Notes</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Subject</Label>
            <Select value={filterSubject} onValueChange={setFilterSubject}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {subjects.map(subject => (
                  <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Grade</Label>
            <Select value={filterGrade} onValueChange={setFilterGrade}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Grades</SelectItem>
                {grades.map(grade => (
                  <SelectItem key={grade} value={grade}>Class {grade}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNotes.map((note) => (
          <Card key={note.id} className="p-4 bg-white hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                {note.type === "pdf" ? (
                  <FileText className="size-8 text-red-500" />
                ) : (
                  <ImageIcon className="size-8 text-blue-500" />
                )}
                <Badge className="bg-[#001f3f]">Class {note.grade}</Badge>
              </div>
              <Badge variant="outline">{note.subject}</Badge>
            </div>

            <h4 className="text-[#001f3f] mb-2">{note.title}</h4>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{note.description}</p>

            <div className="text-xs text-gray-500 mb-3">
              <p>📁 {note.fileName}</p>
              <p>👤 Uploaded by {note.uploadedBy}</p>
              <p>📅 {note.uploadDate.toLocaleDateString()}</p>
            </div>

            <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Heart className="size-4 text-red-500" />
                {note.likes}
              </span>
              <span className="flex items-center gap-1">
                <Download className="size-4 text-blue-500" />
                {note.downloads}
              </span>
            </div>

            <div className="flex gap-2">
              <Button 
                size="sm" 
                variant="outline" 
                className="flex-1"
                onClick={() => handleLike(note.id)}
              >
                <Heart className="size-3 mr-1" />
                Like
              </Button>
              <Button 
                size="sm" 
                className="flex-1 bg-[#001f3f] hover:bg-[#001f3f]/90"
                onClick={() => {
                  handleDownload(note.id);
                  window.open(note.fileUrl, "_blank");
                }}
              >
                <Download className="size-3 mr-1" />
                Download
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredNotes.length === 0 && (
        <Card className="p-8 bg-white text-center">
          <FileText className="size-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">No notes found for the selected filters.</p>
          <p className="text-sm text-gray-500 mt-2">Try changing your filters or be the first to upload!</p>
        </Card>
      )}

      {/* Guidelines */}
      <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300">
        <h3 className="mb-3 flex items-center gap-2">
          <ImageIcon className="size-5 text-orange-600" />
          Upload Guidelines
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <ul className="space-y-1 list-disc list-inside">
            <li>Only upload your own notes or materials you have permission to share</li>
            <li>Make sure the content is accurate and helpful</li>
            <li>Use clear, descriptive titles</li>
            <li>Keep file sizes under 10MB</li>
          </ul>
          <ul className="space-y-1 list-disc list-inside">
            <li>Accepted formats: PDF, JPG, PNG</li>
            <li>Include the subject and topic clearly</li>
            <li>Be respectful and helpful to fellow students</li>
            <li>Report inappropriate content if you see any</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}
