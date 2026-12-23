import { SectionTitle } from "@/components/common/SectionTitle";

type BadgeTone = 'yellow' | 'blue' | 'pink';

interface SkillGroup {
  id: string;
  category: string;
  tone: BadgeTone;
  items: string[];
}

const BADGE_STYLES: Record<BadgeTone, string> = {
  yellow: 'bg-[#FCD503] text-slate-900',
  blue: 'bg-[#9BE3FF] text-slate-900',
  pink: 'bg-[#FFB4B5] text-slate-900',
};

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    tone: 'yellow',
    items: [
      'HTML5 / CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Zustand',
      'TanStack Query',
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    tone: 'blue',
    items: ['Supabase'],
  },
  {
    id: 'tools',
    category: 'Tools',
    tone: 'pink',
    items: ['Git / GitHub', 'Vercel', 'Figma', 'Illustrator', 'Photoshop', 'Notion'],
  },
];

export function SkillsSection() {
  return (
    <div className="w-full bg-[#FCD503]">
      <SectionTitle title="SKILLS">
      <div className="mx-auto flex w-full max-w-300 flex-col gap-4 px-4 sm:px-6">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className="flex flex-col gap-3 rounded-2xl bg-[#FCF9E3] px-5 py-5 sm:px-7 md:flex-row md:items-center md:gap-6 md:py-6"
          >
            <div className="flex shrink-0 items-center gap-2 text-base font-semibold text-slate-900 md:w-32">
              <span className="h-2 w-2 rounded-full bg-slate-900" aria-hidden="true" />
              <span>{group.category}</span>
            </div>

    
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className={`rounded-full px-4 py-2 text-sm font-medium leading-none cursor-default ${BADGE_STYLES[group.tone]}`}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      </SectionTitle>
    </div>
  );
}