// // // import React from 'react';
// // // import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

// // // const BlogScreen = () => {
// // //   const blogPosts = [
// // //     { id: 1, title: 'First Blog Post', excerpt: 'This is the first blog post...' },
// // //     { id: 2, title: 'Second Blog Post', excerpt: 'This is the second blog post...' },
// // //     { id: 3, title: 'Third Blog Post', excerpt: 'This is the third blog post...' },
// // //   ];

// // //   return (
// // //     <ScrollView style={styles.container}>
// // //       <View style={styles.content}>
// // //         <Text style={styles.title}>Blog</Text>
        
// // //         {blogPosts.map((post) => (
// // //           <TouchableOpacity key={post.id} style={styles.postCard}>
// // //             <Text style={styles.postTitle}>{post.title}</Text>
// // //             <Text style={styles.postExcerpt}>{post.excerpt}</Text>
// // //           </TouchableOpacity>
// // //         ))}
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
// // //     marginBottom: 20,
// // //     textAlign: 'center',
// // //   },
// // //   postCard: {
// // //     backgroundColor: '#f8f9fa',
// // //     padding: 15,
// // //     borderRadius: 8,
// // //     marginBottom: 15,
// // //   },
// // //   postTitle: {
// // //     fontSize: 18,
// // //     fontWeight: 'bold',
// // //     marginBottom: 5,
// // //   },
// // //   postExcerpt: {
// // //     fontSize: 14,
// // //     color: '#666',
// // //   },
// // // });

// // // export default BlogScreen;
// // import React, { useState, useEffect } from 'react';
// // import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';

// // interface BlogPost {
// //   id: number;
// //   title: string;
// //   excerpt: string;
// //   content: string;
// //   author: string;
// //   category: string;
// //   image_url: string;
// //   published_at: string;
// // }

// // const BlogScreen = () => {
// //   const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     fetchBlogPosts();
// //   }, []);

// //   const fetchBlogPosts = async () => {
// //     try {
// //       const response = await fetch('http://localhost:3000/api/blog-posts');
// //       const data = await response.json();
      
// //       if (data.success) {
// //         setBlogPosts(data.posts);
// //       }
// //     } catch (error) {
// //       console.error('Error fetching blog posts:', error);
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

// //   return (
// //     <ScrollView style={styles.container}>
// //       <View style={styles.content}>
// //         <Text style={styles.title}>Community Blog</Text>
// //         <Text style={styles.subtitle}>Insights, stories, and tips from our learning community</Text>
        
// //         {loading ? (
// //           <Text style={styles.loadingText}>Loading blog posts...</Text>
// //         ) : blogPosts.length === 0 ? (
// //           <Text style={styles.noPostsText}>No blog posts available at the moment.</Text>
// //         ) : (
// //           blogPosts.map((post) => (
// //             <TouchableOpacity key={post.id} style={styles.postCard}>
// //               {post.image_url && (
// //                 <Image 
// //                   source={{ uri: post.image_url }} 
// //                   style={styles.postImage}
// //                   resizeMode="cover"
// //                 />
// //               )}
// //               <View style={styles.postContent}>
// //                 <Text style={styles.postCategory}>{post.category}</Text>
// //                 <Text style={styles.postTitle}>{post.title}</Text>
// //                 <Text style={styles.postExcerpt}>{post.excerpt}</Text>
// //                 <View style={styles.postFooter}>
// //                   <Text style={styles.postAuthor}>By {post.author}</Text>
// //                   <Text style={styles.postDate}>{formatDate(post.published_at)}</Text>
// //                 </View>
// //               </View>
// //             </TouchableOpacity>
// //           ))
// //         )}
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
// //   title: {
// //     fontSize: 28,
// //     fontWeight: 'bold',
// //     marginBottom: 8,
// //     textAlign: 'center',
// //     color: '#333',
// //   },
// //   subtitle: {
// //     fontSize: 16,
// //     marginBottom: 30,
// //     textAlign: 'center',
// //     color: '#666',
// //   },
// //   postCard: {
// //     backgroundColor: '#fff',
// //     borderRadius: 12,
// //     marginBottom: 20,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.1,
// //     shadowRadius: 4,
// //     elevation: 3,
// //     overflow: 'hidden',
// //   },
// //   postImage: {
// //     width: '100%',
// //     height: 200,
// //   },
// //   postContent: {
// //     padding: 16,
// //   },
// //   postCategory: {
// //     fontSize: 12,
// //     color: '#007bff',
// //     fontWeight: '500',
// //     textTransform: 'uppercase',
// //     marginBottom: 8,
// //   },
// //   postTitle: {
// //     fontSize: 20,
// //     fontWeight: 'bold',
// //     marginBottom: 12,
// //     color: '#333',
// //     lineHeight: 24,
// //   },
// //   postExcerpt: {
// //     fontSize: 16,
// //     color: '#555',
// //     lineHeight: 22,
// //     marginBottom: 16,
// //   },
// //   postFooter: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //   },
// //   postAuthor: {
// //     fontSize: 14,
// //     color: '#666',
// //     fontWeight: '500',
// //   },
// //   postDate: {
// //     fontSize: 14,
// //     color: '#999',
// //   },
// //   loadingText: {
// //     textAlign: 'center',
// //     color: '#666',
// //     fontSize: 16,
// //     marginTop: 40,
// //   },
// //   noPostsText: {
// //     textAlign: 'center',
// //     color: '#666',
// //     fontSize: 16,
// //     marginTop: 40,
// //     fontStyle: 'italic',
// //   },
// // });

