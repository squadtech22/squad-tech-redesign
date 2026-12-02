import { FaInstagram, FaBehance, FaXTwitter, FaThreads, FaPinterestP, FaFacebookF, FaLinkedinIn, FaMedium, FaGlobe, FaBook } from 'react-icons/fa6'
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
  medium: { icon: FaMedium, label: 'Medium' },
  website: { icon: FaGlobe, label: 'Personal Website' },
  books: { icon: FaBook, label: 'Books' },
}
