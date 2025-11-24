import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableWithoutFeedback,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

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

interface BlogModalProps {
  visible: boolean;
  blog: Blog | null;
  onClose: () => void;
}

const BlogModal: React.FC<BlogModalProps> = ({ visible, blog, onClose }) => {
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

  if (!blog) return null;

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
                {/* Blog Image */}
                <Image 
                  source={{ uri: blog.image }} 
                  style={styles.modalImage}
                  resizeMode="cover"
                />
                
                {/* Close Button */}
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                  <Text style={styles.closeButtonText}>×</Text>
                </TouchableOpacity>

                {/* Blog Header */}
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{blog.title}</Text>
                  <View style={styles.blogMeta}>
                    <Text style={styles.blogAuthor}>By {blog.author}</Text>
                    <Text style={styles.blogReadTime}>• {blog.readTime}</Text>
                    {blog.published_date && (
                      <Text style={styles.blogDate}>• {formatDate(blog.published_date)}</Text>
                    )}
                  </View>
                </View>

                {/* Tags */}
                {blog.tags && blog.tags.length > 0 && (
                  <View style={styles.tagsContainer}>
                    {blog.tags.map((tag, index) => (
                      <View key={index} style={styles.tag}>
                        <Text style={styles.tagText}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {/* Blog Content */}
                <View style={styles.contentSection}>
                  <Text style={styles.modalContentText}>
                    {blog.full_content || blog.excerpt}
                  </Text>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                  <TouchableOpacity style={styles.shareButton}>
                    <Text style={styles.shareButtonText}>Share Article</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={styles.saveButton}>
                    <Text style={styles.saveButtonText}>Save for Later</Text>
                  </TouchableOpacity>
                </View>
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
    maxHeight: '85%',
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
    paddingBottom: 15,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 12,
    lineHeight: 28,
  },
  blogMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  blogAuthor: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: '600',
  },
  blogReadTime: {
    fontSize: 14,
    color: '#ccc',
  },
  blogDate: {
    fontSize: 14,
    color: '#ccc',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 8,
  },
  tag: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  tagText: {
    color: '#1a1a1a',
    fontSize: 12,
    fontWeight: '600',
  },
  contentSection: {
    padding: 20,
    paddingTop: 0,
  },
  modalContentText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 24,
    textAlign: 'left',
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  shareButton: {
    flex: 1,
    backgroundColor: '#FFD700',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  shareButtonText: {
    color: '#1a1a1a',
    fontWeight: 'bold',
    fontSize: 14,
  },
  saveButton: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  saveButtonText: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default BlogModal;