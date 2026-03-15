import { Copy, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface PromptListProps {
  category: string;
  prompts: string[];
  onClose: () => void;
}

export default function PromptList({ category, prompts, onClose }: PromptListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const filteredPrompts = prompts.filter(prompt =>
    prompt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopy = (prompt: string, index: number) => {
    navigator.clipboard.writeText(prompt);
    setCopiedIndex(index);
    toast.success('تم نسخ الأمر!');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{category}</h2>
            <p className="text-muted-foreground mt-1">{filteredPrompts.length} من {prompts.length} أوامر</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>

        {/* Search */}
        <div className="border-b border-border p-6">
          <input
            type="text"
            placeholder="ابحث عن أمر..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary text-foreground placeholder-muted-foreground rounded-lg px-4 py-3 border border-border focus:outline-none focus:ring-2 focus:ring-accent transition-all"
          />
        </div>

        {/* Prompts List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {filteredPrompts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">لم يتم العثور على أوامر</p>
            </div>
          ) : (
            filteredPrompts.map((prompt, index) => (
              <div
                key={index}
                className="group bg-secondary hover:bg-secondary/80 rounded-lg p-4 transition-all duration-200 flex items-start gap-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-foreground text-sm leading-relaxed line-clamp-3">
                    {prompt}
                  </p>
                </div>
                <button
                  onClick={() => handleCopy(prompt, index)}
                  className={`flex-shrink-0 p-2 rounded-lg transition-all duration-200 ${
                    copiedIndex === index
                      ? 'bg-accent text-white'
                      : 'bg-border text-muted-foreground hover:bg-accent hover:text-white'
                  }`}
                  title="نسخ الأمر"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
