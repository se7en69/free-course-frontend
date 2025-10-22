import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import YouTube from 'react-youtube';
import styled from 'styled-components';
import AdBanner from '../components/AdBanner';
import EnrollmentModal from '../components/EnrollmentModal';
import { checkEnrollment, checkBackendHealth } from '../utils/api';
import { allCourses } from '../courses/allCourses';

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const MainLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 320px; /* 320px ≈ 4 inches at 80 DPI */
  gap: 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 320px;
`;

const CourseHeader = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const CourseTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
  line-height: 1.2;
`;

const CourseMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
`;

const CourseActions = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  
  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const ShareIconButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.2rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  }
`;

const EnrollButton = styled.button`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(40, 167, 69, 0.4);
  }
  
  @media (max-width: 768px) {
    flex: 1;
    margin-left: 1rem;
  }
`;

const Instructor = styled.p`
  font-size: 1.1rem;
  color: #6c757d;
  margin: 0;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Rating = styled.span`
  font-size: 1rem;
  color: #ffc107;
  font-weight: 600;
`;

const Students = styled.span`
  font-size: 1rem;
  color: #6c757d;
`;

const VideoSection = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const VideoContainer = styled.div`
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  margin-bottom: 1rem;
  
  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 12px;
  }
`;

const VideoInfo = styled.div`
  text-align: left;
`;

const VideoTitle = styled.h2`
  font-size: 1.4rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  line-height: 1.3;
`;

const VideoDuration = styled.p`
  font-size: 1rem;
  color: #6c757d;
  margin: 0;
`;

const DescriptionSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-top: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.6rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1.5rem;
`;

const Description = styled.p`
  font-size: 1.1rem;
  color: #495057;
  line-height: 1.6;
  margin: 0;
`;

const SubsectionHeading = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  color: #34495e;
  margin: 1.5rem 0 0.75rem 0;
`;

const SubsectionText = styled.p`
  font-size: 1rem;
  color: #495057;
  line-height: 1.7;
  text-align: left;
  margin: 0 0 0.75rem 0;
`;

const PlaylistSection = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-height: 600px;
  overflow-y: auto;
`;

