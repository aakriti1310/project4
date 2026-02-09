import React from 'react'
import './App.css'

class App extends React.Component {

  constructor() {
    super();

    
    this.state = {
      name: "Akriti Mishra",
      course: "B.Tech CSE",
      year: "First Year",
      id: "KL 2500032342",
      validTill: "2029",
      university: "KL UNIVERSITY"
    };
  }

  render() {
    return (
      <div className="page">
        <div className="id-card">
          <div className="header">
            <h3>{this.state.university}</h3>
          </div>

          <img src="profile photo project 4.jpeg" className="photo" alt="student" />

          <div className="details">
            <p className="name">{this.state.name}</p> 
            <p className="course">{this.state.course}</p>
            <p className="year">{this.state.year}</p>
            <p className="id">ID: {this.state.id}</p>
          </div>

          <div className="footer">
            <p>Valid Till: {this.state.validTill}</p>
          </div>
        </div>
      </div>
    );
  }
}

export default App;