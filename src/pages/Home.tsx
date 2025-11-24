// import React, { useState, useEffect } from 'react';
// import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
// import { useAuth } from '../../lib/auth';
// import GatherUpAI from '../components/GeminiChat';

// // Define the Event type
// interface Event {
//   id: number;
//   title: string;
//   description: string;
//   date: string;
//   time: string;
//   location: string;
//   category: string;
//   price: number;
//   image_url: string;
// }

// // Mock data - will always work
// const MOCK_EVENTS: Event[] = [
//   {
//     id: 1,
//     title: "Python Programming Workshop",
//     description: "Join us for an interactive workshop where you'll learn the fundamentals of Python programming. Perfect for beginners! We'll cover variables, loops, functions, and build a small project together.",
//     date: "2024-12-05",
//     time: "18:00",
//     location: "Tech Hub Downtown, 123 Main Street",
//     category: "technology",
//     price: 25.00,
//     image_url: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=500"
//   },
//   {
//     id: 2,
//     title: "Community Garden Volunteer Day",
//     description: "Get your hands dirty and help maintain our beautiful community garden! Learn about organic gardening, meet like-minded people, and take home some fresh produce.",
//     date: "2024-12-10",
//     time: "09:00",
//     location: "Sunshine Community Garden, 567 Green Lane",
//     category: "community",
//     price: 0.00,
//     image_url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=500"
//   },
//   {
//     id: 3,
//     title: "Mindfulness and Meditation Retreat",
//     description: "Take a break from the hustle and bustle to reconnect with yourself. This half-day retreat includes guided meditation and mindfulness practices.",
//     date: "2024-12-15",
//     time: "10:00",
//     location: "Serenity Park, 234 Peace Road",
//     category: "wellness",
//     price: 35.00,
//     image_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500"
//   }
// ];

// const HomeScreen = () => {
//   const { user } = useAuth();
//   const [featuredEvents, setFeaturedEvents] = useState<Event[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [backendStatus, setBackendStatus] = useState<'checking' | 'connected' | 'failed'>('checking');

//   useEffect(() => {
//     checkBackendAndLoadEvents();
//   }, []);

//   const checkBackendAndLoadEvents = async () => {
//     let success = false;
    
//     try {
//       // First, check if backend is responsive
//       const healthResponse = await fetch('http://localhost:3000/api/health');
      
//       if (healthResponse.ok) {
//         // Backend is working, try to get real events
//         try {
//           const eventsResponse = await fetch('http://localhost:3000/api/events/featured');
//           if (eventsResponse.ok) {
//             const data = await eventsResponse.json();
//             if (data.success && data.events) {
//               setFeaturedEvents(data.events);
//               setBackendStatus('connected');
//               success = true;
//               console.log('✅ Using real backend data');
//             }
//           }
//         } catch (eventsError) {
//           console.log('Events endpoint failed:', eventsError);
//         }
//       }
//     } catch (error) {
//       console.log('Backend not available, using mock data:', error);
//     }
    
//     // If backend failed, use mock data
//     if (!success) {
//       setFeaturedEvents(MOCK_EVENTS);
//       setBackendStatus('failed');
//       console.log('📋 Using mock data');
//     }
    
//     // Always set loading to false
//     setLoading(false);
//   };

//   const formatDate = (dateString: string) => {
//     try {
//       const date = new Date(dateString);
//       return date.toLocaleDateString('en-US', { 
//         month: 'short', 
//         day: 'numeric',
//         year: 'numeric'
//       });
//     } catch {
//       return 'Date TBD';
//     }
//   };

//   const formatPrice = (price: number) => {
//     return price === 0 ? 'Free' : `$${price.toFixed(2)}`;
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView style={styles.content}>
//         <View style={styles.heroSection}>
//           <Text style={styles.title}>Welcome to EventFinder</Text>
//           <Text style={styles.subtitle}>
//             {user ? `Hello, ${user.email}!` : 'Discover amazing educational events around you'}
//           </Text>
//           <Text style={styles.description}>
//             Find the best workshops, seminars, and community events. 
//             Learn new skills, meet like-minded people, and grow together!
//           </Text>
          
