import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { useNavigate } from 'react-router-dom';

function HeroBanner() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-20 md:py-32">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1000px] opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-screen filter blur-[128px]"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary rounded-full mix-blend-screen filter blur-[128px]"></div>
      </div>

      <Container>
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-sm font-medium mb-6 tracking-wide uppercase text-primary-light">
            New Collection
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
            {t('heroTitle')}
          </h1>
          <p className="text-slate-300 text-lg md:text-2xl mb-10 leading-relaxed font-light max-w-2xl mx-auto">
            {t('heroSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" className="w-full sm:w-auto px-8" onClick={()=>navigate('/shop')}>
              {t('heroButton')}
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 border-white/30 text-white hover:bg-white hover:text-slate-900" onClick={()=>navigate('/shop')}>
              Explore Trending
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroBanner;
