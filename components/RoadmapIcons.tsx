import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const baseClassName = "h-5 w-5 md:h-[22px] md:w-[22px]";

function SvgIcon({ className = "", children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${baseClassName} ${className}`}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function TargetIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M22 12h-3M12 22v-3M2 12h3" />
    </SvgIcon>
  );
}

export function MentorIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.8 19c.8-3 2.6-4.8 5.2-4.8S13.4 16 14.2 19" />
      <path d="M16.5 8.5h3.2M16.5 12h4.2M17 15.5h2.8" />
    </SvgIcon>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="4" y="5" width="16" height="15" rx="3" />
      <path d="M8 3v4M16 3v4M4 10h16" />
      <path d="M8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17h.01M12 17h.01" />
    </SvgIcon>
  );
}

export function ChecklistDocIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7.5 3.5Z" />
      <path d="M14 3.5V8h4" />
      <path d="m8.8 12.8 1.2 1.2 2.2-2.4M14.2 13h1.8M8.8 17l1.2 1.1 2.2-2.3M14.2 17.2h1.8" />
    </SvgIcon>
  );
}

export function TimelineIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5V12l3 2" />
      <path d="M4 20c2.3-1.4 4.8-2.1 8-2.1s5.7.7 8 2.1" />
    </SvgIcon>
  );
}

export function LanguageIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M5.5 5h13A2.5 2.5 0 0 1 21 7.5v5a2.5 2.5 0 0 1-2.5 2.5H12l-4.2 3v-3H5.5A2.5 2.5 0 0 1 3 12.5v-5A2.5 2.5 0 0 1 5.5 5Z" />
      <path d="M8 9h4M10 9c-.4 2-1.4 3.3-3 4M9.8 11.5c.8.8 1.7 1.3 2.7 1.5M15 13l1.4-4 1.4 4M15.5 11.7h1.8" />
    </SvgIcon>
  );
}

export function PortfolioIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="4" y="7" width="16" height="12" rx="2.4" />
      <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" />
      <path d="M4 12h16M10 12v1.6h4V12" />
    </SvgIcon>
  );
}

export function FolderIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H10l2 2.2h5.5A2.5 2.5 0 0 1 20 9.7v6.8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5Z" />
    </SvgIcon>
  );
}

export function MicrophoneIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="9" y="3.5" width="6" height="10" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5M8.5 20.5h7" />
    </SvgIcon>
  );
}

export function ReviewIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="10.5" cy="10.5" r="5.8" />
      <path d="m15 15 4.5 4.5" />
      <path d="M8.2 10.7 10 12.4l3-3.6" />
    </SvgIcon>
  );
}

export function DocumentIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M7.5 3.5H14l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7.5 3.5Z" />
      <path d="M14 3.5V8h4M9 12h6M9 15.5h6M9 19h3.5" />
    </SvgIcon>
  );
}

export function PeopleIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="9" cy="8" r="3" />
      <circle cx="16.5" cy="9" r="2.4" />
      <path d="M3.5 19c.8-3 2.6-4.8 5.5-4.8s4.7 1.8 5.5 4.8" />
      <path d="M14.5 15.2c2.1.2 3.6 1.4 4.5 3.8" />
    </SvgIcon>
  );
}

export function UniversityIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M4 9.5 12 5l8 4.5" />
      <path d="M6 10.5h12M7 10.5V17M11 10.5V17M15 10.5V17M19 20H5M6 17h12v3H6z" />
    </SvgIcon>
  );
}

export function CalendarCheckIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="4" y="5" width="16" height="15" rx="3" />
      <path d="M8 3v4M16 3v4M4 10h16" />
      <path d="m8.5 15.5 2 2 4.5-5" />
    </SvgIcon>
  );
}

export function InterviewIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M5.8 5h8.4A2.8 2.8 0 0 1 17 7.8v3.4a2.8 2.8 0 0 1-2.8 2.8H10l-3.2 2.5V14h-1A2.8 2.8 0 0 1 3 11.2V7.8A2.8 2.8 0 0 1 5.8 5Z" />
      <path d="M16.5 10H18a3 3 0 0 1 3 3v2.2a3 3 0 0 1-3 3h-.5V21l-3-2.8h-2.2" />
      <path d="M7.5 9.5h5" />
    </SvgIcon>
  );
}

export function PassportIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="7" y="3.5" width="10" height="17" rx="2" />
      <circle cx="12" cy="11" r="2.8" />
      <path d="M9.5 16.5h5M9.5 6.5h5M9.2 11h5.6M12 8.2c.8.7 1.2 1.6 1.2 2.8s-.4 2.1-1.2 2.8M12 8.2c-.8.7-1.2 1.6-1.2 2.8s.4 2.1 1.2 2.8" />
    </SvgIcon>
  );
}

export function HouseIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="m4 11 8-6.5 8 6.5" />
      <path d="M6 10v9.5h12V10" />
      <path d="M10 19.5v-5h4v5" />
    </SvgIcon>
  );
}

export function EuroSupportIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M15.5 8.5a4.3 4.3 0 0 0-3.2-1.3c-2.5 0-4.3 1.9-4.3 4.8s1.8 4.8 4.3 4.8a4.3 4.3 0 0 0 3.2-1.3" />
      <path d="M6.8 11h6.5M6.8 13h6" />
    </SvgIcon>
  );
}

export function BankCardIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M4 9.5 12 5l8 4.5" />
      <path d="M6 10.5h12M7 10.5V15M11 10.5V15M15 10.5V15M5.5 17.5h13" />
      <rect x="6" y="18" width="12" height="3" rx="1" />
    </SvgIcon>
  );
}

export function SimTransportIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M7 4h6l4 4v11a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19Z" />
      <path d="M13 4v4h4M9.5 11h5M9.5 14h2" />
      <path d="M4 16.5h3M17 16.5h3M5.2 19.2 7 17.4M18.8 19.2 17 17.4" />
    </SvgIcon>
  );
}

export function CalendarSupportIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="4" y="5" width="16" height="14" rx="3" />
      <path d="M8 3v4M16 3v4M4 10h16" />
      <path d="M8 15h1.8M8 13h1.8" />
      <path d="M13 15.8c.6.6 1.4 1 2.2 1 1.4 0 2.5-1.1 2.5-2.5s-1.1-2.5-2.5-2.5c-.8 0-1.6.4-2.2 1" />
    </SvgIcon>
  );
}

export function QuestionIcon(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M9.8 9.5a2.4 2.4 0 0 1 4.6 1c0 1.8-2.4 2-2.4 3.8" />
      <path d="M12 17.5h.01" />
    </SvgIcon>
  );
}

export const iconMap = {
  target: TargetIcon,
  mentor: MentorIcon,
  calendar: CalendarIcon,
  checklistDocument: ChecklistDocIcon,
  timeline: TimelineIcon,
  language: LanguageIcon,
  portfolio: PortfolioIcon,
  folder: FolderIcon,
  microphone: MicrophoneIcon,
  review: ReviewIcon,
  document: DocumentIcon,
  people: PeopleIcon,
  university: UniversityIcon,
  calendarCheck: CalendarCheckIcon,
  interview: InterviewIcon,
  passport: PassportIcon,
  house: HouseIcon,
  euroSupport: EuroSupportIcon,
  bankCard: BankCardIcon,
  simTransport: SimTransportIcon,
  calendarSupport: CalendarSupportIcon,
  question: QuestionIcon,
} as const;

export type RoadmapIconSlug = keyof typeof iconMap;
