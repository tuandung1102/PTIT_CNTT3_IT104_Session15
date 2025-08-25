import React, { Component } from 'react'

type Rerender={
    text:string
}

export default class Bai4 extends Component<object,Rerender> {
          constructor(props:object){
            super(props)
            this.state={
                text: 'Học code để đi làm'
            }
          }
 
shouldComponentUpdate(nextProps: object, nextState: Rerender): boolean {
    return false; 
}

Change = () => {
    this.setState({
        text: 'Học code sẽ thành công, cố lên'
    })
 }         

  render() {
    return (
      <div>
        
        <h2>Slogan: {this.state.text}</h2>
        <button onClick={this.Change}>Change State</button>
      </div>
    )
  }
}
