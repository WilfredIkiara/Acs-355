// // // import React from 'react';
// // // import { View, Text, ScrollView, StyleSheet } from 'react-native';

// // // const PostScreen = () => {
// // //   return (
// // //     <ScrollView style={styles.container}>
// // //       <View style={styles.content}>
// // //         <Text style={styles.title}>Blog Post Title</Text>
// // //         <Text style={styles.date}>Published on January 1, 2024</Text>
// // //         <Text style={styles.body}>
// // //           This is the full content of the blog post. It contains all the details
// // //           and information that the author wanted to share with the readers.
// // //           {'\n\n'}
// // //           You can add more paragraphs and content here to make it look like a
// // //           real blog post with proper formatting and structure.
// // //         </Text>
// // //       </View>
// // //     </ScrollView>
// // //   );
// // // };

// // // const styles = StyleSheet.create({
// // //   container: {
// // //     flex: 1,
// // //     backgroundColor: '#fff',
// // //   },
// // //   content: {
// // //     padding: 20,
// // //   },
// // //   title: {
// // //     fontSize: 24,
// // //     fontWeight: 'bold',
// // //     marginBottom: 10,
// // //     textAlign: 'center',
// // //   },
// // //   date: {
// // //     fontSize: 14,
// // //     color: '#666',
// // //     marginBottom: 20,
// // //     textAlign: 'center',
// // //   },
// // //   body: {
// // //     fontSize: 16,
// // //     lineHeight: 24,
// // //     color: '#333',
// // //   },
// // // });

// // // export default PostScreen;
// // import React, { useState, useEffect } from 'react';
// // import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
// // import { useRoute } from '@react-navigation/native';

// // interface BlogPost {
// //   id: number;
// //   title: string;
// //   content: string;
// //   author: string;
// //   category: string;
// //   image_url: string;
// //   published_at: string;
// // }

// // const PostScreen = () => {
// //   const route = useRoute();
// //   const { postId } = route.params as { postId: number };
// //   const [post, setPost] = useState<BlogPost | null>(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     fetchPost();
// //   }, [postId]);

// //   const fetchPost = async () => {
// //     try {
// //       const response = await fetch(`http://localhost:3000/api/blog-posts/${postId}`);
// //       const data = await response.json();
      
// //       if (data.success) {
// //         setPost(data.post);
// //       }
// //     } catch (error) {
// //       console.error('Error fetching post:', error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const formatDate = (dateString: string) => {
// //     const date = new Date(dateString);
// //     return date.toLocaleDateString('en-US', { 
// //       month: 'long', 
// //       day: 'numeric',
// //       year: 'numeric'
// //     });
// //   };

// //   if (loading) {
// //     return (
// //       <View style={styles.container}>
// //         <Text style={styles.loadingText}>Loading post...</Text>
// //       </View>
// //     );
// //   }

// //   if (!post) {
// //     return (
// //       <View style={styles.container}>
// //         <Text style={styles.errorText}>Post not found</Text>
// //       </View>
// //     );
// //   }

// //   return (
// //     <ScrollView style={styles.container}>
// //       <View style={styles.content}>
// //         {post.image_url && (
// //           <Image 
// //             source={{ uri: post.image_url }} 
// //             style={styles.postImage}
// //             resizeMode="cover"
// //           />
// //         )}
// //         <Text style={styles.category}>{post.category}</Text>
// //         <Text style={styles.title}>{post.title}</Text>
// //         <View style={styles.meta}>
// //           <Text style={styles.author}>By {post.author}</Text>
// //           <Text style={styles.date}>{formatDate(post.published_at)}</Text>
// //         </View>
// //         <Text style={styles.body}>{post.content}</Text>
// //       </View>
// //     </ScrollView>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: '#fff',
// //   },
// //   content: {
// //     padding: 20,
// //   },
// //   postImage: {
// //     width: '100%',
// //     height: 250,
// //     borderRadius: 8,
// //     marginBottom: 16,
// //   },
// //   category: {
// //     fontSize: 14,
// //     color: '#007bff',
// //     fontWeight: '500',
// //     textTransform: 'uppercase',
// //     marginBottom: 8,
// //   },
// //   title: {
// //     fontSize: 28,
// //     fontWeight: 'bold',
// //     marginBottom: 16,
// //     color: '#333',
// //     lineHeight: 32,
// //   },
// //   meta: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginBottom: 24,
// //     paddingBottom: 16,
// //     borderBottomWidth: 1,
// //     borderBottomColor: '#eee',
// //   },
// //   author: {
// //     fontSize: 16,
// //     color: '#666',
// //     fontWeight: '500',
// //   },
// //   date: {
// //     fontSize: 16,
// //     color: '#999',
// //   },
// //   body: {
// //     fontSize: 16,
// //     lineHeight: 24,
// //     color: '#333',
// //   },
// //   loadingText: {
// //     textAlign: 'center',
// //     color: '#666',
// //     fontSize: 16,
// //     marginTop: 40,
// //   },
// //   errorText: {
// //     textAlign: 'center',
// //     color: '#666',
// //     fontSize: 16,
// //     marginTop: 40,
// //   },
// // });

