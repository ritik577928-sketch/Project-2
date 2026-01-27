import React, { Component } from "react";

export default class CourseCard extends Component {
  render() {
    const { data } = this.props;
    const BASE_URL = import.meta.env.BASE_URL;

    return (
      <div className="coursecard">
        <img src={BASE_URL + data.image} alt={data.name} />
        <h3>{data.name}</h3>

        <p>
          <strong>Duration:</strong> {data.duration}
        </p>

        <p>
          <strong>Course Fee:</strong> {data.price}
        </p>
      </div>
    );
  }
}
