interface TeamImage {
  src: string;
  size: number;
}

interface TeamLink {
  text: string;
  href: string;
}

interface TeamBirthday {
  year: number;
  month: number;
  day: number;
}

export interface TeamMember {
  name: string;
  description?: string;
  birthday?: TeamBirthday;
  experience?: {
    title: string;
    badge: string;
  };
  badge?: string;
  image: TeamImage;
  links?: TeamLink[];
  join?: boolean;
  spin?: boolean;
}

export interface TeamContent {
  title: string;
  subtitle: string;
  cofounder: {
    label: string;
    href: string;
    title: string;
    description: string;
    example: {
      href: string;
      text: string;
      source: {
        label: string;
        href: string;
      };
    };
  };
  members: TeamMember[];
  contact: string;
  note: string;
}

export interface HomePageContent {
  title: string;
  description: string;
  video: {
    src: string;
    thumbnail: string;
    button: {
      label: string;
    };
  };
  storyButton: {
    label: string;
  };
  logo: {
    title: string;
    src: string;
  };
  jamButton: {
    enable: string;
    disable: string;
    image: string;
  };
  projects: {
    title: string;
    description: string;
    criticism: string;
    items: {
      title: string;
      subtitle: string;
    }[];
  };
}

export interface TestimonialsContent {
  title: string;
  items: {
    name: string;
    text: string;
  }[];
  chatBox: {
    title: string;
    items: {
      text: string;
    }[];
  };
  prev: string;
  next: string;
}

export interface CountdownContent {
  title: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}
