import React from "react";

class Userlist extends React.Component{
    render(){
        return(
            <>
                {this.props.users.length > 0 ? (
                    <ul>
                        {this.props.users.map((user) => (
                            <li key={user.id}>
                                <strong>{user.name}</strong> - {user.email}
                            </li>
                        ))}
                    </ul>
                ):(
                    <p>Loading users....</p>
                )}
            </>
        )
    }
}

export default Userlist