import type { StaticImageData } from 'next/image';

// API Types
export interface ApiError {
  message: string;
  detail?: string;
  code?: string;
  status?: number;
  errors?: Record<string, string[]>;
}

// State Types
export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface AsyncState<T = unknown, E = ApiError> {
  data: T | null;
  loading: LoadingState;
  error: E | null;
}

// User Types
export interface User {
  id: number;
  username: string;
  email: string;
  display_name: string;
  status: string;
  user_registered: string;
  roles: string[];
}

export type UserRole = 'admin' | 'student' | 'instructor' | 'teacher';

// Auth Types
export interface AuthState extends AsyncState<User> {
  token: string | null;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  first_name: string;
  last_name: string;
  username: string;
  password: string;
  email: string;
  role: 'student' | 'teacher';
  group_code?: string;
  level?: string;
  class_year?: string;
  institution?: string;
  how_learned?: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: User;
}

// UI Types
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'icon'
  | 'tab'
  | 'tab-outline';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'full' | 'icon' | 'tab';

export interface FeatureCardProps {
  title: string;
  description: string;
}

// Common Section Types
export interface SectionTitle {
  title: string;
  highlightText: string;
}

export interface SectionHeaderProps {
  title: SectionTitle;
  description?: string;
  className?: string;
}

export interface HeroCardItem {
  icon: React.ReactNode;
  text: string;
  id: string;
}

export interface HeroSectionProps {
  title: string;
  highlightText?: string;
  subtitle?: string;
  cards?: HeroCardItem[];
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  hideButton?: boolean;
  className?: string;
}

// Info Card Types
export interface InfoCardProps {
  icon: React.ReactNode;
  text: string;
  className?: string;
}

export interface ImageCardProps {
  imageSrc: string | StaticImageData;
  imageAlt: string;
  title: string;
  description: string;
  className?: string;
}

export interface HabitsSectionCard {
  id: string;
  imageSrc: string | StaticImageData;
  imageAlt: string;
  title: string;
  description: string;
}

export interface HabitsSectionProps {
  title: SectionTitle;
  headerTitle?: SectionTitle;
  headerDescription?: string;
  description: string;
  cards: HabitsSectionCard[];
  className?: string;
}

// Carousel Types
export interface CarouselProps {
  children: React.ReactNode[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showNavigation?: boolean;
  className?: string;
  slideClassName?: string;
  onSlideChange?: (index: number) => void;
}

export interface CarouselRef {
  goToNext: () => void;
  goToPrev: () => void;
  goToSlide: (index: number) => void;
  currentIndex: number;
}

export interface CarouselNavButtonProps {
  direction: 'prev' | 'next';
  onClick: () => void;
  className?: string;
}

export interface CarouselDotsProps {
  total: number;
  current: number;
  onSelect: (index: number) => void;
  className?: string;
}

export interface EnvironmentCardProps {
  shadowIcon?: React.ReactNode;
  title: string;
  description: string;
  linkHref?: string;
  statusText: string;
  className?: string;
  status: string;
}

export interface TeamMemberProps {
  id: string;
  name: string;
  role: string;
  bio?: string;
  imageSrc: string | StaticImageData;
  onClick?: () => void;
  className?: string;
}

export interface TeamSectionProps {
  title: SectionTitle;
  description: string;
  members: TeamMemberProps[];
  className?: string;
}

export interface GrantSectionProps {
  title: SectionTitle;
  paragraphs: string[];
  className?: string;
}

export interface BannerProps {
  title: string;
  description: string;
  buttonText: string;
  onButtonClick?: () => void;
  hideButton?: boolean;
  className?: string;
}

// Updates API Types
export type UpdateType = 'all' | 'news' | 'podcasts' | 'events';

export interface GetUpdatesParams {
  limit?: number;
  offset?: number;
  type?: UpdateType;
  search?: string;
}

export interface UpdateItemImage {
  thumbnail: string;
  medium: string;
  large: string;
  full: string;
  alt_text: string;
}

export interface UpdateItemAuthor {
  id: number;
  name: string;
  avatar_url: string | null;
}

export interface UpdateItem {
  id: number;
  type: UpdateType;
  title: string;
  excerpt: string;
  author: UpdateItemAuthor;
  date: string;
  formatted_date: string;
  image: UpdateItemImage;
  cta_text: string;
  link: string;
}

export interface PaginationMeta {
  total: number;
  limit: number;
  offset: number;
  total_pages: number;
  current_page: number;
  has_next: boolean;
  has_previous: boolean;
}

export interface GetUpdatesResponse {
  items: UpdateItem[];
  pagination: PaginationMeta;
}

// Generic Pill Tabs Types (Reusable)
export interface PillTab<T extends string = string> {
  id: T;
  label: string;
  icon?: React.ReactNode | ((isActive: boolean) => React.ReactNode);
}

export interface PillTabsProps<T extends string = string> {
  tabs: PillTab<T>[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  className?: string;
  variant?: 'default' | 'expanded';
}
