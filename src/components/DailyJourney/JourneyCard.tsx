 import { motion } from 'framer-motion';
 import { Book, Lightbulb, Smile, Check, ExternalLink } from 'lucide-react';
 import { cn } from '@/lib/utils';
 import { DailyContent, ContentPurpose } from '@/hooks/useDailyJourney';
 
 interface JourneyCardProps {
   purpose: ContentPurpose;
   content: DailyContent | null;
   completed: boolean;
   onComplete: () => void;
   loading?: boolean;
 }
 
 const purposeConfig = {
   spirit: {
     icon: Book,
     title: 'ورد الحفظ',
     subtitle: 'للروح',
     gradient: 'from-purple-400 via-pink-400 to-purple-500',
     bgGradient: 'from-purple-50 to-pink-50',
     borderColor: 'border-purple-200',
     shadowColor: 'shadow-purple-200/50',
     checkBg: 'bg-purple-500',
   },
   mind: {
     icon: Lightbulb,
     title: 'نتعلم شيئاً جديداً',
     subtitle: 'للعقل',
     gradient: 'from-cyan-400 via-teal-400 to-cyan-500',
     bgGradient: 'from-cyan-50 to-teal-50',
     borderColor: 'border-cyan-200',
     shadowColor: 'shadow-cyan-200/50',
     checkBg: 'bg-cyan-500',
   },
   heart: {
     icon: Smile,
     title: 'وقت المرح',
     subtitle: 'للقلب',
     gradient: 'from-orange-400 via-amber-400 to-yellow-400',
     bgGradient: 'from-orange-50 to-amber-50',
     borderColor: 'border-orange-200',
     shadowColor: 'shadow-orange-200/50',
     checkBg: 'bg-orange-500',
   },
 };
 
 export const JourneyCard = ({ purpose, content, completed, onComplete, loading }: JourneyCardProps) => {
   const config = purposeConfig[purpose];
   const Icon = config.icon;
 
   const handleClick = () => {
     if (content?.link) {
       window.open(content.link, '_blank', 'noopener,noreferrer');
     }
   };
 
   if (loading) {
     return (
       <div className="animate-pulse">
         <div className={cn(
           'rounded-3xl p-6 h-64',
           'bg-gradient-to-br',
           config.bgGradient
         )}>
           <div className="h-12 w-12 rounded-full bg-white/50 mb-4" />
           <div className="h-6 bg-white/50 rounded-lg mb-2 w-3/4" />
           <div className="h-4 bg-white/50 rounded-lg w-1/2" />
         </div>
       </div>
     );
   }
 
   if (!content) {
     return (
       <div className={cn(
         'rounded-3xl p-6 h-64 flex items-center justify-center',
         'bg-gradient-to-br opacity-50',
         config.bgGradient,
         config.borderColor,
         'border-2'
       )}>
         <p className="text-muted-foreground text-center">
           لا يوجد محتوى متاح حالياً
         </p>
       </div>
     );
   }
 
   return (
     <motion.div
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1, y: 0 }}
       whileHover={{ y: -8, scale: 1.02 }}
       transition={{ duration: 0.3 }}
       className="relative"
     >
       {/* Claymorphism Card */}
       <div
         className={cn(
           'rounded-3xl p-6 h-64 relative overflow-hidden cursor-pointer',
           'bg-gradient-to-br',
           config.bgGradient,
           config.borderColor,
           'border-2',
           'shadow-[0_8px_32px_rgba(0,0,0,0.08),inset_0_-4px_12px_rgba(255,255,255,0.6),inset_0_4px_12px_rgba(255,255,255,0.8)]',
           config.shadowColor,
           'transition-all duration-300',
           completed && 'ring-4 ring-green-400 ring-offset-2'
         )}
         onClick={handleClick}
       >
         {/* Decorative blobs */}
         <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/30 blur-xl" />
         <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/20 blur-xl" />
 
         {/* Icon */}
         <div className={cn(
           'w-14 h-14 rounded-2xl flex items-center justify-center mb-4',
           'bg-gradient-to-br',
           config.gradient,
           'shadow-lg'
         )}>
           <Icon className="h-7 w-7 text-white" />
         </div>
 
         {/* Content */}
         <div className="relative z-10">
           <p className="text-xs font-medium text-muted-foreground mb-1">{config.subtitle}</p>
           <h3 className="text-lg font-bold text-foreground mb-2">{config.title}</h3>
           <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
             {content.name}
           </p>
 
           {/* Link indicator */}
           <div className="flex items-center gap-1 text-xs text-muted-foreground">
             <ExternalLink className="h-3 w-3" />
             <span>اضغط للمشاهدة</span>
           </div>
         </div>
 
         {/* Completed overlay */}
         {completed && (
           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="absolute inset-0 bg-green-500/10 rounded-3xl flex items-center justify-center"
           >
             <div className="absolute top-3 left-3">
               <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
                 <Check className="h-5 w-5 text-white" />
               </div>
             </div>
           </motion.div>
         )}
       </div>
 
       {/* Complete Button */}
       <motion.button
         whileHover={{ scale: 1.1 }}
         whileTap={{ scale: 0.9 }}
         onClick={(e) => {
           e.stopPropagation();
           onComplete();
         }}
         disabled={completed}
         className={cn(
           'absolute -bottom-4 left-1/2 -translate-x-1/2',
           'w-12 h-12 rounded-full',
           'flex items-center justify-center',
           'shadow-lg transition-all duration-300',
           'border-4 border-white',
           completed
             ? 'bg-green-500 cursor-default'
             : cn('bg-white hover:bg-gray-50', config.shadowColor)
         )}
       >
         <Check className={cn(
           'h-6 w-6',
           completed ? 'text-white' : 'text-gray-400'
         )} />
       </motion.button>
     </motion.div>
   );
 };