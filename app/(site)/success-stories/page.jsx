import SuccessStoriesPage from '../../../src/pages/SuccessStoriesPage'

export const metadata = {
  title: 'Success Stories',
  description: 'Real client projects behind our reviews: what our clients needed, what we built, and the results.',
  alternates: { canonical: '/success-stories' },
}

export default function Page() {
  return <SuccessStoriesPage />
}
