import { Share2, Copy, Check, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface ShareButtonsProps {
  url?: string;
  title?: string;
  text?: string;
  compact?: boolean;
}

export const ShareButtons = ({
  url = window.location.origin,
  title = 'مبادرة رياحين — عالم آمن لطفلك',
  text = '🍃 اكتشفوا رياحين — بوابتكم لمحتوى طفولي آمن، مصمم بعناية ليجمع بين المتعة والفائدة 🏡🌳',
  compact = false,
}: ShareButtonsProps) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast({ title: 'تم النسخ!', description: 'تم نسخ الرابط بنجاح' });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: 'خطأ', description: 'لم نتمكن من نسخ الرابط', variant: 'destructive' });
    }
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  const xUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;

  const buttons = [
    { label: 'واتساب', href: whatsappUrl, color: 'bg-green-500 hover:bg-green-600', icon: MessageCircle },
    { label: 'تلغرام', href: telegramUrl, color: 'bg-blue-500 hover:bg-blue-600', icon: Send },
    { label: 'إكس', href: xUrl, color: 'bg-gray-800 hover:bg-gray-900', icon: Share2 },
  ];

  if (compact) {
    return (
      <div className="flex gap-2 items-center">
        {buttons.map((b) => (
          <a
            key={b.label}
            href={b.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-8 h-8 rounded-full ${b.color} text-white flex items-center justify-center transition-transform hover:scale-110`}
            aria-label={b.label}
          >
            <b.icon className="w-4 h-4" />
          </a>
        ))}
        <button
          onClick={handleCopy}
          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 flex items-center justify-center transition-transform hover:scale-110"
          aria-label="نسخ الرابط"
        >
          {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {buttons.map((b) => (
        <a
          key={b.label}
          href={b.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ${b.color} text-white text-sm font-medium transition-all hover:scale-105 shadow-sm`}
        >
          <b.icon className="w-4 h-4" />
          {b.label}
        </a>
      ))}
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 text-sm font-medium transition-all hover:scale-105 hover:bg-gray-50 shadow-sm"
      >
        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
        نسخ الرابط
      </button>
    </div>
  );
};