// // export default PostScreen;
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   Modal,
//   Alert
// } from 'react-native';

// interface BlogPost {
//   id: number;
//   title: string;
//   content: string;
//   author: string;
//   category: string;
//   image_url: string;
//   published_at: string;
//   excerpt?: string;
// }

// const HorizontalPostsSection = () => {
//   const [posts, setPosts] = useState<BlogPost[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [authRestrictionVisible, setAuthRestrictionVisible] = useState(false);

//   useEffect(() => {
//     fetchRecentPosts();
//   }, []);

//   const fetchRecentPosts = async () => {
//     try {
//       const response = await fetch('http://localhost:3000/api/blog-posts/recent');
//       const data = await response.json();
      
//       if (data.success) {
//         setPosts(data.posts);
//       }
//     } catch (error) {
//       console.error('Error fetching posts:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { 
//       month: 'short', 
//       day: 'numeric',
//       year: 'numeric'
//     });
//   };

//   const handlePostPress = (post: BlogPost) => {
//     setSelectedPost(post);
//     setModalVisible(true);
//   };

//   const handleAddPost = () => {
//     // Check if user is authorized (you can replace this with your actual auth check)
//     const isAuthorized = false; // Change this based on your auth logic
    
//     if (!isAuthorized) {
//       setAuthRestrictionVisible(true);
//       return;
//     }
    
//     // Navigate to add post screen if authorized
//     // navigation.navigate('AddPost');
//   };

//   const truncateText = (text: string, maxLength: number) => {
//     if (text.length <= maxLength) return text;
//     return text.substring(0, maxLength) + '...';
//   };

//   if (loading) {
//     return (
//       <View style={styles.sectionContainer}>
//         <Text style={styles.loadingText}>Loading posts...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.sectionContainer}>
//       <View style={styles.sectionHeader}>
//         <Text style={styles.sectionTitle}>Recent Posts</Text>
//         <TouchableOpacity style={styles.addButton} onPress={handleAddPost}>
//           <Text style={styles.addButtonText}>+ Add Post</Text>
//         </TouchableOpacity>
//       </View>

//       <ScrollView 
//         horizontal 
//         showsHorizontalScrollIndicator={false}
//         style={styles.horizontalScroll}
//         contentContainerStyle={styles.scrollContent}
//       >
//         {posts.map((post) => (
//           <TouchableOpacity
//             key={post.id}
//             style={styles.postCard}
//             onPress={() => handlePostPress(post)}
//           >
//             {post.image_url && (
//               <Image 
//                 source={{ uri: post.image_url }} 
//                 style={styles.postImage}
//                 resizeMode="cover"
//               />
//             )}
//             <View style={styles.postContent}>
//               <Text style={styles.postCategory}>{post.category}</Text>
//               <Text style={styles.postTitle}>{truncateText(post.title, 50)}</Text>
//               <Text style={styles.postExcerpt}>
//                 {truncateText(post.excerpt || post.content, 80)}
//               </Text>
//               <View style={styles.postMeta}>
//                 <Text style={styles.postAuthor}>By {post.author}</Text>
//                 <Text style={styles.postDate}>{formatDate(post.published_at)}</Text>
//               </View>
//             </View>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>

