import type {Metadata} from 'next';import './globals.css';import './contact-link-icons.css';
export const metadata:Metadata={title:'Juliana Coimbra | Psicóloga em Parauapebas',description:'Psicoterapia para desenvolver equilíbrio emocional, autoconfiança e uma vida mais leve. CRP 10/07182.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
