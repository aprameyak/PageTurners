// Core types for the PageTurners app

export interface Book {
  id: string;
  title: string;
  author: string;
  pages: number;
  progress?: number;
  isbn?: string;
  coverUrl?: string;
  description?: string;
  genre?: string;
  publishedYear?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  joinedClubs: string[];
  readingProgress: { [bookId: string]: number };
}

export interface Club {
  id: string;
  name: string;
  description?: string;
  members: string[];
  currentBook?: Book;
  nextMeeting?: Date;
  createdBy: string;
  createdAt: Date;
  isPrivate: boolean;
  inviteCode?: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: Date;
  bookId: string;
  chapter?: number;
  likes: string[];
}

export interface Vote {
  id: string;
  bookId: string;
  userId: string;
  clubId: string;
  timestamp: Date;
}

export interface BookVoting {
  id: string;
  clubId: string;
  books: Book[];
  votes: Vote[];
  deadline: Date;
  isActive: boolean;
  winner?: string;
}

export interface ReadingProgress {
  userId: string;
  bookId: string;
  currentPage: number;
  totalPages: number;
  lastUpdated: Date;
  notes?: string;
}

export interface Meeting {
  id: string;
  clubId: string;
  date: Date;
  location?: string;
  agenda?: string;
  attendees: string[];
  discussionPoints?: string[];
}

// Navigation types
export type RootTabParamList = {
  Progress: undefined;
  Discuss: { bookId?: string };
  Clubs: undefined;
  Vote: { clubId?: string };
};

// Component prop types
export interface BookCardProps {
  book: Book;
  onPress: (book: Book) => void;
  showProgress?: boolean;
}

export interface ClubCardProps {
  club: Club;
  onPress: (club: Club) => void;
}

export interface CommentProps {
  comment: Comment;
  onLike: (commentId: string) => void;
  isLiked: boolean;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Form types
export interface CreateClubForm {
  name: string;
  description: string;
  isPrivate: boolean;
}

export interface JoinClubForm {
  inviteCode: string;
}

export interface AddCommentForm {
  text: string;
  bookId: string;
  chapter?: number;
}
