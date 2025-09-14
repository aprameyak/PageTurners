export const COLORS = {
  primary: '#6366f1',
  primaryDark: '#4f46e5',
  primaryLight: '#a5b4fc',
  secondary: '#10b981',
  secondaryDark: '#059669',
  secondaryLight: '#6ee7b7',
  accent: '#f59e0b',
  accentDark: '#d97706',
  accentLight: '#fbbf24',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  white: '#ffffff',
  black: '#000000',
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  background: '#f8fafc',
  surface: '#ffffff',
  text: {
    primary: '#1f2937',
    secondary: '#6b7280',
    tertiary: '#9ca3af',
    inverse: '#ffffff',
  },
  border: '#e5e7eb',
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  xxxxl: 32,
};

export const FONT_WEIGHTS = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  full: 9999,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6.27,
    elevation: 10,
  },
};

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};

export const API_ENDPOINTS = {
  // Firebase endpoints would go here
  books: '/books',
  clubs: '/clubs',
  comments: '/comments',
  votes: '/votes',
  users: '/users',
};

export const STORAGE_KEYS = {
  user: 'user',
  books: 'books',
  clubs: 'clubs',
  comments: 'comments',
  readingProgress: 'readingProgress',
  bookVotings: 'bookVotings',
  settings: 'settings',
};

export const NOTIFICATION_TYPES = {
  meetingReminder: 'meeting_reminder',
  newComment: 'new_comment',
  votingDeadline: 'voting_deadline',
  clubInvite: 'club_invite',
};

export const BOOK_GENRES = [
  'Fiction',
  'Non-Fiction',
  'Mystery',
  'Romance',
  'Science Fiction',
  'Fantasy',
  'Thriller',
  'Biography',
  'History',
  'Self-Help',
  'Memoir',
  'Poetry',
  'Drama',
  'Comedy',
  'Adventure',
  'Horror',
  'Young Adult',
  'Children',
  'Business',
  'Philosophy',
  'Religion',
  'Art',
  'Music',
  'Travel',
  'Cooking',
  'Health',
  'Fitness',
  'Education',
  'Technology',
  'Other',
];

export const CLUB_TYPES = {
  public: 'public',
  private: 'private',
  inviteOnly: 'invite_only',
};

export const MEETING_FREQUENCIES = {
  weekly: 'weekly',
  biweekly: 'biweekly',
  monthly: 'monthly',
  quarterly: 'quarterly',
  custom: 'custom',
};
