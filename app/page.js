import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Summary from '@/components/Summary'
import AuditSection from '@/components/AuditSection'
import CompetitiveSection from '@/components/CompetitiveSection'
import SeoSection from '@/components/SeoSection'
import ContentSection from '@/components/ContentSection'
import KpiSection from '@/components/KpiSection'
import ForecastSection from '@/components/ForecastSection'
import DashboardSection from '@/components/DashboardSection'
import CtaSection from '@/components/CtaSection'

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <Summary />
      <AuditSection />
      <CompetitiveSection />
      <SeoSection />
      <ContentSection />
      <KpiSection />
      <ForecastSection />
      <DashboardSection />
      <CtaSection />
    </>
  )
}
