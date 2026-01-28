import React from "react";
import Userlist from "./Components/Userlist";
class App extends React.Component{
    constructor(props){
        super(props)
        this.state = {
            users : []
        }
    }
    componentDidMount(){
        fetch("/users.json")
        .then((response)=>response.json())
        .then((data)=>this.setState({users:data}))
        .catch((error)=>console.error('Error fetching data'))
    }
    render(){
        return(
            <>
                <h1>User List</h1>
                <Userlist users = {this.state.users}/>
            </>
        )
    }
}
export default App