// // export default BlogScreen;
// import React, { useState, useEffect } from 'react';
// import { 
//   View, 
//   Text, 
//   ScrollView, 
//   TouchableOpacity, 
//   StyleSheet, 
//   Image, 
//   Modal,
//   TextInput,
//   Alert,
//   Dimensions 
// } from 'react-native';

// interface BlogPost {
//   id: number;
//   title: string;
//   excerpt: string;
//   content: string;
//   author: string;
//   category: string;
//   image_url: string;
//   published_at: string;
// }

// const { width: screenWidth } = Dimensions.get('window');

// const BlogScreen = () => {
//   const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [addModalVisible, setAddModalVisible] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [carouselIndex, setCarouselIndex] = useState(0);
//   const [newBlog, setNewBlog] = useState({
//     title: '',
//     excerpt: '',
//     content: '',
//     author: '',
//     category: 'technology',
//     image_url: ''
//   });

//   // Featured blog posts for carousel
//   const featuredBlogs = [
//     {
//       id: 1,
//       title: "The Future of Learning",
//       excerpt: "Discover how technology is revolutionizing education and lifelong learning.",
//       image_url: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800",
//       category: "Education"
//     },
//     {
//       id: 2,
//       title: "Community Building Strategies",
//       excerpt: "Learn effective ways to build and maintain engaged communities.",
//       image_url: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800",
//       category: "Community"
//     },
//     {
//       id: 3,
//       title: "Mindfulness in Modern Life",
//       excerpt: "Practical tips for incorporating mindfulness into your daily routine.",
//       image_url: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=800",
//       category: "Wellness"
//     }
//   ];

//   const categories = ['All', 'Technology', 'Education', 'Community', 'Wellness', 'Business', 'Personal Growth'];

//   useEffect(() => {
//     fetchBlogPosts();
//   }, []);

//   const fetchBlogPosts = async () => {
//     try {
//       const response = await fetch('http://localhost:3000/api/blog-posts');
//       const data = await response.json();
      
