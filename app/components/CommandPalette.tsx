'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Radio,
  Calendar,
  RotateCcw,
  CheckCircle,
  Zap,
  LayoutGrid,
  Download,
  Search,
  Target,
  Clock,
  BookOpen,
  Sparkles,
  TrendingUp,
  Brain,
  AlertTriangle,
  Settings,
  Rocket,
  Activity,
} from 'lucide-react';

interface Command {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  action: () => void;
  shortcut?: string;
  category: 'navigation' | 'actions' | 'schedule' | 'data';
}

interface CommandPaletteProps {
  onAddAssignment?: () => void;
  onShowRadar?: () => void;
  onShowTodaysPlan?: () => void;
  onReschedule?: () => void;
  onMarkComplete?: () => void;
  onEmergencyMode?: () => void;
  onWeekView?: () => void;
  onImportCanvas?: () => void;
}

export default function CommandPalette({
  onAddAssignment,
  onShowRadar,
  onShowTodaysPlan,
  onReschedule,
  onMarkComplete,
  onEmergencyMode,
  onWeekView,
  onImportCanvas,
}: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentCommands, setRecentCommands] = useState<string[]>([]);

  // Define all commands
  const commands: Command[] = [
    {
      id: 'add-mission',
      name: 'Launch New Mission',
      description: 'Add a new assignment to mission queue',
      icon: <Plus className="w-5 h-5" />,
      action: () => {
        onAddAssignment?.();
        closeAndExecute('add-mission');
      },
      shortcut: 'N',
      category: 'actions',
    },
    {
      id: 'show-radar',
      name: 'Deadline Radar',
      description: 'View incoming assignments on radar',
      icon: <Radio className="w-5 h-5" />,
      action: () => {
        onShowRadar?.();
        closeAndExecute('show-radar');
      },
      shortcut: 'R',
      category: 'navigation',
    },
    {
      id: 'todays-plan',
      name: "Today's Flight Plan",
      description: 'View today\'s mission schedule',
      icon: <Calendar className="w-5 h-5" />,
      action: () => {
        onShowTodaysPlan?.();
        closeAndExecute('todays-plan');
      },
      shortcut: 'T',
      category: 'navigation',
    },
    {
      id: 'reschedule',
      name: 'Recalculate Trajectory',
      description: 'Trigger AI rescheduling for remaining tasks',
      icon: <RotateCcw className="w-5 h-5" />,
      action: () => {
        onReschedule?.();
        closeAndExecute('reschedule');
      },
      shortcut: 'S',
      category: 'schedule',
    },
    {
      id: 'mark-complete',
      name: 'Mission Complete',
      description: 'Mark current session as completed',
      icon: <CheckCircle className="w-5 h-5" />,
      action: () => {
        onMarkComplete?.();
        closeAndExecute('mark-complete');
      },
      shortcut: 'C',
      category: 'actions',
    },
    {
      id: 'emergency-mode',
      name: 'Emergency Protocol',
      description: 'Compress schedule for urgent deadline',
      icon: <Zap className="w-5 h-5" />,
      action: () => {
        onEmergencyMode?.();
        closeAndExecute('emergency-mode');
      },
      shortcut: 'E',
      category: 'schedule',
    },
    {
      id: 'week-view',
      name: 'Weekly Command Center',
      description: 'See entire week\'s mission plan',
      icon: <LayoutGrid className="w-5 h-5" />,
      action: () => {
        onWeekView?.();
        closeAndExecute('week-view');
      },
      shortcut: 'W',
      category: 'navigation',
    },
    {
      id: 'import-canvas',
      name: 'Import from LMS',
      description: 'Sync assignments from Canvas/Blackboard',
      icon: <Download className="w-5 h-5" />,
      action: () => {
        onImportCanvas?.();
        closeAndExecute('import-canvas');
      },
      shortcut: 'I',
      category: 'data',
    },
    {
      id: 'intelligence-reports',
      name: 'Intelligence Reports',
      description: 'View AI learning analytics',
      icon: <Brain className="w-5 h-5" />,
      action: () => {
        window.location.href = '/analytics';
        closeAndExecute('intelligence-reports');
      },
      category: 'navigation',
    },
    {
      id: 'course-commander',
      name: 'Course Commander',
      description: 'Manage courses and parse syllabi',
      icon: <BookOpen className="w-5 h-5" />,
      action: () => {
        window.location.href = '/courses';
        closeAndExecute('course-commander');
      },
      category: 'navigation',
    },
    {
      id: 'adaptive-schedule',
      name: 'Adaptive Mission Control',
      description: 'Handle schedule changes in real-time',
      icon: <Activity className="w-5 h-5" />,
      action: () => {
        window.location.href = '/adaptive';
        closeAndExecute('adaptive-schedule');
      },
      category: 'navigation',
    },
    {
      id: 'ai-scheduler',
      name: 'AI Flight Planner',
      description: 'Generate intelligent daily schedule',
      icon: <Sparkles className="w-5 h-5" />,
      action: () => {
        window.location.href = '/scheduler';
        closeAndExecute('ai-scheduler');
      },
      category: 'schedule',
    },
    {
      id: 'focus-mode',
      name: 'Enter Gravity Well',
      description: 'Start deep focus timer session',
      icon: <Target className="w-5 h-5" />,
      action: () => {
        window.location.href = '/focus';
        closeAndExecute('focus-mode');
      },
      category: 'actions',
    },
    {
      id: 'mission-stats',
      name: 'Mission Statistics',
      description: 'View completion rates and streaks',
      icon: <TrendingUp className="w-5 h-5" />,
      action: () => {
        window.location.href = '/stats';
        closeAndExecute('mission-stats');
      },
      category: 'navigation',
    },
    {
      id: 'settings',
      name: 'System Configuration',
      description: 'Adjust preferences and settings',
      icon: <Settings className="w-5 h-5" />,
      action: () => {
        window.location.href = '/settings';
        closeAndExecute('settings');
      },
      category: 'navigation',
    },
  ];

  // Fuzzy search implementation
  const fuzzyMatch = (str: string, pattern: string): boolean => {
    const lowerStr = str.toLowerCase();
    const lowerPattern = pattern.toLowerCase();
    let patternIdx = 0;
    
    for (let i = 0; i < lowerStr.length; i++) {
      if (lowerStr[i] === lowerPattern[patternIdx]) {
        patternIdx++;
      }
      if (patternIdx === lowerPattern.length) {
        return true;
      }
    }
    
    return patternIdx === lowerPattern.length;
  };

  // Filter commands based on search
  const filteredCommands = commands.filter((command) => {
    if (!searchQuery) return true;
    return (
      fuzzyMatch(command.name, searchQuery) ||
      fuzzyMatch(command.description, searchQuery) ||
      fuzzyMatch(command.category, searchQuery)
    );
  });

  // Sort by recent commands
  const sortedCommands = [...filteredCommands].sort((a, b) => {
    const aRecent = recentCommands.indexOf(a.id);
    const bRecent = recentCommands.indexOf(b.id);
    
    if (aRecent !== -1 && bRecent !== -1) {
      return aRecent - bRecent;
    }
    if (aRecent !== -1) return -1;
    if (bRecent !== -1) return 1;
    return 0;
  });

  // Group by category
  const groupedCommands = sortedCommands.reduce((acc, command) => {
    const category = command.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(command);
    return acc;
  }, {} as Record<string, Command[]>);

  const closeAndExecute = (commandId: string) => {
    // Add to recent commands
    setRecentCommands((prev) => {
      const filtered = prev.filter((id) => id !== commandId);
      return [commandId, ...filtered].slice(0, 5);
    });
    
    setIsOpen(false);
    setSearchQuery('');
    setSelectedIndex(0);
  };

  const executeCommand = (command: Command) => {
    command.action();
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Open palette with Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
        return;
      }

      // Close with Escape
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        setSearchQuery('');
        setSelectedIndex(0);
        return;
      }

      if (!isOpen) return;

      // Navigate with arrow keys
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => 
          prev < sortedCommands.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      }

      // Execute with Enter
      if (e.key === 'Enter' && sortedCommands[selectedIndex]) {
        e.preventDefault();
        executeCommand(sortedCommands[selectedIndex]);
      }

      // Quick shortcuts (single keys when palette is open)
      if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const matchedCommand = commands.find(
          (cmd) => cmd.shortcut?.toLowerCase() === e.key.toLowerCase()
        );
        if (matchedCommand && searchQuery === '') {
          e.preventDefault();
          executeCommand(matchedCommand);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, sortedCommands, searchQuery]);

  // Reset selected index when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  const getCategoryLabel = (category: string): string => {
    const labels: Record<string, string> = {
      navigation: '🧭 Navigation',
      actions: '⚡ Actions',
      schedule: '📅 Schedule',
      data: '📊 Data',
    };
    return labels[category] || category;
  };

  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      navigation: '#06B6D4',
      actions: '#10B981',
      schedule: '#6B46C1',
      data: '#F59E0B',
    };
    return colors[category] || '#06B6D4';
  };

  return (
    <>
      {/* Trigger Button (Optional - can also be hidden) */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 left-8 z-40 glass-panel px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/10 transition-all"
      >
        <Search className="w-4 h-4 text-[#06B6D4]" />
        <span className="text-white/80 text-sm">Quick Actions</span>
        <kbd className="px-2 py-1 text-xs bg-white/10 rounded text-white/60">
          ⌘K
        </kbd>
      </motion.button>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Palette */}
            <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: -20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: -20 }}
                transition={{ type: 'spring', duration: 0.3 }}
                className="command-palette-glass rounded-2xl max-w-2xl w-full max-h-[70vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Search Input */}
                <div className="p-4 border-b border-white/10">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search commands or type a shortcut..."
                      autoFocus
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Commands List */}
                <div className="overflow-y-auto max-h-[50vh] p-2">
                  {Object.entries(groupedCommands).map(([category, cmds]) => (
                    <div key={category} className="mb-4">
                      <div className="px-3 py-2 text-xs font-semibold text-white/40 uppercase tracking-wider">
                        {getCategoryLabel(category)}
                      </div>
                      <div className="space-y-1">
                        {cmds.map((command) => {
                          const globalIndex = sortedCommands.indexOf(command);
                          const isSelected = globalIndex === selectedIndex;

                          return (
                            <motion.button
                              key={command.id}
                              onClick={() => executeCommand(command)}
                              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                                isSelected
                                  ? 'bg-white/10 border-2 border-[#06B6D4]'
                                  : 'hover:bg-white/5 border-2 border-transparent'
                              }`}
                              whileHover={{ x: 4 }}
                            >
                              <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{
                                  backgroundColor: `${getCategoryColor(command.category)}20`,
                                  color: getCategoryColor(command.category),
                                }}
                              >
                                {command.icon}
                              </div>

                              <div className="flex-1 text-left">
                                <div className="flex items-center gap-2">
                                  <p className="text-white font-semibold text-sm">
                                    {command.name}
                                  </p>
                                  {recentCommands.includes(command.id) && (
                                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#06B6D4]/20 text-[#06B6D4]">
                                      Recent
                                    </span>
                                  )}
                                </div>
                                <p className="text-white/60 text-xs">
                                  {command.description}
                                </p>
                              </div>

                              {command.shortcut && (
                                <kbd className="px-2 py-1 text-xs bg-white/10 rounded text-white/60 font-mono">
                                  {command.shortcut}
                                </kbd>
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {sortedCommands.length === 0 && (
                    <div className="text-center py-12">
                      <AlertTriangle className="w-12 h-12 mx-auto mb-3 text-white/20" />
                      <p className="text-white/60">No commands found</p>
                      <p className="text-white/40 text-sm mt-1">
                        Try a different search term
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/10 bg-[#0A0E1A]/50">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <kbd className="px-1.5 py-0.5 bg-white/10 rounded">↑</kbd>
                        <kbd className="px-1.5 py-0.5 bg-white/10 rounded">↓</kbd>
                        <span>Navigate</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <kbd className="px-1.5 py-0.5 bg-white/10 rounded">↵</kbd>
                        <span>Execute</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <kbd className="px-1.5 py-0.5 bg-white/10 rounded">Esc</kbd>
                        <span>Close</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Rocket className="w-3 h-3 text-[#06B6D4]" />
                      <span className="text-[#06B6D4]">Power User Mode</span>
                    </div>
                  </div>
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

        .command-palette-glass {
          background: rgba(10, 14, 26, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 
            0 20px 60px rgba(0, 0, 0, 0.5),
            0 0 0 1px rgba(6, 182, 212, 0.1),
            inset 0 0 80px rgba(6, 182, 212, 0.05);
        }
      `}</style>
    </>
  );
}

