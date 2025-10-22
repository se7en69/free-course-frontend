import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import AdBanner from '../components/AdBanner';
import CourseCard from '../components/CourseCard';
import { allCourses } from '../courses/allCourses';
import { getCourseImage } from '../utils/courseImages';
import { sendContactEmail, sendContactEmailViaMailto } from '../utils/emailService';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  border-radius: 16px;
  text-align: center;
  margin-bottom: 3rem;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const HeroTagline = styled.div`
  font-size: 1rem;
  margin-bottom: 1rem;
  opacity: 0.8;
  font-style: italic;
`;

const CTAButton = styled(Link)`
  background-color: white;
  color: #667eea;
  border: none;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-decoration: none;
  display: inline-block;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    color: #667eea;
  }
`;

const Section = styled.section`
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
`;


const CoursesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const StatsSection = styled.section`
  background: white;
  padding: 3rem 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin: 3rem 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  text-align: center;
`;

const StatItem = styled.div`
  h3 {
    font-size: 2.5rem;
    font-weight: bold;
    color: #667eea;
    margin-bottom: 0.5rem;
  }
  
  p {
    font-size: 1rem;
    color: #6c757d;
    margin: 0;
  }
`;

const AboutSection = styled.section`
  background: white;
  padding: 4rem 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin: 3rem 0;
`;

const AboutContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
`;

const AboutTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 2rem;
`;

const AboutText = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: #6c757d;
  margin-bottom: 2rem;
`;

const AboutFeatures = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const FeatureItem = styled.div`
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 12px;
  text-align: center;
  
  h3 {
    font-size: 1.3rem;
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 1rem;
  }
  
  p {
    color: #6c757d;
    line-height: 1.6;
  }
`;

const ContactSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  border-radius: 16px;
  margin: 3rem 0;
`;

const ContactContent = styled.div`
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
`;

const ContactTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const ContactSubtitle = styled.p`
  font-size: 1.1rem;
  margin-bottom: 3rem;
  opacity: 0.9;
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  text-align: left;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 500;
  font-size: 1rem;
`;

const Input = styled.input`
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.9);
  color: #2c3e50;
  
  &:focus {
    outline: none;
    background: white;
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
  }
  
  &::placeholder {
    color: #6c757d;
  }
`;

const TextArea = styled.textarea`
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.9);
  color: #2c3e50;
  min-height: 120px;
  resize: vertical;
  font-family: inherit;
  
  &:focus {
    outline: none;
    background: white;
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
  }
  
  &::placeholder {
    color: #6c757d;
  }
`;

const SubmitButton = styled.button`
  background: white;
  color: #667eea;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  align-self: center;
  min-width: 200px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  }
`;

// Convert course data to the format expected by CourseCard
const featuredCourses = allCourses.map((course, index) => ({
  id: course.id,
  title: course.title,
  instructor: course.instructor || "Bioinformatics Expert",
  duration: course.duration || "Multiple lectures",
  level: course.level || "Intermediate",
  thumbnail: getCourseImage(course.title), // Use actual course images
  description: course.whatYouWillLearn ? course.whatYouWillLearn.slice(0, 2).join('. ') + '.' : "Comprehensive bioinformatics course covering essential topics.",
  rating: course.rating || "4.8",
  studentsCount: course.studentsCount || "10k",
  videoId: course.sections[0]?.videoId || "dQw4w9WgXcQ"
}));

