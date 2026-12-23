import { PageIntro } from '@/components/PageIntro';
import { BuildLab } from '@/features/build-lab/BuildLab';
import { Conversion } from '@/components/Conversion';
export const metadata={title:'Build Lab'};
export default function Lab(){return <><PageIntro eyebrow="The Build Lab" title="Make it" accent="yours." description="Customize a sample website in real time, compare a redesign and carry your concept into a project inquiry."/><BuildLab/><Conversion title="Ready to make it real?"/></>}
