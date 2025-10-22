import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import AdBanner from '../components/AdBanner';
import CourseCard from '../components/CourseCard';
import { allCourses } from '../courses/allCourses';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const CategoryIconContainer = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 2rem;
  
  @media (max-width: 768px) {
    margin-right: 0;
    margin-bottom: 1rem;
  }
`;

const CategoryIcon = styled.div`
  font-size: 3rem;
`;

const CategoryInfo = styled.div`
  flex: 1;
`;

const CategoryTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 0.5rem;
`;

const CategoryCount = styled.p`
  font-size: 1.1rem;
  color: #6c757d;
  margin-bottom: 1rem;
`;

const CategoryDescription = styled.p`
  font-size: 1rem;
  color: #495057;
  line-height: 1.6;
  margin: 0;
`;

const FiltersSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const FilterSection = styled.div`
  margin-bottom: 2rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const FilterLabel = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1rem;
`;

const FilterButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const FilterButton = styled.button<{ $isActive: boolean }>`
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: 1px solid #e9ecef;
  background-color: ${props => props.$isActive ? '#667eea' : '#f8f9fa'};
  color: ${props => props.$isActive ? 'white' : '#6c757d'};
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.$isActive ? '#5a6fd8' : '#e9ecef'};
  }
`;

const CoursesSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionHeader = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0;
`;

const CoursesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const RelatedSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const RelatedCategories = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
`;

const RelatedCategoryCard = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const RelatedCategoryIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 0.5rem;
`;

const RelatedCategoryName = styled.h4`
  font-size: 1rem;
  color: #2c3e50;
  margin: 0;
`;

// Convert course data to the format expected by CourseCard
const courses = allCourses.map((course) => ({
  id: course.id,
  title: course.title,
  instructor: course.instructor || "Bioinformatics Expert",
  duration: course.duration || "Multiple lectures",
  level: course.level || "Intermediate",
  thumbnail: `https://via.placeholder.com/400x200/667eea/ffffff?text=${encodeURIComponent(course.title.split(' ')[0])}`,
  description: course.whatYouWillLearn ? course.whatYouWillLearn.slice(0, 2).join('. ') + '.' : "Comprehensive bioinformatics course covering essential topics.",
  rating: course.rating || "4.8",
  studentsCount: course.studentsCount || "10k",
  videoId: course.sections[0]?.videoId || "dQw4w9WgXcQ"
}));

const categories = [
  { name: "Bioinformatics", icon: "🧬" },
  { name: "Programming", icon: "💻" },
  { name: "Data Analysis", icon: "📊" },
  { name: "Genomics", icon: "🔬" }
];

const CategoryPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const [sortBy, setSortBy] = useState('popular');
  const [filterLevel, setFilterLevel] = useState('all');

  const categoryName = name || 'Bioinformatics';
  const categoryIcon = categories.find(cat => cat.name.toLowerCase() === categoryName.toLowerCase())?.icon || '🧬';

  const handleSortChange = (sortType: string) => {
    setSortBy(sortType);
  };

  const handleFilterChange = (level: string) => {
    setFilterLevel(level);
  };

  const filteredCourses = courses.filter(course => {
    if (filterLevel === 'all') return true;
    return course.level.toLowerCase() === filterLevel.toLowerCase();
  });

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return parseFloat(b.rating) - parseFloat(a.rating);
      case 'duration':
        return a.duration.localeCompare(b.duration);
      case 'newest':
        return b.id.localeCompare(a.id);
      default:
        return parseInt(b.studentsCount.replace(/[^\d]/g, '')) - parseInt(a.studentsCount.replace(/[^\d]/g, ''));
    }
  });

  return (
    <Container>
      <CategoryHeader>
        <CategoryIconContainer>
          <CategoryIcon>{categoryIcon}</CategoryIcon>
        </CategoryIconContainer>
        <CategoryInfo>
          <CategoryTitle>{categoryName} Courses</CategoryTitle>
          <CategoryCount>{courses.length} courses available</CategoryCount>
          <CategoryDescription>
            Explore our comprehensive collection of {categoryName.toLowerCase()} courses designed to help you master bioinformatics skills and advance your career.
          </CategoryDescription>
        </CategoryInfo>
      </CategoryHeader>

      <AdBanner 
        size="medium" 
        title="Premium Learning Path"
        description="Get structured learning paths and personalized recommendations"
      />

      <FiltersSection>
        <FilterSection>
          <FilterLabel>Sort by:</FilterLabel>
          <FilterButtons>
            {[
              { key: 'popular', label: 'Popular' },
              { key: 'rating', label: 'Rating' },
              { key: 'duration', label: 'Duration' },
              { key: 'newest', label: 'Newest' }
            ].map((sort) => (
              <FilterButton
                key={sort.key}
                $isActive={sortBy === sort.key}
                onClick={() => handleSortChange(sort.key)}
              >
                {sort.label}
              </FilterButton>
            ))}
          </FilterButtons>
        </FilterSection>

        <FilterSection>
          <FilterLabel>Level:</FilterLabel>
          <FilterButtons>
            {[
              { key: 'all', label: 'All' },
              { key: 'beginner', label: 'Beginner' },
              { key: 'intermediate', label: 'Intermediate' },
              { key: 'advanced', label: 'Advanced' }
            ].map((filter) => (
              <FilterButton
                key={filter.key}
                $isActive={filterLevel === filter.key}
                onClick={() => handleFilterChange(filter.key)}
              >
                {filter.label}
              </FilterButton>
            ))}
          </FilterButtons>
        </FilterSection>
      </FiltersSection>

      <AdBanner 
        size="small" 
        title="Learning Community"
        description="Join discussions and get help from fellow learners"
      />

      <CoursesSection>
        <SectionHeader>
          <SectionTitle>{sortedCourses.length} Courses Found</SectionTitle>
        </SectionHeader>
        
        <CoursesGrid>
          {sortedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </CoursesGrid>
      </CoursesSection>

      <AdBanner 
        size="large" 
        title="Get Certified"
        description="Earn industry-recognized certificates upon course completion"
      />

      <RelatedSection>
        <SectionTitle>Related Categories</SectionTitle>
        <RelatedCategories>
          {categories
            .filter(cat => cat.name !== categoryName)
            .map((relatedCategory, index) => (
              <RelatedCategoryCard key={index}>
                <RelatedCategoryIcon>{relatedCategory.icon}</RelatedCategoryIcon>
                <RelatedCategoryName>{relatedCategory.name}</RelatedCategoryName>
              </RelatedCategoryCard>
            ))}
        </RelatedCategories>
      </RelatedSection>
    </Container>
  );
};

export default CategoryPage;
