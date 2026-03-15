export interface CategoryData {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  icon: string;
}

export const categoriesData: CategoryData[] = [
  {
    id: 'writing',
    nameAr: '✍️ الكتابة والمحتوى',
    nameEn: '✍️ Writing & Content',
    descriptionAr: 'أوامر متخصصة لتحسين مهارات الكتابة والمحتوى الإبداعي',
    descriptionEn: 'Specialized prompts to improve writing and creative content skills',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/OWpQ2dmj0UIN_26f5b0be.jpg',
    icon: '✍️',
  },
  {
    id: 'design',
    nameAr: '🎨 التصميم والإبداع',
    nameEn: '🎨 Design & Creativity',
    descriptionAr: 'أوامر إبداعية لتحسين مهارات التصميم والفن البصري',
    descriptionEn: 'Creative prompts to improve design and visual art skills',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/jwHTgC241QLy_5aa80fef.png',
    icon: '🎨',
  },
  {
    id: 'business',
    nameAr: '💼 الأعمال والإنتاجية',
    nameEn: '💼 Business & Productivity',
    descriptionAr: 'أوامر لتحسين الإنتاجية والعمل الاحترافي والإدارة',
    descriptionEn: 'Prompts to improve productivity and professional business management',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/RM7yP656e9xk_d764fcf4.jpg',
    icon: '💼',
  },
  {
    id: 'analysis',
    nameAr: '📊 التحليل والبيانات',
    nameEn: '📊 Analysis & Data',
    descriptionAr: 'أوامر متقدمة لتحليل البيانات والإحصائيات والرؤى',
    descriptionEn: 'Advanced prompts for data analysis, statistics and insights',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/4okQCAvTn5Vx_fe8410d7.jpg',
    icon: '📊',
  },
  {
    id: 'education',
    nameAr: '🎓 التعليم والتعلم',
    nameEn: '🎓 Education & Learning',
    descriptionAr: 'أوامر تعليمية لتحسين مهارات التعلم والفهم العميق',
    descriptionEn: 'Educational prompts to improve learning and deep understanding',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/34lZxkCUXw89_8ba48acc.jpg',
    icon: '🎓',
  },
  {
    id: 'creativity',
    nameAr: '💡 الإبداع والابتكار',
    nameEn: '💡 Creativity & Innovation',
    descriptionAr: 'أوامر لتعزيز الإبداع والابتكار والتفكير خارج الصندوق',
    descriptionEn: 'Prompts to boost creativity, innovation and out-of-the-box thinking',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/ST18ZxoNERnF_33d6b9cf.jpg',
    icon: '💡',
  },
  {
    id: 'development',
    nameAr: '🔧 التطوير والتقنية',
    nameEn: '🔧 Development & Tech',
    descriptionAr: 'أوامر تقنية متخصصة لمطوري البرامج والمهندسين',
    descriptionEn: 'Technical prompts for software developers and engineers',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/iMmYPQQiofcU_89527ea7.jpg',
    icon: '🔧',
  },
  {
    id: 'marketing',
    nameAr: '📱 التسويق والنمو',
    nameEn: '📱 Marketing & Growth',
    descriptionAr: 'أوامر تسويقية لنمو العمل والوعي بالعلامة التجارية',
    descriptionEn: 'Marketing prompts for business growth and brand awareness',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/cwwZ5fW3pDyf_10a883eb.jpg',
    icon: '📱',
  },
  {
    id: 'health',
    nameAr: '💚 الصحة والعافية',
    nameEn: '💚 Health & Wellness',
    descriptionAr: 'أوامر صحية لتحسين الصحة البدنية والعقلية والعافية',
    descriptionEn: 'Health prompts to improve physical and mental wellness',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/OWpQ2dmj0UIN_26f5b0be.jpg',
    icon: '💚',
  },
  {
    id: 'travel',
    nameAr: '✈️ السفر والمغامرات',
    nameEn: '✈️ Travel & Adventure',
    descriptionAr: 'أوامر للسفر والمغامرات والاستكشاف والثقافات',
    descriptionEn: 'Travel prompts for adventures, exploration and cultural experiences',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663316984864/dbAawk7XsQNJSCjBmhnUss/jwHTgC241QLy_5aa80fef.png',
    icon: '✈️',
  },
];

