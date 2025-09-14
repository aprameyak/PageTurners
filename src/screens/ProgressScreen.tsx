import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Alert,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { useApp } from '../context/AppContext';
import { Book, ReadingProgress } from '../../types';

export default function ProgressScreen(): JSX.Element {
  const { state, dispatch, getUserProgress } = useApp();
  const [currentPage, setCurrentPage] = useState<string>('0');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Mock current book - in real app, this would come from state
  const currentBook: Book = {
    id: '1',
    title: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    pages: 320,
    progress: 0,
    genre: 'Fiction',
    publishedYear: 2017,
  };

  useEffect(() => {
    if (currentBook) {
      setSelectedBook(currentBook);
      const userProgress = getUserProgress(currentBook.id);
      if (userProgress) {
        setCurrentPage(userProgress.currentPage.toString());
      }
    }
  }, [currentBook, getUserProgress]);

  const progress = selectedBook 
    ? Math.round((parseInt(currentPage) / selectedBook.pages) * 100)
    : 0;

  const handlePageUpdate = async (): Promise<void> => {
    if (!selectedBook || !state.user) return;

    const pageNumber = parseInt(currentPage);
    if (isNaN(pageNumber) || pageNumber < 0 || pageNumber > selectedBook.pages) {
      Alert.alert('Invalid Page', 'Please enter a valid page number');
      return;
    }

    setIsLoading(true);
    try {
      const newProgress: ReadingProgress = {
        userId: state.user.id,
        bookId: selectedBook.id,
        currentPage: pageNumber,
        totalPages: selectedBook.pages,
        lastUpdated: new Date(),
      };

      dispatch({ type: 'UPDATE_READING_PROGRESS', payload: newProgress });
      
      // Update book progress
      const updatedBook = { ...selectedBook, progress };
      dispatch({ type: 'UPDATE_BOOK', payload: updatedBook });

      Alert.alert('Success', 'Reading progress updated!');
    } catch (error) {
      console.error('Error updating progress:', error);
      Alert.alert('Error', 'Failed to update progress');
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

  const mockClubMembers = [
    { name: 'Sarah', progress: 67, pages: 215 },
    { name: 'Mike', progress: 34, pages: 108 },
    { name: 'You', progress: progress, pages: parseInt(currentPage) },
    { name: 'Emma', progress: 89, pages: 285 },
  ];

  if (state.isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6366f1" />
        <Text style={styles.loadingText}>Loading your progress...</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>Reading Progress</Text>
        <Text style={styles.subtitle}>Track your reading journey</Text>
      </View>
      
      {selectedBook && (
        <View style={styles.bookCard}>
          <View style={styles.bookHeader}>
            <Text style={styles.bookTitle}>{selectedBook.title}</Text>
            <Text style={styles.author}>by {selectedBook.author}</Text>
            {selectedBook.genre && (
              <Text style={styles.genre}>{selectedBook.genre}</Text>
            )}
          </View>
          
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Progress</Text>
              <Text style={styles.progressText}>{progress}% complete</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.pagesText}>
              {currentPage} of {selectedBook.pages} pages
            </Text>
          </View>
          
          <View style={styles.pageInputContainer}>
            <Text style={styles.inputLabel}>Update current page:</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                value={currentPage}
                onChangeText={setCurrentPage}
                keyboardType="numeric"
                placeholder="0"
                maxLength={4}
              />
              <Text style={styles.inputSuffix}>of {selectedBook.pages}</Text>
            </View>
            <TouchableOpacity 
              style={[styles.updateButton, isLoading && styles.updateButtonDisabled]} 
              onPress={handlePageUpdate}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <Text style={styles.updateButtonText}>Update Progress</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      )}

      <View style={styles.clubProgress}>
        <Text style={styles.sectionTitle}>Club Progress</Text>
        <Text style={styles.sectionSubtitle}>Downtown Book Club</Text>
        
        {mockClubMembers.map((member) => (
          <View key={member.name} style={styles.memberRow}>
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>{member.name}</Text>
              <View style={styles.memberProgressBar}>
                <View style={[styles.memberProgressFill, { width: `${member.progress}%` }]} />
              </View>
            </View>
            <View style={styles.memberStats}>
              <Text style={styles.memberProgressText}>{member.progress}%</Text>
              <Text style={styles.memberPagesText}>{member.pages} pages</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.sectionTitle}>Reading Stats</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{state.books.length}</Text>
            <Text style={styles.statLabel}>Books in Library</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{state.clubs.length}</Text>
            <Text style={styles.statLabel}>Active Clubs</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {state.readingProgress.reduce((total, progress) => total + progress.currentPage, 0)}
            </Text>
            <Text style={styles.statLabel}>Pages Read</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#6b7280',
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
  },
  bookCard: {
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
  bookHeader: {
    marginBottom: 20,
  },
  bookTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  author: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 4,
  },
  genre: {
    fontSize: 14,
    color: '#6366f1',
    fontWeight: '500',
  },
  progressContainer: {
    marginBottom: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  progressText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  progressBar: {
    height: 12,
    backgroundColor: '#e5e7eb',
    borderRadius: 6,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 6,
  },
  pagesText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  pageInputContainer: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  input: {
    borderWidth: 2,
    borderColor: '#d1d5db',
    padding: 12,
    width: 80,
    textAlign: 'center',
    borderRadius: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  inputSuffix: {
    marginLeft: 10,
    fontSize: 16,
    color: '#6b7280',
  },
  updateButton: {
    backgroundColor: '#6366f1',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  updateButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  updateButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  clubProgress: {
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 15,
  },
  memberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  memberInfo: {
    flex: 1,
    marginRight: 15,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  memberProgressBar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
  },
  memberProgressFill: {
    height: '100%',
    backgroundColor: '#10b981',
    borderRadius: 3,
  },
  memberStats: {
    alignItems: 'flex-end',
  },
  memberProgressText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#10b981',
  },
  memberPagesText: {
    fontSize: 12,
    color: '#6b7280',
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
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    marginHorizontal: 5,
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
});