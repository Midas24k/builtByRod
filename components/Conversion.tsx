import Link from 'next/link';
export function Conversion({title='Have a project in mind?'}:{title?:string}){
 return <section className="conversion wrap"><div><h2>{title}</h2><p>Tell me what you want to create. Let’s figure out the right next step.</p></div><Link className="btn" href="/start/">Start a project</Link></section>
}
