import { Copy, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface CategoryCardProps {
  category: string;
  prompts: string[];
  color: string;
  onClick: () => void;
  description?: { en: string; ar: string };
}

const jokerColors = [
  { bg: 'from-purple-600 to-purple-800', icon: 'text-purple-300', accent: 'bg-purple-500/20' },
  { bg: 'from-pink-600 to-rose-800', icon: 'text-pink-300', accent: 'bg-pink-500/20' },
  { bg: 'from-cyan-600 to-blue-800', icon: 'text-cyan-300', accent: 'bg-cyan-500/20' },
  { bg: 'from-orange-600 to-red-800', icon: 'text-orange-300', accent: 'bg-orange-500/20' },
  { bg: 'from-green-600 to-emerald-800', icon: 'text-green-300', accent: 'bg-green-500/20' },
  { bg: 'from-indigo-600 to-purple-800', icon: 'text-indigo-300', accent: 'bg-indigo-500/20' },
  { bg: 'from-fuchsia-600 to-pink-800', icon: 'text-fuchsia-300', accent: 'bg-fuchsia-500/20' },
  { bg: 'from-amber-600 to-orange-800', icon: 'text-amber-300', accent: 'bg-amber-500/20' },
  { bg: 'from-teal-600 to-cyan-800', icon: 'text-teal-300', accent: 'bg-teal-500/20' },
  { bg: 'from-violet-600 to-purple-800', icon: 'text-violet-300', accent: 'bg-violet-500/20' },
];

export default function CategoryCard({ category, prompts, color, onClick, description }: CategoryCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const colorClass = jokerColors[parseInt(color) % jokerColors.length];

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => {
        setIsHovered(true);
        setShowTooltip(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowTooltip(false);
      }}
      className="group cursor-pointer relative"
    >
      <div
        className={`relative h-56 rounded-2xl bg-gradient-to-br ${colorClass.bg} p-6 shadow-xl transition-all duration-300 overflow-hidden ${
          isHovered ? 'shadow-2xl scale-105 -translate-y-2 ring-2 ring-accent/50' : ''
        }`}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-20 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        {/* Glow effect on hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl"></div>
        )}

        {/* Content */}
        <div className="relative h-full flex flex-col justify-between">
          <div>
            <h3 className="text-white text-2xl font-black mb-3 line-clamp-2 drop-shadow-lg">
              {category}
            </h3>
            <p className="text-white/90 text-sm font-medium drop-shadow">
              {prompts.length.toLocaleString('ar-EG')} أوامر ذكية
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
                  navigator.clipboard.writeText(randomPrompt);
                  toast.success('✅ تم نسخ الأمر!', {
                    description: 'تم نسخ أمر عشوائي من هذه الفئة',
                  });
                }}
                className="p-2 rounded-lg bg-white/20 hover:bg-white/40 transition-all duration-200 backdrop-blur-sm"
                title="نسخ أمر عشوائي"
              >
                <Copy className="w-4 h-4 text-white" />
              </button>
            </div>
            <ChevronRight className={`w-6 h-6 text-white transition-transform duration-300 font-bold ${isHovered ? 'translate-x-2' : ''}`} />
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {showTooltip && description && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-4 py-3 bg-background/95 border border-accent/50 rounded-lg shadow-xl backdrop-blur-sm whitespace-nowrap z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <p className="text-xs font-bold text-accent mb-1">{description.en}</p>
          <p className="text-xs text-muted-foreground">{description.ar}</p>
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-accent/50 rotate-45"></div>
        </div>
      )}
    </div>
  );
}
