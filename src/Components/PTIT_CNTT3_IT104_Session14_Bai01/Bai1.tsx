import React, { Component } from 'react'

type InitialState={
    userName:string
}

export default class Bai1 extends Component<object,InitialState> {
       constructor(props:object){
          super(props)
          this.state={
            userName:'Tuan Dung'
          }
       }
  render() {
    return (
      <div>
        
         <h2>Ho va ten: {this.state.userName}</h2>
        
      </div>
    )
  }
}
