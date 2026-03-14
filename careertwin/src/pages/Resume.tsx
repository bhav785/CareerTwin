import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Upload, Download, CheckCircle2, AlertCircle, Sparkles, ChevronRight, Loader2 } from 'lucide-react';

import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';



export function Resume() {
  const [activeTab, setActiveTab] = useState<'builder' | 'analyzer'>('builder');
  const [resumeData, setResumeData] = useState({
    fullName: 'John Doe',
    email: 'john@example.com',
    education: 'B.S. in Computer Science\nUniversity of Technology\nMay 2024',
    experience: 'Software Engineering Intern\nTech Corp Inc.\nSummer 2023\n- Developed a microservice using Node.js and Express, improving API response time by 30%.\n- Collaborated with a team of 5 engineers to migrate legacy frontend to React.',
    skills: 'JavaScript, TypeScript, Python, Java, C++, React, Node.js, Express, Next.js, TailwindCSS, Git, Docker, AWS',
    jobDescription: ''
  });

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">
              Resume Intelligence
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">
              Build a high-converting resume or analyze your existing one against industry ATS standards.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex p-1 bg-white/5 rounded-full border border-white/10 backdrop-blur-md"
          >
            <button
              onClick={() => setActiveTab('builder')}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === 'builder'
                  ? 'bg-white text-black shadow-lg'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Builder
            </button>
            <button
              onClick={() => setActiveTab('analyzer')}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === 'analyzer'
                  ? 'bg-white text-black shadow-lg'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Analyzer
            </button>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'builder' ? (
            <motion.div
              key="builder"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <ResumeBuilder data={resumeData} onChange={setResumeData} />
              <ResumeRenderer data={resumeData} />
            </motion.div>
          ) : (
            <motion.div
              key="analyzer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <ResumeAnalyzer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ResumeBuilder({ data, onChange }: { data: any, onChange: (data: any) => void }) {
  const handleChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const [isOptimizing, setIsOptimizing] = useState(false);

  const handleOptimize = async () => {
  if (!data.jobDescription.trim()) {
    alert("Please provide a target job description.");
    return;
  }

  setIsOptimizing(true);

  try {
    const jdKeywords = data.jobDescription
      .toLowerCase()
      .split(/[\s,.\n]+/)
      .filter((word: string) => word.length > 3);

    const skillsArray = data.skills.split(",").map((s: string) => s.trim());

    // add missing JD keywords into skills
    jdKeywords.forEach((word: string) => {
      if (!skillsArray.includes(word) && skillsArray.length < 20) {
        skillsArray.push(word);
      }
    });

    // improve experience bullets
    const improvedExperience = data.experience
      .split("\n")
      .map((line: string) => {
        if (line.startsWith("-")) {
          return line.replace("-", "- Improved:");
        }
        return line;
      })
      .join("\n");

    const optimizedData = {
      ...data,
      skills: skillsArray.join(", "),
      experience: improvedExperience
    };

    setTimeout(() => {
      onChange(optimizedData);
      setIsOptimizing(false);
    }, 1200); // simulate AI delay

  } catch (err) {
    console.error(err);
    alert("Optimization failed.");
    setIsOptimizing(false);
  }
};

  return (
    <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-md flex flex-col h-[800px]">
      <h2 className="text-2xl font-display font-semibold mb-8 flex items-center gap-3 shrink-0">
        <FileText className="text-[#0055FF]" />
        Data Input
      </h2>
      
      <form className="space-y-6 flex-1 overflow-y-auto pr-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">Full Name</label>
            <input 
              type="text" 
              value={data.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0055FF] transition-colors" 
              placeholder="John Doe" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">Email</label>
            <input 
              type="email" 
              value={data.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0055FF] transition-colors" 
              placeholder="john@example.com" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/70">Education</label>
          <textarea 
            value={data.education}
            onChange={(e) => handleChange('education', e.target.value)}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0055FF] transition-colors min-h-[100px]" 
            placeholder="B.S. Computer Science, University of Tech (2020-2024)" 
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/70">Experience & Achievements</label>
          <textarea 
            value={data.experience}
            onChange={(e) => handleChange('experience', e.target.value)}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0055FF] transition-colors min-h-[150px]" 
            placeholder="Software Engineer at Tech Corp..." 
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-white/70">Skills</label>
          <textarea 
            value={data.skills}
            onChange={(e) => handleChange('skills', e.target.value)}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0055FF] transition-colors min-h-[80px]" 
            placeholder="JavaScript, React, Node.js..." 
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/70">Target Job Description</label>
          <textarea 
            value={data.jobDescription}
            onChange={(e) => handleChange('jobDescription', e.target.value)}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0055FF] transition-colors min-h-[120px]" 
            placeholder="Paste the job description here to optimize your resume..." 
          />
        </div>
      </form>
      
      <div className="pt-6 shrink-0 border-t border-white/10 mt-4">
        <button 
          type="button" 
          onClick={handleOptimize}
          disabled={isOptimizing}
          className="w-full flex items-center justify-center gap-2 bg-[#0055FF] hover:bg-[#0044CC] text-white px-6 py-4 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(0,85,255,0.3)] disabled:opacity-50"
        >
          {isOptimizing ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
          {isOptimizing ? 'Optimizing...' : 'Generate Optimized Resume'}
        </button>
      </div>
    </div>
  );
}

