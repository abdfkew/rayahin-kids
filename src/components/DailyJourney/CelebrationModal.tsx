 import { motion, AnimatePresence } from 'framer-motion';
 import { Star, Sparkles, Trophy } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
 
 interface CelebrationModalProps {
   open: boolean;
   onClose: () => void;
 }
 
 export const CelebrationModal = ({ open, onClose }: CelebrationModalProps) => {
   return (
     <Dialog open={open} onOpenChange={onClose}>
       <DialogContent className="sm:max-w-md bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 border-2 border-yellow-200 overflow-hidden">
         {/* Decorative elements */}
         <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-yellow-300/20 blur-2xl" />
         <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-pink-300/20 blur-2xl" />
         
         <DialogHeader className="relative z-10">
           <AnimatePresence>
             {open && (
               <motion.div
                 initial={{ scale: 0, rotate: -180 }}
                 animate={{ scale: 1, rotate: 0 }}
                 exit={{ scale: 0, rotate: 180 }}
                 transition={{ type: 'spring', duration: 0.8 }}
                 className="mx-auto mb-4"
               >
                 <div className="relative">
                   <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-400 flex items-center justify-center shadow-lg">
                     <Trophy className="h-12 w-12 text-white" />
                   </div>
                   
                   {/* Floating stars */}
                   <motion.div
                     animate={{ 
                       y: [0, -10, 0],
                       rotate: [0, 15, 0]
                     }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className="absolute -top-2 -right-2"
                   >
                     <Star className="h-6 w-6 text-yellow-500 fill-yellow-400" />
                   </motion.div>
                   
                   <motion.div
                     animate={{ 
                       y: [0, -8, 0],
                       rotate: [0, -15, 0]
                     }}
                     transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                     className="absolute -top-1 -left-3"
                   >
                     <Sparkles className="h-5 w-5 text-pink-500" />
                   </motion.div>
                   
                   <motion.div
                     animate={{ 
                       y: [0, -6, 0],
                       scale: [1, 1.2, 1]
                     }}
                     transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
                     className="absolute -bottom-1 right-0"
                   >
                     <Star className="h-4 w-4 text-orange-500 fill-orange-400" />
                   </motion.div>
                 </div>
               </motion.div>
             )}
           </AnimatePresence>
           
           <DialogTitle className="text-center text-2xl font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
             أحسنت يا بطل! 🌟
           </DialogTitle>
         </DialogHeader>
         
         <div className="relative z-10 text-center space-y-4 py-4">
           <motion.p
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="text-lg text-muted-foreground"
           >
             لقد أكملت رحلة اليوم بنجاح!
           </motion.p>
           
           <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.5 }}
             className="flex justify-center gap-2"
           >
             {[...Array(5)].map((_, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.6 + i * 0.1 }}
               >
                 <Star className="h-8 w-8 text-yellow-500 fill-yellow-400" />
               </motion.div>
             ))}
           </motion.div>
           
           <motion.p
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1 }}
             className="text-sm text-muted-foreground"
           >
             عد غداً لمواصلة الرحلة! 🚀
           </motion.p>
         </div>
         
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 1.2 }}
           className="relative z-10"
         >
           <Button
             onClick={onClose}
             className="w-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 hover:opacity-90 text-white font-bold py-6 text-lg rounded-2xl shadow-lg"
           >
             رائع! 🎉
           </Button>
         </motion.div>
       </DialogContent>
     </Dialog>
   );
 };