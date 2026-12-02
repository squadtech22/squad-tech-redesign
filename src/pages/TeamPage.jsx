'use client'

import PageHero from '../components/PageHero'
import TeamSection from '../components/TeamSection'
import Footer from '../components/Footer'

export default function TeamPage() {
  return (
    <div>
      <PageHero
        eyebrow="Our Team"
        title="The People Behind"
        titleAccent="Squad Tech Solution"
        subtitle="Meet the specialists who plan, build, create and report on your account — the squad that puts the work up first."
        breadcrumbs={[{ label: 'Team' }]}
      />
      <TeamSection />
      <Footer />
    </div>
  )
}
