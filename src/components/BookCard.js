import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { BookCardProps } from '../../types';

export default function BookCard({ book, onPress, showProgress = true }: BookCardProps): JSX.Element {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(book)}>
      <View style={styles.content}>
        <View style={styles.bookInfo}>
          <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
          <Text style={styles.author} numberOfLines={1}>by {book.author}</Text>
          <Text style={styles.pages}>{book.pages} pages</Text>
          {book.genre && (
            <Text style={styles.genre}>{book.genre}</Text>
          )}
        </View>
        {book.coverUrl && (
          <Image source={{ uri: book.coverUrl }} style={styles.cover} />
        )}
      </View>
      {showProgress && book.progress !== undefined && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${book.progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{book.progress}%</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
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
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bookInfo: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#1f2937',
  },
  author: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  pages: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
  },
  genre: {
    fontSize: 12,
    color: '#6366f1',
    fontWeight: '500',
  },
  cover: {
    width: 60,
    height: 80,
    borderRadius: 6,
    backgroundColor: '#f3f4f6',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 10,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#6b7280',
    minWidth: 35,
    fontWeight: '500',
  },
});