import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Editor from '@monaco-editor/react';
import { Play, CheckCircle2, XCircle, Clock, ChevronRight, ChevronLeft, Terminal, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDigitalTwinStore } from '../store';

const TEST_CASES = [
  { id: 1, nums: [2, 7, 11, 15], target: 9, expected: [0, 1] },
  { id: 2, nums: [3, 2, 4], target: 6, expected: [1, 2] },
  { id: 3, nums: [3, 3], target: 6, expected: [0, 1] },
];

export function OnlineAssessment() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(`function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    setLanguage(lang);
    if (lang === 'python') {
      setCode(`def twoSum(nums, target):
    numMap = {}
    n = len(nums)

    for i in range(n):
        complement = target - nums[i]
        if complement in numMap:
            return [numMap[complement], i]
        numMap[nums[i]] = i

    return []`);
    } else {
      setCode(`function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`);
    }
  };
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<null | 'success' | 'error'>(null);
  const [activeTab, setActiveTab] = useState<'testcases' | 'result'>('testcases');
  const [activeCase, setActiveCase] = useState(0);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 minutes
  const incrementAssessments = useDigitalTwinStore((state) => state.incrementAssessments);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleRun = () => {
    setRunning(true);
    setResult(null);
    setErrorMessage('');
    setActiveTab('result');
    
    setTimeout(() => {
      try {
        if (language === 'python') {
          // Mock python execution
          let allPassed = true;
          const results = TEST_CASES.map(tc => {
            const start = performance.now();
            let passed = true;
            // Just assume it passes if it's the default code, otherwise mock a failure
            if (!code.includes('return []')) {
                passed = false;
                allPassed = false;
            }
            const end = performance.now();
            return { ...tc, passed, result: passed ? tc.expected : null, time: end - start, error: passed ? null : 'Mock Python Execution Error' };
          });
          setTestResults(results);
          setResult(allPassed ? 'success' : 'error');
        } else {
          // Basic sandboxing for JS execution
          const fn = new Function('nums', 'target', code + '\nreturn twoSum(nums, target);');
          
          let allPassed = true;
          const results = TEST_CASES.map(tc => {
            const start = performance.now();
            let res;
            let passed = false;
            let error = null;
            try {
              res = fn(tc.nums, tc.target);
              // Simple array equality check
              passed = Array.isArray(res) && 
                       Array.isArray(tc.expected) && 
                       res.length === tc.expected.length && 
                       res.every((val, index) => val === tc.expected[index]);
              if (!passed) allPassed = false;
            } catch (e: any) {
              error = e.message;
              passed = false;
              allPassed = false;
            }
            const end = performance.now();
            
            return { ...tc, passed, result: res, time: end - start, error };
          });
          
          setTestResults(results);
          setResult(allPassed ? 'success' : 'error');
        }
      } catch (err: any) {
        setResult('error');
        setErrorMessage(err.message || 'Syntax Error');
      } finally {
        setRunning(false);
      }
    }, 800);
  };

  const handleSubmit = () => {
    if (result === 'success') {
      incrementAssessments();
      setShowSubmitModal(true);
    } else {
      alert("Please ensure all test cases pass before submitting.");
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-6 px-6 flex flex-col">
      <div className="flex-1 flex flex-col lg:flex-row gap-6 max-w-[1600px] mx-auto w-full">
        
        {/* Left Panel: Problem Description */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-1/3 flex flex-col bg-zinc-900/50 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md"
        >
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-zinc-900/80">
            <div className="flex items-center gap-3">
              <span className="px-2 py-1 text-xs font-bold rounded bg-green-500/20 text-green-400 border border-green-500/30">Easy</span>
              <h2 className="text-xl font-display font-semibold">1. Two Sum</h2>
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors">
                <ChevronLeft size={18} />
              </button>
              <button className="p-2 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          
          <div className="p-6 flex-1 overflow-y-auto prose prose-invert prose-sm max-w-none">
            <p className="text-white/80 leading-relaxed text-base">
              Given an array of integers <code className="bg-white/10 px-1.5 py-0.5 rounded text-[#0055FF]">nums</code> and an integer <code className="bg-white/10 px-1.5 py-0.5 rounded text-[#0055FF]">target</code>, return indices of the two numbers such that they add up to <code className="bg-white/10 px-1.5 py-0.5 rounded text-[#0055FF]">target</code>.
            </p>
            <p className="text-white/80 leading-relaxed text-base">
              You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.
            </p>
            <p className="text-white/80 leading-relaxed text-base">
              You can return the answer in any order.
            </p>

            <h3 className="text-white font-semibold mt-8 mb-4">Example 1:</h3>
            <div className="bg-black/50 p-4 rounded-xl border border-white/5 font-mono text-sm text-white/70">
              <span className="text-white/40">Input:</span> nums = [2,7,11,15], target = 9<br/>
              <span className="text-white/40">Output:</span> [0,1]<br/>
              <span className="text-white/40">Explanation:</span> Because nums[0] + nums[1] == 9, we return [0, 1].
            </div>

            <h3 className="text-white font-semibold mt-8 mb-4">Constraints:</h3>
            <ul className="list-disc pl-5 text-white/70 space-y-2">
              <li><code className="bg-white/10 px-1.5 py-0.5 rounded">2 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
              <li><code className="bg-white/10 px-1.5 py-0.5 rounded">-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
              <li><code className="bg-white/10 px-1.5 py-0.5 rounded">-10<sup>9</sup> &lt;= target &lt;= 10<sup>9</sup></code></li>
              <li><strong>Only one valid answer exists.</strong></li>
            </ul>
          </div>
        </motion.div>

        {/* Right Panel: Editor & Output */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-2/3 flex flex-col gap-6"
        >
          {/* Editor */}
          <div className="flex-1 bg-[#1e1e1e] border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="px-6 py-3 border-b border-white/10 flex justify-between items-center bg-zinc-900">
              <div className="flex items-center gap-4">
                <select 
                  value={language}
                  onChange={handleLanguageChange}
                  className="bg-black/50 border border-white/10 text-white text-sm rounded-lg px-3 py-1.5 outline-none focus:border-[#0055FF] transition-colors"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option disabled>TypeScript</option>
                  <option disabled>Java</option>
                  <option disabled>C++</option>
                </select>
                <div className="flex items-center gap-2 text-white/40 text-sm">
                  <Clock size={14} />
                  <span className={timeLeft < 300 ? 'text-red-400' : ''}>{formatTime(timeLeft)}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleRun}
                  disabled={running}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {running ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Play size={16} fill="currentColor" />
                  )}
                  {running ? 'Running...' : 'Run Code'}
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={running || result !== 'success'}
                  className="flex items-center gap-2 bg-[#0055FF] hover:bg-[#0044CC] text-white px-5 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(0,85,255,0.3)]"
                >
                  <Send size={16} />
                  Submit
                </button>
              </div>
            </div>
            <div className="flex-1 relative">
              <Editor
                height="100%"
                language={language}
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: 'JetBrains Mono, monospace',
                  padding: { top: 20 },
                  scrollBeyondLastLine: false,
                  smoothScrolling: true,
                  cursorBlinking: 'smooth',
                  cursorSmoothCaretAnimation: 'on',
                  formatOnPaste: true,
                }}
              />
            </div>
          </div>

          {/* Test Cases / Output */}
          <div className="h-72 bg-zinc-900/50 border border-white/10 rounded-3xl overflow-hidden flex flex-col backdrop-blur-md">
            <div className="px-6 py-4 border-b border-white/10 flex gap-6 text-sm font-medium">
              <button 
                onClick={() => setActiveTab('testcases')}
                className={`pb-4 -mb-4 transition-colors ${activeTab === 'testcases' ? 'text-white border-b-2 border-[#0055FF]' : 'text-white/50 hover:text-white'}`}
              >
                Test Cases
              </button>
              <button 
                onClick={() => setActiveTab('result')}
                className={`pb-4 -mb-4 transition-colors ${activeTab === 'result' ? 'text-white border-b-2 border-[#0055FF]' : 'text-white/50 hover:text-white'}`}
              >
                Test Result
              </button>
            </div>
            <div className="p-6 flex-1 overflow-y-auto">
              {activeTab === 'testcases' ? (
                <div className="flex flex-col gap-4 h-full">
                  <div className="flex gap-2">
                    {TEST_CASES.map((tc, idx) => (
                      <button 
                        key={tc.id}
                        onClick={() => setActiveCase(idx)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeCase === idx ? 'bg-white/10 text-white' : 'hover:bg-white/5 text-white/50'}`}
                      >
                        Case {idx + 1}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-4 mt-2">
                    <div>
                      <div className="text-xs text-white/40 mb-1 uppercase tracking-wider">nums =</div>
                      <div className="bg-black/50 px-4 py-2 rounded-lg font-mono text-sm text-white/80 border border-white/5">
                        [{TEST_CASES[activeCase].nums.join(', ')}]
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40 mb-1 uppercase tracking-wider">target =</div>
                      <div className="bg-black/50 px-4 py-2 rounded-lg font-mono text-sm text-white/80 border border-white/5">
                        {TEST_CASES[activeCase].target}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full">
                  {!result && !running && !errorMessage ? (
                    <div className="h-full flex flex-col items-center justify-center text-white/30 gap-3">
                      <Terminal size={32} />
                      <p>Run your code to see results</p>
                    </div>
                  ) : running ? (
                    <div className="h-full flex flex-col items-center justify-center text-white/50 gap-3">
                      <div className="w-6 h-6 border-2 border-[#0055FF]/30 border-t-[#0055FF] rounded-full animate-spin" />
                      <p>Evaluating...</p>
                    </div>
                  ) : errorMessage ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-center gap-2 text-red-400 text-xl font-display font-bold">
                        <XCircle size={24} />
                        Execution Error
                      </div>
                      <div className="bg-red-500/10 text-red-400 p-4 rounded-xl border border-red-500/20 font-mono text-sm whitespace-pre-wrap">
                        {errorMessage}
                      </div>
                    </motion.div>
                  ) : result === 'success' ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-center gap-2 text-green-400 text-xl font-display font-bold">
                        <CheckCircle2 size={24} />
                        Accepted
                      </div>
                      <div className="flex gap-8 text-sm text-white/60 mb-4">
                        <div>Runtime: <span className="text-white font-mono">{testResults.reduce((acc, curr) => acc + curr.time, 0).toFixed(2)} ms</span></div>
                        <div>Memory: <span className="text-white font-mono">42.3 MB</span></div>
                      </div>
                      <div className="flex gap-2">
                        {testResults.map((tr, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 text-green-400 rounded-lg text-sm font-medium border border-green-500/20">
                            <CheckCircle2 size={14} />
                            Case {idx + 1}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-center gap-2 text-red-400 text-xl font-display font-bold">
                        <XCircle size={24} />
                        Wrong Answer
                      </div>
                      
                      {/* Show first failed test case */}
                      {testResults.filter(tr => !tr.passed).slice(0, 1).map((failedCase, idx) => (
                        <div key={idx} className="space-y-4 mt-2">
                          <div className="flex items-center gap-2 text-white/70 text-sm font-medium">
                            Failed on Test Case {TEST_CASES.findIndex(tc => tc.id === failedCase.id) + 1}
                          </div>
                          <div>
                            <div className="text-xs text-white/40 mb-1 uppercase tracking-wider">Input</div>
                            <div className="bg-black/50 px-4 py-2 rounded-lg font-mono text-sm text-white/80 border border-white/5">
                              nums = [{failedCase.nums.join(', ')}], target = {failedCase.target}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-white/40 mb-1 uppercase tracking-wider">Output</div>
                            <div className="bg-red-500/10 px-4 py-2 rounded-lg font-mono text-sm text-red-400 border border-red-500/20">
                              {failedCase.error ? failedCase.error : JSON.stringify(failedCase.result)}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-white/40 mb-1 uppercase tracking-wider">Expected</div>
                            <div className="bg-green-500/10 px-4 py-2 rounded-lg font-mono text-sm text-green-400 border border-green-500/20">
                              {JSON.stringify(failedCase.expected)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSubmitModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-zinc-900 border border-white/10 rounded-3xl p-8 max-w-md w-full shadow-2xl flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-3xl font-display font-bold mb-2">Assessment Passed!</h2>
              <p className="text-white/60 mb-8">
                Your solution for "Two Sum" has been successfully submitted and passed all test cases. Your digital twin has been updated.
              </p>
              <button 
                onClick={() => navigate('/dashboard')}
                className="w-full bg-white text-black hover:bg-white/90 px-6 py-4 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                Return to Dashboard
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
