import React, { Component } from "react";

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      course: [
        {
          name: "Data Structure And Algorithm",
          duration: "40hrs",
          price: "Rs. 2000",
          image: "image.png"
        },
        {
          name: "Web Development",
          duration: "50hrs",
          price: "Rs. 3000",
          image: "image1.png"
        },
        {
          name: "React JS",
          duration: "60hrs",
          price: "Rs. 4000",
          image: "image2.png"
        },
        {
          name: "Machine Learning",
          duration: "70hrs",
          price: "Rs. 5000",
          image: "image3.png"
        }
      ]
    };
  }

  render() {
    return (
      <div className="App">
        <h1 className="header">
          Course Catalog – 2500032702 – Ritik Kumar
        </h1>

        <div className="section">
          {this.state.course.map((data, index) => (
            <div className="card" key={index}>
              <img src={`/${data.image}`} alt={data.name} />
              <h3>{data.name}</h3>
              <p><strong>Duration:</strong> {data.duration}</p>
              <p><strong>Course Fee:</strong> {data.price}</p>
            </div>
          ))}
        </div>

        <footer className="footer">
          © 2024 Course Catalog. All rights reserved.
        </footer>
      </div>
    );
  }
}
