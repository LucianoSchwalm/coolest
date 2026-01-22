import { useTranslations } from 'next-intl';

export default function ContactPage() {
  return (
    <div style={{ padding: '4rem 5%', textAlign: 'center', backgroundColor: '#fff', minHeight: '60vh' }}>
      <h1 style={{ color: 'var(--color-blue)', fontSize: '3rem', marginBottom: '2rem' }}>CONTATO</h1>
      <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>PRONTA PARA O PRIMEIRO PASSO?</p>
      
      {/* Tally Embed Placeholder */}
      <div style={{ width: '100%', height: '400px', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
        <p style={{ color: '#888' }}>[Tally Form Embed Placeholder]</p>
      </div>
    </div>
  );
}
