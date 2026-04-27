import React, { useState } from "react";
import { motion } from "framer-motion";
// Simple inline card wrapper (replaces shadcn Card)
const Card = ({ children, className = "" }) => (
  <div className={`bg-white ${className}`}>{children}</div>
);

const CardContent = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);
const Button = ({ children, className = "", ...props }) => (
  <button className={className} {...props}>{children}</button>
);
const Input = ({ className = "", ...props }) => (
  <input className={className} {...props} />
);
import { Brain, Search, BookOpen, Calendar, FileText, Sparkles } from "lucide-react";

export default function AIStudyAssistantDashboard() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");

  const generateAIResponse = () => {
    if (!topic.trim()) {
      setResult("Please enter a topic first.");
      return;
    }

    const demoResponse = `AI Summary for \"${topic}\":\n\n• Key concepts explained clearly\n• Important exam questions generated\n• Smart revision notes prepared\n• Suggested practice tasks included\n\nThis is a demo AI output. In final year project level, this can be connected with OpenAI API, Gemini API, or a custom ML model.`;

    setResult(demoResponse);
  };

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI Topic Explainer",
      desc: "Explain any subject instantly using AI-generated smart summaries."
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Question Generator",
      desc: "Automatically generate viva, assignment, and exam questions."
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Smart Notes",
      desc: "Convert large chapters into short revision-friendly notes."
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Study Planner",
      desc: "Create personalized study plans based on exam schedules."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="flex justify-center">
            <div className="p-4 rounded-2xl shadow-lg bg-white">
              <Sparkles className="w-10 h-10" />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            AI Study Assistant
          </h1>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Final Year Project Level AI Platform for students to generate notes,
            explanations, questions, and smart study plans.
          </p>
        </motion.div>

        <Card className="rounded-3xl shadow-xl border-0">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold">Try AI Assistant</h2>

            <div className="flex flex-col md:flex-row gap-4">
              <Input
                placeholder="Enter any topic (Example: Computer Networks, DBMS, AI, DAA)"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="h-12 rounded-xl"
              />

              <Button
                onClick={generateAIResponse}
                className="h-12 px-8 rounded-xl"
              >
                <Search className="w-4 h-4 mr-2" />
                Generate
              </Button>
            </div>

            {result && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gray-50 rounded-2xl p-6 whitespace-pre-line text-sm leading-7"
              >
                {result}
              </motion.div>
            )}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="rounded-3xl shadow-lg border-0 h-full">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card className="rounded-3xl shadow-xl border-0">
          <CardContent className="p-8 space-y-4">
            <h2 className="text-2xl font-semibold">Project Scope</h2>
            <p className="text-gray-700 leading-7">
              This project can be upgraded into a complete industry-level system by
              connecting backend APIs, database storage, authentication, PDF export,
              teacher dashboard, analytics, and real AI integrations like OpenAI,
              Gemini, or custom NLP models.
            </p>

            <p className="text-gray-700 leading-7">
              Technologies: React.js, Tailwind CSS, Node.js, Express.js, MongoDB,
              OpenAI API / Gemini API, JWT Authentication, Cloud Deployment.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
