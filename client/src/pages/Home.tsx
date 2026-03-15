import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import CategoryCard from '@/components/CategoryCard';
import PromptList from '@/components/PromptList';
import { categoriesData } from '@/data/categoriesData';

interface PromptsData {
  [category: string]: string[];
}

// خريطة الأقسام الإنجليزية إلى العربية
const categoryMapping: { [key: string]: string } = {
  'writing': 'كتابة',
  'design': 'تصميم',
  'business': 'عمل',
  'analysis': 'تحليل',
  'education': 'تعليم',
  'creativity': 'إبداع',
  'development': 'تطوير',
  'marketing': 'تسويق',
  'health': 'صحة',
  'travel': 'سفر',
};

const categoryDescriptions: { [key: string]: { en: string; ar: string } } = {
  'كتابة': {
    en: 'Writing & Content Creation',
    ar: 'أوامر متخصصة لتحسين مهارات الكتابة والمحتوى'
  },
  'تصميم': {
    en: 'Design & Creative',
    ar: 'أوامر إبداعية لتحسين مهارات التصميم والفن'
  },
  'عمل': {
    en: 'Business & Productivity',
    ar: 'أوامر لتحسين الإنتاجية والعمل الاحترافي'
  },
  'تحليل': {
    en: 'Analysis & Data',
    ar: 'أوامر متقدمة لتحليل البيانات والإحصائيات'
  },
  'تعليم': {
    en: 'Education & Learning',
    ar: 'أوامر تعليمية لتحسين مهارات التعلم'
  },
  'إبداع': {
    en: 'Creativity & Innovation',
    ar: 'أوامر لتعزيز الإبداع والابتكار'
  },
  'تطوير': {
    en: 'Development & Tech',
    ar: 'أوامر تقنية لمطوري البرامج'
  },
  'تسويق': {
    en: 'Marketing & Growth',
    ar: 'أوامر تسويقية لنمو العمل'
  },
  'صحة': {
    en: 'Health & Wellness',
    ar: 'أوامر صحية لتحسين الصحة والعافية'
  },
  'سفر': {
    en: 'Travel & Adventure',
    ar: 'أوامر للسفر والمغامرات'
  },
};

const categoryHints: { [key: string]: { en: string; ar: string } } = {
  'كتابة': {
    ar: 'استخدم هذه الأوامر لكتابة محتوى احترافي وجذاب',
    en: 'Use these prompts for professional and engaging writing'
  },
  'تصميم': {
    ar: 'أوامر متخصصة للتصميم الجرافيكي والفني',
    en: 'Specialized prompts for graphic and artistic design'
  },
  'عمل': {
    ar: 'حسّن إنتاجيتك وكفاءتك في العمل',
    en: 'Improve your productivity and work efficiency'
  },
  'تحليل': {
    ar: 'أدوات قوية لتحليل البيانات والإحصائيات',
    en: 'Powerful tools for data analysis and statistics'
  },
  'تعليم': {
    ar: 'تعلم مهارات جديدة بطرق فعالة وممتعة',
    en: 'Learn new skills in effective and fun ways'
  },
  'إبداع': {
    ar: 'أطلق العنان لإبداعك والابتكار',
    en: 'Unleash your creativity and innovation'
  },
  'تطوير': {
    ar: 'أوامر تقنية متقدمة لمطوري البرامج',
    en: 'Advanced technical prompts for developers'
  },
  'تسويق': {
    ar: 'استراتيجيات تسويقية فعالة لنمو عملك',
    en: 'Effective marketing strategies for business growth'
  },
  'صحة': {
    ar: 'نصائح وأوامر لتحسين صحتك وعافيتك',
    en: 'Tips and prompts to improve your health and wellness'
  },
  'سفر': {
    ar: 'اكتشف وجهات جديدة وخطط رحلاتك',
    en: 'Discover new destinations and plan your trips'
  },
};

const categoryImages: { [key: string]: string } = {
  'كتابة': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/OWpQ2dmj0UIN_26f5b0be.jpg',
  'تصميم': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/jwHTgC241QLy_5aa80fef.png',
  'عمل': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/RM7yP656e9xk_d764fcf4.jpg',
  'تحليل': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/4okQCAvTn5Vx_fe8410d7.jpg',
  'تعليم': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/34lZxkCUXw89_8ba48acc.jpg',
  'إبداع': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/ST18ZxoNERnF_33d6b9cf.jpg',
  'تطوير': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/iMmYPQQiofcU_89527ea7.jpg',
  'تسويق': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/cwwZ5fW3pDyf_10a883eb.jpg',
  'صحة': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/OWpQ2dmj0UIN_26f5b0be.jpg',
  'سفر': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/jwHTgC241QLy_5aa80fef.png',
};

export default function Home() {
  const [prompts, setPrompts] = useState<PromptsData>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/prompts.json')
      .then(res => res.json())
      .then(data => {
        setPrompts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading prompts:', err);
        setLoading(false);
      });
  }, []);

  const categories = Object.keys(prompts);
  const filteredCategories = categories.filter(cat =>
    cat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-950/20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className="border-b border-border/50 sticky top-0 z-40 bg-background/80 backdrop-blur-md relative">
        <div className="container py-8">
          <div className="mb-8 fade-in">
            <h1 className="text-5xl font-black text-white mb-2 drop-shadow-lg">
              🃏 Joker Pro
            </h1>
            <p className="text-lg text-white font-medium drop-shadow">
              مكتبة الأوامر الذكية المتقدمة | Advanced Smart Prompts Library
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              أكثر من {categories.length} فئة و {Object.values(prompts).flat().length.toLocaleString('ar-EG')} أمر ذكي
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
            <input
              type="text"
              placeholder="ابحث عن فئة... | Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-secondary/50 text-white placeholder-muted-foreground rounded-xl px-12 py-4 border border-border/50 focus:outline-none focus:ring-2 focus:ring-accent transition-all text-lg backdrop-blur-sm hover:bg-secondary/70 hover:border-accent/50 focus:border-accent/50"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-16 relative z-10">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-border border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted-foreground text-lg font-medium">جاري تحميل الأوامر...</p>
            </div>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white text-lg mb-2 font-medium">لم يتم العثور على فئات</p>
            <p className="text-muted-foreground text-sm">جرب البحث عن كلمة أخرى</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCategories.map((category, index) => (
              <div key={category} className="group relative fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                <CategoryCard
                  category={category}
                  prompts={prompts[category]}
                  color={index.toString()}
                  onClick={() => setSelectedCategory(category)}
                  description={categoryDescriptions[category]}
                  image={categoryImages[category]}
                  hint={categoryHints[category]}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Prompt List Modal */}
      {selectedCategory && (
        <PromptList
          category={selectedCategory}
          prompts={prompts[selectedCategory]}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </div>
  );
}
