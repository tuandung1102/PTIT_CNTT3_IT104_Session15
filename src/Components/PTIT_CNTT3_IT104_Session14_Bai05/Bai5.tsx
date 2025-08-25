import React, { Component } from 'react';
import './Bai5.css';

export default class Bai5 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      productCode: '',
      productName: '',
      price: '',
      quantity: '',
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    const product = {
      productCode: this.state.productCode,
      productName: this.state.productName,
      price: parseInt(this.state.price),
      quantity: parseInt(this.state.quantity),
    };
    console.log(product);
  };

  render() {
    return (
      <div className="container">
        <h2>Thêm mới sản phẩm</h2>
        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <label htmlFor="productCode">Mã sản phẩm</label>
            <input
              type="text"
              id="productCode"
              name="productCode"
              value={this.state.productCode}
              onChange={this.handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="productName">Tên sản phẩm</label>
            <input
              type="text"
              id="productName"
              name="productName"
              value={this.state.productName}
              onChange={this.handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="price">Giá</label>
            <input
              type="number"
              id="price"
              name="price"
              value={this.state.price}
              onChange={this.handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="quantity">Số lượng</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={this.state.quantity}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}