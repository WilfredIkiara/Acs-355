import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableWithoutFeedback,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
  StyleSheet
} from 'react-native';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  price: number;
  image_url: string;
  host?: string;
  discount?: number;
  full_description?: string;
  organizer_contact?: string;
  max_attendees?: number;
  current_attendees?: number;
}

interface EventModalProps {
  visible: boolean;
  event: Event | null;
  onClose: () => void;
  onRegister?: (eventId: number) => void;
}

const EventModal: React.FC<EventModalProps> = ({ visible, event, onClose, onRegister }) => {
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return 'Date TBD';
    }
  };

  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `$${price.toFixed(2)}`;
  };

  const openWhatsApp = () => {
    const message = `Hi, I'm interested in the event: ${event?.title}`;
    Linking.openURL(`https://wa.me/27795552928?text=${encodeURIComponent(message)}`);
  };

  const openEmail = () => {
    const subject = `Interest in: ${event?.title}`;
    const body = `Hello,\n\nI would like to get more information about the event: ${event?.title}\n\nBest regards`;
    Linking.openURL(`mailto:gatherup@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const openPhone = () => {
    Linking.openURL('tel:0795552928');
  };

  if (!event) return null;

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContainer}>
              <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
                {/* Event Image */}
                <Image 
                  source={{ uri: event.image_url }} 
                  style={styles.modalImage}
                  resizeMode="cover"
                />
                
                {/* Discount Badge */}
                {event.discount && (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{event.discount}% OFF</Text>
                  </View>
                )}
                
                {/* Close Button */}
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                  <Text style={styles.closeButtonText}>×</Text>
                </TouchableOpacity>

                {/* Event Header */}
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{event.title}</Text>
                  <Text style={styles.modalHost}>Hosted by {event.host}</Text>
                </View>

                {/* Event Details */}
                <View style={styles.modalDetails}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>📅 Date & Time</Text>
                    <Text style={styles.detailValue}>{formatDate(event.date)} • {event.time}</Text>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>📍 Location</Text>
                    <Text style={styles.detailValue}>{event.location}</Text>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>🏷️ Category</Text>
                    <Text style={styles.detailValue}>{event.category}</Text>
                  </View>
                  
                  {event.max_attendees && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>👥 Attendance</Text>
                      <Text style={styles.detailValue}>
                        {event.current_attendees}/{event.max_attendees} registered
                      </Text>
                    </View>
                  )}
                </View>

                {/* Price Section */}
                <View style={styles.priceSection}>
                  <Text style={[
                    styles.modalPrice,
                    event.price === 0 && styles.freeEvent
                  ]}>
                    {formatPrice(event.price)}
                  </Text>
                  {event.discount && event.price > 0 && (
                    <Text style={styles.originalPrice}>
                      ${(event.price / (1 - event.discount / 100)).toFixed(2)}
                    </Text>
                  )}
                </View>

                {/* Description */}
                <View style={styles.descriptionSection}>
                  <Text style={styles.sectionSubtitle}>About This Event</Text>
                  <Text style={styles.modalDescription}>
                    {event.full_description || event.description}
                  </Text>
                </View>

                {/* Social Media Links */}
                <View style={styles.socialSection}>
                  <Text style={styles.sectionSubtitle}>Get In Touch</Text>
                  <View style={styles.socialButtons}>
                    <TouchableOpacity style={styles.socialButton} onPress={openWhatsApp}>
                      <Text style={styles.socialButtonText}>WhatsApp</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.socialButton} onPress={openEmail}>
                      <Text style={styles.socialButtonText}>Email</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.socialButton} onPress={openPhone}>
                      <Text style={styles.socialButtonText}>Call</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Register Button */}
                <TouchableOpacity 
                  style={styles.registerButton}
                  onPress={() => onRegister && onRegister(event.id)}
                >
                  <Text style={styles.registerButtonText}>Register Now</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  modalContent: {
    flex: 1,
  },
  modalImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  discountBadge: {
    position: 'absolute',
    top: 160,
    right: 20,
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  discountText: {
    color: '#1a1a1a',
    fontSize: 12,
    fontWeight: 'bold',
  },
  closeButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#FFD700',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  closeButtonText: {
    color: '#1a1a1a',
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 20,
  },
  modalHeader: {
    padding: 20,
    paddingBottom: 10,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 8,
  },
  modalHost: {
    fontSize: 16,
    color: '#ccc',
    fontStyle: 'italic',
  },
  modalDetails: {
    padding: 20,
    paddingTop: 0,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: '600',
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    color: '#fff',
    flex: 2,
    textAlign: 'right',
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#2a2a2a',
    marginHorizontal: 20,
    borderRadius: 12,
    gap: 10,
  },
  modalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  freeEvent: {
    color: '#4CAF50',
  },
  originalPrice: {
    fontSize: 16,
    color: '#ccc',
    textDecorationLine: 'line-through',
  },
  descriptionSection: {
    padding: 20,
  },
  sectionSubtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 12,
  },
  modalDescription: {
    fontSize: 14,
    color: '#fff',
    lineHeight: 20,
  },
  socialSection: {
    padding: 20,
    paddingTop: 0,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  socialButton: {
    flex: 1,
    backgroundColor: '#FFD700',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  socialButtonText: {
    color: '#1a1a1a',
    fontWeight: 'bold',
    fontSize: 14,
  },
  registerButton: {
    backgroundColor: '#FFD700',
    margin: 20,
    marginTop: 10,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  registerButtonText: {
    color: '#1a1a1a',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default EventModal;