//           {/* Backend status indicator */}
//           {backendStatus === 'failed' && (
//             <View style={styles.warningBanner}>
//               <Text style={styles.warningText}>
//                 ⚠️ Using sample data - Backend connection issue
//               </Text>
//             </View>
//           )}
//         </View>

//         {/* Featured Events Section */}
//         <View style={styles.eventsSection}>
//           <Text style={styles.sectionTitle}>Featured Events</Text>
          
//           {loading ? (
//             <View style={styles.centerContent}>
//               <Text style={styles.loadingText}>Loading events...</Text>
//             </View>
//           ) : featuredEvents.length === 0 ? (
//             <View style={styles.centerContent}>
//               <Text style={styles.loadingText}>No events found</Text>
//             </View>
//           ) : (
//             featuredEvents.map((event) => (
//               <TouchableOpacity key={event.id} style={styles.eventCard}>
//                 <Image 
//                   source={{ uri: event.image_url }} 
//                   style={styles.eventImage}
//                   resizeMode="cover"
//                   defaultSource={{ uri: 'https://placehold.co/600x300/f3f4f6/333' }}
//                 />
//                 <View style={styles.eventContent}>
//                   <Text style={styles.eventTitle}>{event.title}</Text>
//                   <Text style={styles.eventDate}>
//                     {formatDate(event.date)} • {event.time}
//                   </Text>
//                   <Text style={styles.eventLocation}>{event.location}</Text>
//                   <Text style={styles.eventDescription} numberOfLines={2}>
//                     {event.description}
//                   </Text>
//                   <View style={styles.eventFooter}>
//                     <Text style={styles.eventCategory}>{event.category}</Text>
//                     <Text style={[
//                       styles.eventPrice,
//                       event.price === 0 && styles.freeEvent
//                     ]}>
//                       {formatPrice(event.price)}
//                     </Text>
//                   </View>
//                 </View>
//               </TouchableOpacity>
//             ))
//           )}
//         </View>
//       </ScrollView>

//       <GatherUpAI />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   content: {
//     flex: 1,
//   },
//   heroSection: {
//     padding: 20,
//     alignItems: 'center',
//     backgroundColor: '#f8f9fa',
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     textAlign: 'center',
//     color: '#333',
//   },
//   subtitle: {
//     fontSize: 18,
//     marginBottom: 15,
//     textAlign: 'center',
//     color: '#666',
//   },
//   description: {
//     fontSize: 16,
//     textAlign: 'center',
//     lineHeight: 24,
//     color: '#555',
//     maxWidth: 400,
//   },
//   warningBanner: {
//     backgroundColor: '#fff3cd',
//     padding: 12,
//     borderRadius: 8,
//     marginTop: 16,
//     borderWidth: 1,
//     borderColor: '#ffeaa7',
//   },
//   warningText: {
//     color: '#856404',
//     fontSize: 14,
//     textAlign: 'center',
//     fontWeight: '500',
//   },
//   eventsSection: {
//     padding: 20,
//   },
//   sectionTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     color: '#333',
//   },
//   centerContent: {
//     alignItems: 'center',
//     padding: 40,
//   },
//   eventCard: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     marginBottom: 16,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//     overflow: 'hidden',
//   },
//   eventImage: {
//     width: '100%',
//     height: 150,
//   },
//   eventContent: {
//     padding: 16,
//   },
//   eventTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 8,
//     color: '#333',
//   },
//   eventDate: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 4,
//   },
//   eventLocation: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 8,
//   },
//   eventDescription: {
//     fontSize: 14,
//     color: '#555',
//     lineHeight: 20,
//     marginBottom: 12,
//   },
//   eventFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   eventCategory: {
//     fontSize: 12,
//     color: '#007bff',
//     fontWeight: '500',
//     textTransform: 'capitalize',
//   },
//   eventPrice: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#28a745',
//   },
//   freeEvent: {
//     color: '#28a745',
//   },
//   loadingText: {
//     textAlign: 'center',
//     color: '#666',
//     fontSize: 16,
//     marginBottom: 8,
//   },
// });

// export default HomeScreen;
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Linking } from 'react-native';
import { useAuth } from '../../lib/auth';
import GatherUpAI from '../components/GeminiChat';

