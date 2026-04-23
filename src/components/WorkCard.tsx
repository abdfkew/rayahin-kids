import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Heart } from 'lucide-react';

export interface WorkCardItem {
  name: string;
  description: string;
  link: string;
  androidLink?: string;
  iosLink?: string;
  type: string;
}

interface WorkCardProps {
  work: WorkCardItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onTrack: (overrideLink?: string) => void;
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'كرتون':
      return 'bg-rayahen-orange text-white';
    case 'فاصل':
      return 'bg-rayahen-blue text-white';
    case 'برنامج':
      return 'bg-rayahen-green text-white';
    case 'أناشيد':
      return 'bg-rayahen-yellow text-foreground';
    case 'القرآن الكريم':
      return 'bg-emerald-600 text-white';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

export const WorkCard = ({ work, isFavorite, onToggleFavorite, onTrack }: WorkCardProps) => (
  <Card className="hover:shadow-lg transition-shadow relative h-full flex flex-col">
    <button
      onClick={onToggleFavorite}
      className="absolute top-3 left-3 z-10 p-1.5 rounded-full hover:bg-muted transition-colors"
      aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
    >
      <Heart
        className={`h-5 w-5 transition-colors ${
          isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground hover:text-red-400'
        }`}
      />
    </button>
    <CardHeader className="pb-3">
      <div className="flex justify-between items-start gap-2 pr-0 pl-8">
        <CardTitle className="text-lg leading-tight">{work.name}</CardTitle>
        <Badge className={getTypeColor(work.type)}>{work.type}</Badge>
      </div>
    </CardHeader>
    <CardContent className="space-y-3 flex-1 flex flex-col">
      <p className="text-sm text-muted-foreground leading-relaxed flex-1">{work.description}</p>
      {work.type === 'تطبيقات' ? (
        <div className="flex gap-2">
          <Button asChild className="flex-1" variant="outline">
            <a
              href={work.androidLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
              onClick={() => onTrack(work.androidLink)}
            >
              <ExternalLink className="h-4 w-4" />
              تنزيل للآندرويد
            </a>
          </Button>
          <Button asChild className="flex-1" variant="outline">
            <a
              href={work.iosLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
              onClick={() => onTrack(work.iosLink)}
            >
              <ExternalLink className="h-4 w-4" />
              تنزيل للأيفون
            </a>
          </Button>
        </div>
      ) : (
        <Button asChild className="w-full" variant="outline">
          <a
            href={work.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
            onClick={() => onTrack()}
          >
            <ExternalLink className="h-4 w-4" />
            مشاهدة العمل
          </a>
        </Button>
      )}
    </CardContent>
  </Card>
);