const HomePage: React.FC = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.subject.trim() || !contactForm.message.trim()) {
      setSubmitMessage('Please fill in all fields');
      return;
    }

    if (!contactForm.email.includes('@')) {
      setSubmitMessage('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      // Try the email service first
      const result = await sendContactEmail(contactForm);
      
      if (result.success) {
        setSubmitMessage(result.message);
        setContactForm({ name: '', email: '', subject: '', message: '' });
      } else {
        // Fallback to mailto if email service fails
        sendContactEmailViaMailto(contactForm);
        setSubmitMessage('Opening your email client to send the message...');
      }
    } catch (error) {
      // Fallback to mailto
      sendContactEmailViaMailto(contactForm);
      setSubmitMessage('Opening your email client to send the message...');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <Container>
      <HeroSection>
        <HeroTagline>by BioinfoCamp</HeroTagline>
        <HeroTitle>Learn Bioinformatics</HeroTitle>
        <HeroSubtitle>
          Master bioinformatics from scratch with our comprehensive free courses. 
          From Linux and Python to RNA-Seq analysis and variant calling.
        </HeroSubtitle>
        <CTAButton to="/courses">Start Learning Now</CTAButton>
      </HeroSection>

      <AdBanner 
        size="banner" 
        title="Premium Learning Tools"
        description="Upgrade to get access to premium features and exclusive content"
      />

      <AdBanner 
        size="medium" 
        title="Join Our Community"
        description="Connect with fellow learners and get personalized recommendations"
      />

      <Section>
        <SectionTitle>Featured Courses</SectionTitle>
        <CoursesGrid>
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </CoursesGrid>
      </Section>

      <AdBanner 
        size="large" 
        title="Get Certified"
        description="Earn certificates upon course completion and showcase your skills"
      />

      <StatsSection>
        <StatsGrid>
          <StatItem>
            <h3>75K+</h3>
            <p>Students</p>
          </StatItem>
          <StatItem>
            <h3>6</h3>
            <p>Courses</p>
          </StatItem>
          <StatItem>
            <h3>4.8</h3>
            <p>Rating</p>
          </StatItem>
          <StatItem>
            <h3>100%</h3>
            <p>Free</p>
          </StatItem>
        </StatsGrid>
      </StatsSection>

      <AboutSection>
        <AboutContent>
          <AboutTitle>About BioinfoCamp</AboutTitle>
          <AboutText>
            We are passionate about making bioinformatics education accessible to everyone. 
            Our mission is to bridge the gap between theoretical knowledge and practical 
            application in the field of bioinformatics. With years of experience in 
            computational biology and data analysis, we've designed comprehensive courses 
            that take you from beginner to expert level.
          </AboutText>
          <AboutText>
            Our platform offers hands-on learning experiences with real-world datasets, 
            practical exercises, and industry-relevant projects. Whether you're a student, 
            researcher, or professional looking to upskill, our courses are designed to 
            meet your learning needs and career goals.
          </AboutText>
          
          <AboutFeatures>
            <FeatureItem>
              <h3>🎓 Expert Instructors</h3>
              <p>Learn from industry professionals and academic experts with years of experience in bioinformatics and computational biology.</p>
            </FeatureItem>
            <FeatureItem>
              <h3>📚 Comprehensive Curriculum</h3>
              <p>Our courses cover everything from basic programming to advanced genomic analysis techniques and machine learning applications.</p>
            </FeatureItem>
            <FeatureItem>
              <h3>💻 Hands-on Learning</h3>
              <p>Get practical experience with real datasets, coding exercises, and projects that mirror real-world bioinformatics challenges.</p>
            </FeatureItem>
            <FeatureItem>
              <h3>🌍 Global Community</h3>
              <p>Join thousands of learners worldwide in our supportive community where you can ask questions and share knowledge.</p>
            </FeatureItem>
          </AboutFeatures>
        </AboutContent>
      </AboutSection>

      <ContactSection>
        <ContactContent>
          <ContactTitle>Get in Touch</ContactTitle>
          <ContactSubtitle>
            Have questions about our courses or need help getting started? 
            We'd love to hear from you!
          </ContactSubtitle>
          
          <ContactForm onSubmit={handleContactSubmit}>
            {submitMessage && (
              <div style={{
                background: submitMessage.includes('error') || submitMessage.includes('Please') ? '#f8d7da' : '#d4edda',
                color: submitMessage.includes('error') || submitMessage.includes('Please') ? '#721c24' : '#155724',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
                textAlign: 'center',
                fontWeight: '500'
              }}>
                {submitMessage}
              </div>
            )}
            
            <FormGroup>
              <Label htmlFor="name">Name</Label>
              <Input 
                type="text" 
                id="name" 
                name="name" 
                value={contactForm.name}
                onChange={handleContactChange}
                placeholder="Your full name" 
                required 
                disabled={isSubmitting}
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="email">Email</Label>
              <Input 
                type="email" 
                id="email" 
                name="email" 
                value={contactForm.email}
                onChange={handleContactChange}
                placeholder="your.email@example.com" 
                required 
                disabled={isSubmitting}
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="subject">Subject</Label>
              <Input 
                type="text" 
                id="subject" 
                name="subject" 
                value={contactForm.subject}
                onChange={handleContactChange}
                placeholder="What's this about?" 
                required 
                disabled={isSubmitting}
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="message">Message</Label>
              <TextArea 
                id="message" 
                name="message" 
                value={contactForm.message}
                onChange={handleContactChange}
                placeholder="Tell us how we can help you..." 
                required 
                disabled={isSubmitting}
              />
            </FormGroup>
            
            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </SubmitButton>
          </ContactForm>
        </ContactContent>
      </ContactSection>
    </Container>
  );
};

export default HomePage;
