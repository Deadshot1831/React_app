import React from 'react';
import GoalList from './compoments/Goallist';
import './App.css';

const App = () => {
  const courseGoal = [{id:'cg1',text:'Finish the course'},
    {id:'cg2',text:'Learn all about the Course main topics'},
    {id:'cg3',text:'Help other students in the course Q&A '}];
  return <div className="course-goals">
    <h2> Course Goals</h2>
    <GoalList goals={courseGoal}/>
  </div>
    //<h1 title = "This works">Hi, <span> this </span> is ReactJS!</h1>; // React.createElement('h1',{title:'This works'},'Hi, this is ReactJS!')
};

export default App;
