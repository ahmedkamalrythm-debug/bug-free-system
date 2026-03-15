import { Copy, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface CategoryCardProps {
  category: string;
  prompts: string[];
  color: string;
  onClick: () => void;
  description?: { en: string; ar: string };
  image?: string;
  hint?: { ar: string; en: string };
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

export default function CategoryCard({ category, prompts, color, onClick, description, image, hint }: CategoryCardProps) {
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
        className={`relative h-80 rounded-2xl bg-gradient-to-br ${colorClass.bg} p-6 shadow-xl transition-all duration-300 overflow-hidden ${
          isHovered ? 'shadow-2xl scale-105 -translate-y-2 ring-2 ring-accent/50' : ''
        }`}
      >
        {/* Background image overlay */}
        {image && (
          <div className="absolute inset-0 opacity-20 rounded-2xl overflow-hidden">
            <img src={image} alt={category} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-black"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div>
            <h3 className="text-3xl font-black text-white mb-2 drop-shadow-lg">
              {category}
            </h3>
            <p className="text-sm text-white/90 font-medium drop-shadow">
              {description?.ar || description?.en || 'اكتشف أوامر ذكية جديدة'}
            </p>

            {/* Hint/Description */}
            {hint && showTooltip && (
              <div className="mt-3 p-3 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30 animate-in fade-in slide-in-from-bottom-2">
                <p className="text-xs text-white/80 font-medium">
                  💡 {hint.ar}
                </p>
                <p className="text-xs text-white/70 mt-1">
                  {hint.en}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
                  navigator.clipboard.writeText(randomPrompt);
                  toast.success('✅ تم نسخ الأمر!', {
                    description: 'تم نسخ أمر عشوائي من فئة ' + category,
                  });
                }}
                className="p-2 rounded-lg bg-white/20 hover:bg-white/40 transition-all duration-200 backdrop-blur-sm"
                title="نسخ أمر عشوائي"
              >
                <Copy className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
              <span className="text-sm font-bold">{prompts.length} أمر</span>
              <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
