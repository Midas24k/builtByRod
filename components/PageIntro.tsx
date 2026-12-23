export function PageIntro({eyebrow,title,accent,description}:{eyebrow:string;title:string;accent:string;description:string}){
 return <section className="page-intro wrap"><p className="eyebrow">{eyebrow}</p><h1>{title} <em>{accent}</em></h1><p>{description}</p></section>
}
