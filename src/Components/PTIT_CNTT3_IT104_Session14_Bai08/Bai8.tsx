import React, { Component } from 'react';
import './Bai8.css';

export default class Bai8 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      password: '',
      message: ''
    };
  }

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value, message: '' });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = this.state;

    if (!email.trim()) {
      this.setState({ message: 'Email không được để trống' });
      return;
    }
    if (!password.trim()) {
      this.setState({ message: 'Mật khẩu không được để trống' });
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

    const user = existingUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      this.setState({  email: '',
      password: '',message: 'Đăng nhập thành công' });
    } else {
      this.setState({ message: 'Đăng nhập thất bại' });
    }
  };

  render() {
    const { email, password, message } = this.state;

    return (
      <div className="login-container">
        <h1>Đăng nhập tài khoản</h1>
        {message && <p className="message">{message}</p>}
        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={this.handleInputChange}
              placeholder="Nhập email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Mật khẩu</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={this.handleInputChange}
              placeholder="Nhập mật khẩu"
            />
          </div>
          <button type="submit">Đăng nhập</button>
        </form>
      </div>
    );
  }
}
