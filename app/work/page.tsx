import { PageIntro } from '@/components/PageIntro';
import { ProjectShowcase } from '@/features/projects/ProjectShowcase';
import { Conversion } from '@/components/Conversion';
export const metadata={title:'Our work'};
export default function Work(){return <><PageIntro eyebrow="Selected work" title="Ideas made" accent="real." description="Explore my projects, their purpose and the capabilities behind each build."/><ProjectShowcase/><Conversion/></>}
