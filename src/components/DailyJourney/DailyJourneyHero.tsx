 import { useState, useEffect, useCallback } from 'react';
 import { motion } from 'framer-motion';
 import { Sparkles } from 'lucide-react';
 import confetti from 'canvas-confetti';
 import { useDailyJourney, AgeGroup } from '@/hooks/useDailyJourney';
 import { JourneyCard } from './JourneyCard';
 import { CelebrationModal } from './CelebrationModal';
 import { AgeGroupSelector } from './AgeGroupSelector';
 import { Progress } from '@/components/ui/progress';
 import { cn } from '@/lib/utils';
 
 export const DailyJourneyHero = () => {
   const [selectedAge, setSelectedAge] = useState<AgeGroup>('3-5');
   const [showCelebration, setShowCelebration] = useState(false);
   const [hasTriggeredConfetti, setHasTriggeredConfetti] = useState(false);
 
   const {
     spirit,
     mind,
     heart,
     spiritCompleted,
     mindCompleted,
     heartCompleted,
     loading,
     markCompleted,
     completedCount,
     isAllCompleted,
   } = useDailyJourney(selectedAge);
 
   const triggerConfetti = useCallback(() => {
     const duration = 3000;
     const end = Date.now() + duration;
 
     const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff'];
 
     (function frame() {
       confetti({
         particleCount: 3,
         angle: 60,
         spread: 55,
         origin: { x: 0 },
         colors,
       });
       confetti({
         particleCount: 3,
         angle: 120,
         spread: 55,
         origin: { x: 1 },
         colors,
       });
 
       if (Date.now() < end) {
         requestAnimationFrame(frame);
       }
     })();
   }, []);
 
   useEffect(() => {
     if (isAllCompleted && !hasTriggeredConfetti) {
       triggerConfetti();
       setShowCelebration(true);
       setHasTriggeredConfetti(true);
     }
   }, [isAllCompleted, hasTriggeredConfetti, triggerConfetti]);
 
   // Reset confetti trigger when age changes
   useEffect(() => {
     setHasTriggeredConfetti(false);
   }, [selectedAge]);
 
   const progressPercentage = (completedCount / 3) * 100;
 
   return (
     <>
       <section className="py-12 px-4">
         <div className="container mx-auto max-w-5xl">
           {/* Main Card Container */}
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className={cn(
               'rounded-[2.5rem] p-8 md:p-10',
               'bg-white/60 backdrop-blur-xl',
               'border border-white/80',
               'shadow-[0_8px_40px_rgba(0,0,0,0.08),inset_0_-2px_20px_rgba(255,255,255,0.6)]'
             )}
           >
             {/* Header */}
             <div className="text-center mb-8">
               <motion.div
                 initial={{ scale: 0.8, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 mb-4"
               >
                 <Sparkles className="h-5 w-5 text-purple-500" />
                 <span className="text-sm font-medium text-purple-700">رحلة يومية جديدة</span>
               </motion.div>
 
               <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                 رحلتك اليومية ✨
               </h2>
               <p className="text-muted-foreground max-w-xl mx-auto">
                 أكمل الأنشطة الثلاثة اليومية لتغذي روحك وعقلك وقلبك
               </p>
             </div>
 
             {/* Age Group Selector */}
             <div className="mb-8">
               <AgeGroupSelector selected={selectedAge} onChange={setSelectedAge} />
             </div>
 
             {/* Progress Bar */}
             <div className="mb-10">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-sm font-medium text-muted-foreground">التقدم اليومي</span>
                 <span className="text-sm font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                   {completedCount}/3
                 </span>
               </div>
               <div className="relative">
                 <Progress
                   value={progressPercentage}
                   className="h-3 bg-gray-100"
                 />
                 <div
                   className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 transition-all duration-500"
                   style={{ width: `${progressPercentage}%` }}
                 />
               </div>
             </div>
 
             {/* Journey Cards */}
             <div className="grid md:grid-cols-3 gap-8 pb-4">
               <JourneyCard
                 purpose="spirit"
                 content={spirit}
                 completed={spiritCompleted}
                 onComplete={() => markCompleted('spirit')}
                 loading={loading}
               />
               <JourneyCard
                 purpose="mind"
                 content={mind}
                 completed={mindCompleted}
                 onComplete={() => markCompleted('mind')}
                 loading={loading}
               />
               <JourneyCard
                 purpose="heart"
                 content={heart}
                 completed={heartCompleted}
                 onComplete={() => markCompleted('heart')}
                 loading={loading}
               />
             </div>
           </motion.div>
         </div>
       </section>
 
       <CelebrationModal
         open={showCelebration}
         onClose={() => setShowCelebration(false)}
       />
     </>
   );
 };