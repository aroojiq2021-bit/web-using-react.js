import React, { useState } from 'react';
import Hero from '../components/Hero';
import CourseCard from '../components/CourseCard';

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const initialCourses = [
    { id: 1, title: 'React Core Engine Essentials', category: 'Development', level: 'Beginner', duration: '4 Weeks', rating: '4.8', price: '4,500' },
    { id: 2, title: 'Advanced State Frameworks', category: 'Development', level: 'Advanced', duration: '6 Weeks', rating: '4.9', price: '7,000' },
    { id: 3, title: 'UI/UX Interface Engineering', category: 'Design', level: 'Intermediate', duration: '5 Weeks', rating: '4.7', price: '5,500' },
    { id: 4, title: 'Product Logic Strategy Mapping', category: 'Business', level: 'Beginner', duration: '3 Weeks', rating: '4.6', price: '4,000' }
  ];

  const filteredCourses = selectedCategory === 'All' 
    ? initialCourses 
    : initialCourses.filter(course => course.category === selectedCategory);

  return (
    <>
      <Hero 
        title="Engineered Course Curriculum" 
        subtitle="Filter down through technical tracks tailored for professional scaling." 
        showBtn={false} 
      />
      <section className="main-section">
        <div className="filter-row">
          {['All', 'Development', 'Design', 'Business'].map(cat => (
            <button 
              key={cat} 
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`} 
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid-layout">
          {filteredCourses.map(course => <CourseCard key={course.id} {...course} />)}
        </div>
      </section>
    </>
  );
}

export default Courses;