"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const QUESTIONS = [
  "What does this agent do day-to-day? Walk me through a typical task.",
  "What tools or integrations will it need? (e.g., Slack, CRM, web search)",
  "How should it communicate? Describe its tone and style.",
  "Who does it work with or report to? What is its team context?",
];

export default function ForgePage() {
  const router = useRouter();
  const [step, setStep] = useState<"intent" | "interview">("intent");
  const [intent, setIntent] = useState("");
  const [answers, setAnswers] = useState<string[]>(["", "", "", ""]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  function handleContinueToInterview() {
    if (!intent.trim()) return;
    setStep("interview");
  }

  function handleSetAnswer(value: string) {
    setAnswers((prev) => {
      const next = [...prev];
      next[questionIndex] = value;
      return next;
    });
  }

  function handleNext() {
    if (!answers[questionIndex].trim()) return;
    if (questionIndex < QUESTIONS.length - 1) {
      setDirection(1);
      setQuestionIndex((i) => i + 1);
    } else {
      localStorage.setItem(
        "forge_answers",
        JSON.stringify({ intent, answers })
      );
      router.push("/forge/skills");
    }
  }

  function handleBack() {
    if (questionIndex > 0) {
      setDirection(-1);
      setQuestionIndex((i) => i - 1);
    } else {
      setStep("intent");
    }
  }

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  if (step === "intent") {
    return (
      <main className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-2xl space-y-6"
        >
          <label className="block text-2xl font-semibold text-white text-center">
            What kind of agent do you need?
          </label>
          <Textarea
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            placeholder="Describe your agent... e.g. A sales researcher that finds leads on LinkedIn and drafts personalized outreach emails."
            rows={5}
            className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 text-lg resize-none"
          />
          <div className="flex justify-center">
            <Button
              onClick={handleContinueToInterview}
              disabled={!intent.trim()}
              className="bg-violet-600 hover:bg-violet-700 text-white gap-2 px-8 py-3 text-base"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl space-y-8">
        {/* Progress bar */}
        <div className="space-y-2">
          <p className="text-sm text-zinc-400 text-center">
            Question {questionIndex + 1} of {QUESTIONS.length}
          </p>
          <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-violet-600 rounded-full"
              animate={{ width: `${((questionIndex + 1) / QUESTIONS.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question with slide transition */}
        <div className="relative min-h-[260px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={questionIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-semibold text-white">
                {QUESTIONS[questionIndex]}
              </h2>
              <Textarea
                value={answers[questionIndex]}
                onChange={(e) => handleSetAnswer(e.target.value)}
                placeholder="Type your answer..."
                rows={5}
                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 text-lg resize-none"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="text-zinc-400 hover:text-white gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!answers[questionIndex]?.trim()}
            className="bg-violet-600 hover:bg-violet-700 text-white gap-2 px-8"
          >
            {questionIndex < QUESTIONS.length - 1 ? "Next" : "Finish"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </main>
  );
}
