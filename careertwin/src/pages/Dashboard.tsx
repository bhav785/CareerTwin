import { motion } from 'motion/react';
import { Activity, Brain, Code2, FileText, TrendingUp, Users } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDigitalTwinStore } from '../store';

const data = [
  { name: 'Mon', score: 40 },
  { name: 'Tue', score: 30 },
  { name: 'Wed', score: 55 },
  { name: 'Thu', score: 45 },
  { name: 'Fri', score: 70 },
  { name: 'Sat', score: 65 },
  { name: 'Sun', score: 85 },
];

export function Dashboard() {
  const { resumeScore, assessmentsPassed, interviewsCompleted } = useDigitalTwinStore();

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">
            Welcome back, John
          </h1>
          <p className="text-white/50 text-lg">Your digital twin is currently at <span className="text-blue-400 font-medium">Level 4: Practicing</span></p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard
            title="OA Readiness"
            value={`${Math.min(100, 40 + assessmentsPassed * 15)}%`}
            trend={`+${assessmentsPassed * 15}%`}
            icon={<Code2 className="text-blue-400" />}
            delay={0.1}
          />
          <StatCard
            title="Resume Score"
            value={`${resumeScore}/100`}
            trend="+5"
            icon={<FileText className="text-purple-400" />}
            delay={0.2}
          />
          <StatCard
            title="Interview Confidence"
            value={`${Math.min(100, 30 + interviewsCompleted * 20)}%`}
            trend={`+${interviewsCompleted * 20}%`}
            icon={<Brain className="text-green-400" />}
            delay={0.3}
          />
        </div>

        {/* Charts & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-2 p-6 rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-md"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-display font-semibold">Readiness Trajectory</h3>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <TrendingUp size={16} className="text-green-400" />
                <span>Upward trend</span>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff20', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#0055FF" strokeWidth={3} fillOpacity={0.1} fill="#0055FF" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="p-6 rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-md flex flex-col"
          >
            <h3 className="text-xl font-display font-semibold mb-6">Recent Activity</h3>
            <div className="flex-1 space-y-6">
              <ActivityItem
                icon={<Code2 size={16} />}
                title="Completed Two Sum"
                time="2 hours ago"
                color="bg-blue-500/20 text-blue-400"
              />
              <ActivityItem
                icon={<FileText size={16} />}
                title="Updated Resume"
                time="Yesterday"
                color="bg-purple-500/20 text-purple-400"
              />
              <ActivityItem
                icon={<Brain size={16} />}
                title="Mock Interview: Behavioral"
                time="3 days ago"
                color="bg-green-500/20 text-green-400"
              />
              <ActivityItem
                icon={<Users size={16} />}
                title="Joined CareerTwin"
                time="1 week ago"
                color="bg-zinc-500/20 text-zinc-400"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, icon, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="p-6 rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-md relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:scale-110 group-hover:opacity-40 transition-all duration-500">
        {icon}
      </div>
      <h4 className="text-white/50 text-sm font-medium mb-2">{title}</h4>
      <div className="flex items-end gap-3">
        <span className="text-4xl font-display font-bold">{value}</span>
        <span className="text-sm text-green-400 mb-1 font-medium">{trend}</span>
      </div>
    </motion.div>
  );
}

function ActivityItem({ icon, title, time, color }: any) {
  return (
    <div className="flex items-start gap-4">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${color}`}>
        {icon}
      </div>
      <div>
        <h5 className="text-sm font-medium text-white/90">{title}</h5>
        <p className="text-xs text-white/40 mt-1">{time}</p>
      </div>
    </div>
  );
}
