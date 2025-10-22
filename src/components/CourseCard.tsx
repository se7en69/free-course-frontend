import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { getCourseImage } from '../utils/courseImages';

interface Course {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  level: string;
  thumbnail: string;
  description: string;
  rating: string;
  studentsCount: string;
  videoId: string;
}

interface CourseCardProps {
  course: Course;
}

const CardContainer = styled(Link)`
  display: block;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-decoration: none;
  color: inherit;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const ThumbnailContainer = styled.div`
  position: relative;
  height: 200px;
  overflow: hidden;
`;

const Thumbnail = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const DurationBadge = styled.div`
  position: absolute;
  bottom: 0.5rem;
  right: 0.5rem;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const LevelBadge = styled.div`
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  background-color: #28a745;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const Content = styled.div`
  padding: 1.5rem;
`;

const Title = styled.h3`
  font-size: 1.1rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Instructor = styled.p`
  font-size: 0.9rem;
  color: #6c757d;
  margin: 0 0 0.75rem 0;
`;

const Description = styled.p`
  font-size: 0.85rem;
  color: #495057;
  line-height: 1.5;
  margin: 0 0 1rem 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Rating = styled.span`
  font-size: 0.85rem;
  color: #ffc107;
  font-weight: 600;
`;

const Students = styled.span`
  font-size: 0.8rem;
  color: #6c757d;
`;

const FreeBadge = styled.div`
  background-color: #28a745;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  // Use the actual course image instead of the placeholder
  const imageSrc = getCourseImage(course.title);
  
  return (
    <CardContainer to={`/course/${course.id}`}>
      <ThumbnailContainer>
        <Thumbnail src={imageSrc} alt={course.title} />
        <DurationBadge>{course.duration}</DurationBadge>
        <LevelBadge>{course.level}</LevelBadge>
      </ThumbnailContainer>
      
      <Content>
        <Title>{course.title}</Title>
        <Instructor>By {course.instructor}</Instructor>
        <Description>{course.description}</Description>
        
        <Footer>
          <RatingContainer>
            <Rating>⭐ {course.rating}</Rating>
            <Students>({course.studentsCount} students)</Students>
          </RatingContainer>
          <FreeBadge>FREE</FreeBadge>
        </Footer>
      </Content>
    </CardContainer>
  );
};

export default CourseCard;