import EventModal from '../pages/ViewPost';
import BlogModal from '../pages/ViewBlog';
// Define the Event type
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
}
interface Blog {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  readTime: string;
  full_content?: string;
  published_date?: string;
  tags?: string[];
}
// Mock data - will always work
const MOCK_EVENTS: Event[] = [
  {
    id: 1,
    title: "Python Programming Workshop",
    description: "Join us for an interactive workshop where you'll learn the fundamentals of Python programming. Perfect for beginners!",
    date: "2024-12-05",
    time: "18:00",
    location: "Tech Hub Downtown",
    category: "technology",
    price: 25.00,
    image_url: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=500",
    host: "Tech Academy",
    discount: 10
  },
  {
    id: 2,
    title: "Community Garden Volunteer Day",
    description: "Get your hands dirty and help maintain our beautiful community garden!",
    date: "2024-12-10",
    time: "09:00",
    location: "Sunshine Community Garden",
    category: "community",
    price: 0.00,
    image_url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=500",
    host: "Green Community Org"
  },
  {
    id: 3,
    title: "Mindfulness and Meditation Retreat",
    description: "Take a break from the hustle and bustle to reconnect with yourself.",
    date: "2024-12-15",
    time: "10:00",
    location: "Serenity Park",
    category: "wellness",
    price: 35.00,
    image_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
    host: "Wellness Center",
    discount: 15
  },
  {
    id: 4,
    title: "Digital Marketing Masterclass",
    description: "Learn advanced digital marketing strategies from industry experts.",
    date: "2024-12-20",
    time: "14:00",
    location: "Business Innovation Center",
    category: "business",
    price: 45.00,
    image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
    host: "Marketing Pros",
    discount: 20
  }
];

// Mock blog posts data
const MOCK_BLOGS = [
  {
    id: 1,
    title: "10 Tips for Better Learning",
    excerpt: "Discover proven strategies to enhance your learning experience...",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400",
    author: "Learning Expert",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "The Future of Education",
    excerpt: "How technology is transforming the way we learn and teach...",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400",
    author: "Tech Educator",
    readTime: "7 min read"
  },
  {
    id: 3,
    title: "Community Building 101",
    excerpt: "Learn how to create engaging and supportive communities...",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
    author: "Community Manager",
    readTime: "4 min read"
  },
  {
    id: 4,
    title: "Wellness in Digital Age",
    excerpt: "Maintaining mental health while staying connected online...",
    image: "https://images.unsplash.com/photo-1593811167562-9cef47bf5a07?w=400",
    author: "Wellness Coach",
    readTime: "6 min read"
  }
];

// Mock testimonies
const TESTIMONIES = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Student",
    content: "EventFinder helped me discover amazing workshops that transformed my career!",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150"
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "Professional",
    content: "The quality of events and the community here is exceptional. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Community Leader",
    content: "A fantastic platform for connecting with like-minded learners and experts.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
  },
    {
    id: 4,
    name: "David Thompson",
    role: "University Student",
    content: "As a student, the free and affordable events have been invaluable. The mindfulness retreat helped me manage exam stress, and I've made friends through various workshops.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
  },
  {
    id: 5,
    name: "Priya Patel",
    role: "Small Business Owner",
    content: "The digital marketing masterclass revolutionized how I approach my business. Practical, actionable advice that delivered real results. The discount made it accessible for my budget.",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150"
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Career Changer",
    content: "After 10 years in a different industry, EventFinder helped me pivot into tech. The supportive community and high-quality workshops made my transition smooth and successful.",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150"
  }
];

