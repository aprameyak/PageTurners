import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  Modal,
  TextInput,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Club, Book } from '../../types';
import { format } from 'date-fns';

export default function ClubsScreen(): JSX.Element {
  const { state, dispatch } = useApp();
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [showJoinModal, setShowJoinModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [newClubName, setNewClubName] = useState<string>('');
  const [newClubDescription, setNewClubDescription] = useState<string>('');
  const [inviteCode, setInviteCode] = useState<string>('');

  // Mock clubs - in real app, these would come from state
  const mockClubs: Club[] = [
    {
      id: '1',
      name: 'Downtown Book Club',
      description: 'A friendly group of book lovers meeting monthly in downtown',
      members: ['user1', 'user2', 'user3', 'user4', 'user5', 'user6', 'user7', 'user8'],
      currentBook: {
        id: '1',
        title: 'The Seven Husbands of Evelyn Hugo',
        author: 'Taylor Jenkins Reid',
        pages: 320,
        genre: 'Fiction',
      },
      nextMeeting: new Date('2024-12-15'),
      createdBy: 'user1',
      createdAt: new Date('2024-01-15'),
      isPrivate: false,
    },
    {
      id: '2',
      name: 'Mystery Lovers',
      description: 'For fans of mystery and thriller novels',
      members: ['user1', 'user9', 'user10', 'user11', 'user12', 'user13', 'user14', 'user15', 'user16', 'user17', 'user18', 'user19'],
      currentBook: {
        id: '2',
        title: 'The Thursday Murder Club',
        author: 'Richard Osman',
        pages: 384,
        genre: 'Mystery',
      },
      nextMeeting: new Date('2024-12-20'),
      createdBy: 'user9',
      createdAt: new Date('2024-02-01'),
      isPrivate: true,
      inviteCode: 'MYSTERY2024',
    },
  ];

  const [clubs, setClubs] = useState<Club[]>(mockClubs);

  const handleCreateClub = async (): Promise<void> => {
    if (!newClubName.trim() || !state.user) {
      Alert.alert('Error', 'Please enter a club name');
      return;
    }

    setIsLoading(true);
    try {
      const newClub: Club = {
        id: Date.now().toString(),
        name: newClubName.trim(),
        description: newClubDescription.trim(),
        members: [state.user.id],
        createdBy: state.user.id,
        createdAt: new Date(),
        isPrivate: false,
      };

      setClubs(prev => [newClub, ...prev]);
      dispatch({ type: 'ADD_CLUB', payload: newClub });
      
      setNewClubName('');
      setNewClubDescription('');
      setShowCreateModal(false);
      
      Alert.alert('Success', 'Club created successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to create club');
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoinClub = async (): Promise<void> => {
    if (!inviteCode.trim() || !state.user) {
      Alert.alert('Error', 'Please enter an invite code');
      return;
    }

    setIsLoading(true);
    try {
      // Find club by invite code
      const club = clubs.find(c => c.inviteCode === inviteCode.trim());
      
      if (!club) {
        Alert.alert('Error', 'Invalid invite code');
        return;
      }

      if (club.members.includes(state.user.id)) {
        Alert.alert('Error', 'You are already a member of this club');
        return;
      }

      const updatedClub = {
        ...club,
        members: [...club.members, state.user.id],
      };

      setClubs(prev => prev.map(c => c.id === club.id ? updatedClub : c));
      dispatch({ type: 'UPDATE_CLUB', payload: updatedClub });
      
      setInviteCode('');
      setShowJoinModal(false);
      
      Alert.alert('Success', `Successfully joined ${club.name}!`);
    } catch (error) {
      Alert.alert('Error', 'Failed to join club');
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

  const formatMeetingDate = (date: Date): string => {
    return format(date, 'MMM dd, yyyy');
  };

  const getMemberCount = (members: string[]): number => {
    return members.length;
  };

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>My Book Clubs</Text>
        <Text style={styles.subtitle}>Connect with fellow readers</Text>
      </View>
      
      {clubs.map(club => (
        <TouchableOpacity key={club.id} style={styles.clubCard}>
          <View style={styles.clubHeader}>
            <View style={styles.clubInfo}>
              <Text style={styles.clubName}>{club.name}</Text>
              {club.description && (
                <Text style={styles.clubDescription}>{club.description}</Text>
              )}
            </View>
            <View style={styles.clubBadges}>
              {club.isPrivate && (
                <View style={styles.privateBadge}>
                  <Ionicons name="lock-closed" size={12} color="#6b7280" />
                  <Text style={styles.privateText}>Private</Text>
                </View>
              )}
            </View>
          </View>
          
          <View style={styles.clubStats}>
            <View style={styles.statItem}>
              <Ionicons name="people" size={16} color="#6366f1" />
              <Text style={styles.statText}>{getMemberCount(club.members)} members</Text>
            </View>
            {club.nextMeeting && (
              <View style={styles.statItem}>
                <Ionicons name="calendar" size={16} color="#10b981" />
                <Text style={styles.statText}>{formatMeetingDate(club.nextMeeting)}</Text>
              </View>
            )}
          </View>

          {club.currentBook && (
            <View style={styles.currentBookContainer}>
              <Text style={styles.currentBookLabel}>Currently reading:</Text>
              <Text style={styles.currentBookTitle}>{club.currentBook.title}</Text>
              <Text style={styles.currentBookAuthor}>by {club.currentBook.author}</Text>
            </View>
          )}
        </TouchableOpacity>
      ))}

      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={styles.createButton}
          onPress={() => setShowCreateModal(true)}
        >
          <Ionicons name="add-circle" size={20} color="white" />
          <Text style={styles.createText}>Create New Club</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.joinButton}
          onPress={() => setShowJoinModal(true)}
        >
          <Ionicons name="search" size={20} color="#6366f1" />
          <Text style={styles.joinText}>Join with Code</Text>
        </TouchableOpacity>
      </View>

      {/* Create Club Modal */}
      <Modal
        visible={showCreateModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowCreateModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Create New Club</Text>
            <TouchableOpacity onPress={handleCreateClub} disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator size="small" color="#6366f1" />
              ) : (
                <Text style={styles.saveText}>Create</Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Club Name *</Text>
              <TextInput
                style={styles.input}
                value={newClubName}
                onChangeText={setNewClubName}
                placeholder="Enter club name"
                maxLength={50}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={newClubDescription}
                onChangeText={setNewClubDescription}
                placeholder="Describe your club (optional)"
                multiline
                numberOfLines={4}
                maxLength={200}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* Join Club Modal */}
      <Modal
        visible={showJoinModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowJoinModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Join Club</Text>
            <TouchableOpacity onPress={handleJoinClub} disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator size="small" color="#6366f1" />
              ) : (
                <Text style={styles.saveText}>Join</Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Invite Code *</Text>
              <TextInput
                style={styles.input}
                value={inviteCode}
                onChangeText={setInviteCode}
                placeholder="Enter invite code"
                autoCapitalize="characters"
                maxLength={20}
              />
              <Text style={styles.inputHelp}>
                Ask a club member for their invite code
              </Text>
            </View>
          </View>
        </View>
      </Modal>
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
  },
  clubCard: {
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
  clubHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  clubInfo: {
    flex: 1,
  },
  clubName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  clubDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  clubBadges: {
    flexDirection: 'row',
  },
  privateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  privateText: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 4,
  },
  clubStats: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 6,
  },
  currentBookContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 12,
  },
  currentBookLabel: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
  },
  currentBookTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 2,
  },
  currentBookAuthor: {
    fontSize: 14,
    color: '#6b7280',
  },
  actionButtons: {
    padding: 20,
    gap: 12,
  },
  createButton: {
    backgroundColor: '#6366f1',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
  joinButton: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#6366f1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinText: {
    color: '#6366f1',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  cancelText: {
    fontSize: 16,
    color: '#6b7280',
  },
  saveText: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: 'white',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  inputHelp: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
});