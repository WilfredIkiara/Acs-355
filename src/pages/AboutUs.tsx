import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  Animated,
  Dimensions,
  TouchableOpacity,
  Linking
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

interface TeamMemberProps {
  name: string;
  role: string;
  emoji: string;
  delay: number;
}

interface StatCardProps {
  number: number;
  label: string;
  emoji: string;
  delay: number;
}

const AboutUsScreen = () => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));
  const [scaleAnim] = useState(new Animated.Value(0.8));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  const openWhatsApp = () => {
    Linking.openURL('https://wa.me/27795552928');
  };

  const openEmail = () => {
    Linking.openURL('mailto:gatherup@gmail.com');
  };

  const openLinkedIn = () => {
    Linking.openURL('https://linkedin.com/company/gatherup');
  };

  const TeamMember: React.FC<TeamMemberProps> = ({ name, role, emoji, delay }) => {
    const [memberAnim] = useState(new Animated.Value(0));
    
    useEffect(() => {
      setTimeout(() => {
        Animated.spring(memberAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }).start();
      }, delay);
    }, []);

    return (
      <Animated.View 
        style={[
          styles.teamMember,
          {
            transform: [
              { scale: memberAnim },
              { rotate: memberAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['-5deg', '0deg']
              })}
            ]
          }
        ]}
      >
        <Text style={styles.teamEmoji}>{emoji}</Text>
        <Text style={styles.teamName}>{name}</Text>
        <Text style={styles.teamRole}>{role}</Text>
      </Animated.View>
    );
  };

  const StatCard: React.FC<StatCardProps> = ({ number, label, emoji, delay }) => {
    const [countAnim] = useState(new Animated.Value(0));
    
    useEffect(() => {
      setTimeout(() => {
        Animated.timing(countAnim, {
          toValue: number,
          duration: 2000,
          useNativeDriver: false,
        }).start();
      }, delay);
    }, []);

    return (
      <Animated.View 
        style={[
          styles.statCard,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <Text style={styles.statEmoji}>{emoji}</Text>
        <Animated.Text style={styles.statNumber}>
          {countAnim.interpolate({
            inputRange: [0, number],
            outputRange: ['0', number.toString()]
          })}
        </Animated.Text>
        <Text style={styles.statLabel}>{label}</Text>
      </Animated.View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <Animated.View 
        style={[
          styles.heroSection,
          {
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
              { scale: scaleAnim }
            ]
          }
        ]}
      >
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>🎯</Text>
          <Text style={styles.logoText}>GatherUp</Text>
        </View>
        <Text style={styles.heroTitle}>Where Moments Meet People 🌟</Text>
        <Text style={styles.heroSubtitle}>
          We're on a mission to transform how young people connect, learn, and grow through unforgettable events and experiences! 🚀
        </Text>
      </Animated.View>

      {/* Mission & Vision */}
      <View style={styles.missionSection}>
        <Animated.View 
          style={[
            styles.missionCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <Text style={styles.sectionIcon}>🎯</Text>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.missionText}>
            At GatherUp, we bridge the gap between digital and real-world interaction! 💫 We create a dynamic platform where young people can discover, share, and attend events that bring them closer together. We're all about empowering you to host, promote, and experience events that foster genuine connections, creativity, and community! 🤝
          </Text>
        </Animated.View>

        <Animated.View 
          style={[
            styles.visionCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <Text style={styles.sectionIcon}>🔮</Text>
          <Text style={styles.sectionTitle}>Our Vision</Text>
          <Text style={styles.visionText}>
            We're becoming Africa's leading social event platform! 🌍 We're redefining how people gather, network, and celebrate by blending technology, social interaction, and culture into one seamless experience. We dream of a world where every event — big or small — becomes an opportunity to connect, learn, and thrive! ✨
          </Text>
        </Animated.View>
      </View>

      {/* Stats Section */}
      <View style={styles.statsSection}>
        <Text style={styles.statsTitle}>Our Impact in Numbers 📊</Text>
        <View style={styles.statsGrid}>
          <StatCard number={50000} label="Active Users" emoji="👥" delay={200} />
          <StatCard number={1200} label="Events Hosted" emoji="🎪" delay={400} />
          <StatCard number={85} label="Cities Covered" emoji="🏙️" delay={600} />
          <StatCard number={98} label="Satisfaction Rate" emoji="⭐" delay={800} />
        </View>
      </View>

      {/* What We Do */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>What Makes GatherUp Special? 🌈</Text>
        
        <Animated.View 
          style={[
            styles.featureRow,
            {
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }]
            }
          ]}
        >
          <View style={styles.featureIcon}>
            <Text>🎯</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Smart Event Discovery 🔍</Text>
            <Text style={styles.featureDescription}>
              Personalized recommendations based on your interests and location! Never miss out on events you'll love.
            </Text>
          </View>
        </Animated.View>

        <Animated.View 
          style={[
            styles.featureRow,
            {
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }]
            }
          ]}
        >
          <View style={styles.featureIcon}>
            <Text>🤝</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Real Connections 💫</Text>
            <Text style={styles.featureDescription}>
              Move beyond digital likes to meaningful face-to-face interactions and lasting friendships!
            </Text>
          </View>
        </Animated.View>

        <Animated.View 
          style={[
            styles.featureRow,
            {
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }]
            }
          ]}
        >
          <View style={styles.featureIcon}>
            <Text>🎁</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Rewards & Perks 🎉</Text>
            <Text style={styles.featureDescription}>
              Exclusive discounts, referral bonuses, and subscription benefits that make every event more rewarding!
            </Text>
          </View>
        </Animated.View>

        <Animated.View 
          style={[
            styles.featureRow,
            {
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }]
            }
          ]}
        >
          <View style={styles.featureIcon}>
            <Text>🚀</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Easy Event Creation ✨</Text>
            <Text style={styles.featureDescription}>
              Simple tools for organizers to create, promote, and manage amazing events that people love!
            </Text>
          </View>
        </Animated.View>
      </View>

      {/* Team Section */}
      <View style={styles.teamSection}>
        <Text style={styles.sectionTitle}>Meet Our Dream Team 🌟</Text>
        <Text style={styles.teamSubtitle}>The passionate people behind GatherUp's magic!</Text>
        
        <View style={styles.teamGrid}>
          <TeamMember name="Alex Morgan" role="CEO & Founder" emoji="👑" delay={200} />
          <TeamMember name="Sarah Chen" role="Head of Events" emoji="🎪" delay={400} />
          <TeamMember name="Mike Rodriguez" role="Tech Lead" emoji="💻" delay={600} />
          <TeamMember name="Emily Davis" role="Community Manager" emoji="🤝" delay={800} />
        </View>
      </View>

      {/* Values Section */}
      <View style={styles.valuesSection}>
        <Text style={styles.sectionTitle}>Our Core Values 💖</Text>
        
        <View style={styles.valuesGrid}>
          <Animated.View 
            style={[
              styles.valueCard,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }]
              }
            ]}
          >
            <Text style={styles.valueEmoji}>🤝</Text>
            <Text style={styles.valueTitle}>Community First</Text>
            <Text style={styles.valueDescription}>
              Everything we do is about building stronger, more connected communities
            </Text>
          </Animated.View>

          <Animated.View 
            style={[
              styles.valueCard,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }]
              }
            ]}
          >
            <Text style={styles.valueEmoji}>✨</Text>
            <Text style={styles.valueTitle}>Innovation</Text>
            <Text style={styles.valueDescription}>
              Constantly pushing boundaries to create better event experiences
            </Text>
          </Animated.View>

          <Animated.View 
            style={[
              styles.valueCard,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }]
              }
            ]}
          >
            <Text style={styles.valueEmoji}>🎯</Text>
            <Text style={styles.valueTitle}>Impact Driven</Text>
            <Text style={styles.valueDescription}>
              Measuring success by the positive impact we create in people's lives
            </Text>
          </Animated.View>

          <Animated.View 
            style={[
              styles.valueCard,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }]
              }
            ]}
          >
            <Text style={styles.valueEmoji}>😊</Text>
            <Text style={styles.valueTitle}>Joy & Fun</Text>
            <Text style={styles.valueDescription}>
              Because life's too short for boring events and missed connections!
            </Text>
          </Animated.View>
        </View>
      </View>

      {/* CTA Section */}
      <Animated.View 
        style={[
          styles.ctaSection,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <Text style={styles.ctaTitle}>Ready to Join the Movement? 🎉</Text>
        <Text style={styles.ctaSubtitle}>
          Download GatherUp today and start discovering amazing events near you!
        </Text>
        
        <View style={styles.contactButtons}>
          <TouchableOpacity style={styles.contactButton} onPress={openWhatsApp}>
            <Text style={styles.contactButtonText}>💬 Chat with Us</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.contactButton} onPress={openEmail}>
            <Text style={styles.contactButtonText}>📧 Email Team</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.finalNote}>
          <Text style={styles.finalText}>
            Together, let's create moments that matter and memories that last! 🌈✨
          </Text>
          <Text style={styles.signature}>- The GatherUp Team 🎯</Text>
        </View>
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  heroSection: {
    backgroundColor: '#FFD700',
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 40,
    marginRight: 10,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#000',
  },
  heroSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
    lineHeight: 22,
  },
  missionSection: {
    padding: 25,
  },
  missionCard: {
    backgroundColor: '#FFF9C4',
    padding: 25,
    borderRadius: 20,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#FFD700',
  },
  visionCard: {
    backgroundColor: '#F3E5F5',
    padding: 25,
    borderRadius: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#7B1FA2',
  },
  sectionIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    textAlign: 'center',
  },
  missionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  visionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  statsSection: {
    padding: 25,
    backgroundColor: '#f8f9fa',
  },
  statsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#333',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    fontWeight: '500',
  },
  featuresSection: {
    padding: 25,
  },
  featureRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  featureIcon: {
    marginRight: 15,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  teamSection: {
    padding: 25,
    backgroundColor: '#f8f9fa',
  },
  teamSubtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 25,
    fontSize: 16,
  },
  teamGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  teamMember: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  teamEmoji: {
    fontSize: 30,
    marginBottom: 10,
  },
  teamName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
    textAlign: 'center',
  },
  teamRole: {
    fontSize: 12,
    color: '#FFD700',
    fontWeight: '500',
    textAlign: 'center',
  },
  valuesSection: {
    padding: 25,
  },
  valuesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  valueCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  valueEmoji: {
    fontSize: 24,
    marginBottom: 10,
  },
  valueTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
    textAlign: 'center',
  },
  valueDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
  ctaSection: {
    padding: 30,
    backgroundColor: '#FFD700',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#000',
  },
  ctaSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
    color: '#333',
    lineHeight: 22,
  },
  contactButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 25,
  },
  contactButton: {
    backgroundColor: '#000',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginHorizontal: 8,
  },
  contactButtonText: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 14,
  },
  finalNote: {
    alignItems: 'center',
  },
  finalText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#000',
    fontStyle: 'italic',
  },
  signature: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});

export default AboutUsScreen;