import Navbar from '../../src/components/Navbar'
import AssistantWidget from '../../src/components/AssistantWidget'
import SquadPill from '../../src/components/SquadPill'
import CustomCursor from '../../src/components/CustomCursor'

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>{children}</main>
      <SquadPill />
      <AssistantWidget />
      <CustomCursor />
    </div>
  )
}