const PlaylistItem = styled.div<{ $isActive: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  border-bottom: 1px solid #e9ecef;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: ${props => props.$isActive ? '#f8f9fa' : 'transparent'};
  border-radius: 8px;
  margin-bottom: 0.25rem;
  
  &:hover {
    background-color: #f8f9fa;
    transform: translateX(2px);
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const PlaylistItemLeft = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
`;

const PlaylistItemNumber = styled.span`
  font-size: 1rem;
  font-weight: bold;
  color: #667eea;
  margin-right: 0.75rem;
  min-width: 1.5rem;
`;

const PlaylistItemInfo = styled.div`
  flex: 1;
`;

const PlaylistItemTitle = styled.h4<{ $isActive: boolean }>`
  font-size: 0.9rem;
  color: ${props => props.$isActive ? '#667eea' : '#2c3e50'};
  font-weight: ${props => props.$isActive ? 'bold' : 'normal'};
  margin: 0 0 0.25rem 0;
  line-height: 1.3;
`;

const PlaylistItemDuration = styled.p`
  font-size: 0.8rem;
  color: #6c757d;
  margin: 0;
`;

const PlaylistItemRight = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const CompletedIcon = styled.span`
  color: #28a745;
  font-size: 1rem;
`;

const PlayingIcon = styled.span`
  color: #667eea;
  font-size: 0.9rem;
`;

const DetailsSection = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const DetailItem = styled.div`
  display: flex;
  margin-bottom: 0.75rem;
`;

const DetailLabel = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: #2c3e50;
  width: 100px;
`;

const DetailValue = styled.span`
  font-size: 0.9rem;
  color: #495057;
  flex: 1;
`;

const LearnSection = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const LearnItem = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 0.75rem;
`;

const LearnIcon = styled.span`
  color: #28a745;
  font-size: 1rem;
  margin-right: 0.75rem;
  margin-top: 0.1rem;
`;

const LearnText = styled.p`
  font-size: 0.9rem;
  color: #495057;
  margin: 0;
  flex: 1;
  line-height: 1.4;
`;

const VideoOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  z-index: 10;
`;

const LockIcon = styled.div`
  font-size: 3rem;
  color: #667eea;
  margin-bottom: 1rem;
`;

const OverlayTitle = styled.h3`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  text-align: center;
`;

const OverlayText = styled.p`
  color: #e9ecef;
  font-size: 1rem;
  margin-bottom: 1.5rem;
  text-align: center;
  max-width: 400px;
  line-height: 1.5;
`;

const OverlayButton = styled.button`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(40, 167, 69, 0.4);
  }
`;

const EnrolledBadge = styled.div`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const PlaylistOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(248, 249, 250, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  z-index: 10;
`;

const PlaylistLockIcon = styled.div`
  font-size: 2rem;
  color: #6c757d;
  margin-bottom: 1rem;
`;

const PlaylistOverlayText = styled.p`
  color: #6c757d;
  font-size: 0.9rem;
  text-align: center;
  max-width: 250px;
  line-height: 1.4;
`;


// Fallback demo course if id doesn't match a known course
const fallbackCourseData = {
  id: 1,
  title: "Complete React Native Development Course",
  instructor: "John Doe",
  duration: "12h 30m",
  level: "Beginner",
  rating: "4.8",
  studentsCount: "12.5k",
  videos: [
    {
      id: 1,
      title: "Introduction to the Course",
      description: "Welcome to this comprehensive course! In this introduction, we'll cover what you'll learn and how to get the most out of this course.",
      videoId: "dQw4w9WgXcQ",
      duration: "5:30",
      isCompleted: false
    },
    {
      id: 2,
      title: "Setting Up Your Development Environment",
      description: "Learn how to set up your development environment with all the necessary tools and configurations for this course.",
      videoId: "dQw4w9WgXcQ",
      duration: "12:45",
      isCompleted: false
    },
    {
      id: 3,
      title: "Core Concepts and Fundamentals",
      description: "Dive deep into the core concepts and fundamentals that form the foundation of this subject.",
      videoId: "dQw4w9WgXcQ",
      duration: "18:20",
      isCompleted: false
    }
  ],
  whatYouWillLearn: [
    "Master the fundamentals",
    "Build real-world projects",
    "Apply best practices",
    "Troubleshoot common issues",
    "Advanced techniques and tips"
  ]
};

const CoursePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [showEnrollmentModal, setShowEnrollmentModal] = useState(false);
  const [enrolledUser, setEnrolledUser] = useState<{name: string, email: string} | null>(null);
  const [backendAvailable, setBackendAvailable] = useState(false);
  const [isCheckingEnrollment, setIsCheckingEnrollment] = useState(true);
  
  // Find the course by ID
  const course = allCourses.find(c => c.id === id);
  
  const courseData = course
    ? {
        id: course.id,
        title: course.title,
        instructor: course.instructor || 'Bioinformatics Expert',
        duration: course.duration || 'Multiple lectures',
        level: course.level || 'All Levels',
        rating: course.rating || '4.8',
        studentsCount: course.studentsCount || '10k',
        videos: course.sections.map((s) => ({
          id: s.id,
          title: s.title,
          description: s.subsections?.[0]?.content || '',
          videoId: s.videoId,
          duration: s.duration || '',
          isCompleted: false
        })),
        whatYouWillLearn: course.whatYouWillLearn || []
      }
    : fallbackCourseData as any;

  const currentVideo = courseData.videos[currentVideoIndex];

  // Check enrollment status on component mount
  useEffect(() => {
    const checkEnrollmentStatus = async () => {
      try {
        // First check if backend is available
        const backendOk = await checkBackendHealth();
        setBackendAvailable(backendOk);
        
        if (!backendOk) {
          console.warn('Backend not available, using fallback mode');
          setIsCheckingEnrollment(false);
          return;
        }
        
        // Check if user has any enrollment for this course
        // We'll use a simple approach - check if there's any enrollment data in localStorage
        // In a real app, you'd get the user's email from authentication
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) {
          const enrollmentData = await checkEnrollment(courseData.title, storedEmail);
          if (enrollmentData.enrolled && enrollmentData.user) {
            setIsEnrolled(true);
            setEnrolledUser({
              name: enrollmentData.user.name,
              email: enrollmentData.user.email
            });
          }
        }
      } catch (error) {
        console.error('Error checking enrollment:', error);
      } finally {
        setIsCheckingEnrollment(false);
      }
    };
    
    checkEnrollmentStatus();
  }, [courseData.title]);

  const handleEnrollClick = () => {
    if (isEnrolled) {
      return; // Already enrolled, do nothing
    }
    setShowEnrollmentModal(true);
  };

  const handleEnrollment = (email: string, name: string) => {
    setIsEnrolled(true);
    setEnrolledUser({ name, email });
    setShowEnrollmentModal(false);
    
    // Store user email for future checks
    localStorage.setItem('userEmail', email);
  };

  const handleVideoChange = (index: number) => {
    if (!isEnrolled) {
      setShowEnrollmentModal(true);
      return;
    }
    setCurrentVideoIndex(index);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: courseData.title,
        text: `Check out this amazing course: ${courseData.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Course link copied to clipboard!');
    }
  };

  const youtubeOpts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      origin: window.location.origin,
      enablejsapi: 1,
      modestbranding: 1,
      rel: 0,
      showinfo: 0,
      iv_load_policy: 3
    },
  };

  return (
    <Container>
        <CourseHeader>
          <CourseTitle>{courseData.title}</CourseTitle>
          <CourseMeta>
            <Instructor>By {courseData.instructor}</Instructor>
            <RatingContainer>
              <Rating>⭐ {courseData.rating}</Rating>
              <Students>({courseData.studentsCount} students)</Students>
            </RatingContainer>
          </CourseMeta>
          <CourseActions>
            <ShareIconButton onClick={handleShare} title="Share Course">
              📤
            </ShareIconButton>
            {isEnrolled ? (
              <EnrolledBadge>
                ✓ Enrolled as {enrolledUser?.name}
              </EnrolledBadge>
            ) : (
              <EnrollButton onClick={handleEnrollClick}>
                Enroll for Free
              </EnrollButton>
            )}
          </CourseActions>
        </CourseHeader>

      <AdBanner 
        size="banner" 
        title="Premium Course Access"
        description="Get lifetime access to all premium courses and exclusive content"
      />

      <MainLayout>
        <LeftColumn>
          <VideoSection>
            <VideoContainer>
              <YouTube
                videoId={currentVideo.videoId}
                opts={youtubeOpts}
              />
              {!isEnrolled && (
                <VideoOverlay>
                  <LockIcon>🔒</LockIcon>
                  <OverlayTitle>Enroll to Access Video</OverlayTitle>
                  <OverlayText>
                    Please enroll in this course to watch the video content and access all learning materials.
                  </OverlayText>
                  <OverlayButton onClick={handleEnrollClick}>
                    Enroll Now
                  </OverlayButton>
                </VideoOverlay>
              )}
            </VideoContainer>
            
            <VideoInfo>
              <VideoTitle>{currentVideo.title}</VideoTitle>
              <VideoDuration>Duration: {currentVideo.duration}</VideoDuration>
            </VideoInfo>
          </VideoSection>

          <DescriptionSection>
            <SectionTitle>Lecture Description</SectionTitle>
            {course ? (
              <>
                {course.sections[currentVideoIndex].subsections.map((sub, idx) => (
                  <div key={idx}>
                    <SubsectionHeading>{sub.heading}</SubsectionHeading>
                    <SubsectionText>{sub.content}</SubsectionText>
                  </div>
                ))}
              </>
            ) : (
              <Description>{currentVideo.description}</Description>
            )}
          </DescriptionSection>

          <AdBanner 
            size="medium" 
            title="Get Certified"
            description="Earn certificates upon course completion and showcase your skills"
          />
        </LeftColumn>

        <RightColumn>
          <PlaylistSection style={{ position: 'relative' }}>
            <SectionTitle>Course Content</SectionTitle>
            {courseData.videos.map((video: any, index: number) => (
              <PlaylistItem
                key={video.id}
                $isActive={index === currentVideoIndex}
                onClick={() => handleVideoChange(index)}
              >
                <PlaylistItemLeft>
                  <PlaylistItemNumber>{index + 1}</PlaylistItemNumber>
                  <PlaylistItemInfo>
                    <PlaylistItemTitle $isActive={index === currentVideoIndex}>
                      {video.title}
                    </PlaylistItemTitle>
                    {video.duration && (
                      <PlaylistItemDuration>{video.duration}</PlaylistItemDuration>
                    )}
                  </PlaylistItemInfo>
                </PlaylistItemLeft>
                <PlaylistItemRight>
                  {video.isCompleted && <CompletedIcon>✓</CompletedIcon>}
                  {index === currentVideoIndex && <PlayingIcon>▶</PlayingIcon>}
                </PlaylistItemRight>
              </PlaylistItem>
            ))}
            {!isEnrolled && (
              <PlaylistOverlay>
                <PlaylistLockIcon>🔒</PlaylistLockIcon>
                <PlaylistOverlayText>
                  Enroll to access course content
                </PlaylistOverlayText>
              </PlaylistOverlay>
            )}
          </PlaylistSection>

          <AdBanner 
            size="small" 
            title="Learning Resources"
            description="Download course materials and get additional resources"
          />

          <DetailsSection>
            <SectionTitle>Course Details</SectionTitle>
            <DetailItem>
              <DetailLabel>Instructor:</DetailLabel>
              <DetailValue>{courseData.instructor}</DetailValue>
            </DetailItem>
            <DetailItem>
              <DetailLabel>Duration:</DetailLabel>
              <DetailValue>{courseData.duration}</DetailValue>
            </DetailItem>
            <DetailItem>
              <DetailLabel>Level:</DetailLabel>
              <DetailValue>{courseData.level}</DetailValue>
            </DetailItem>
            <DetailItem>
              <DetailLabel>Language:</DetailLabel>
              <DetailValue>{course ? (course.language || 'English') : 'English'}</DetailValue>
            </DetailItem>
          </DetailsSection>

          <LearnSection>
            <SectionTitle>What You'll Learn</SectionTitle>
            {courseData.whatYouWillLearn.map((item: string, index: number) => (
              <LearnItem key={index}>
                <LearnIcon>✓</LearnIcon>
                <LearnText>{item}</LearnText>
              </LearnItem>
            ))}
          </LearnSection>

          <AdBanner 
            size="small" 
            title="Join Our Community"
            description="Connect with fellow learners and get help from instructors"
          />
        </RightColumn>
      </MainLayout>

      <EnrollmentModal
        isOpen={showEnrollmentModal}
        onClose={() => setShowEnrollmentModal(false)}
        onEnroll={handleEnrollment}
        courseTitle={courseData.title}
      />
    </Container>
  );
};

export default CoursePage;