const HomeScreen = () => {
  const { user } = useAuth();
  const [featuredEvents, setFeaturedEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [backendStatus, setBackendStatus] = useState<'checking' | 'connected' | 'failed'>('checking');
const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
const [eventModalVisible, setEventModalVisible] = useState(false);
const [blogModalVisible, setBlogModalVisible] = useState(false);
  useEffect(() => {
    checkBackendAndLoadEvents();
  }, []);

  const checkBackendAndLoadEvents = async () => {
    let success = false;
    
    try {
      // First, check if backend is responsive
      const healthResponse = await fetch('http://localhost:3000/api/health');
      
      if (healthResponse.ok) {
        // Backend is working, try to get real events
        try {
          const eventsResponse = await fetch('http://localhost:3000/api/events/featured');
          if (eventsResponse.ok) {
            const data = await eventsResponse.json();
            if (data.success && data.events) {
              setFeaturedEvents(data.events);
              setBackendStatus('connected');
              success = true;
              console.log('✅ Using real backend data');
            }
          }
        } catch (eventsError) {
          console.log('Events endpoint failed:', eventsError);
        }
      }
    } catch (error) {
      console.log('Backend not available, using mock data:', error);
    }
    
    // If backend failed, use mock data
    if (!success) {
      setFeaturedEvents(MOCK_EVENTS);
      setBackendStatus('failed');
      console.log('📋 Using mock data');
    }
    
    // Always set loading to false
    setLoading(false);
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

  const openWhatsApp = () => {
    Linking.openURL('https://wa.me/27795552928');
  };

  const openEmail = () => {
    Linking.openURL('mailto:gatherup@gmail.com');
  };

  const openLinkedIn = () => {
    Linking.openURL('https://linkedin.com/company/gatherup');
  };
const handleEventPress = (event: Event) => {
  setSelectedEvent(event);
  setEventModalVisible(true);
};

const handleBlogPress = (blog: Blog) => {
  setSelectedBlog(blog);
  setBlogModalVisible(true);
};

const handleEventRegister = (eventId: number) => {
  // Handle registration logic here
  console.log('Registering for event:', eventId);
  setEventModalVisible(false);
};
  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.title}>Welcome to EventFinder</Text>
          <Text style={styles.subtitle}>
            {user ? `Hello, ${user.email}!` : 'Discover amazing educational events around you'}
          </Text>
          <Text style={styles.description}>
            Find the best workshops, seminars, and community events. 
            Learn new skills, meet like-minded people, and grow together!
          </Text>
          
          {/* Backend status indicator */}
          {backendStatus === 'failed' && (
            <View style={styles.warningBanner}>
              <Text style={styles.warningText}>
                ⚠️ Using sample data - Backend connection issue
              </Text>
            </View>
          )}
        </View>

        {/* Featured Events Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Featured Events</Text>
          
          {loading ? (
            <View style={styles.centerContent}>
              <Text style={styles.loadingText}>Loading events...</Text>
            </View>
          ) : featuredEvents.length === 0 ? (
            <View style={styles.centerContent}>
              <Text style={styles.loadingText}>No events found</Text>
            </View>
          ) : (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.horizontalScroll}
            >
              {featuredEvents.map((event) => (
                <TouchableOpacity 
                  key={event.id} 
                  style={styles.eventCardHorizontal}
                  onPress={() => handleEventPress(event)}
                >
                  <Image 
                    source={{ uri: event.image_url }} 
                    style={styles.eventImageHorizontal}
                    resizeMode="cover"
                    defaultSource={{ uri: 'https://placehold.co/600x300/f3f4f6/333' }}
                  />
                  {event.discount && (
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountText}>{event.discount}% OFF</Text>
                    </View>
                  )}
                  <View style={styles.eventContentHorizontal}>
                    <Text style={styles.eventTitleHorizontal}>{event.title}</Text>
                    <Text style={styles.eventHost}>Hosted by {event.host}</Text>
                    <Text style={styles.eventDateHorizontal}>
                      {formatDate(event.date)} • {event.time}
                    </Text>
                    <Text style={styles.eventLocationHorizontal}>{event.location}</Text>
                    <View style={styles.eventFooterHorizontal}>
                      <Text style={styles.eventCategory}>{event.category}</Text>
                      <Text style={[
                        styles.eventPriceHorizontal,
                        event.price === 0 && styles.freeEvent
                      ]}>
                        {formatPrice(event.price)}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Blog Posts Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Latest Blogs</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {MOCK_BLOGS.map((blog) => (
              <TouchableOpacity 
                key={blog.id} 
                style={styles.blogCard}
                onPress={() => handleBlogPress(blog)}
              >
                <Image 
                  source={{ uri: blog.image }} 
                  style={styles.blogImage}
                  resizeMode="cover"
                />
                <View style={styles.blogContent}>
                  <Text style={styles.blogTitle}>{blog.title}</Text>
                  <Text style={styles.blogExcerpt} numberOfLines={2}>
                    {blog.excerpt}
                  </Text>
                  <View style={styles.blogFooter}>
                    <Text style={styles.blogAuthor}>{blog.author}</Text>
                    <Text style={styles.blogReadTime}>{blog.readTime}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Testimonies Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>What Our Users Say</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {TESTIMONIES.map((testimony) => (
              <View key={testimony.id} style={styles.testimonyCard}>
                <Image 
                  source={{ uri: testimony.avatar }} 
                  style={styles.testimonyAvatar}
                />
                <Text style={styles.testimonyContent}>"{testimony.content}"</Text>
                <Text style={styles.testimonyName}>{testimony.name}</Text>
                <Text style={styles.testimonyRole}>{testimony.role}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Footer Section */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Connect With Us</Text>
          <Text style={styles.footerDescription}>
            Have questions or want to partner with us? Get in touch!
          </Text>
          
          <View style={styles.socialLinks}>
            <TouchableOpacity style={styles.socialButton} onPress={openWhatsApp}>
              <Text style={styles.socialButtonText}>WhatsApp</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.socialButton} onPress={openEmail}>
              <Text style={styles.socialButtonText}>Email</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.socialButton} onPress={openLinkedIn}>
              <Text style={styles.socialButtonText}>LinkedIn</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contactInfo}>
            <Text style={styles.contactText}>📞 079 555 2928</Text>
            <Text style={styles.contactText}>✉️ gatherup@gmail.com</Text>
          </View>

          <View style={styles.copyright}>
            <Text style={styles.copyrightText}>
              © 2024 EventFinder. All rights reserved.
            </Text>
            <Text style={styles.copyrightSubText}>
              Made with ❤️ for the community
            </Text>
          </View>
        </View>
      </ScrollView>
      <EventModal
        visible={eventModalVisible}
        event={selectedEvent}
        onClose={() => setEventModalVisible(false)}
        onRegister={handleEventRegister}
      />

      <BlogModal
        visible={blogModalVisible}
        blog={selectedBlog}
        onClose={() => setBlogModalVisible(false)}
      />
      <GatherUpAI />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
  heroSection: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#333',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 15,
    textAlign: 'center',
    color: '#666',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    color: '#555',
    maxWidth: 400,
  },
  warningBanner: {
    backgroundColor: '#fff3cd',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  warningText: {
    color: '#856404',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
  sectionContainer: {
    borderRadius: 10,
    padding: 5,
    marginHorizontal: 180,
    marginVertical: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  horizontalScroll: {
    paddingVertical: 10,
  },
  centerContent: {
    alignItems: 'center',
    padding: 40,
  },
  // Horizontal Event Cards
  eventCardHorizontal: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 16,
    width: 280,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  eventImageHorizontal: {
    width: '100%',
    height: 120,
  },
  eventContentHorizontal: {
    padding: 12,
  },
  eventTitleHorizontal: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  eventHost: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  eventDateHorizontal: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  eventLocationHorizontal: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  eventFooterHorizontal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventCategory: {
    fontSize: 11,
    color: '#007bff',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  eventPriceHorizontal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#28a745',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#dc3545',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  // Blog Cards
  blogCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 16,
    width: 220,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  blogImage: {
    width: '100%',
    height: 100,
  },
  blogContent: {
    padding: 12,
  },
  blogTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#333',
  },
  blogExcerpt: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    marginBottom: 8,
  },
  blogFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  blogAuthor: {
    fontSize: 11,
    color: '#007bff',
  },
  blogReadTime: {
    fontSize: 11,
    color: '#999',
  },
  // Testimony Cards
  testimonyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 16,
    width: 250,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  testimonyAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 12,
  },
  testimonyContent: {
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 20,
    color: '#555',
    marginBottom: 12,
  },
  testimonyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  testimonyRole: {
    fontSize: 12,
    color: '#666',
  },
  // Footer
  footer: {
    backgroundColor: '#1a1a1a',
    padding: 30,
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  footerDescription: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  socialLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  socialButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  socialButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  contactInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  contactText: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 5,
  },
  copyright: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#333',
    paddingTop: 20,
    width: '100%',
  },
  copyrightText: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 5,
  },
  copyrightSubText: {
    color: '#ccc',
    fontSize: 12,
  },
  freeEvent: {
    color: '#28a745',
  },
  loadingText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginBottom: 8,
  },
});

export default HomeScreen;