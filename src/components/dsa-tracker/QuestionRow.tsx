import { motion } from "framer-motion";
import { Star, Bookmark } from "lucide-react";
import { GlowCheckbox } from "./GlowCheckbox";
import { LinkButton } from "./LinkIcons";
import type { Question } from "./data";
import confetti from "canvas-confetti";

interface QuestionRowProps {
  question: Question;
  isSolved: boolean;
  isStarred: boolean;
  isBookmarked: boolean;
  onToggleSolved: () => void;
  onToggleStar: () => void;
  onToggleBookmark: () => void;
  index: number;
}

export const QuestionRow = ({
  question,
  isSolved,
  isStarred,
  isBookmarked,
  onToggleSolved,
  onToggleStar,
  onToggleBookmark,
  index,
}: QuestionRowProps) => {
  const rowId = `question-${question.id}`;
  const handleSolvedToggle = () => {
    if (!isSolved) {
      // Trigger confetti only when checking
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#3b82f6', '#22c55e', '#f97316', '#eab308'],
        scalar: 0.8,
      });
    }
    onToggleSolved();
  };

  return (
    <motion.tr
      id={rowId}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      className="table-row-hover border-b border-border/30 group transition-all duration-300"
    >
      {/* Checkbox */}
      <td className="py-4 px-4">
        <GlowCheckbox checked={isSolved} onChange={handleSolvedToggle} />
      </td>

      {/* ID */}
      <td className="py-4 px-3 font-mono text-muted-foreground text-sm">
        {question.id}
      </td>

      {/* Question Title */}
      <td className="py-4 px-4">
        <span
          className={`text-foreground transition-all duration-300 ${
            isSolved ? 'line-through-animated text-muted-foreground' : ''
          }`}
        >
          {question.title}
        </span>
      </td>

      {/* Links */}
      <td className="py-4 px-4">
        <div className="flex items-center gap-2">
          {question.links.leetcode && (
            <LinkButton href={question.links.leetcode} type="leetcode" />
          )}
          {question.links.codingninjas && (
            <LinkButton href={question.links.codingninjas} type="codingninjas" />
          )}
          {question.links.gfg && (
            <LinkButton href={question.links.gfg} type="gfg" />
          )}
        </div>
      </td>

      {/* Star */}
      <td className="py-4 px-4">
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={onToggleStar}
          className="p-1"
        >
          <Star
            className={`w-5 h-5 transition-all duration-300 ${
              isStarred 
                ? 'fill-yellow-400 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' 
                : 'text-muted-foreground hover:text-yellow-400/70'
            }`}
          />
        </motion.button>
      </td>

      {/* Bookmark */}
      <td className="py-4 px-4">
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={onToggleBookmark}
          className="p-1"
        >
          <Bookmark
            className={`w-5 h-5 transition-all duration-300 ${
              isBookmarked 
                ? 'fill-teal-400 text-teal-400 drop-shadow-[0_0_8px_rgba(45,212,191,0.5)]' 
                : 'text-muted-foreground hover:text-teal-400/70'
            }`}
          />
        </motion.button>
      </td>
    </motion.tr>
  );
};
