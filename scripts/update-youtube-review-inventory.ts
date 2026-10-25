import { works3to5 } from '../src/data/works-3-5';
import { works6to8 } from '../src/data/works-6-8';
import { works9Plus } from '../src/data/works-9-plus';
import { parseYouTubeLink } from '../src/lib/youtube';
import { writeFileSync } from 'node:fs';
const links = [...new Set([...works3to5, ...works6to8, ...works9Plus].map(work => work.link))]
  .filter(link => ['playlist', 'video', 'channel'].includes(parseYouTubeLink(link).kind));
writeFileSync('supabase/functions/youtube-review/inventory.json', JSON.stringify(links, null, 2) + '\n');
console.log(`Updated monthly review inventory: ${links.length} unique links`);
