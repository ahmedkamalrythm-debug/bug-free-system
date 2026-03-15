import { MessageCircle, Instagram, Music2, Heart } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      url: 'https://wa.me/1234567890',
      color: 'hover:text-green-400',
      bgColor: 'hover:bg-green-500/10',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/joker.pro',
      color: 'hover:text-pink-400',
      bgColor: 'hover:bg-pink-500/10',
    },
    {
      name: 'TikTok',
      icon: Music2,
      url: 'https://tiktok.com/@joker.pro',
      color: 'hover:text-cyan-400',
      bgColor: 'hover:bg-cyan-500/10',
    },
  ];

  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-md mt-20">
      <div className="container py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand Section */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-2xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              🃏 Joker Pro
            </h3>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              مكتبة الأوامر الذكية المتقدمة
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              Designed by Ahmed Kamal
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center">
            <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
            <div className="space-y-2 text-center">
              <a href="#" className="block text-sm text-muted-foreground hover:text-accent transition-colors">
                الأقسام
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-accent transition-colors">
                البحث
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-accent transition-colors">
                المفضلة
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-end">
            <h4 className="text-white font-bold mb-4">تابعنا</h4>
            <div className="flex gap-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-lg bg-secondary/50 transition-all duration-300 transform hover:scale-110 ${link.bgColor} ${link.color} group relative overflow-hidden`}
                    title={link.name}
                  >
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                    
                    <Icon className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:scale-125" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground text-center md:text-left">
            © 2026 Joker Pro. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-pink-500 animate-pulse" />
            <span>by Ahmed Kamal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
