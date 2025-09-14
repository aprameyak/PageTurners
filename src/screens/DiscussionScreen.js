import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Comment, Book } from '../../types';
import { formatDistanceToNow } from 'date-fns';

export default function DiscussionScreen(): JSX.Element {
  const { state, dispatch, getBookComments } = useApp();
  const [newComment, setNewComment] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  // Mock current book - in real app, this would come from navigation params or state
  const currentBook: Book = {
    id: '1',
    title: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    pages: 320,
    genre: 'Fiction',
  };

  // Mock comments - in real app, these would come from state
  const mockComments: Comment[] = [
    {
      id: '1',
      userId: 'user1',
      userName: 'Sarah',
      text: 'What did everyone think about Evelyn\'s first marriage? It was so heartbreaking to see her sacrifice her happiness.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      bookId: '1',
      chapter: 3,
      likes: ['user2', 'user3'],
    },
    {
      id: '2',
      userId: 'user2',
      userName: 'Mike',
      text: 'I found it really sad how she had to hide her true self. The author did such a great job showing the internal conflict.',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      bookId: '1',
      chapter: 3,
      likes: ['user1'],
    },
    {
      id: '3',
      userId: 'user3',
      userName: 'Emma',
      text: 'The writing in chapter 12 was incredible! That plot twist completely caught me off guard.',
      timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
      bookId: '1',
      chapter: 12,
      likes: ['user1', 'user2', 'user4'],
    },
  ];

  const [comments, setComments] = useState<Comment[]>(mockComments);

  const addComment = async (): Promise<void> => {
    if (!newComment.trim() || !state.user) return;

    setIsLoading(true);
    try {
      const comment: Comment = {
        id: Date.now().toString(),
        userId: state.user.id,
        userName: state.user.name,
        text: newComment.trim(),
        timestamp: new Date(),
        bookId: currentBook.id,
        chapter: selectedChapter || undefined,
        likes: [],
      };

      setComments(prev => [comment, ...prev]);
      dispatch({ type: 'ADD_COMMENT', payload: comment });
      setNewComment('');
      
      // Scroll to top to show new comment
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({ y: 0, animated: true });
      }, 100);
    } catch (error) {
      Alert.alert('Error', 'Failed to add comment');
    } finally {
      setIsLoading(false);
    }
  };

  const likeComment = (commentId: string): void => {
    if (!state.user) return;

    setComments(prev => prev.map(comment => {
      if (comment.id === commentId) {
        const isLiked = comment.likes.includes(state.user!.id);
        return {
          ...comment,
          likes: isLiked 
            ? comment.likes.filter(id => id !== state.user!.id)
            : [...comment.likes, state.user!.id]
        };
      }
      return comment;
    }));
  };

  const formatTime = (timestamp: Date): string => {
    return formatDistanceToNow(timestamp, { addSuffix: true });
  };

  const getChapterComments = (chapter: number): Comment[] => {
    return comments.filter(comment => comment.chapter === chapter);
  };

  const chapters = Array.from(new Set(comments.map(c => c.chapter).filter(Boolean))).sort((a, b) => a! - b!);

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Discussion</Text>
        <Text style={styles.subtitle}>{currentBook.title}</Text>
        
        {/* Chapter Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chapterFilter}>
          <TouchableOpacity
            style={[styles.chapterButton, selectedChapter === null && styles.chapterButtonActive]}
            onPress={() => setSelectedChapter(null)}
          >
            <Text style={[styles.chapterButtonText, selectedChapter === null && styles.chapterButtonTextActive]}>
              All Chapters
            </Text>
          </TouchableOpacity>
          {chapters.map(chapter => (
            <TouchableOpacity
              key={chapter}
              style={[styles.chapterButton, selectedChapter === chapter && styles.chapterButtonActive]}
              onPress={() => setSelectedChapter(chapter!)}
            >
              <Text style={[styles.chapterButtonText, selectedChapter === chapter && styles.chapterButtonTextActive]}>
                Chapter {chapter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      
      <ScrollView 
        ref={scrollViewRef}
        style={styles.commentsContainer}
        showsVerticalScrollIndicator={false}
      >
        {comments
          .filter(comment => selectedChapter === null || comment.chapter === selectedChapter)
          .map(comment => (
            <View key={comment.id} style={styles.comment}>
              <View style={styles.commentHeader}>
                <View style={styles.userInfo}>
                  <Text style={styles.username}>{comment.userName}</Text>
                  {comment.chapter && (
                    <Text style={styles.chapterTag}>Chapter {comment.chapter}</Text>
                  )}
                </View>
                <Text style={styles.time}>{formatTime(comment.timestamp)}</Text>
              </View>
              <Text style={styles.commentText}>{comment.text}</Text>
              <View style={styles.commentActions}>
                <TouchableOpacity 
                  style={styles.likeButton}
                  onPress={() => likeComment(comment.id)}
                >
                  <Ionicons 
                    name={comment.likes.includes(state.user?.id || '') ? 'heart' : 'heart-outline'} 
                    size={16} 
                    color={comment.likes.includes(state.user?.id || '') ? '#ef4444' : '#6b7280'} 
                  />
                  <Text style={styles.likeText}>{comment.likes.length}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        
        {comments.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="chatbubbles-outline" size={48} color="#d1d5db" />
            <Text style={styles.emptyStateText}>No comments yet</Text>
            <Text style={styles.emptyStateSubtext}>Be the first to start the discussion!</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Share your thoughts..."
            value={newComment}
            onChangeText={setNewComment}
            multiline
            maxLength={500}
            editable={!isLoading}
          />
          <TouchableOpacity 
            style={[styles.sendButton, (!newComment.trim() || isLoading) && styles.sendButtonDisabled]} 
            onPress={addComment}
            disabled={!newComment.trim() || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Ionicons name="send" size={20} color="white" />
            )}
          </TouchableOpacity>
        </View>
        <Text style={styles.characterCount}>{newComment.length}/500</Text>
      </View>
    </KeyboardAvoidingView>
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
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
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
    marginBottom: 15,
  },
  chapterFilter: {
    marginTop: 10,
  },
  chapterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginRight: 10,
  },
  chapterButtonActive: {
    backgroundColor: '#6366f1',
  },
  chapterButtonText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  chapterButtonTextActive: {
    color: 'white',
  },
  commentsContainer: {
    flex: 1,
    padding: 20,
  },
  comment: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontWeight: 'bold',
    color: '#6366f1',
    fontSize: 16,
    marginBottom: 2,
  },
  chapterTag: {
    fontSize: 12,
    color: '#9ca3af',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  time: {
    color: '#9ca3af',
    fontSize: 12,
  },
  commentText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
    marginBottom: 12,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 16,
    backgroundColor: '#f9fafb',
  },
  likeText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#6b7280',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6b7280',
    marginTop: 16,
    marginBottom: 4,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
  },
  inputContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#f9fafb',
    fontSize: 16,
    maxHeight: 100,
    minHeight: 44,
  },
  sendButton: {
    backgroundColor: '#6366f1',
    padding: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 44,
    minHeight: 44,
  },
  sendButtonDisabled: {
    backgroundColor: '#d1d5db',
  },
  characterCount: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'right',
    marginTop: 4,
  },
});