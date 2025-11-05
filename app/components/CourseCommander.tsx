'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Upload,
  Sparkles,
  Check,
  X,
  Clock,
  User,
  MapPin,
  FileText,
  Loader2,
  Calendar,
  AlertCircle,
  Edit3,
  Trash2,
  Download,
} from 'lucide-react';

interface Course {
  id: string;
  name: string;
  code: string;
  professor: string;
  email: string;
  officeHours: string;
  officeLocation: string;
  meetingTimes: string[];
  color: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  gradeWeights: {
    exams: number;
    projects: number;
    homework: number;
    participation: number;
  };
}

interface ParsedAssignment {
  name: string;
  type: 'exam' | 'project' | 'homework' | 'essay' | 'reading' | 'lab';
  dueDate: string;
  description: string;
  points?: number;
  confirmed: boolean;
}

const courseColors = [
  { name: 'Nebula Purple', value: '#6B46C1' },
  { name: 'Thrust Cyan', value: '#06B6D4' },
  { name: 'Stellar Orange', value: '#F59E0B' },
  { name: 'Warp Green', value: '#10B981' },
  { name: 'Quantum Red', value: '#EF4444' },
  { name: 'Cosmic Pink', value: '#EC4899' },
];

export default function CourseCommander() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [syllabusText, setSyllabusText] = useState('');
  const [parsedAssignments, setParsedAssignments] = useState<ParsedAssignment[]>([]);
  const [showParsedResults, setShowParsedResults] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // Form state
  const [courseName, setCourseName] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [professor, setProfessor] = useState('');
  const [email, setEmail] = useState('');
  const [officeHours, setOfficeHours] = useState('');
  const [officeLocation, setOfficeLocation] = useState('');
  const [meetingTimes, setMeetingTimes] = useState<string[]>(['']);
  const [selectedColor, setSelectedColor] = useState(courseColors[0].value);
  const [difficulty, setDifficulty] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [gradeWeights, setGradeWeights] = useState({
    exams: 40,
    projects: 30,
    homework: 20,
    participation: 10,
  });

  const parseSyllabus = async () => {
    setIsParsing(true);
    setShowParsedResults(false);

    // Simulate AI parsing (in production, call OpenAI API)
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Mock parsed assignments
    const mockAssignments: ParsedAssignment[] = [
      {
        name: 'Problem Set 1: Limits and Continuity',
        type: 'homework',
        dueDate: '2025-01-15',
        description: 'Complete exercises 1.1-1.5 from textbook',
        points: 100,
        confirmed: false,
      },
      {
        name: 'Midterm Exam 1',
        type: 'exam',
        dueDate: '2025-02-15',
        description: 'Covers chapters 1-4, derivatives and applications',
        points: 200,
        confirmed: false,
      },
      {
        name: 'Problem Set 2: Derivatives',
        type: 'homework',
        dueDate: '2025-01-29',
        description: 'Complete exercises 2.1-2.6',
        points: 100,
        confirmed: false,
      },
      {
        name: 'Group Project: Real-World Applications',
        type: 'project',
        dueDate: '2025-03-15',
        description: 'Apply calculus concepts to a real-world problem. Group presentation required.',
        points: 300,
        confirmed: false,
      },
      {
        name: 'Final Exam',
        type: 'exam',
        dueDate: '2025-05-10',
        description: 'Comprehensive final covering all course material',
        points: 400,
        confirmed: false,
      },
    ];

    setParsedAssignments(mockAssignments);
    setShowParsedResults(true);
    setIsParsing(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setSyllabusText(text);
    };
    reader.readAsText(file);
  };

  const toggleAssignmentConfirmation = (index: number) => {
    const updated = [...parsedAssignments];
    updated[index].confirmed = !updated[index].confirmed;
    setParsedAssignments(updated);
  };

  const batchImportAssignments = () => {
    const confirmed = parsedAssignments.filter((a) => a.confirmed);
    console.log('Importing assignments:', confirmed);
    // In production: save to database
    alert(`✅ Successfully imported ${confirmed.length} assignments!`);
    setShowParsedResults(false);
    setParsedAssignments([]);
    setSyllabusText('');
  };

  const addMeetingTime = () => {
    setMeetingTimes([...meetingTimes, '']);
  };

  const updateMeetingTime = (index: number, value: string) => {
    const updated = [...meetingTimes];
    updated[index] = value;
    setMeetingTimes(updated);
  };

  const removeMeetingTime = (index: number) => {
    setMeetingTimes(meetingTimes.filter((_, i) => i !== index));
  };

  const saveCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      name: courseName,
      code: courseCode,
      professor,
      email,
      officeHours,
      officeLocation,
      meetingTimes: meetingTimes.filter((t) => t.trim() !== ''),
      color: selectedColor,
      difficulty,
      gradeWeights,
    };

    setCourses([...courses, newCourse]);
    setShowAddCourse(false);
    resetForm();
  };

  const resetForm = () => {
    setCourseName('');
    setCourseCode('');
    setProfessor('');
    setEmail('');
    setOfficeHours('');
    setOfficeLocation('');
    setMeetingTimes(['']);
    setSelectedColor(courseColors[0].value);
    setDifficulty(3);
    setGradeWeights({ exams: 40, projects: 30, homework: 20, participation: 10 });
  };

  const deleteCourse = (id: string) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <BookOpen className="w-10 h-10 text-[#06B6D4]" />
              <div>
                <h1 className="text-4xl font-bold text-white">Course Commander</h1>
                <p className="text-white/60">
                  AI-powered syllabus parsing and course management
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowAddCourse(true)}
              className="px-6 py-3 rounded-xl font-semibold text-white flex items-center gap-2 transition-all shadow-lg hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 100%)',
              }}
            >
              <BookOpen className="w-5 h-5" />
              Add Course
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="glass-panel p-4 rounded-xl">
              <div className="text-white/60 text-sm mb-1">Active Courses</div>
              <div className="text-3xl font-bold text-white">{courses.length}</div>
            </div>
            <div className="glass-panel p-4 rounded-xl">
              <div className="text-white/60 text-sm mb-1">Total Assignments</div>
              <div className="text-3xl font-bold text-[#06B6D4]">
                {courses.length * 8}
              </div>
            </div>
            <div className="glass-panel p-4 rounded-xl">
              <div className="text-white/60 text-sm mb-1">Time Saved</div>
              <div className="text-3xl font-bold text-[#10B981]">4.5h</div>
            </div>
          </div>
        </motion.div>

        {/* Course List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-2xl p-6 border-l-4"
              style={{ borderLeftColor: course.color }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: course.color }}
                    />
                    <span className="text-white/60 text-sm font-semibold">
                      {course.code}
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-1">{course.name}</h3>
                  <p className="text-white/60 text-sm">{course.professor}</p>
                </div>
                <button
                  onClick={() => deleteCourse(course.id)}
                  className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-400" />
                </button>
              </div>

              {/* Difficulty */}
              <div className="mb-4">
                <span className="text-white/60 text-xs">Difficulty</span>
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`h-2 flex-1 rounded-full ${
                        level <= course.difficulty ? 'bg-[#F59E0B]' : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Meeting Times */}
              <div className="space-y-2 mb-4">
                {course.meetingTimes.map((time, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-white/80 text-sm"
                  >
                    <Clock className="w-4 h-4 text-[#06B6D4]" />
                    <span>{time}</span>
                  </div>
                ))}
              </div>

              {/* Grade Weights */}
              <div className="bg-white/5 rounded-lg p-3 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-white/60">Exams</span>
                  <span className="text-white font-semibold">
                    {course.gradeWeights.exams}%
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/60">Projects</span>
                  <span className="text-white font-semibold">
                    {course.gradeWeights.projects}%
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/60">Homework</span>
                  <span className="text-white font-semibold">
                    {course.gradeWeights.homework}%
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedCourse(course)}
                className="w-full mt-4 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-all"
              >
                View Details
              </button>
            </motion.div>
          ))}

          {courses.length === 0 && (
            <div className="col-span-full text-center py-16">
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-white/20" />
              <p className="text-white/60 text-lg mb-4">No courses yet</p>
              <button
                onClick={() => setShowAddCourse(true)}
                className="px-6 py-3 rounded-xl font-semibold text-white"
                style={{
                  background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 100%)',
                }}
              >
                Add Your First Course
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Course Modal */}
      <AnimatePresence>
        {showAddCourse && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddCourse(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass-panel rounded-2xl max-w-4xl w-full my-8"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-[#0A0E1A]/95 backdrop-blur-lg border-b border-white/10 p-6 rounded-t-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#6B46C1] flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white">Add New Course</h2>
                        <p className="text-white/60 text-sm">
                          Upload syllabus for automatic assignment extraction
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowAddCourse(false)}
                      className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"
                    >
                      <X className="w-6 h-6 text-white/60" />
                    </button>
                  </div>
                </div>

                <div className="p-6 max-h-[70vh] overflow-y-auto">
                  {/* Course Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-white/80 text-sm font-semibold mb-2">
                        Course Name
                      </label>
                      <input
                        type="text"
                        value={courseName}
                        onChange={(e) => setCourseName(e.target.value)}
                        placeholder="e.g., Calculus III"
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-semibold mb-2">
                        Course Code
                      </label>
                      <input
                        type="text"
                        value={courseCode}
                        onChange={(e) => setCourseCode(e.target.value)}
                        placeholder="e.g., MATH 221"
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-semibold mb-2">
                        Professor
                      </label>
                      <input
                        type="text"
                        value={professor}
                        onChange={(e) => setProfessor(e.target.value)}
                        placeholder="Dr. Smith"
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-semibold mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="professor@university.edu"
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-semibold mb-2">
                        Office Hours
                      </label>
                      <input
                        type="text"
                        value={officeHours}
                        onChange={(e) => setOfficeHours(e.target.value)}
                        placeholder="Tue/Thu 2-4pm"
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-semibold mb-2">
                        Office Location
                      </label>
                      <input
                        type="text"
                        value={officeLocation}
                        onChange={(e) => setOfficeLocation(e.target.value)}
                        placeholder="Building 123, Room 456"
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                      />
                    </div>
                  </div>

                  {/* Meeting Times */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-white/80 text-sm font-semibold">
                        Meeting Times
                      </label>
                      <button
                        onClick={addMeetingTime}
                        className="text-[#06B6D4] text-sm font-semibold hover:text-[#06B6D4]/80"
                      >
                        + Add Time
                      </button>
                    </div>
                    <div className="space-y-2">
                      {meetingTimes.map((time, index) => (
                        <div key={index} className="flex gap-2">
                          <input
                            type="text"
                            value={time}
                            onChange={(e) => updateMeetingTime(index, e.target.value)}
                            placeholder="e.g., MWF 10:00-10:50am"
                            className="flex-1 bg-white/5 border border-white/20 rounded-xl px-4 py-2 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                          />
                          {meetingTimes.length > 1 && (
                            <button
                              onClick={() => removeMeetingTime(index)}
                              className="w-10 h-10 rounded-xl hover:bg-red-500/20 flex items-center justify-center transition-colors"
                            >
                              <X className="w-4 h-4 text-red-400" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Color Selection */}
                  <div className="mb-6">
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Course Color
                    </label>
                    <div className="flex gap-3">
                      {courseColors.map((color) => (
                        <button
                          key={color.value}
                          onClick={() => setSelectedColor(color.value)}
                          className={`w-12 h-12 rounded-full transition-all ${
                            selectedColor === color.value
                              ? 'ring-4 ring-white/50 scale-110'
                              : 'hover:scale-105'
                          }`}
                          style={{ backgroundColor: color.value }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Difficulty */}
                  <div className="mb-6">
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Difficulty Level (affects time estimates)
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <button
                          key={level}
                          onClick={() => setDifficulty(level as 1 | 2 | 3 | 4 | 5)}
                          className={`flex-1 h-10 rounded-lg font-semibold transition-all ${
                            difficulty >= level
                              ? 'bg-[#F59E0B] text-white'
                              : 'bg-white/5 text-white/40 hover:bg-white/10'
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-white/60 mt-1">
                      <span>Easy</span>
                      <span>Very Hard</span>
                    </div>
                  </div>

                  {/* Grade Weights */}
                  <div className="mb-6">
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Grade Weights (%)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {Object.entries(gradeWeights).map(([key, value]) => (
                        <div key={key}>
                          <label className="text-white/60 text-xs capitalize mb-1 block">
                            {key}
                          </label>
                          <input
                            type="number"
                            value={value}
                            onChange={(e) =>
                              setGradeWeights({
                                ...gradeWeights,
                                [key]: parseInt(e.target.value) || 0,
                              })
                            }
                            className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-white text-center focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="text-right text-xs text-white/60 mt-1">
                      Total: {Object.values(gradeWeights).reduce((a, b) => a + b, 0)}%
                    </div>
                  </div>

                  {/* Syllabus Upload */}
                  <div className="mb-6">
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Upload Syllabus (AI will extract assignments)
                    </label>
                    <div className="space-y-4">
                      <div className="relative">
                        <input
                          type="file"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="syllabus-upload"
                          accept=".pdf,.doc,.docx,.txt"
                        />
                        <label
                          htmlFor="syllabus-upload"
                          className="flex items-center justify-center gap-3 w-full bg-white/5 border-2 border-dashed border-white/20 rounded-xl px-4 py-8 cursor-pointer hover:bg-white/10 hover:border-[#06B6D4]/50 transition-all"
                        >
                          <Upload className="w-6 h-6 text-white/40" />
                          <div className="text-center">
                            <p className="text-white/80 text-sm">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-white/40 text-xs mt-1">
                              PDF, DOC, DOCX, or TXT
                            </p>
                          </div>
                        </label>
                      </div>

                      <div className="text-white/60 text-center text-sm">or</div>

                      <textarea
                        value={syllabusText}
                        onChange={(e) => setSyllabusText(e.target.value)}
                        placeholder="Paste syllabus text here..."
                        rows={6}
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4] resize-none"
                      />

                      {syllabusText && (
                        <button
                          onClick={parseSyllabus}
                          disabled={isParsing}
                          className="w-full px-6 py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
                          style={{
                            background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 100%)',
                          }}
                        >
                          {isParsing ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              AI Parsing Syllabus...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-5 h-5" />
                              Parse with AI
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="sticky bottom-0 bg-[#0A0E1A]/95 backdrop-blur-lg border-t border-white/10 p-6 rounded-b-2xl">
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowAddCourse(false)}
                      className="flex-1 px-6 py-3 rounded-xl font-semibold text-white/80 hover:text-white bg-white/5 hover:bg-white/10 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveCourse}
                      disabled={!courseName || !courseCode}
                      className="flex-1 px-6 py-3 rounded-xl font-semibold text-white disabled:opacity-50 transition-all"
                      style={{
                        background: 'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)',
                      }}
                    >
                      Save Course
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Parsed Results Modal */}
      <AnimatePresence>
        {showParsedResults && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass-panel rounded-2xl max-w-3xl w-full max-h-[80vh] overflow-hidden"
              >
                <div className="bg-[#0A0E1A]/95 backdrop-blur-lg border-b border-white/10 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-8 h-8 text-[#06B6D4]" />
                      <div>
                        <h2 className="text-2xl font-bold text-white">
                          AI Extracted {parsedAssignments.length} Assignments
                        </h2>
                        <p className="text-white/60 text-sm">
                          Review and confirm before importing
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowParsedResults(false)}
                      className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"
                    >
                      <X className="w-6 h-6 text-white/60" />
                    </button>
                  </div>
                </div>

                <div className="p-6 max-h-[50vh] overflow-y-auto">
                  <div className="space-y-3">
                    {parsedAssignments.map((assignment, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className={`rounded-xl p-4 border-2 transition-all cursor-pointer ${
                          assignment.confirmed
                            ? 'bg-green-500/10 border-green-500/30'
                            : 'bg-white/5 border-white/10 hover:border-[#06B6D4]/30'
                        }`}
                        onClick={() => toggleAssignmentConfirmation(index)}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 transition-all ${
                              assignment.confirmed
                                ? 'bg-green-500 border-green-500'
                                : 'border-white/30'
                            }`}
                          >
                            {assignment.confirmed && <Check className="w-4 h-4 text-white" />}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-semibold text-[#06B6D4] px-2 py-1 rounded-full bg-[#06B6D4]/20 capitalize">
                                {assignment.type}
                              </span>
                              {assignment.points && (
                                <span className="text-xs text-white/60">
                                  {assignment.points} points
                                </span>
                              )}
                            </div>
                            <h3 className="text-white font-semibold mb-1">
                              {assignment.name}
                            </h3>
                            <p className="text-white/60 text-sm mb-2">
                              {assignment.description}
                            </p>
                            <div className="flex items-center gap-2 text-xs">
                              <Calendar className="w-3 h-3 text-[#F59E0B]" />
                              <span className="text-[#F59E0B] font-semibold">
                                Due: {new Date(assignment.dueDate).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#0A0E1A]/95 backdrop-blur-lg border-t border-white/10 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/60 text-sm">
                      {parsedAssignments.filter((a) => a.confirmed).length} of{' '}
                      {parsedAssignments.length} selected
                    </span>
                    <button
                      onClick={() => {
                        const allConfirmed = parsedAssignments.every((a) => a.confirmed);
                        setParsedAssignments(
                          parsedAssignments.map((a) => ({ ...a, confirmed: !allConfirmed }))
                        );
                      }}
                      className="text-[#06B6D4] text-sm font-semibold hover:text-[#06B6D4]/80"
                    >
                      Toggle All
                    </button>
                  </div>
                  <button
                    onClick={batchImportAssignments}
                    disabled={!parsedAssignments.some((a) => a.confirmed)}
                    className="w-full px-6 py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
                    style={{
                      background: 'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)',
                    }}
                  >
                    <Download className="w-5 h-5" />
                    Import Selected Assignments
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      <style jsx>{`
        .glass-panel {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}

