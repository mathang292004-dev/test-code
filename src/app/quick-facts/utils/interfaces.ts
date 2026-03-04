export interface IStatsCardData {
  id: number;
  title: string;
  value: string;
  yearPeriod?: string;
  subtitle: string;
}

export interface IFoundation {
  id: number;
  text: string;
}

export interface IFoundationsListProps {
  title?: string;
  foundations?: IFoundation[];
  className?: string;
}

export interface IAiSupportData {
  id: number;
  title: string;
  subtitle: string;
  features: string[];
  icon: 'AiIcon1' | 'AiIcon2';
}

export interface ITeamMember {
  id: number;
  name: string;
  role: string;
  education: string;
  bio: string;
  image: string;
}

export interface IFacultyMember {
  id: number;
  name: string;
  field: string;
  university: string;
  image: string | import('next/image').StaticImageData;
}