function ResumeRenderer({ data }: { data: any }) {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handlePrint = async () => {
    if (!resumeRef.current) return;
    setIsExporting(true);
    
    try {
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2, // Higher resolution
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${data.fullName.replace(/\s+/g, '_')}_Resume.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-md flex flex-col h-[800px]">
      <div className="flex justify-between items-center mb-8 shrink-0">
        <h2 className="text-2xl font-display font-semibold flex items-center gap-3">
          <FileText className="text-[#0055FF]" />
          Live Preview
        </h2>
        <button 
          onClick={handlePrint}
          disabled={isExporting}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-white/10 disabled:opacity-50"
        >
          {isExporting ? <Loader2 className="animate-spin" size={16} /> : <Download size={16} />}
          {isExporting ? 'Exporting...' : 'Export PDF'}
        </button>
      </div>

      <div className="flex-1 bg-white rounded-xl p-8 text-black shadow-2xl overflow-y-auto relative print:shadow-none print:p-0 print:overflow-visible">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] print:hidden"></div>
        <div className="relative z-10" ref={resumeRef}>
          <header className="border-b-2 border-black/10 pb-6 mb-6 text-center">
            <h1 className="text-4xl font-serif font-bold text-black tracking-tight mb-2">{data.fullName || 'Your Name'}</h1>
            <p className="text-black/60 font-medium">{data.email || 'email@example.com'}</p>
          </header>

          <section className="mb-6">
            <h2 className="text-lg font-bold uppercase tracking-widest text-black/80 mb-3 border-b border-black/10 pb-1">Education</h2>
            <div className="whitespace-pre-wrap text-black/80 text-sm leading-relaxed">
              {data.education || 'Your education details here...'}
            </div>
          </section>

          <section className="mb-6">
            <h2 className="text-lg font-bold uppercase tracking-widest text-black/80 mb-3 border-b border-black/10 pb-1">Experience</h2>
            <div className="whitespace-pre-wrap text-black/80 text-sm leading-relaxed">
              {data.experience || 'Your experience details here...'}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold uppercase tracking-widest text-black/80 mb-3 border-b border-black/10 pb-1">Skills</h2>
            <p className="text-black/80 text-sm leading-relaxed">
              {data.skills || 'Your skills here...'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

const handleAnalyze = async () => {
  if (!resumeText.trim()) return;

  setIsAnalyzing(true);

  try {
    const jd = jobDescription || "software engineer developer programming";

    const jdKeywords = jd
      .toLowerCase()
      .split(/[\s,.\n]+/)
      .filter((word) => word.length > 3);

    const resumeLower = resumeText.toLowerCase();

    let matched = 0;
    const skillGaps: any[] = [];

    jdKeywords.forEach((word) => {
      if (resumeLower.includes(word)) {
        matched++;
      } else {
        skillGaps.push({
          name: word,
          score: Math.floor(Math.random() * 40) + 20
        });
      }
    });

    const atsScore = Math.min(
      100,
      Math.round((matched / jdKeywords.length) * 100)
    );

    const suggestions = [
      {
        title: "Add Missing Keywords",
        desc: "Your resume is missing several keywords from the job description. Include them in skills or experience sections."
      },
      {
        title: "Quantify Achievements",
        desc: "Use numbers and metrics like 'improved performance by 30%' to increase ATS ranking."
      },
      {
        title: "Improve Skill Alignment",
        desc: "Match your listed skills with those required in the job description."
      }
    ];

    setTimeout(() => {
      setAnalysisResult({
        atsScore,
        skillGaps: skillGaps.slice(0, 6),
        suggestions
      });

      setIsAnalyzing(false);
    }, 1500); // simulate AI delay

  } catch (error) {
    console.error(error);
    alert("Analysis failed.");
    setIsAnalyzing(false);
  }
};

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-md flex flex-col">
          <h3 className="text-xl font-display font-semibold mb-6">Input Data</h3>
          
          <div className="space-y-4 flex-1">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">Paste Resume Text</label>
              <textarea 
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0055FF] transition-colors min-h-[150px] text-sm" 
                placeholder="Paste your plain text resume here..." 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">Target Job Description (Optional)</label>
              <textarea 
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0055FF] transition-colors min-h-[100px] text-sm" 
                placeholder="Paste the job description..." 
              />
            </div>
          </div>

          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing || !resumeText.trim()}
            className="w-full mt-6 flex items-center justify-center gap-2 bg-[#0055FF] hover:bg-[#0044CC] text-white px-6 py-4 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(0,85,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
            {isAnalyzing ? 'Analyzing...' : 'Analyze Resume'}
          </button>
        </div>

        {analysisResult && (
          <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-xl font-display font-semibold mb-6">ATS Score</h3>
            <div className="flex items-center justify-center">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff10" strokeWidth="8" />
                  <motion.circle 
                    cx="50" cy="50" r="45" fill="none" stroke="#0055FF" strokeWidth="8"
                    strokeDasharray="283"
                    initial={{ strokeDashoffset: 283 }}
                    animate={{ strokeDashoffset: 283 - (283 * (analysisResult.atsScore / 100)) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-5xl font-display font-bold">{analysisResult.atsScore}</span>
                  <span className="text-sm text-white/50 uppercase tracking-widest mt-1">
                    {analysisResult.atsScore >= 80 ? 'Excellent' : analysisResult.atsScore >= 60 ? 'Good' : 'Needs Work'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-2 space-y-6">
        {analysisResult ? (
          <>
            <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
              <h3 className="text-2xl font-display font-semibold mb-6">Skill Gap Analysis</h3>
              <div className="space-y-6">
                {analysisResult.skillGaps.map((gap: any, i: number) => (
                  <SkillBar key={i} name={gap.name} score={gap.score} color="bg-[#0055FF]" />
                ))}
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
              <h3 className="text-2xl font-display font-semibold mb-6">Improvement Suggestions</h3>
              <div className="space-y-4">
                {analysisResult.suggestions.map((sug: any, i: number) => (
                  <SuggestionCard 
                    key={i}
                    icon={<AlertCircle className="text-yellow-400" />}
                    title={sug.title}
                    desc={sug.desc}
                  />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="h-full bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-md flex flex-col items-center justify-center text-center min-h-[400px]">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/20 mb-6">
              <FileText size={32} />
            </div>
            <h3 className="text-xl font-display font-semibold text-white/50 mb-2">No Analysis Yet</h3>
            <p className="text-white/30 max-w-md">Paste your resume text and click analyze to see your ATS score, skill gaps, and personalized improvement suggestions.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function SkillBar({ name, score, color }: any) {
  return (
    <div>
      <div className="flex justify-between text-sm font-medium mb-2">
        <span className="text-white/80">{name}</span>
        <span className="text-white/50">{score}%</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, delay: 0.2 }}
          className={`h-full ${color} rounded-full`}
        />
      </div>
    </div>
  );
}

function SuggestionCard({ icon, title, desc }: any) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
      <div className="mt-1">{icon}</div>
      <div className="flex-1">
        <h4 className="text-white font-medium mb-1">{title}</h4>
        <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
      </div>
      <ChevronRight className="text-white/20 group-hover:text-white/60 transition-colors mt-2" />
    </div>
  );
}
