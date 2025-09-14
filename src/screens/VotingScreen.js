import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Book, BookVoting, Vote } from '../../types';
import { format, formatDistanceToNow } from 'date-fns';

export default function VotingScreen(): JSX.Element {
  const { state, dispatch } = useApp();
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Mock voting session - in real app, this would come from state
  const mockVoting: BookVoting = {
    id: 'voting1',
    clubId: 'club1',
    books: [
      {
        id: 'book1',
        title: 'Atomic Habits',
        author: 'James Clear',
        pages: 320,
        genre: 'Self-Help',
        description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones',
        publishedYear: 2018,
      },
      {
        id: 'book2',
        title: 'The Midnight Library',
        author: 'Matt Haig',
        pages: 304,
        genre: 'Fiction',
        description: 'A novel about infinite possibilities and the power of choice',
        publishedYear: 2020,
      },
      {
        id: 'book3',
        title: 'Educated',
        author: 'Tara Westover',
        pages: 334,
        genre: 'Memoir',
        description: 'A memoir about education, family, and the struggle for self-invention',
        publishedYear: 2018,
      },
      {
        id: 'book4',
        title: 'Where the Crawdads Sing',
        author: 'Delia Owens',
        pages: 384,
        genre: 'Fiction',
        description: 'A murder mystery and coming-of-age story set in the marshes of North Carolina',
        publishedYear: 2018,
      },
    ],
    votes: [
      { id: 'vote1', bookId: 'book1', userId: 'user1', clubId: 'club1', timestamp: new Date() },
      { id: 'vote2', bookId: 'book1', userId: 'user2', clubId: 'club1', timestamp: new Date() },
      { id: 'vote3', bookId: 'book1', userId: 'user3', clubId: 'club1', timestamp: new Date() },
      { id: 'vote4', bookId: 'book2', userId: 'user4', clubId: 'club1', timestamp: new Date() },
      { id: 'vote5', bookId: 'book2', userId: 'user5', clubId: 'club1', timestamp: new Date() },
      { id: 'vote6', bookId: 'book2', userId: 'user6', clubId: 'club1', timestamp: new Date() },
      { id: 'vote7', bookId: 'book2', userId: 'user7', clubId: 'club1', timestamp: new Date() },
      { id: 'vote8', bookId: 'book2', userId: 'user8', clubId: 'club1', timestamp: new Date() },
      { id: 'vote9', bookId: 'book3', userId: 'user9', clubId: 'club1', timestamp: new Date() },
      { id: 'vote10', bookId: 'book3', userId: 'user10', clubId: 'club1', timestamp: new Date() },
      { id: 'vote11', bookId: 'book4', userId: 'user11', clubId: 'club1', timestamp: new Date() },
      { id: 'vote12', bookId: 'book4', userId: 'user12', clubId: 'club1', timestamp: new Date() },
      { id: 'vote13', bookId: 'book4', userId: 'user13', clubId: 'club1', timestamp: new Date() },
      { id: 'vote14', bookId: 'book4', userId: 'user14', clubId: 'club1', timestamp: new Date() },
    ],
    deadline: new Date('2024-12-20'),
    isActive: true,
  };

  const [voting, setVoting] = useState<BookVoting>(mockVoting);

  useEffect(() => {
    // Check if user has already voted
    if (state.user) {
      const userVote = voting.votes.find(vote => vote.userId === state.user!.id);
      if (userVote) {
        setSelectedBook(userVote.bookId);
      }
    }
  }, [state.user, voting.votes]);

  const handleVote = async (bookId: string): Promise<void> => {
    if (!state.user || !voting.isActive) return;

    setIsLoading(true);
    try {
      // Remove existing vote if any
      const existingVote = voting.votes.find(vote => vote.userId === state.user!.id);
      let updatedVotes = voting.votes;
      
      if (existingVote) {
        updatedVotes = voting.votes.filter(vote => vote.id !== existingVote.id);
      }

      // Add new vote
      const newVote: Vote = {
        id: Date.now().toString(),
        bookId,
        userId: state.user.id,
        clubId: voting.clubId,
        timestamp: new Date(),
      };

      updatedVotes = [...updatedVotes, newVote];

      const updatedVoting = {
        ...voting,
        votes: updatedVotes,
      };

      setVoting(updatedVoting);
      setSelectedBook(bookId);
      dispatch({ type: 'ADD_VOTE', payload: { votingId: voting.id, vote: newVote } });

      Alert.alert('Success', 'Your vote has been recorded!');
    } catch (error) {
      Alert.alert('Error', 'Failed to submit vote');
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async (): Promise<void> => {
    setRefreshing(true);
    // Simulate data refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const getVoteCount = (bookId: string): number => {
    return voting.votes.filter(vote => vote.bookId === bookId).length;
  };

  const getTotalVotes = (): number => {
    return voting.votes.length;
  };

  const getLeadingBook = (): Book | null => {
    if (voting.votes.length === 0) return null;
    
    const voteCounts = voting.books.map(book => ({
      book,
      count: getVoteCount(book.id),
    }));
    
    voteCounts.sort((a, b) => b.count - a.count);
    return voteCounts[0].book;
  };

  const formatDeadline = (date: Date): string => {
    return format(date, 'MMM dd, yyyy');
  };

  const getTimeRemaining = (date: Date): string => {
    return formatDistanceToNow(date, { addSuffix: true });
  };

  const isVotingClosed = (): boolean => {
    return new Date() > voting.deadline || !voting.isActive;
  };

  const leadingBook = getLeadingBook();

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>Vote for Next Book</Text>
        <Text style={styles.subtitle}>Downtown Book Club - January 2024</Text>
        
        {!isVotingClosed() && (
          <View style={styles.deadlineInfo}>
            <Ionicons name="time" size={16} color="#f59e0b" />
            <Text style={styles.deadlineText}>
              Voting closes {getTimeRemaining(voting.deadline)}
            </Text>
          </View>
        )}
      </View>

      {isVotingClosed() && (
        <View style={styles.closedBanner}>
          <Ionicons name="lock-closed" size={20} color="#ef4444" />
          <Text style={styles.closedText}>Voting is now closed</Text>
        </View>
      )}

      {leadingBook && (
        <View style={styles.leaderboard}>
          <Text style={styles.leaderboardTitle}>Current Leader</Text>
          <View style={styles.leadingBook}>
            <View style={styles.leadingBookInfo}>
              <Text style={styles.leadingBookTitle}>{leadingBook.title}</Text>
              <Text style={styles.leadingBookAuthor}>by {leadingBook.author}</Text>
            </View>
            <View style={styles.leadingBookVotes}>
              <Text style={styles.leadingVoteCount}>{getVoteCount(leadingBook.id)}</Text>
              <Text style={styles.leadingVoteLabel}>votes</Text>
            </View>
          </View>
        </View>
      )}
      
      <View style={styles.votingContainer}>
        <Text style={styles.sectionTitle}>Book Options</Text>
        {voting.books.map(book => {
          const voteCount = getVoteCount(book.id);
          const isSelected = selectedBook === book.id;
          const percentage = getTotalVotes() > 0 ? Math.round((voteCount / getTotalVotes()) * 100) : 0;

          return (
            <TouchableOpacity 
              key={book.id} 
              style={[
                styles.bookOption,
                isSelected && styles.selectedBook,
                isVotingClosed() && styles.disabledBook
              ]}
              onPress={() => !isVotingClosed() && handleVote(book.id)}
              disabled={isVotingClosed() || isLoading}
            >
              <View style={styles.bookInfo}>
                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.bookAuthor}>by {book.author}</Text>
                {book.description && (
                  <Text style={styles.bookDescription} numberOfLines={2}>
                    {book.description}
                  </Text>
                )}
                <View style={styles.bookMeta}>
                  <Text style={styles.bookPages}>{book.pages} pages</Text>
                  {book.genre && (
                    <Text style={styles.bookGenre}>• {book.genre}</Text>
                  )}
                </View>
              </View>
              
              <View style={styles.voteInfo}>
                <View style={styles.voteCountContainer}>
                  <Text style={styles.voteCount}>{voteCount}</Text>
                  <Text style={styles.voteLabel}>votes</Text>
                </View>
                {percentage > 0 && (
                  <View style={styles.percentageBar}>
                    <View style={[styles.percentageFill, { width: `${percentage}%` }]} />
                  </View>
                )}
                {isSelected && (
                  <View style={styles.yourVoteContainer}>
                    <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                    <Text style={styles.yourVote}>Your vote</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>Voting Statistics</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{getTotalVotes()}</Text>
            <Text style={styles.statLabel}>Total Votes</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{voting.books.length}</Text>
            <Text style={styles.statLabel}>Book Options</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {voting.books.length > 0 ? Math.round(getTotalVotes() / voting.books.length) : 0}
            </Text>
            <Text style={styles.statLabel}>Avg per Book</Text>
          </View>
        </View>
      </View>

      {isLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#6366f1" />
          <Text style={styles.loadingText}>Submitting vote...</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 12,
  },
  deadlineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    padding: 12,
    borderRadius: 8,
  },
  deadlineText: {
    fontSize: 14,
    color: '#92400e',
    marginLeft: 6,
    fontWeight: '500',
  },
  closedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fee2e2',
    padding: 16,
    margin: 20,
    marginTop: 0,
    borderRadius: 8,
  },
  closedText: {
    fontSize: 16,
    color: '#dc2626',
    marginLeft: 8,
    fontWeight: '600',
  },
  leaderboard: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 10,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  leaderboardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
    textAlign: 'center',
  },
  leadingBook: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leadingBookInfo: {
    flex: 1,
  },
  leadingBookTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 2,
  },
  leadingBookAuthor: {
    fontSize: 14,
    color: '#6b7280',
  },
  leadingBookVotes: {
    alignItems: 'center',
  },
  leadingVoteCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10b981',
  },
  leadingVoteLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  votingContainer: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  bookOption: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedBook: {
    borderWidth: 2,
    borderColor: '#6366f1',
    backgroundColor: '#f0f4ff',
  },
  disabledBook: {
    opacity: 0.6,
  },
  bookInfo: {
    flex: 1,
    marginBottom: 12,
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  bookDescription: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 8,
  },
  bookMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookPages: {
    fontSize: 12,
    color: '#9ca3af',
  },
  bookGenre: {
    fontSize: 12,
    color: '#9ca3af',
  },
  voteInfo: {
    alignItems: 'flex-end',
  },
  voteCountContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  voteCount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  voteLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  percentageBar: {
    width: 60,
    height: 4,
    backgroundColor: '#e5e7eb',
    borderRadius: 2,
    marginBottom: 8,
  },
  percentageFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 2,
  },
  yourVoteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  yourVote: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: 'bold',
    marginLeft: 4,
  },
  statsContainer: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: 'white',
    fontSize: 16,
    marginTop: 10,
  },
});