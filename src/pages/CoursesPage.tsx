import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import AdBanner from '../components/AdBanner';
import { allCourses } from '../courses/allCourses';
import { getCourseImage } from '../utils/courseImages';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #6c757d;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const CoursesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const CourseCard = styled(Link)`
  display: flex;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const CourseThumbnail = styled.div`
  width: 300px;
  height: 200px;
  flex-shrink: 0;
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    width: 100%;
    height: 250px;
  }
`;

const ThumbnailImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const CourseContent = styled.div`
  flex: 1;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const CourseHeader = styled.div`
  margin-bottom: 1rem;
`;

const CourseTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 0.5rem 0;
  line-height: 1.3;
`;

const CourseInstructor = styled.p`
  font-size: 1rem;
  color: #6c757d;
  margin: 0 0 1rem 0;
`;

const CourseDescription = styled.p`
  font-size: 1rem;
  color: #495057;
  line-height: 1.6;
  margin: 0 0 1.5rem 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const CourseMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
  align-items: center;
`;

const MetaItem = styled.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #6c757d;
  background: #f8f9fa;
  padding: 0.5rem 1rem;
  border-radius: 20px;
`;

const CourseFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
`;

const CourseStats = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Rating = styled.span`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.9rem;
  color: #ffc107;
  font-weight: 600;
`;

const Students = styled.span`
  font-size: 0.9rem;
  color: #6c757d;
`;

const StartButton = styled.div`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  padding: 0.75rem 2rem;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  ${CourseCard}:hover & {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(40, 167, 69, 0.4);
  }
`;

const FreeBadge = styled.div`
  background: #28a745;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
  margin-left: 1rem;
`;

const CoursesPage: React.FC = () => {
  return (
    <Container>
      <Header>
        <Title>All Courses</Title>
        <Subtitle>
          Master bioinformatics with our comprehensive collection of free courses. 
          From beginner to advanced levels, learn the skills you need to excel in bioinformatics.
        </Subtitle>
      </Header>

      <AdBanner 
        size="banner" 
        title="🎓 Master Bioinformatics"
        description="Join thousands of students learning bioinformatics with our comprehensive free courses"
      />

      <CoursesList>
        {allCourses.map((course, index) => (
          <React.Fragment key={course.id}>
            <CourseCard to={`/course/${course.id}`}>
              <CourseThumbnail>
                <ThumbnailImage 
                  src={getCourseImage(course.title)} 
                  alt={course.title}
                />
              </CourseThumbnail>
              
              <CourseContent>
                <CourseHeader>
                  <CourseTitle>{course.title}</CourseTitle>
                  <CourseInstructor>By {course.instructor || 'Bioinformatics Expert'}</CourseInstructor>
                  <CourseDescription>
                    {course.whatYouWillLearn ? 
                      course.whatYouWillLearn.slice(0, 3).join('. ') + '.' : 
                      'Comprehensive bioinformatics course covering essential topics and practical applications.'
                    }
                  </CourseDescription>
                </CourseHeader>

                <CourseMeta>
                  <MetaItem>
                    <span>⏱️</span>
                    {course.duration || 'Multiple lectures'}
                  </MetaItem>
                  <MetaItem>
                    <span>📊</span>
                    {course.level || 'All Levels'}
                  </MetaItem>
                  <MetaItem>
                    <span>🌍</span>
                    {course.language || 'English'}
                  </MetaItem>
                  <FreeBadge>FREE</FreeBadge>
                </CourseMeta>

                <CourseFooter>
                  <CourseStats>
                    <Rating>
                      ⭐ {course.rating || '4.8'}
                    </Rating>
                    <Students>
                      ({course.studentsCount || '10k'} students)
                    </Students>
                  </CourseStats>
                  
                  <StartButton>
                    Start Learning Now
                  </StartButton>
                </CourseFooter>
              </CourseContent>
            </CourseCard>

            {/* Add ads between courses */}
            {index === 1 && (
              <AdBanner 
                size="medium" 
                title="💡 Pro Tips"
                description="Get personalized learning recommendations and join our community of bioinformatics professionals"
              />
            )}
            
            {index === 3 && (
              <AdBanner 
                size="large" 
                title="🚀 Accelerate Your Career"
                description="Earn certificates and showcase your bioinformatics skills to potential employers"
              />
            )}
          </React.Fragment>
        ))}
      </CoursesList>

      <AdBanner 
        size="banner" 
        title="📚 Complete Learning Path"
        description="Follow our structured curriculum to master bioinformatics from beginner to expert level"
      />
    </Container>
  );
};

export default CoursesPage;
