import {
  BookOpen,
  Briefcase,
  Cake,
  Coffee,
  Dices,
  Flower2,
  Gem,
  Gift,
  GraduationCap,
  Heart,
  HeartHandshake,
  Leaf,
  Library,
  Map,
  MessageCircleHeart,
  NotebookPen,
  Palette,
  PartyPopper,
  PawPrint,
  PenLine,
  Search,
  Shuffle,
  Smile,
  Sparkle,
  Sparkles,
  Star,
  Target,
  TreePine,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react'

export type Choice = { label: string; description?: string; icon: LucideIcon }

export const relationships: Choice[] = [
  { label: 'Family', description: 'A parent, sibling, relative or family member', icon: Users },
  { label: 'Friend', description: 'A close friend or someone you know well', icon: Smile },
  { label: 'Crush', description: 'Someone you like and want to impress', icon: Sparkle },
  { label: 'Partner', description: "Someone you're in a relationship with", icon: Heart },
  { label: 'Classmate', description: 'Someone from school or university', icon: GraduationCap },
  { label: 'Colleague', description: 'Someone you work with', icon: Briefcase },
  { label: 'Other', description: 'Tell us who they are', icon: HeartHandshake },
]

export const romanticRelationships = new Set(['Crush', 'Partner'])

export const vibes: Choice[] = [
  { label: 'Non-romantic', description: 'Thoughtful and casual', icon: Leaf },
  { label: 'Flirty', description: 'A subtle hint without going too far', icon: Sparkles },
  { label: 'Romantic', description: 'Clearly meaningful and romantic', icon: Heart },
]

export const occasions: Choice[] = [
  { label: 'Birthday', icon: Cake },
  { label: 'Christmas', icon: TreePine },
  { label: 'Graduation', icon: GraduationCap },
  { label: 'Achievement', icon: Trophy },
  { label: 'Thank you', icon: Flower2 },
  { label: 'Just because', icon: Sparkles },
  { label: 'Celebration', icon: PartyPopper },
  { label: 'Other', icon: PenLine },
]

export const budgets = ['Under £20', '£20–£50', '£50–£100', '£100+']

export type GiftIdea = { icon: LucideIcon; title: string; why: string }
export type GiftSet = { icon: LucideIcon; title: string; description: string; ideas: GiftIdea[] }

export const demoGiftSets: GiftSet[] = [
  {
    icon: Target,
    title: 'Perfect Match',
    description: 'The strongest matches for their interests and your occasion.',
    ideas: [
      {
        icon: BookOpen,
        title: 'A beautifully curated book or reading set',
        why: 'It connects directly with what they love and feels personal without being generic.',
      },
      {
        icon: Gift,
        title: 'A personalised hobby gift',
        why: 'Built around one of their strongest interests, rather than simply picking a popular product.',
      },
      {
        icon: Gem,
        title: 'A premium version of something they already enjoy',
        why: 'A thoughtful upgrade can feel surprisingly personal.',
      },
    ],
  },
  {
    icon: MessageCircleHeart,
    title: 'Thoughtful',
    description: 'Gifts that show you paid attention.',
    ideas: [
      {
        icon: NotebookPen,
        title: 'A personalised keepsake',
        why: 'A small detail can turn an ordinary gift into something memorable.',
      },
      {
        icon: Coffee,
        title: 'A cosy everyday favourite',
        why: 'Useful, personal and easy to enjoy again and again.',
      },
      {
        icon: Library,
        title: 'A book picked around their taste',
        why: 'Giftr can use genres, authors and interests to narrow the choice.',
      },
    ],
  },
  {
    icon: PartyPopper,
    title: 'Fun',
    description: 'Gifts that are meant to make them smile.',
    ideas: [
      {
        icon: Dices,
        title: 'A clever game or puzzle',
        why: 'Great for someone who enjoys a challenge or doing something together.',
      },
      {
        icon: PawPrint,
        title: 'Something inspired by a favourite animal or hobby',
        why: 'A playful connection to something they already love.',
      },
      {
        icon: Palette,
        title: 'A creative activity',
        why: 'An experience or kit can be more memorable than another object.',
      },
    ],
  },
  {
    icon: Shuffle,
    title: 'Unexpected',
    description: 'Less obvious ideas that still make sense.',
    ideas: [
      { icon: Map, title: 'A small experience', why: 'A new activity can turn the gift into a memory.' },
      {
        icon: Search,
        title: 'A mystery-inspired surprise',
        why: 'Especially useful when they enjoy stories, puzzles or discovery.',
      },
      {
        icon: Star,
        title: 'A wildcard from a secondary interest',
        why: 'Giftr looks beyond their biggest hobby to find something they may not expect.',
      },
    ],
  },
]