//       if (data.success) {
//         setBlogPosts(data.posts);
//       }
//     } catch (error) {
//       console.error('Error fetching blog posts:', error);
//       // Use mock data if backend fails
//       setBlogPosts([
//         {
//           id: 1,
//           title: "Getting Started with React Native",
//           excerpt: "A comprehensive guide to starting your mobile development journey with React Native.",
//           content: "Full content here...",
//           author: "Tech Mentor",
//           category: "Technology",
//           image_url: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
//           published_at: "2024-11-20"
//         },
//         {
//           id: 2,
//           title: "The Power of Community Learning",
//           excerpt: "How learning in communities can accelerate your growth and development.",
//           content: "Full content here...",
//           author: "Community Leader",
//           category: "Community",
//           image_url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
//           published_at: "2024-11-18"
//         },
//         {
//           id: 3,
//           title: "Mindful Productivity",
//           excerpt: "Achieve more by doing less through mindful work practices.",
//           content: "Full content here...",
//           author: "Wellness Coach",
//           category: "Wellness",
//           image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
//           published_at: "2024-11-15"
//         }
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAddBlog = async () => {
//     if (!newBlog.title || !newBlog.excerpt || !newBlog.content || !newBlog.author) {
//       Alert.alert('Error', 'Please fill in all required fields');
//       return;
//     }

//     try {
//       // Here you would typically send the data to your backend
//       const tempBlog = {
//         id: blogPosts.length + 1,
//         ...newBlog,
//         published_at: new Date().toISOString()
//       };
      
//       setBlogPosts(prev => [tempBlog, ...prev]);
//       setAddModalVisible(false);
//       setNewBlog({
//         title: '',
//         excerpt: '',
//         content: '',
//         author: '',
//         category: 'technology',
//         image_url: ''
//       });
//       Alert.alert('Success', 'Blog post added successfully!');
//     } catch (error) {
//       Alert.alert('Error', 'Failed to add blog post');
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { 
//       month: 'long', 
//       day: 'numeric',
//       year: 'numeric'
//     });
//   };

//   const filteredBlogs = selectedCategory === 'All' 
//     ? blogPosts 
//     : blogPosts.filter(post => post.category === selectedCategory);

//   return (
//     <View style={styles.container}>
//       <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
//         {/* Carousel Section */}
//         <View style={styles.carouselContainer}>
//           <ScrollView
//             horizontal
//             pagingEnabled
//             showsHorizontalScrollIndicator={false}
//             onScroll={(event) => {
//               const index = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
//               setCarouselIndex(index);
//             }}
//             scrollEventThrottle={16}
//           >
//             {featuredBlogs.map((blog, index) => (
//               <View key={blog.id} style={styles.carouselSlide}>
//                 <Image 
//                   source={{ uri: blog.image_url }} 
//                   style={styles.carouselImage}
//                   resizeMode="cover"
//                 />
//                 <View style={styles.carouselOverlay}>
//                   <Text style={styles.carouselCategory}>{blog.category}</Text>
//                   <Text style={styles.carouselTitle}>{blog.title}</Text>
//                   <Text style={styles.carouselExcerpt}>{blog.excerpt}</Text>
//                 </View>
//               </View>
//             ))}
//           </ScrollView>
          
//           {/* Carousel Indicators */}
//           <View style={styles.carouselIndicators}>
//             {featuredBlogs.map((_, index) => (
//               <View
//                 key={index}
//                 style={[
//                   styles.indicator,
//                   index === carouselIndex && styles.activeIndicator
//                 ]}
//               />
//             ))}
//           </View>
//         </View>

//         {/* Add Blog Button */}
//         <View style={styles.addButtonContainer}>
//           <TouchableOpacity 
//             style={styles.addButton}
//             onPress={() => setAddModalVisible(true)}
//           >
//             <Text style={styles.addButtonText}>+ Write New Blog</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Categories Filter */}
//         <ScrollView 
//           horizontal 
//           showsHorizontalScrollIndicator={false}
//           style={styles.categoriesContainer}
//         >
//           {categories.map((category) => (
//             <TouchableOpacity
//               key={category}
//               style={[
//                 styles.categoryChip,
//                 selectedCategory === category && styles.selectedCategoryChip
//               ]}
//               onPress={() => setSelectedCategory(category)}
//             >
//               <Text style={[
//                 styles.categoryText,
//                 selectedCategory === category && styles.selectedCategoryText
//               ]}>
//                 {category}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>

//         {/* Latest Blogs Horizontal Section */}
//         <View style={styles.sectionContainer}>
//           <Text style={styles.sectionTitle}>Latest Blogs</Text>
//           <ScrollView 
//             horizontal 
//             showsHorizontalScrollIndicator={false}
//             style={styles.horizontalScroll}
//           >
//             {filteredBlogs.slice(0, 5).map((post) => (
//               <TouchableOpacity key={post.id} style={styles.horizontalCard}>
//                 <Image 
//                   source={{ uri: post.image_url }} 
//                   style={styles.horizontalImage}
//                   resizeMode="cover"
//                 />
//                 <View style={styles.horizontalContent}>
//                   <Text style={styles.horizontalCategory}>{post.category}</Text>
//                   <Text style={styles.horizontalTitle} numberOfLines={2}>
//                     {post.title}
//                   </Text>
//                   <Text style={styles.horizontalExcerpt} numberOfLines={2}>
//                     {post.excerpt}
//                   </Text>
//                   <View style={styles.horizontalFooter}>
//                     <Text style={styles.horizontalAuthor}>By {post.author}</Text>
//                   </View>
//                 </View>
//               </TouchableOpacity>
//             ))}
//           </ScrollView>
//         </View>

//         {/* All Blogs Vertical List */}
//         <View style={styles.sectionContainer}>
//           <Text style={styles.sectionTitle}>All Blog Posts</Text>
//           {loading ? (
//             <Text style={styles.loadingText}>Loading blog posts...</Text>
//           ) : filteredBlogs.length === 0 ? (
//             <Text style={styles.noPostsText}>No blog posts available in this category.</Text>
//           ) : (
//             filteredBlogs.map((post) => (
//               <TouchableOpacity key={post.id} style={styles.postCard}>
//                 {post.image_url && (
//                   <Image 
//                     source={{ uri: post.image_url }} 
//                     style={styles.postImage}
//                     resizeMode="cover"
//                   />
//                 )}
//                 <View style={styles.postContent}>
//                   <Text style={styles.postCategory}>{post.category}</Text>
//                   <Text style={styles.postTitle}>{post.title}</Text>
//                   <Text style={styles.postExcerpt}>{post.excerpt}</Text>
//                   <View style={styles.postFooter}>
//                     <Text style={styles.postAuthor}>By {post.author}</Text>
//                     <Text style={styles.postDate}>{formatDate(post.published_at)}</Text>
//                   </View>
//                 </View>
//               </TouchableOpacity>
//             ))
//           )}
//         </View>
//       </ScrollView>

//       {/* Add Blog Modal */}
//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={addModalVisible}
//         onRequestClose={() => setAddModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContainer}>
//             <ScrollView style={styles.modalContent}>
//               <Text style={styles.modalTitle}>Write New Blog</Text>
              
//               <TextInput
//                 style={styles.input}
//                 placeholder="Blog Title *"
//                 value={newBlog.title}
//                 onChangeText={(text) => setNewBlog(prev => ({ ...prev, title: text }))}
//               />
              
//               <TextInput
//                 style={[styles.input, styles.textArea]}
//                 placeholder="Excerpt *"
//                 value={newBlog.excerpt}
//                 onChangeText={(text) => setNewBlog(prev => ({ ...prev, excerpt: text }))}
//                 multiline
//                 numberOfLines={3}
//               />
              
//               <TextInput
//                 style={[styles.input, styles.textArea]}
//                 placeholder="Content *"
//                 value={newBlog.content}
//                 onChangeText={(text) => setNewBlog(prev => ({ ...prev, content: text }))}
//                 multiline
//                 numberOfLines={6}
//               />
              
//               <TextInput
//                 style={styles.input}
//                 placeholder="Author Name *"
//                 value={newBlog.author}
//                 onChangeText={(text) => setNewBlog(prev => ({ ...prev, author: text }))}
//               />
              
//               <TextInput
//                 style={styles.input}
//                 placeholder="Image URL (optional)"
//                 value={newBlog.image_url}
//                 onChangeText={(text) => setNewBlog(prev => ({ ...prev, image_url: text }))}
//               />
              
//               <View style={styles.modalButtons}>
//                 <TouchableOpacity 
//                   style={[styles.modalButton, styles.cancelButton]}
//                   onPress={() => setAddModalVisible(false)}
//                 >
//                   <Text style={styles.cancelButtonText}>Cancel</Text>
//                 </TouchableOpacity>
                
//                 <TouchableOpacity 
//                   style={[styles.modalButton, styles.submitButton]}
//                   onPress={handleAddBlog}
//                 >
//                   <Text style={styles.submitButtonText}>Publish Blog</Text>
//                 </TouchableOpacity>
//               </View>
//             </ScrollView>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     marginLeft: 5,
//     marginRight: 5,
//   },
//   scrollView: {
//     flex: 1,
//   },
//   // Carousel Styles
//   carouselContainer: {
//     height: 300,
//     position: 'relative',
//     marginLeft: 55,
//     marginRight: 55,
//     borderBottomLeftRadius: 5,
//     borderBottomRightRadius: 5,
//   },
//   carouselSlide: {
//     width: screenWidth,
//     height: 300,
    
//   },
//   carouselImage: {
//     width: '100%',
//     height: '100%',
//   },
//   carouselOverlay: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     padding: 20,
//   },
//   carouselCategory: {
//     color: '#FFD700',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 5,
//     textTransform: 'uppercase',
//   },
//   carouselTitle: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   carouselExcerpt: {
//     color: '#fff',
//     fontSize: 14,
//     opacity: 0.9,
//   },
//   carouselIndicators: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     position: 'absolute',
//     bottom: 10,
//     left: 0,
//     right: 0,
//   },
//   indicator: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: 'rgba(255,255,255,0.5)',
//     marginHorizontal: 4,
//   },
//   activeIndicator: {
//     backgroundColor: '#FFD700',
//     width: 20,
//   },
//   // Add Button
//   addButtonContainer: {
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//   },
//   addButton: {
//     backgroundColor: '#FFD700',
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: '#1a1a1a',
//         marginLeft: 55,
//     marginRight: 55,
//   },
//   addButtonText: {
//     color: '#1a1a1a',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   // Categories
//   categoriesContainer: {
//     paddingHorizontal: 20,
//     paddingBottom: 15,
//     marginLeft: 65,
//     marginRight: 65,
//   },
//   categoryChip: {
//     backgroundColor: '#f8f9fa',
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 20,
//     marginRight: 10,
//     borderWidth: 1,
//     borderColor: '#e9ecef',
//   },
//   selectedCategoryChip: {
//     backgroundColor: '#FFD700',
//     borderColor: '#1a1a1a',
//   },
//   categoryText: {
//     color: '#666',
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   selectedCategoryText: {
//     color: '#1a1a1a',
//     fontWeight: 'bold',
//   },
//   // Sections
//   sectionContainer: {
//     paddingHorizontal: 20,
//     marginBottom: 30,
//         marginLeft: 55,
//     marginRight: 55,
//   },
//   sectionTitle: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     color: '#333',
//   },
//   // Horizontal Blogs
//   horizontalScroll: {
//     paddingVertical: 5,
//   },
//   horizontalCard: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     marginRight: 15,
//     width: 280,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//     overflow: 'hidden',
//   },
//   horizontalImage: {
//     width: '100%',
//     height: 120,
//   },
//   horizontalContent: {
//     padding: 12,
//   },
//   horizontalCategory: {
//     fontSize: 10,
//     color: '#FFD700',
//     fontWeight: '600',
//     textTransform: 'uppercase',
//     marginBottom: 5,
//   },
//   horizontalTitle: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 5,
//     lineHeight: 18,
//   },
//   horizontalExcerpt: {
//     fontSize: 12,
//     color: '#666',
//     lineHeight: 16,
//     marginBottom: 8,
//   },
//   horizontalFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   horizontalAuthor: {
//     fontSize: 11,
//     color: '#999',
//   },
//   // Vertical Blog Cards
//   postCard: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     marginBottom: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//     overflow: 'hidden',
//   },
//   postImage: {
//     width: '100%',
//     height: 200,
//   },
//   postContent: {
//     padding: 16,
//   },
//   postCategory: {
//     fontSize: 12,
//     color: '#FFD700',
//     fontWeight: '600',
//     textTransform: 'uppercase',
//     marginBottom: 8,
//   },
//   postTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 12,
//     color: '#333',
//     lineHeight: 24,
//   },
//   postExcerpt: {
//     fontSize: 16,
//     color: '#555',
//     lineHeight: 22,
//     marginBottom: 16,
//   },
//   postFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   postAuthor: {
//     fontSize: 14,
//     color: '#666',
//     fontWeight: '500',
//   },
//   postDate: {
//     fontSize: 14,
//     color: '#999',
//   },
//   loadingText: {
//     textAlign: 'center',
//     color: '#666',
//     fontSize: 16,
//     marginTop: 40,
//   },
//   noPostsText: {
//     textAlign: 'center',
//     color: '#666',
//     fontSize: 16,
//     marginTop: 40,
//     fontStyle: 'italic',
//   },
//   // Modal Styles
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.7)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContainer: {
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     margin: 20,
//     maxHeight: '80%',
//     width: '90%',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 10,
//   },
//   modalContent: {
//     padding: 20,
//   },
//   modalTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center',
//     color: '#333',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 15,
//     fontSize: 16,
//     backgroundColor: '#f9f9f9',
//   },
//   textArea: {
//     height: 100,
//     textAlignVertical: 'top',
//   },
//   modalButtons: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 10,
//   },
//   modalButton: {
//     flex: 1,
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginHorizontal: 5,
//   },
//   cancelButton: {
//     backgroundColor: '#6c757d',
//   },
//   submitButton: {
//     backgroundColor: '#FFD700',
//   },
//   cancelButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   submitButtonText: {
//     color: '#1a1a1a',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// export default BlogScreen;
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet, 
  Image, 
  Modal,
  TextInput,
  Alert,
  Dimensions 
} from 'react-native';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  image_url: string;
  published_at: string;
  read_time?: string;
  tags?: string[];
}

const { width: screenWidth } = Dimensions.get('window');

const BlogScreen = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [blogModalVisible, setBlogModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [newBlog, setNewBlog] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: 'Technology',
    image_url: ''
  });

  // Featured blog posts for carousel
  const featuredBlogs = [
    {
      id: 1,
      title: "The Future of Learning",
      excerpt: "Discover how technology is revolutionizing education and lifelong learning.",
      image_url: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800",
      category: "Education",
      content: "The future of learning is being shaped by technological advancements that make education more accessible, personalized, and engaging. From AI-powered tutors to virtual reality classrooms, the way we learn is undergoing a dramatic transformation.",
      author: "Education Expert",
      published_at: "2024-11-20",
      read_time: "5 min read",
      tags: ["Education", "Technology", "Future"]
    },
    {
      id: 2,
      title: "Community Building Strategies",
      excerpt: "Learn effective ways to build and maintain engaged communities.",
      image_url: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800",
      category: "Community",
      content: "Building a strong community requires intentional strategies that foster connection, trust, and shared purpose. Learn how to create spaces where members feel valued and engaged.",
      author: "Community Leader",
      published_at: "2024-11-18",
      read_time: "4 min read",
      tags: ["Community", "Leadership", "Engagement"]
    },
    {
      id: 3,
      title: "Mindfulness in Modern Life",
      excerpt: "Practical tips for incorporating mindfulness into your daily routine.",
      image_url: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=800",
      category: "Wellness",
      content: "In our fast-paced world, mindfulness offers a sanctuary of calm and clarity. Discover practical techniques to integrate mindfulness into your busy schedule.",
      author: "Wellness Coach",
      published_at: "2024-11-15",
      read_time: "6 min read",
      tags: ["Wellness", "Mindfulness", "Mental Health"]
    }
  ];

  const categories = ['All', 'Technology', 'Education', 'Community', 'Wellness', 'Business', 'Personal Growth'];

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const fetchBlogPosts = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/blog-posts');
      const data = await response.json();
      
      if (data.success) {
        setBlogPosts(data.posts);
      }
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      // Use mock data if backend fails
      setBlogPosts([
        {
          id: 1,
          title: "Getting Started with React Native",
          excerpt: "A comprehensive guide to starting your mobile development journey with React Native.",
          content: "React Native has revolutionized mobile development by allowing developers to build native mobile apps using React. This comprehensive guide covers everything from setting up your development environment to deploying your first app. You'll learn about components, state management, navigation, and best practices for building performant mobile applications.",
          author: "Tech Mentor",
          category: "Technology",
          image_url: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
          published_at: "2024-11-20",
          read_time: "8 min read",
          tags: ["React Native", "Mobile Development", "JavaScript"]
        },
        {
          id: 2,
          title: "The Power of Community Learning",
          excerpt: "How learning in communities can accelerate your growth and development.",
          content: "Community learning transforms the educational experience from a solitary journey into a collaborative adventure. When we learn together, we benefit from diverse perspectives, shared knowledge, and mutual support. This article explores how community-driven learning environments foster deeper understanding and faster skill acquisition.",
          author: "Community Leader",
          category: "Community",
          image_url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
          published_at: "2024-11-18",
          read_time: "6 min read",
          tags: ["Community", "Learning", "Collaboration"]
        },
        {
          id: 3,
          title: "Mindful Productivity",
          excerpt: "Achieve more by doing less through mindful work practices.",
          content: "Mindful productivity isn't about doing more tasks—it's about bringing full awareness to the tasks that matter. By combining mindfulness techniques with productivity principles, you can achieve better results with less stress and more satisfaction.",
          author: "Wellness Coach",
          category: "Wellness",
          image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
          published_at: "2024-11-15",
          read_time: "7 min read",
          tags: ["Productivity", "Mindfulness", "Work-Life Balance"]
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBlog = async () => {
    if (!newBlog.title || !newBlog.excerpt || !newBlog.content || !newBlog.author) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      const tempBlog: BlogPost = {
        id: blogPosts.length + 1,
        ...newBlog,
        published_at: new Date().toISOString(),
        read_time: `${Math.ceil(newBlog.content.length / 200)} min read`,
        tags: [newBlog.category]
      };
      
      setBlogPosts(prev => [tempBlog, ...prev]);
      setAddModalVisible(false);
      setNewBlog({
        title: '',
        excerpt: '',
        content: '',
        author: '',
        category: 'Technology',
        image_url: ''
      });
      Alert.alert('Success', 'Blog post added successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to add blog post');
    }
  };

  const handleBlogPress = (blog: BlogPost) => {
    setSelectedBlog(blog);
    setBlogModalVisible(true);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const filteredBlogs = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Community Blog</Text>
          <Text style={styles.headerSubtitle}>Insights, stories, and tips from our learning community</Text>
        </View>

        {/* Carousel Section */}
        <View style={styles.carouselContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
              setCarouselIndex(index);
            }}
            scrollEventThrottle={16}
          >
            {featuredBlogs.map((blog, index) => (
              <TouchableOpacity 
                key={blog.id} 
                style={styles.carouselSlide}
                onPress={() => handleBlogPress(blog)}
              >
                <Image 
                  source={{ uri: blog.image_url }} 
                  style={styles.carouselImage}
                  resizeMode="cover"
                />
                <View style={styles.carouselOverlay}>
                  <Text style={styles.carouselCategory}>{blog.category}</Text>
                  <Text style={styles.carouselTitle}>{blog.title}</Text>
                  <Text style={styles.carouselExcerpt}>{blog.excerpt}</Text>
                  <View style={styles.carouselMeta}>
                    <Text style={styles.carouselAuthor}>By {blog.author}</Text>
                    <Text style={styles.carouselReadTime}>{blog.read_time}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          {/* Carousel Indicators */}
          <View style={styles.carouselIndicators}>
            {featuredBlogs.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  index === carouselIndex && styles.activeIndicator
                ]}
              />
            ))}
          </View>
        </View>

        {/* Add Blog Button */}
        <View style={styles.addButtonContainer}>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => setAddModalVisible(true)}
          >
            <Text style={styles.addButtonText}>+ Write New Blog</Text>
          </TouchableOpacity>
        </View>

        {/* Categories Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.selectedCategoryChip
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.selectedCategoryText
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Latest Blogs Horizontal Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Latest Blogs</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {filteredBlogs.slice(0, 5).map((post) => (
              <TouchableOpacity 
                key={post.id} 
                style={styles.horizontalCard}
                onPress={() => handleBlogPress(post)}
              >
                <Image 
                  source={{ uri: post.image_url }} 
                  style={styles.horizontalImage}
                  resizeMode="cover"
                />
                <View style={styles.horizontalContent}>
                  <Text style={styles.horizontalCategory}>{post.category}</Text>
                  <Text style={styles.horizontalTitle} numberOfLines={2}>
                    {post.title}
                  </Text>
                  <Text style={styles.horizontalExcerpt} numberOfLines={2}>
                    {post.excerpt}
                  </Text>
                  <View style={styles.horizontalFooter}>
                    <Text style={styles.horizontalAuthor}>By {post.author}</Text>
                    <Text style={styles.horizontalReadTime}>{post.read_time}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* All Blogs Vertical List */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>All Blog Posts</Text>
          {loading ? (
            <Text style={styles.loadingText}>Loading blog posts...</Text>
          ) : filteredBlogs.length === 0 ? (
            <Text style={styles.noPostsText}>No blog posts available in this category.</Text>
          ) : (
            filteredBlogs.map((post) => (
              <TouchableOpacity 
                key={post.id} 
                style={styles.postCard}
                onPress={() => handleBlogPress(post)}
              >
                {post.image_url && (
                  <Image 
                    source={{ uri: post.image_url }} 
                    style={styles.postImage}
                    resizeMode="cover"
                  />
                )}
                <View style={styles.postContent}>
                  <Text style={styles.postCategory}>{post.category}</Text>
                  <Text style={styles.postTitle}>{post.title}</Text>
                  <Text style={styles.postExcerpt}>{post.excerpt}</Text>
                  <View style={styles.postFooter}>
                    <View style={styles.authorSection}>
                      <Text style={styles.postAuthor}>By {post.author}</Text>
                      <Text style={styles.postDate}>{formatDate(post.published_at)}</Text>
                    </View>
                    <Text style={styles.postReadTime}>{post.read_time}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Add Blog Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={addModalVisible}
        onRequestClose={() => setAddModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView style={styles.modalContent}>
              <Text style={styles.modalTitle}>Write New Blog</Text>
              
              <TextInput
                style={styles.input}
                placeholder="Blog Title *"
                value={newBlog.title}
                onChangeText={(text) => setNewBlog(prev => ({ ...prev, title: text }))}
              />
              
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Excerpt *"
                value={newBlog.excerpt}
                onChangeText={(text) => setNewBlog(prev => ({ ...prev, excerpt: text }))}
                multiline
                numberOfLines={3}
              />
              
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Content *"
                value={newBlog.content}
                onChangeText={(text) => setNewBlog(prev => ({ ...prev, content: text }))}
                multiline
                numberOfLines={6}
              />
              
              <TextInput
                style={styles.input}
                placeholder="Author Name *"
                value={newBlog.author}
                onChangeText={(text) => setNewBlog(prev => ({ ...prev, author: text }))}
              />
              
              <TextInput
                style={styles.input}
                placeholder="Image URL (optional)"
                value={newBlog.image_url}
                onChangeText={(text) => setNewBlog(prev => ({ ...prev, image_url: text }))}
              />
              
              <View style={styles.modalButtons}>
                <TouchableOpacity 
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setAddModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.modalButton, styles.submitButton]}
                  onPress={handleAddBlog}
                >
                  <Text style={styles.submitButtonText}>Publish Blog</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Blog Reading Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={blogModalVisible}
        onRequestClose={() => setBlogModalVisible(false)}
      >
        <View style={styles.blogModalOverlay}>
          <View style={styles.blogModalContainer}>
            <ScrollView style={styles.blogModalContent} showsVerticalScrollIndicator={false}>
              {selectedBlog && (
                <>
                  {/* Close Button */}
                  <TouchableOpacity 
                    style={styles.blogCloseButton}
                    onPress={() => setBlogModalVisible(false)}
                  >
                    <Text style={styles.blogCloseButtonText}>×</Text>
                  </TouchableOpacity>

                  {/* Blog Image */}
                  {selectedBlog.image_url && (
                    <Image 
                      source={{ uri: selectedBlog.image_url }} 
                      style={styles.blogModalImage}
                      resizeMode="cover"
                    />
                  )}
                  
                  {/* Blog Header */}
                  <View style={styles.blogModalHeader}>
                    <Text style={styles.blogModalCategory}>{selectedBlog.category}</Text>
                    <Text style={styles.blogModalTitle}>{selectedBlog.title}</Text>
                    <View style={styles.blogModalMeta}>
                      <Text style={styles.blogModalAuthor}>By {selectedBlog.author}</Text>
                      <Text style={styles.blogModalDate}>{formatDate(selectedBlog.published_at)}</Text>
                      <Text style={styles.blogModalReadTime}>• {selectedBlog.read_time}</Text>
                    </View>
                  </View>

                  {/* Tags */}
                  {selectedBlog.tags && selectedBlog.tags.length > 0 && (
                    <View style={styles.tagsContainer}>
                      {selectedBlog.tags.map((tag, index) => (
                        <View key={index} style={styles.tag}>
                          <Text style={styles.tagText}>#{tag}</Text>
                        </View>
                      ))}
                    </View>
                  )}

                  {/* Blog Content */}
                  <View style={styles.blogContentSection}>
                    <Text style={styles.blogContentText}>
                      {selectedBlog.content}
                    </Text>
                  </View>

                  {/* Action Buttons */}
                  <View style={styles.blogActionButtons}>
                    <TouchableOpacity style={styles.blogShareButton}>
                      <Text style={styles.blogShareButtonText}>📤 Share Article</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.blogSaveButton}>
                      <Text style={styles.blogSaveButtonText}>💾 Save for Later</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 25,
    paddingBottom: 15,
    backgroundColor: '#f8f9fa',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Carousel Styles
  carouselContainer: {
    height: 320,
    position: 'relative',
  },
  carouselSlide: {
    width: screenWidth,
    height: 320,
  },
  carouselImage: {
    width: '100%',
    height: '100%',
  },
  carouselOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 25,
    paddingTop: 30,
  },
  carouselCategory: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  carouselTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    lineHeight: 26,
  },
  carouselExcerpt: {
    color: '#fff',
    fontSize: 16,
    opacity: 0.9,
    lineHeight: 20,
    marginBottom: 12,
  },
  carouselMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  carouselAuthor: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '600',
  },
  carouselReadTime: {
    color: '#ccc',
    fontSize: 14,
  },
  carouselIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: '#FFD700',
    width: 20,
  },
  // Add Button
  addButtonContainer: {
    paddingHorizontal: 25,
    paddingVertical: 20,
  },
  addButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1a1a1a',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  addButtonText: {
    color: '#1a1a1a',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Categories
  categoriesContainer: {
    paddingHorizontal: 25,
    paddingBottom: 20,
  },
  categoryChip: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#e9ecef',
  },
  selectedCategoryChip: {
    backgroundColor: '#FFD700',
    borderColor: '#1a1a1a',
  },
  categoryText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#1a1a1a',
    fontWeight: 'bold',
  },
  // Sections
  sectionContainer: {
    paddingHorizontal: 25,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1a1a1a',
  },
  // Horizontal Blogs
  horizontalScroll: {
    paddingVertical: 5,
  },
  horizontalCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginRight: 20,
    width: 280,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  horizontalImage: {
    width: '100%',
    height: 140,
  },
  horizontalContent: {
    padding: 16,
  },
  horizontalCategory: {
    fontSize: 11,
    color: '#FFD700',
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  horizontalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    lineHeight: 20,
  },
  horizontalExcerpt: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
    marginBottom: 12,
  },
  horizontalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  horizontalAuthor: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  horizontalReadTime: {
    fontSize: 12,
    color: '#FFD700',
    fontWeight: '600',
  },
  // Vertical Blog Cards
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  postImage: {
    width: '100%',
    height: 200,
  },
  postContent: {
    padding: 20,
  },
  postCategory: {
    fontSize: 12,
    color: '#FFD700',
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  postTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1a1a1a',
    lineHeight: 24,
  },
  postExcerpt: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
    marginBottom: 16,
  },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  authorSection: {
    flex: 1,
  },
  postAuthor: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
    marginBottom: 4,
  },
  postDate: {
    fontSize: 13,
    color: '#999',
  },
  postReadTime: {
    fontSize: 13,
    color: '#FFD700',
    fontWeight: '600',
  },
  loadingText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 40,
    fontStyle: 'italic',
  },
  noPostsText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 40,
    fontStyle: 'italic',
  },
  // Add Blog Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  modalContent: {
    padding: 25,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#1a1a1a',
  },
  input: {
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: '#6c757d',
  },
  submitButton: {
    backgroundColor: '#FFD700',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  submitButtonText: {
    color: '#1a1a1a',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Blog Reading Modal Styles
  blogModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  blogModalContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    margin: 20,
    maxHeight: '90%',
    width: '95%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 15,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  blogModalContent: {
    flex: 1,
  },
  blogCloseButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#FFD700',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1a1a1a',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  blogCloseButtonText: {
    color: '#1a1a1a',
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 24,
  },
  blogModalImage: {
    width: '100%',
    height: 250,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  blogModalHeader: {
    padding: 25,
    paddingBottom: 20,
  },
  blogModalCategory: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 12,
    letterSpacing: 1,
  },
  blogModalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 16,
    lineHeight: 32,
  },
  blogModalMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
  },
  blogModalAuthor: {
    fontSize: 16,
    color: '#FFD700',
    fontWeight: '600',
  },
  blogModalDate: {
    fontSize: 16,
    color: '#ccc',
  },
  blogModalReadTime: {
    fontSize: 16,
    color: '#ccc',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 25,
    paddingBottom: 20,
    gap: 10,
  },
  tag: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  tagText: {
    color: '#1a1a1a',
    fontSize: 12,
    fontWeight: '600',
  },
  blogContentSection: {
    padding: 25,
    paddingTop: 0,
  },
  blogContentText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 26,
    textAlign: 'left',
  },
  blogActionButtons: {
    flexDirection: 'row',
    padding: 25,
    gap: 15,
    paddingTop: 10,
  },
  blogShareButton: {
    flex: 1,
    backgroundColor: '#FFD700',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  blogShareButtonText: {
    color: '#1a1a1a',
    fontWeight: 'bold',
    fontSize: 16,
  },
  blogSaveButton: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  blogSaveButtonText: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default BlogScreen;