//       {/* Post Detail Modal */}
//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={modalVisible}
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContainer}>
//             <ScrollView style={styles.modalContent}>
//               {selectedPost && (
//                 <>
//                   <TouchableOpacity 
//                     style={styles.closeButton}
//                     onPress={() => setModalVisible(false)}
//                   >
//                     <Text style={styles.closeButtonText}>×</Text>
//                   </TouchableOpacity>

//                   {selectedPost.image_url && (
//                     <Image 
//                       source={{ uri: selectedPost.image_url }} 
//                       style={styles.modalImage}
//                       resizeMode="cover"
//                     />
//                   )}
                  
//                   <View style={styles.modalHeader}>
//                     <Text style={styles.modalCategory}>{selectedPost.category}</Text>
//                     <Text style={styles.modalTitle}>{selectedPost.title}</Text>
//                     <View style={styles.modalMeta}>
//                       <Text style={styles.modalAuthor}>By {selectedPost.author}</Text>
//                       <Text style={styles.modalDate}>{formatDate(selectedPost.published_at)}</Text>
//                     </View>
//                   </View>

//                   <Text style={styles.modalBody}>{selectedPost.content}</Text>
//                 </>
//               )}
//             </ScrollView>
//           </View>
//         </View>
//       </Modal>

//       {/* Authorization Restriction Modal */}
//       <Modal
//         animationType="fade"
//         transparent={true}
//         visible={authRestrictionVisible}
//         onRequestClose={() => setAuthRestrictionVisible(false)}
//       >
//         <View style={styles.restrictionOverlay}>
//           <View style={styles.restrictionContainer}>
//             <View style={styles.restrictionHeader}>
//               <Text style={styles.restrictionIcon}>⚡</Text>
//               <Text style={styles.restrictionTitle}>Authorization Required</Text>
//             </View>
//             <Text style={styles.restrictionMessage}>
//               You need special authorization to create posts. Please contact the administrator for access rights.
//             </Text>
//             <TouchableOpacity 
//               style={styles.restrictionButton}
//               onPress={() => setAuthRestrictionVisible(false)}
//             >
//               <Text style={styles.restrictionButtonText}>Understand</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   sectionContainer: {
//     marginVertical: 20,
//     paddingHorizontal: 15,
//   },
//   sectionHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   sectionTitle: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   addButton: {
//     backgroundColor: '#007bff',
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 20,
//   },
//   addButtonText: {
//     color: '#fff',
//     fontWeight: '600',
//     fontSize: 14,
//   },
//   horizontalScroll: {
//     marginHorizontal: -15,
//   },
//   scrollContent: {
//     paddingHorizontal: 15,
//     gap: 15,
//   },
//   postCard: {
//     width: 280,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//     marginRight: 15,
//   },
//   postImage: {
//     width: '100%',
//     height: 160,
//     borderTopLeftRadius: 12,
//     borderTopRightRadius: 12,
//   },
//   postContent: {
//     padding: 15,
//   },
//   postCategory: {
//     fontSize: 12,
//     color: '#007bff',
//     fontWeight: '600',
//     textTransform: 'uppercase',
//     marginBottom: 8,
//   },
//   postTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 8,
//     lineHeight: 20,
//   },
//   postExcerpt: {
//     fontSize: 14,
//     color: '#666',
//     lineHeight: 18,
//     marginBottom: 12,
//   },
//   postMeta: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   postAuthor: {
//     fontSize: 12,
//     color: '#888',
//     fontWeight: '500',
//   },
//   postDate: {
//     fontSize: 12,
//     color: '#999',
//   },
//   loadingText: {
//     textAlign: 'center',
//     color: '#666',
//     fontSize: 16,
//     paddingVertical: 20,
//   },
//   // Modal Styles
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.7)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   modalContainer: {
//     backgroundColor: '#fff',
//     borderRadius: 16,
//     maxHeight: '80%',
//     width: '100%',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 10,
//   },
//   modalContent: {
//     flex: 1,
//   },
//   closeButton: {
//     position: 'absolute',
//     top: 15,
//     right: 15,
//     backgroundColor: 'rgba(0, 0, 0, 0.7)',
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//     zIndex: 10,
//   },
//   closeButtonText: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: 'bold',
//     lineHeight: 20,
//   },
//   modalImage: {
//     width: '100%',
//     height: 200,
//     borderTopLeftRadius: 16,
//     borderTopRightRadius: 16,
//   },
//   modalHeader: {
//     padding: 20,
//     paddingBottom: 15,
//   },
//   modalCategory: {
//     fontSize: 14,
//     color: '#007bff',
//     fontWeight: '600',
//     textTransform: 'uppercase',
//     marginBottom: 8,
//   },
//   modalTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 12,
//     lineHeight: 28,
//   },
//   modalMeta: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   modalAuthor: {
//     fontSize: 14,
//     color: '#666',
//     fontWeight: '500',
//   },
//   modalDate: {
//     fontSize: 14,
//     color: '#999',
//   },
//   modalBody: {
//     fontSize: 16,
//     lineHeight: 24,
//     color: '#333',
//     padding: 20,
//     paddingTop: 0,
//   },
//   // Restriction Modal Styles
//   restrictionOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   restrictionContainer: {
//     backgroundColor: '#FFD700',
//     borderRadius: 16,
//     padding: 24,
//     width: '100%',
//     maxWidth: 320,
//     borderWidth: 3,
//     borderColor: '#FFC107',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 10,
//   },
//   restrictionHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   restrictionIcon: {
//     fontSize: 24,
//     marginRight: 12,
//   },
//   restrictionTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#856404',
//   },
//   restrictionMessage: {
//     fontSize: 16,
//     color: '#856404',
//     lineHeight: 22,
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   restrictionButton: {
//     backgroundColor: '#856404',
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   restrictionButtonText: {
//     color: '#FFD700',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// export default HorizontalPostsSection;
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Modal,
  Alert,
  Linking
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

const PostsScreen = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [authRestrictionVisible, setAuthRestrictionVisible] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      console.log('Fetching events for posts...');
      const response = await fetch('http://localhost:3000/api/events');
      const data = await response.json();
      
      console.log('Events response:', data);
      
      if (data.success) {
        setEvents(data.events || []);
      } else {
        console.error('Failed to fetch events:', data.error);
        setEvents([]);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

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

  const handleEventPress = (event: Event) => {
    console.log('Event pressed:', event.id);
    setSelectedEvent(event);
    setModalVisible(true);
  };

  const handleAddEvent = () => {
    // Check if user is authorized (you can replace this with your actual auth check)
    const isAuthorized = false; // Change this based on your auth logic
    
    if (!isAuthorized) {
      setAuthRestrictionVisible(true);
      return;
    }
    
    // Navigate to add event screen if authorized
    // navigation.navigate('AddEvent');
  };

  const openWhatsApp = (event: Event) => {
    const message = `Hi, I'm interested in the event: ${event.title}`;
    Linking.openURL(`https://wa.me/27795552928?text=${encodeURIComponent(message)}`);
  };

  const openEmail = (event: Event) => {
    const subject = `Interest in: ${event.title}`;
    const body = `Hello,\n\nI would like to get more information about the event: ${event.title}\n\nBest regards`;
    Linking.openURL(`mailto:gatherup@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const openPhone = () => {
    Linking.openURL('tel:0795552928');
  };

  const truncateText = (text: string, maxLength: number) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading events...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Events</Text>
        <Text style={styles.headerSubtitle}>Discover upcoming events and activities</Text>
      </View>

      {/* Add Event Button */}
      <View style={styles.addButtonContainer}>
        <TouchableOpacity style={styles.addButton} onPress={handleAddEvent}>
          <Text style={styles.addButtonText}>+ Add Event</Text>
        </TouchableOpacity>
      </View>

      {/* Events Section */}
      {events.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No events available</Text>
          <Text style={styles.emptyStateSubtext}>Check back later for new events</Text>
        </View>
      ) : (
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
          contentContainerStyle={styles.scrollContent}
        >
          {events.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={styles.eventCard}
              onPress={() => handleEventPress(event)}
            >
              {event.image_url ? (
                <Image 
                  source={{ uri: event.image_url }} 
                  style={styles.eventImage}
                  resizeMode="cover"
                  onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
                />
              ) : (
                <View style={[styles.eventImage, styles.placeholderImage]}>
                  <Text style={styles.placeholderText}>No Image</Text>
                </View>
              )}
              
              {/* Discount Badge */}
              {event.discount && (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{event.discount}% OFF</Text>
                </View>
              )}
              
              <View style={styles.eventContent}>
                <Text style={styles.eventCategory}>{event.category || 'General'}</Text>
                <Text style={styles.eventTitle}>{truncateText(event.title, 40)}</Text>
                <Text style={styles.eventDescription}>
                  {truncateText(event.description, 70)}
                </Text>
                
                <View style={styles.eventDetails}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>📅</Text>
                    <Text style={styles.detailValue}>{formatDate(event.date)}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>📍</Text>
                    <Text style={styles.detailValue}>{truncateText(event.location, 20)}</Text>
                  </View>
                </View>
                
                <View style={styles.eventFooter}>
                  <Text style={[
                    styles.eventPrice,
                    event.price === 0 && styles.freeEvent
                  ]}>
                    {formatPrice(event.price)}
                  </Text>
                  <Text style={styles.eventHost}>By {event.host || 'Organizer'}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Event Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
              {selectedEvent && (
                <>
                  <TouchableOpacity 
                    style={styles.closeButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.closeButtonText}>×</Text>
                  </TouchableOpacity>

                  {selectedEvent.image_url ? (
                    <Image 
                      source={{ uri: selectedEvent.image_url }} 
                      style={styles.modalImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={[styles.modalImage, styles.placeholderImage]}>
                      <Text style={styles.placeholderText}>No Image Available</Text>
                    </View>
                  )}
                  
                  {/* Discount Badge in Modal */}
                  {selectedEvent.discount && (
                    <View style={styles.modalDiscountBadge}>
                      <Text style={styles.modalDiscountText}>{selectedEvent.discount}% OFF</Text>
                    </View>
                  )}
                  
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalCategory}>{selectedEvent.category || 'General'}</Text>
                    <Text style={styles.modalTitle}>{selectedEvent.title}</Text>
                    <Text style={styles.modalHost}>Hosted by {selectedEvent.host || 'Organizer'}</Text>
                  </View>

                  <View style={styles.modalDetails}>
                    <View style={styles.modalDetailRow}>
                      <Text style={styles.modalDetailLabel}>📅 Date & Time</Text>
                      <Text style={styles.modalDetailValue}>{formatDate(selectedEvent.date)} • {selectedEvent.time}</Text>
                    </View>
                    
                    <View style={styles.modalDetailRow}>
                      <Text style={styles.modalDetailLabel}>📍 Location</Text>
                      <Text style={styles.modalDetailValue}>{selectedEvent.location}</Text>
                    </View>
                    
                    <View style={styles.modalDetailRow}>
                      <Text style={styles.modalDetailLabel}>🏷️ Category</Text>
                      <Text style={styles.modalDetailValue}>{selectedEvent.category}</Text>
                    </View>
                    
                    {selectedEvent.max_attendees && (
                      <View style={styles.modalDetailRow}>
                        <Text style={styles.modalDetailLabel}>👥 Attendance</Text>
                        <Text style={styles.modalDetailValue}>
                          {selectedEvent.current_attendees || 0}/{selectedEvent.max_attendees} registered
                        </Text>
                      </View>
                    )}
                  </View>

                  {/* Price Section */}
                  <View style={styles.priceSection}>
                    <Text style={[
                      styles.modalPrice,
                      selectedEvent.price === 0 && styles.freeEvent
                    ]}>
                      {formatPrice(selectedEvent.price)}
                    </Text>
                    {selectedEvent.discount && selectedEvent.price > 0 && (
                      <Text style={styles.originalPrice}>
                        ${(selectedEvent.price / (1 - selectedEvent.discount / 100)).toFixed(2)}
                      </Text>
                    )}
                  </View>

                  {/* Description */}
                  <View style={styles.descriptionSection}>
                    <Text style={styles.sectionSubtitle}>About This Event</Text>
                    <Text style={styles.modalDescription}>
                      {selectedEvent.full_description || selectedEvent.description}
                    </Text>
                  </View>

                  {/* Contact Manager Section */}
                  <View style={styles.contactSection}>
                    <Text style={styles.sectionSubtitle}>Contact Event Manager</Text>
                    <View style={styles.contactButtons}>
                      <TouchableOpacity 
                        style={styles.contactButton} 
                        onPress={() => openWhatsApp(selectedEvent)}
                      >
                        <Text style={styles.contactButtonText}>WhatsApp</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity 
                        style={styles.contactButton} 
                        onPress={() => openEmail(selectedEvent)}
                      >
                        <Text style={styles.contactButtonText}>Email</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity 
                        style={styles.contactButton} 
                        onPress={openPhone}
                      >
                        <Text style={styles.contactButtonText}>Call</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Register Button */}
                  <TouchableOpacity 
                    style={styles.registerButton}
                    onPress={() => {
                      Alert.alert('Registration', `Register for ${selectedEvent.title}`);
                      // Add your registration logic here
                    }}
                  >
                    <Text style={styles.registerButtonText}>Register Now</Text>
                  </TouchableOpacity>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Authorization Restriction Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={authRestrictionVisible}
        onRequestClose={() => setAuthRestrictionVisible(false)}
      >
        <View style={styles.restrictionOverlay}>
          <View style={styles.restrictionContainer}>
            <View style={styles.restrictionHeader}>
              <Text style={styles.restrictionIcon}>⚡</Text>
              <Text style={styles.restrictionTitle}>Authorization Required</Text>
            </View>
            <Text style={styles.restrictionMessage}>
              You need special authorization to create events. Please contact the administrator for access rights.
            </Text>
            <TouchableOpacity 
              style={styles.restrictionButton}
              onPress={() => setAuthRestrictionVisible(false)}
            >
              <Text style={styles.restrictionButtonText}>Understand</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
    backgroundColor: '#f8f9fa',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  addButtonContainer: {
    padding: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  addButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  horizontalScroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 15,
    gap: 15,
    paddingBottom: 20,
  },
  eventCard: {
    width: 300,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginRight: 15,
  },
  eventImage: {
    width: '100%',
    height: 160,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  placeholderImage: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  discountBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FFD700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  discountText: {
    color: '#1a1a1a',
    fontSize: 10,
    fontWeight: 'bold',
  },
  eventContent: {
    padding: 15,
  },
  eventCategory: {
    fontSize: 12,
    color: '#007bff',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
  },
  eventDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
    marginBottom: 12,
  },
  eventDetails: {
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 12,
    marginRight: 6,
  },
  detailValue: {
    fontSize: 12,
    color: '#666',
    flex: 1,
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  freeEvent: {
    color: '#4CAF50',
  },
  eventHost: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
  },
  loadingText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 40,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    maxHeight: '90%',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  modalContent: {
    flex: 1,
  },
  closeButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 20,
  },
  modalImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalDiscountBadge: {
    position: 'absolute',
    top: 170,
    right: 20,
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  modalDiscountText: {
    color: '#1a1a1a',
    fontSize: 12,
    fontWeight: 'bold',
  },
  modalHeader: {
    padding: 20,
    paddingBottom: 15,
  },
  modalCategory: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    lineHeight: 28,
  },
  modalHost: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
  modalDetails: {
    padding: 20,
    paddingTop: 0,
  },
  modalDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  modalDetailLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    flex: 1,
  },
  modalDetailValue: {
    fontSize: 14,
    color: '#666',
    flex: 2,
    textAlign: 'right',
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
    marginHorizontal: 20,
    borderRadius: 12,
    gap: 10,
  },
  modalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  originalPrice: {
    fontSize: 16,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  descriptionSection: {
    padding: 20,
  },
  sectionSubtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  modalDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  contactSection: {
    padding: 20,
    paddingTop: 0,
  },
  contactButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  contactButton: {
    flex: 1,
    backgroundColor: '#007bff',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  registerButton: {
    backgroundColor: '#28a745',
    margin: 20,
    marginTop: 10,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Restriction Modal Styles
  restrictionOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  restrictionContainer: {
    backgroundColor: '#FFD700',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 320,
    borderWidth: 3,
    borderColor: '#FFC107',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  restrictionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  restrictionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  restrictionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#856404',
  },
  restrictionMessage: {
    fontSize: 16,
    color: '#856404',
    lineHeight: 22,
    marginBottom: 20,
    textAlign: 'center',
  },
  restrictionButton: {
    backgroundColor: '#856404',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  restrictionButtonText: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PostsScreen;