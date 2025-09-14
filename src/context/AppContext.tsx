import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Book, Club, Comment, ReadingProgress, BookVoting } from '../../types';

// State interface
interface AppState {
  user: User | null;
  books: Book[];
  clubs: Club[];
  comments: Comment[];
  readingProgress: ReadingProgress[];
  bookVotings: BookVoting[];
  isLoading: boolean;
  error: string | null;
}

// Action types
type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_BOOKS'; payload: Book[] }
  | { type: 'ADD_BOOK'; payload: Book }
  | { type: 'UPDATE_BOOK'; payload: Book }
  | { type: 'SET_CLUBS'; payload: Club[] }
  | { type: 'ADD_CLUB'; payload: Club }
  | { type: 'UPDATE_CLUB'; payload: Club }
  | { type: 'SET_COMMENTS'; payload: Comment[] }
  | { type: 'ADD_COMMENT'; payload: Comment }
  | { type: 'SET_READING_PROGRESS'; payload: ReadingProgress[] }
  | { type: 'UPDATE_READING_PROGRESS'; payload: ReadingProgress }
  | { type: 'SET_BOOK_VOTINGS'; payload: BookVoting[] }
  | { type: 'ADD_VOTE'; payload: { votingId: string; vote: any } };

// Initial state
const initialState: AppState = {
  user: null,
  books: [],
  clubs: [],
  comments: [],
  readingProgress: [],
  bookVotings: [],
  isLoading: false,
  error: null,
};

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_BOOKS':
      return { ...state, books: action.payload };
    case 'ADD_BOOK':
      return { ...state, books: [...state.books, action.payload] };
    case 'UPDATE_BOOK':
      return {
        ...state,
        books: state.books.map(book =>
          book.id === action.payload.id ? action.payload : book
        ),
      };
    case 'SET_CLUBS':
      return { ...state, clubs: action.payload };
    case 'ADD_CLUB':
      return { ...state, clubs: [...state.clubs, action.payload] };
    case 'UPDATE_CLUB':
      return {
        ...state,
        clubs: state.clubs.map(club =>
          club.id === action.payload.id ? action.payload : club
        ),
      };
    case 'SET_COMMENTS':
      return { ...state, comments: action.payload };
    case 'ADD_COMMENT':
      return { ...state, comments: [...state.comments, action.payload] };
    case 'SET_READING_PROGRESS':
      return { ...state, readingProgress: action.payload };
    case 'UPDATE_READING_PROGRESS':
      return {
        ...state,
        readingProgress: state.readingProgress.map(progress =>
          progress.userId === action.payload.userId && progress.bookId === action.payload.bookId
            ? action.payload
            : progress
        ),
      };
    case 'SET_BOOK_VOTINGS':
      return { ...state, bookVotings: action.payload };
    case 'ADD_VOTE':
      return {
        ...state,
        bookVotings: state.bookVotings.map(voting =>
          voting.id === action.payload.votingId
            ? { ...voting, votes: [...voting.votes, action.payload.vote] }
            : voting
        ),
      };
    default:
      return state;
  }
};

// Context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  // Helper functions
  getUserProgress: (bookId: string) => ReadingProgress | undefined;
  getClubMembers: (clubId: string) => User[];
  getBookComments: (bookId: string) => Comment[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from AsyncStorage on app start
  useEffect(() => {
    loadStoredData();
  }, []);

  const loadStoredData = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const storedUser = await AsyncStorage.getItem('user');
      const storedBooks = await AsyncStorage.getItem('books');
      const storedClubs = await AsyncStorage.getItem('clubs');
      const storedComments = await AsyncStorage.getItem('comments');
      const storedProgress = await AsyncStorage.getItem('readingProgress');
      const storedVotings = await AsyncStorage.getItem('bookVotings');

      if (storedUser) {
        dispatch({ type: 'SET_USER', payload: JSON.parse(storedUser) });
      }
      if (storedBooks) {
        dispatch({ type: 'SET_BOOKS', payload: JSON.parse(storedBooks) });
      }
      if (storedClubs) {
        dispatch({ type: 'SET_CLUBS', payload: JSON.parse(storedClubs) });
      }
      if (storedComments) {
        dispatch({ type: 'SET_COMMENTS', payload: JSON.parse(storedComments) });
      }
      if (storedProgress) {
        dispatch({ type: 'SET_READING_PROGRESS', payload: JSON.parse(storedProgress) });
      }
      if (storedVotings) {
        dispatch({ type: 'SET_BOOK_VOTINGS', payload: JSON.parse(storedVotings) });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load stored data' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Helper functions
  const getUserProgress = (bookId: string): ReadingProgress | undefined => {
    if (!state.user) return undefined;
    return state.readingProgress.find(
      progress => progress.userId === state.user!.id && progress.bookId === bookId
    );
  };

  const getClubMembers = (clubId: string): User[] => {
    const club = state.clubs.find(c => c.id === clubId);
    if (!club) return [];
    // In a real app, you'd fetch user details from the user IDs
    return [];
  };

  const getBookComments = (bookId: string): Comment[] => {
    return state.comments.filter(comment => comment.bookId === bookId);
  };

  const contextValue: AppContextType = {
    state,
    dispatch,
    getUserProgress,
    getClubMembers,
    getBookComments,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
