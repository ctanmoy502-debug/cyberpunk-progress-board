import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { questions, initialProgress, type UserProgress } from "./data";
import { ControlBar } from "./ControlBar";
import { QuestionRow } from "./QuestionRow";
import { GlowCheckbox } from "./GlowCheckbox";

export const DSATracker = () => {
  const [progress, setProgress] = useState<UserProgress>(initialProgress);
  const [searchQuery, setSearchQuery] = useState("");

  // Filtered questions based on search
  const filteredQuestions = useMemo(() => {
    if (!searchQuery.trim()) return questions;
    return questions.filter((q) =>
      q.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Toggle functions
  const toggleSolved = (id: number) => {
    setProgress((prev) => ({
      ...prev,
      solved: prev.solved.includes(id)
        ? prev.solved.filter((i) => i !== id)
        : [...prev.solved, id],
    }));
  };

  const toggleStar = (id: number) => {
    setProgress((prev) => ({
      ...prev,
      starred: prev.starred.includes(id)
        ? prev.starred.filter((i) => i !== id)
        : [...prev.starred, id],
    }));
  };

  const toggleBookmark = (id: number) => {
    setProgress((prev) => ({
      ...prev,
      bookmarked: prev.bookmarked.includes(id)
        ? prev.bookmarked.filter((i) => i !== id)
        : [...prev.bookmarked, id],
    }));
  };

  // Toggle all solved
  const toggleAllSolved = () => {
    const allVisible = filteredQuestions.map((q) => q.id);
    const allSolved = allVisible.every((id) => progress.solved.includes(id));
    
    setProgress((prev) => ({
      ...prev,
      solved: allSolved
        ? prev.solved.filter((id) => !allVisible.includes(id))
        : [...new Set([...prev.solved, ...allVisible])],
    }));
  };

  // Pick random unsolved question
  const pickRandom = () => {
    const unsolved = questions.filter((q) => !progress.solved.includes(q.id));
    if (unsolved.length === 0) return;
    
    const random = unsolved[Math.floor(Math.random() * unsolved.length)];
    const element = document.getElementById(`question-${random.id}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      element.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-background");
      setTimeout(() => {
        element.classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-background");
      }, 2000);
    }
  };

  const allVisibleSolved = filteredQuestions.every((q) =>
    progress.solved.includes(q.id)
  );

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header / Breadcrumb */}
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-6"
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            <span className="text-primary">Topics</span>
            <span className="text-muted-foreground/40">/</span>
            <span className="text-foreground">Array</span>
          </h1>
        </motion.header>

        {/* Control Bar */}
        <ControlBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          solvedCount={progress.solved.length}
          totalCount={questions.length}
          onPickRandom={pickRandom}
        />

        {/* Questions Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card overflow-hidden"
        >
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="py-4 px-4 text-left w-12">
                    <GlowCheckbox
                      checked={allVisibleSolved && filteredQuestions.length > 0}
                      onChange={toggleAllSolved}
                    />
                  </th>
                  <th className="py-4 px-3 text-left font-mono text-muted-foreground text-sm">
                    id
                  </th>
                  <th className="py-4 px-4 text-center text-muted-foreground font-medium">
                    Questions
                  </th>
                  <th className="py-4 px-4 text-center text-muted-foreground font-medium">
                    Links
                  </th>
                  <th className="py-4 px-4 text-center text-muted-foreground font-medium">
                    Star
                  </th>
                  <th className="py-4 px-4 text-center text-muted-foreground font-medium w-12">
                    {/* Bookmark header */}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredQuestions.map((question, index) => (
                  <QuestionRow
                    key={question.id}
                    question={question}
                    isSolved={progress.solved.includes(question.id)}
                    isStarred={progress.starred.includes(question.id)}
                    isBookmarked={progress.bookmarked.includes(question.id)}
                    onToggleSolved={() => toggleSolved(question.id)}
                    onToggleStar={() => toggleStar(question.id)}
                    onToggleBookmark={() => toggleBookmark(question.id)}
                    index={index}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {filteredQuestions.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">
              No questions found matching "{searchQuery}"
            </div>
          )}
        </motion.div>

        {/* Footer Stats */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-muted-foreground text-sm py-4"
        >
          <p>
            Progress:{" "}
            <span className="text-primary font-mono">
              {Math.round((progress.solved.length / questions.length) * 100)}%
            </span>{" "}
            • Starred:{" "}
            <span className="text-yellow-400 font-mono">
              {progress.starred.length}
            </span>{" "}
            • Bookmarked:{" "}
            <span className="text-teal-400 font-mono">
              {progress.bookmarked.length}
            </span>
          </p>
        </motion.footer>
      </div>
    </div>
  );
};
