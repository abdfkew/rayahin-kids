 import { motion } from 'framer-motion';
 import { cn } from '@/lib/utils';
 import { AgeGroup } from '@/hooks/useDailyJourney';
 
 interface AgeGroupSelectorProps {
   selected: AgeGroup;
   onChange: (group: AgeGroup) => void;
 }
 
 const ageGroups: { value: AgeGroup; label: string; color: string }[] = [
   { value: '3-5', label: '3-5 سنوات', color: 'from-orange-400 to-pink-400' },
   { value: '6-8', label: '6-8 سنوات', color: 'from-green-400 to-teal-400' },
   { value: '9+', label: '9+ سنوات', color: 'from-blue-400 to-purple-400' },
 ];
 
 export const AgeGroupSelector = ({ selected, onChange }: AgeGroupSelectorProps) => {
   return (
     <div className="flex gap-2 justify-center flex-wrap">
       {ageGroups.map((group) => (
         <motion.button
           key={group.value}
           whileHover={{ scale: 1.05 }}
           whileTap={{ scale: 0.95 }}
           onClick={() => onChange(group.value)}
           className={cn(
             'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300',
             'border-2',
             selected === group.value
               ? cn(
                   'bg-gradient-to-r text-white border-transparent',
                   group.color
                 )
               : 'bg-white/80 text-foreground border-gray-200 hover:border-gray-300'
           )}
         >
           {group.label}
         </motion.button>
       ))}
     </div>
   );
 };