import { FaInstagram, FaBehance, FaXTwitter, FaThreads, FaPinterestP, FaFacebookF, FaLinkedinIn } from 'react-icons/fa6'
import { SiLinktree } from 'react-icons/si'

// Social network → icon + label, used for team member links
export const SOCIAL_NETWORKS = {
  instagram: { icon: FaInstagram, label: 'Instagram' },
  behance: { icon: FaBehance, label: 'Behance' },
  x: { icon: FaXTwitter, label: 'X' },
  threads: { icon: FaThreads, label: 'Threads' },
  pinterest: { icon: FaPinterestP, label: 'Pinterest' },
  facebook: { icon: FaFacebookF, label: 'Facebook' },
  linkedin: { icon: FaLinkedinIn, label: 'LinkedIn' },
  linktree: { icon: SiLinktree, label: 'Linktree' },
}
