import type { AttireLookId } from '@/components/ui/AttireMannequins';

export type InviteSide = 'vasu' | 'vasu-sangeet' | 'riddhi';

export type SectionId =
  | 'entrance'
  | 'hero'
  | 'day-one'
  | 'day-two'
  | 'venue'
  | 'family-rsvp'
  | 'finale';

export interface CoupleInfo {
  readonly groom: {
    readonly firstName: string;
    readonly fullName: string;
    readonly parents: string;
  };
  readonly bride: {
    readonly firstName: string;
    readonly fullName: string;
    readonly parents: string;
  };
  readonly hashtag: string;
  readonly themeTitle: string;
}

export interface WeddingDateSummary {
  readonly displayDates: string;
  readonly isoDates: readonly [string, string];
  readonly city: string;
  readonly state: string;
  readonly country: string;
  readonly fullLocation: string;
}

export interface DressCodeSwatch {
  readonly name: string;
  readonly hex: string;
  readonly accentHex?: string;
}

export interface CeremonyEvent {
  readonly id: string;
  readonly day: 1 | 2;
  readonly name: string;
  readonly dateLabel: string;
  readonly timeLabel: string;
  readonly venueName: string;
  readonly googleMapsUrl: string;
  readonly dressCodeSummary: string;
  readonly attireLook: AttireLookId;
  readonly gentlemanOptions: readonly DressCodeSwatch[];
  readonly ladyOptions: readonly DressCodeSwatch[];
  readonly defaultGentlemanIndex?: number;
  readonly defaultLadyIndex?: number;
  readonly illustrationSrc: string;
  readonly illustrationAlt: string;
  readonly highlightTag: string;
  readonly highlights: readonly string[];
  readonly gentlemenAttire?: string;
  readonly ladiesAttire?: string;
  readonly description?: string;
}

export interface VenueDetails {
  readonly id: string;
  readonly dayLabel: string;
  readonly ceremoniesLabel: string;
  readonly name: string;
  readonly addressLines: readonly string[];
  readonly city: string;
  readonly googleMapsUrl: string;
  readonly embedQuery: string;
}

export interface WeddingSectionMeta {
  readonly id: SectionId;
  readonly order: number;
  readonly label: string;
  readonly status: 'complete' | 'scaffolded' | 'planned';
}

export interface SideScheduleConfig {
  readonly side: InviteSide;
  readonly displayDates: string;
  readonly countdownStartIso: string;
  readonly calendarDates: string;
  readonly dayOneEvents: readonly CeremonyEvent[];
  readonly dayTwoEvents: readonly CeremonyEvent[];
  readonly venues: readonly VenueDetails[];
}

export interface WeddingData {
  readonly couple: CoupleInfo;
  readonly scheduleMeta: WeddingDateSummary;
  readonly dayOneEvents: readonly CeremonyEvent[];
  readonly dayTwoEvents: readonly CeremonyEvent[];
  readonly riddhiDayTwoEvents: readonly CeremonyEvent[];
  readonly venues: readonly VenueDetails[];
  readonly riddhiVenues: readonly VenueDetails[];
  readonly sections: readonly WeddingSectionMeta[];
}
