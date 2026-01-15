import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { useNavigate } from 'react-router-dom';

function HeroBanner() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-br from-primary/10 via-background to-primary/5 py-16 md:py-24">
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6 leading-tight">
            {t('heroTitle')}
          </h1>
          <p className="text-muted text-lg md:text-xl mb-8 leading-relaxed">
            {t('heroSubtitle')}
          </p>
          <Button variant="primary" size="lg" onClick={()=>navigate('/shop')}>
            {t('heroButton')}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default HeroBanner;
