import { motion } from "framer-motion";
import { Search, Tag, Check, Dices } from "lucide-react";

interface ControlBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  solvedCount: number;
  totalCount: number;
  onPickRandom: () => void;
}

export const ControlBar = ({
  searchQuery,
  onSearchChange,
  solvedCount,
  totalCount,
  onPickRandom,
}: ControlBarProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-card p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
    >
      {/* Pick Random Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onPickRandom}
        className="btn-glow-blue flex items-center justify-center gap-2 font-medium whitespace-nowrap"
      >
        <span>Pick Random</span>
        <Dices className="w-4 h-4" />
      </motion.button>

      {/* Search Input */}
      <div className="relative flex-1 min-w-0">
        <input
          type="text"
          placeholder="Search Question.."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input pl-10 w-full"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      </div>

      {/* Progress Badge & Filter */}
      <div className="flex items-center gap-3 justify-end">
        <motion.div
          className="badge-progress"
          whileHover={{ scale: 1.02 }}
        >
          <span className="font-mono text-sm whitespace-nowrap">
            {solvedCount}/{totalCount} Done
          </span>
          <Check className="w-4 h-4 text-green-400" />
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="btn-glow-orange"
        >
          <Tag className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
};
