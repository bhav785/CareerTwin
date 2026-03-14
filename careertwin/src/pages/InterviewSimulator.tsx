import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  OrbitControls,
  Float,
  MeshDistortMaterial,
} from "@react-three/drei";
import {
  Mic,
  Video,
  VideoOff,
  MicOff,
  PhoneOff,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import * as THREE from "three";

import { useNavigate } from "react-router-dom";
import { useDigitalTwinStore } from "../store";

export function InterviewSimulator() {
  const navigate = useNavigate();
  const incrementInterviews = useDigitalTwinStore(
    (state) => state.incrementInterviews,
  );
  const [sessionActive, setSessionActive] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [messages, setMessages] = useState<
    { role: "user" | "ai"; text: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const questions = [
    "Tell me about yourself.",
    "What is one project you are proud of?",
    "What programming languages are you comfortable with?",
    "Describe a challenge you faced while coding.",
    "Why do you want this role?",
  ];
  const [questionIndex, setQuestionIndex] = useState(0);
  const chatRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleStart = () => {
    setSessionActive(true);
    setMessages([]);
    setQuestionIndex(0);
    setIsTyping(true);

    setTimeout(() => {
      setMessages([
        {
          role: "ai",
          text: "Welcome! Let's start the interview. " + questions[0],
        },
      ]);

      setIsTyping(false);
    }, 800);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();

    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let feedback = "";

      // VERY simple logic
      if (userText.length < 30) {
        feedback = "Try to give a bit more detail. ";
      } else if (userText.length > 120) {
        feedback = "Good detailed answer. ";
      } else {
        feedback = "Nice answer. ";
      }

      const nextIndex = questionIndex + 1;

      if (nextIndex < questions.length) {
        setMessages((prev) => [
          ...prev,
          {
            role: "ai",
            text: feedback + questions[nextIndex],
          },
        ]);

        setQuestionIndex(nextIndex);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "ai",
            text: "Thanks for completing the interview! We will review your responses.",
          },
        ]);
      }

      setIsTyping(false);
    }, 900);
  };
  const handleEnd = () => {
    setSessionActive(false);
    incrementInterviews();
    setShowFeedbackModal(true);
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-6 px-6 flex flex-col">
      <div className="flex-1 max-w-[1600px] mx-auto w-full flex flex-col lg:flex-row gap-6">
        {/* Left Panel: 3D Interviewer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full lg:w-2/3 bg-zinc-900/50 border border-white/10 rounded-3xl overflow-hidden relative backdrop-blur-md flex flex-col"
        >
          {!sessionActive ? (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md p-6 overflow-y-auto">
              <div className="w-16 h-16 shrink-0 rounded-full bg-[#0055FF]/20 flex items-center justify-center text-[#0055FF] mb-4 mt-8">
                <Video size={32} />
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-6 text-center">
                AI Interview Simulator
              </h2>

              <div className="w-full max-w-md flex flex-col gap-4 mb-6 text-left bg-zinc-900/80 p-6 rounded-2xl border border-white/10">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Upload Resume</label>
                  <input type="file" accept=".pdf,.doc,.docx" className="w-full text-sm text-white/70 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-white/10 file:text-white hover:file:bg-white/20 transition-colors cursor-pointer" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Target Job Description</label>
                  <textarea
                    rows={3}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0055FF] transition-colors resize-none"
                    placeholder="Paste job description to tailor the interview..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Interview Type</label>
                  <select className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0055FF] transition-colors appearance-none">
                    <option value="hr">HR / Behavioral</option>
                    <option value="technical">Technical</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleStart}
                className="px-8 py-4 rounded-full bg-[#0055FF] hover:bg-[#0044CC] text-white font-medium hover:scale-105 transition-transform shadow-[0_0_20px_rgba(0,85,255,0.3)] w-full max-w-md mb-8 shrink-0"
              >
                Start Session
              </button>
            </div>
          ) : null}

          <div className="flex-1 relative bg-[#050505]">
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <pointLight position={[-10, -10, -10]} />
              <InterviewerAvatar active={sessionActive} isSpeaking={isTyping} />
              <Environment preset="studio" />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                maxPolarAngle={Math.PI / 2 + 0.1}
                minPolarAngle={Math.PI / 2 - 0.1}
              />
            </Canvas>

            {/* User Camera Preview (Mock) */}
            <div className="absolute bottom-6 right-6 w-48 h-32 bg-zinc-800 rounded-xl border border-white/20 overflow-hidden shadow-2xl">
              {videoOn ? (
                <div className="w-full h-full bg-zinc-700 flex items-center justify-center relative">
                  <span className="text-white/30 font-medium">
                    Camera Active
                  </span>
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="absolute bottom-2 left-2 text-xs font-medium text-white/80 bg-black/50 px-2 py-1 rounded">
                    You
                  </div>
                </div>
              ) : (
                <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                  <VideoOff className="text-white/20" size={24} />
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="h-20 bg-zinc-950 border-t border-white/10 flex items-center justify-center gap-4 px-6">
            <button
              onClick={() => setMicOn(!micOn)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${micOn ? "bg-zinc-800 hover:bg-zinc-700 text-white" : "bg-red-500/20 text-red-500 hover:bg-red-500/30"}`}
            >
              {micOn ? <Mic size={20} /> : <MicOff size={20} />}
            </button>
            <button
              onClick={() => setVideoOn(!videoOn)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${videoOn ? "bg-zinc-800 hover:bg-zinc-700 text-white" : "bg-red-500/20 text-red-500 hover:bg-red-500/30"}`}
            >
              {videoOn ? <Video size={20} /> : <VideoOff size={20} />}
            </button>
            <button
              onClick={handleEnd}
              className="w-16 h-12 rounded-full flex items-center justify-center bg-red-600 hover:bg-red-500 text-white transition-colors"
            >
              <PhoneOff size={20} />
            </button>
          </div>
        </motion.div>

        {/* Right Panel: Chat & Feedback */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-1/3 bg-zinc-900/50 border border-white/10 rounded-3xl overflow-hidden flex flex-col backdrop-blur-md"
        >
          <div className="p-6 border-b border-white/10 flex items-center gap-3 bg-zinc-900/80">
            <MessageSquare className="text-[#0055FF]" />
            <h3 className="text-xl font-display font-semibold">
              Live Transcript
            </h3>
          </div>

          <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`text-xs font-medium mb-1 ${msg.role === "user" ? "text-white/40" : "text-[#0055FF]"}`}
                >
                  {msg.role === "user" ? "You" : "AI Interviewer"}
                </div>
                <div
                  className={`px-4 py-3 rounded-2xl max-w-[85%] text-sm leading-relaxed ${msg.role === "user"
                      ? "bg-[#0055FF] text-white rounded-tr-sm"
                      : "bg-zinc-800 text-white/90 border border-white/5 rounded-tl-sm"
                    }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex flex-col items-start">
                <div className="text-xs font-medium mb-1 text-[#0055FF]">
                  AI Interviewer
                </div>
                <div className="px-4 py-3 rounded-2xl bg-zinc-800 text-white/90 border border-white/5 rounded-tl-sm flex items-center gap-2">
                  <div
                    className="w-2 h-2 bg-white/50 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <div
                    className="w-2 h-2 bg-white/50 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <div
                    className="w-2 h-2 bg-white/50 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-white/10 bg-zinc-950">
            <form onSubmit={handleSend} className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your response..."
                disabled={!sessionActive || isTyping}
                className="w-full bg-zinc-900 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:border-[#0055FF] transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!sessionActive || !input.trim() || isTyping}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#0055FF] hover:bg-[#0044CC] flex items-center justify-center text-white disabled:opacity-50 transition-colors"
              >
                {isTyping ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Send size={14} />
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Feedback Modal */}
      <AnimatePresence>
        {showFeedbackModal && (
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
              <h2 className="text-3xl font-display font-bold mb-2">
                Interview Completed!
              </h2>
              <p className="text-white/60 mb-8">
                Great job! Your mock interview has been recorded and analyzed.
                Your digital twin's interview confidence has increased.
              </p>
              <button
                onClick={() => {
                  setShowFeedbackModal(false);
                  navigate("/dashboard");
                }}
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

function InterviewerAvatar({
  active,
  isSpeaking,
}: {
  active: boolean;
  isSpeaking: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Idle breathing animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05;

      // Look around slightly
      meshRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.rotation.x =
        Math.cos(state.clock.elapsedTime * 0.3) * 0.05;
    }

    if (ring1Ref.current && ring2Ref.current && ring3Ref.current) {
      ring1Ref.current.rotation.x = state.clock.elapsedTime * 0.5;
      ring1Ref.current.rotation.y = state.clock.elapsedTime * 0.2;

      ring2Ref.current.rotation.y = state.clock.elapsedTime * 0.3;
      ring2Ref.current.rotation.z = state.clock.elapsedTime * 0.4;

      ring3Ref.current.rotation.x = state.clock.elapsedTime * -0.2;
      ring3Ref.current.rotation.z = state.clock.elapsedTime * -0.5;

      if (isSpeaking) {
        const scale = 1 + Math.sin(state.clock.elapsedTime * 10) * 0.05;
        ring1Ref.current.scale.set(scale, scale, scale);
        ring2Ref.current.scale.set(scale, scale, scale);
        ring3Ref.current.scale.set(scale, scale, scale);
      } else {
        ring1Ref.current.scale.set(1, 1, 1);
        ring2Ref.current.scale.set(1, 1, 1);
        ring3Ref.current.scale.set(1, 1, 1);
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      {/* Core */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <MeshDistortMaterial
          color={active ? "#0055FF" : "#4b5563"}
          emissive={active ? "#002288" : "#1f2937"}
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.9}
          distort={isSpeaking ? 0.5 : active ? 0.2 : 0.1}
          speed={isSpeaking ? 6 : active ? 2 : 1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Energy Rings */}
      {active && (
        <>
          <mesh ref={ring1Ref}>
            <torusGeometry args={[1.6, 0.02, 16, 100]} />
            <meshStandardMaterial
              color="#0055FF"
              emissive="#0055FF"
              emissiveIntensity={2}
            />
          </mesh>
          <mesh ref={ring2Ref}>
            <torusGeometry args={[1.8, 0.01, 16, 100]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={1}
            />
          </mesh>
          <mesh ref={ring3Ref}>
            <torusGeometry args={[2.0, 0.03, 16, 100]} />
            <meshStandardMaterial
              color="#002288"
              emissive="#002288"
              emissiveIntensity={2}
            />
          </mesh>
        </>
      )}

      {/* "Eyes" or focal points */}
      <mesh position={[-0.4, 0.2, 1.1]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color={active ? "#ffffff" : "#9ca3af"} />
      </mesh>
      <mesh position={[0.4, 0.2, 1.1]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color={active ? "#ffffff" : "#9ca3af"} />
      </mesh>

      {/* "Mouth" or voice indicator */}
      {active && (
        <mesh position={[0, -0.4, 1.15]} scale={[1, 0.2, 1]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <MeshDistortMaterial
            color="#ffffff"
            emissive="#ffffff"
            distort={isSpeaking ? 0.8 : 0.2}
            speed={isSpeaking ? 10 : 2}
          />
        </mesh>
      )}
    </Float>
  );
}
