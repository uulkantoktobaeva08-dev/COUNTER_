import React, { Component } from 'react'

export default class ClassCounter extends Component {
    state={
        counter:5
    }
     componentDidMount(){
        console.log('component did mount-jaraldy');
     }
     componentDidUpdate(){
        console.log('component did update')
     }
     componentWillUnmount(){
        console.log('component is killed')
     }

    plus=()=>{
        this.setState((prevState)=>{
          return {counter: prevState.counter+1}
        })
    }
       minus=()=>{
        this.setState((prevState)=>{
          return {counter: prevState.counter-1}
        })
    }

  render() {
    return (
      <div>
        <h2>{this.state.counter}</h2>
        <button onClick={this.plus}>+</button>
        <button onClick={this.minus}>-</button>
        <button onClick={this.props.onChangeKill}>delete</button>
      </div>
    )
  }
}
