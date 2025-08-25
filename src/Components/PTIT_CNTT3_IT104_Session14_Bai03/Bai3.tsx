import React, { Component } from 'react'


type React={
    text:string;
}

export default class Bai3 extends Component<object, React> {
    constructor(props:object){
        super(props)
        this.state={
            text: 'Rikkei Academy'
        }
    }

Change=()=>{
    this.setState({
        text: 'RikkeiSoft'
    })
}
  render() {
    return (
      <div>
         <h2>Company: {this.state.text}</h2>
         <button onClick={this.Change}>Change State</button>
      </div>
    )
  }
}
