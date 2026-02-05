 import { useState, useEffect, useCallback } from 'react';
 import { supabase } from '@/integrations/supabase/client';
 
 export type AgeGroup = '3-5' | '6-8' | '9+';
 export type ContentPurpose = 'spirit' | 'mind' | 'heart';
 
 export interface DailyContent {
   id: string;
   name: string;
   description: string | null;
   link: string;
   content_type: string;
   purpose: ContentPurpose;
 }
 
 export interface DailyJourneyState {
   spirit: DailyContent | null;
   mind: DailyContent | null;
   heart: DailyContent | null;
   spiritCompleted: boolean;
   mindCompleted: boolean;
   heartCompleted: boolean;
   loading: boolean;
   error: string | null;
 }
 
 const getSessionId = (): string => {
   let sessionId = localStorage.getItem('rayahin_session_id');
   if (!sessionId) {
     sessionId = crypto.randomUUID();
     localStorage.setItem('rayahin_session_id', sessionId);
   }
   return sessionId;
 };
 
 const getWeekNumber = (): number => {
   const now = new Date();
   const start = new Date(now.getFullYear(), 0, 1);
   const diff = now.getTime() - start.getTime();
   const oneWeek = 1000 * 60 * 60 * 24 * 7;
   return Math.floor(diff / oneWeek);
 };
 
 const getTodayDate = (): string => {
   return new Date().toISOString().split('T')[0];
 };
 
 export const useDailyJourney = (ageGroup: AgeGroup) => {
   const [state, setState] = useState<DailyJourneyState>({
     spirit: null,
     mind: null,
     heart: null,
     spiritCompleted: false,
     mindCompleted: false,
     heartCompleted: false,
     loading: true,
     error: null,
   });
 
   const sessionId = getSessionId();
   const weekNumber = getWeekNumber();
   const today = getTodayDate();
 
   const fetchContent = useCallback(async () => {
     try {
       setState(prev => ({ ...prev, loading: true, error: null }));
 
       // Check for existing journey today
       const { data: existingJourney } = await supabase
         .from('daily_journey_progress')
         .select('*')
         .eq('session_id', sessionId)
         .eq('age_group', ageGroup)
         .eq('journey_date', today)
         .maybeSingle();
 
       if (existingJourney) {
         // Load existing content
         const contentIds = [
           existingJourney.spirit_content_id,
           existingJourney.mind_content_id,
           existingJourney.heart_content_id,
         ].filter(Boolean);
 
         if (contentIds.length > 0) {
           const { data: contents } = await supabase
             .from('content')
             .select('*')
             .in('id', contentIds);
 
           const spiritContent = contents?.find(c => c.id === existingJourney.spirit_content_id);
           const mindContent = contents?.find(c => c.id === existingJourney.mind_content_id);
           const heartContent = contents?.find(c => c.id === existingJourney.heart_content_id);
 
           setState({
             spirit: spiritContent || null,
             mind: mindContent || null,
             heart: heartContent || null,
             spiritCompleted: existingJourney.spirit_completed,
             mindCompleted: existingJourney.mind_completed,
             heartCompleted: existingJourney.heart_completed,
             loading: false,
             error: null,
           });
           return;
         }
       }
 
       // Check for weekly spirit content
       let spiritContent: DailyContent | null = null;
       const { data: weeklyJourney } = await supabase
         .from('daily_journey_progress')
         .select('spirit_content_id')
         .eq('session_id', sessionId)
         .eq('age_group', ageGroup)
         .eq('week_number', weekNumber)
         .not('spirit_content_id', 'is', null)
         .limit(1)
         .maybeSingle();
 
       if (weeklyJourney?.spirit_content_id) {
         const { data } = await supabase
           .from('content')
           .select('*')
           .eq('id', weeklyJourney.spirit_content_id)
           .maybeSingle();
         spiritContent = data;
       } else {
         // Get new random spirit content for the week
         const { data } = await supabase
           .from('content')
           .select('*')
           .eq('purpose', 'spirit')
           .eq('age_group', ageGroup)
           .limit(1);
         spiritContent = data?.[0] || null;
       }
 
       // Get random mind content for today
       const { data: mindData } = await supabase
         .from('content')
         .select('*')
         .eq('purpose', 'mind')
         .eq('age_group', ageGroup);
       const mindContent = mindData?.[Math.floor(Math.random() * (mindData?.length || 1))] || null;
 
       // Get random heart content for today
       const { data: heartData } = await supabase
         .from('content')
         .select('*')
         .eq('purpose', 'heart')
         .eq('age_group', ageGroup);
       const heartContent = heartData?.[Math.floor(Math.random() * (heartData?.length || 1))] || null;
 
       // Create new journey record
       if (spiritContent || mindContent || heartContent) {
         await supabase.from('daily_journey_progress').insert({
           session_id: sessionId,
           age_group: ageGroup,
           spirit_content_id: spiritContent?.id || null,
           mind_content_id: mindContent?.id || null,
           heart_content_id: heartContent?.id || null,
           week_number: weekNumber,
           journey_date: today,
         });
       }
 
       setState({
         spirit: spiritContent,
         mind: mindContent,
         heart: heartContent,
         spiritCompleted: false,
         mindCompleted: false,
         heartCompleted: false,
         loading: false,
         error: null,
       });
     } catch (err) {
       console.error('Error fetching daily journey:', err);
       setState(prev => ({
         ...prev,
         loading: false,
         error: 'حدث خطأ في تحميل رحلة اليوم',
       }));
     }
   }, [ageGroup, sessionId, weekNumber, today]);
 
   const markCompleted = useCallback(async (purpose: ContentPurpose) => {
     const columnMap = {
       spirit: 'spirit_completed',
       mind: 'mind_completed',
       heart: 'heart_completed',
     };
 
     const stateKey = `${purpose}Completed` as 'spiritCompleted' | 'mindCompleted' | 'heartCompleted';
 
     try {
       await supabase
         .from('daily_journey_progress')
         .update({ [columnMap[purpose]]: true })
         .eq('session_id', sessionId)
         .eq('age_group', ageGroup)
         .eq('journey_date', today);
 
       setState(prev => ({ ...prev, [stateKey]: true }));
     } catch (err) {
       console.error('Error marking completed:', err);
     }
   }, [sessionId, ageGroup, today]);
 
   useEffect(() => {
     fetchContent();
   }, [fetchContent]);
 
   const completedCount = [state.spiritCompleted, state.mindCompleted, state.heartCompleted].filter(Boolean).length;
   const isAllCompleted = completedCount === 3;
 
   return {
     ...state,
     markCompleted,
     completedCount,
     isAllCompleted,
     refetch: fetchContent,
   };
 };