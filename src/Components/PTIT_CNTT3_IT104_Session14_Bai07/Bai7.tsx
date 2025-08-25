import React, { Component, ChangeEvent, FormEvent } from 'react';
import './Bai7.css';

interface User {
  studentName: string;
  email: string;
  password: string;
  phone: string;
}

interface State {
  studentName: string;
  email: string;
  password: string;
  phone: string;
  message: string;
}

export default class Bai7 extends Component<{}, State> {
  private studentNameRef: React.RefObject<HTMLInputElement>;

  constructor(props: {}) {
    super(props);
    this.state = {
      studentName: '',
      email: '',
      password: '',
      phone: '',
      message: ''
    };
    this.studentNameRef = React.createRef<HTMLInputElement>();
  }

  handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    this.setState({ [name]: value, message: '' } as Pick<State, keyof State>);
  };

  validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const { studentName, email, password } = this.state;

    if (!studentName.trim()) {
      this.setState({ message: 'Tên sinh viên không được để trống' });
      return;
    }
    if (!email.trim()) {
      this.setState({ message: 'Email không được để trống' });
      return;
    }
    if (!this.validateEmail(email)) {
      this.setState({ message: 'Email không hợp lệ' });
      return;
    }
    if (!password.trim()) {
      this.setState({ message: 'Mật khẩu không được để trống' });
      return;
    }

    const existingUsers: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    if (existingUsers.some(user => user.email === email)) {
      this.setState({ message: 'Email đã tồn tại' });
      return;
    }

    const newUser: User = { studentName, email, password, phone: this.state.phone };
    existingUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(existingUsers));

    this.setState({
      studentName: '',
      email: '',
      password: '',
      phone: '',
      message: 'Đăng ký tài khoản thành công'
    });

    if (this.studentNameRef.current) {
      this.studentNameRef.current.focus();
    }
  };

  render() {
    const { studentName, email, password, phone, message } = this.state;

    return (
      <div className="registration-container">
        <h1>Đăng ký tài khoản</h1>
        {message && <p className="message">{message}</p>}
        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <label htmlFor="studentName">Tên sinh viên</label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              value={studentName}
              onChange={this.handleInputChange}
              ref={this.studentNameRef}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={this.handleInputChange}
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
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Số điện thoại</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={phone}
              onChange={this.handleInputChange}
            />
          </div>
          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}
