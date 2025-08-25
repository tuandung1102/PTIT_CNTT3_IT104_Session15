import React, { Component } from 'react';

interface Bai6State {
  gender: string;
}

export default class Bai6 extends Component<{}, Bai6State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      gender: '',
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: event.target.value });
  };

  handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Giới tính được chọn:', this.state.gender);
  };

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <label>Giới tính:</label>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Nam"
                checked={this.state.gender === 'Nam'}
                onChange={this.handleChange}
              />
              Nam
            </label>
            <br />
            <label>
              <input
                type="radio"
                name="gender"
                value="Nữ"
                checked={this.state.gender === 'Nữ'}
                onChange={this.handleChange}
              />
              Nữ
            </label>
            <br />
            <label>
              <input
                type="radio"
                name="gender"
                value="Khác"
                checked={this.state.gender === 'Khác'}
                onChange={this.handleChange}
              />
              Khác
            </label>
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}