export interface PromptData {
  id: string;
  categoryId: string;
  textAr: string;
  textEn: string;
  hintAr: string;
  hintEn: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

// نماذج من الأوامر مع الترجمات والأوصاف
export const promptsData: PromptData[] = [
  // أوامر الكتابة
  {
    id: 'write_1',
    categoryId: 'writing',
    textAr: 'اكتب مقالة عن تأثير وسائل التواصل الاجتماعي على المجتمع',
    textEn: 'Write an article about the impact of social media on society',
    hintAr: 'ركز على الآثار الإيجابية والسلبية مع أمثلة واقعية',
    hintEn: 'Focus on both positive and negative impacts with real examples',
    difficulty: 'medium',
  },
  {
    id: 'write_2',
    categoryId: 'writing',
    textAr: 'اكتب قصة قصيرة عن شخص يكتشف سراً غير متوقع',
    textEn: 'Write a short story about someone discovering an unexpected secret',
    hintAr: 'استخدم تقنيات السرد الجذابة والمفاجآت',
    hintEn: 'Use engaging narrative techniques and plot twists',
    difficulty: 'medium',
  },
  {
    id: 'write_3',
    categoryId: 'writing',
    textAr: 'أنشئ محتوى تسويقي مقنع لمنتج جديد',
    textEn: 'Create compelling marketing content for a new product',
    hintAr: 'ركز على الفوائد والقيمة المضافة للعملاء',
    hintEn: 'Focus on benefits and added value for customers',
    difficulty: 'hard',
  },
  // أوامر التصميم
  {
    id: 'design_1',
    categoryId: 'design',
    textAr: 'صمم شعار حديث لشركة تقنية ناشئة',
    textEn: 'Design a modern logo for a tech startup company',
    hintAr: 'استخدم ألوان جريئة وأشكال هندسية بسيطة',
    hintEn: 'Use bold colors and simple geometric shapes',
    difficulty: 'medium',
  },
  {
    id: 'design_2',
    categoryId: 'design',
    textAr: 'أنشئ تصميم لغلاف كتاب جذاب',
    textEn: 'Create an attractive book cover design',
    hintAr: 'اجعل الغلاف يعكس محتوى الكتاب بشكل واضح',
    hintEn: 'Make the cover clearly reflect the book content',
    difficulty: 'medium',
  },
  {
    id: 'design_3',
    categoryId: 'design',
    textAr: 'صمم واجهة مستخدم لتطبيق جوال',
    textEn: 'Design a user interface for a mobile app',
    hintAr: 'ركز على سهولة الاستخدام والتصميم المسطح الحديث',
    hintEn: 'Focus on usability and modern flat design',
    difficulty: 'hard',
  },
  // أوامر الأعمال
  {
    id: 'business_1',
    categoryId: 'business',
    textAr: 'ضع خطة عمل شاملة لمشروع تجاري جديد',
    textEn: 'Create a comprehensive business plan for a new venture',
    hintAr: 'تضمن التحليل المالي والتسويقي والعمليات',
    hintEn: 'Include financial, marketing and operational analysis',
    difficulty: 'hard',
  },
  {
    id: 'business_2',
    categoryId: 'business',
    textAr: 'اكتب عرض تقديمي لجذب المستثمرين',
    textEn: 'Write a pitch presentation to attract investors',
    hintAr: 'ركز على الفرصة والعائد المتوقع والفريق',
    hintEn: 'Focus on opportunity, expected returns and team',
    difficulty: 'hard',
  },
  {
    id: 'business_3',
    categoryId: 'business',
    textAr: 'طور استراتيجية تسويقية رقمية فعالة',
    textEn: 'Develop an effective digital marketing strategy',
    hintAr: 'تضمن وسائل التواصل والإعلانات والمحتوى',
    hintEn: 'Include social media, ads and content strategy',
    difficulty: 'hard',
  },
];
