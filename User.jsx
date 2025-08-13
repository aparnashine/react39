const User=({displayName,name,onClick})=>{
//   const name="anil";
    return(
        <div>
       <button onClick={()=>{displayName(name)}}> Display Name </button>
        <button onClick={()=>{onClick()}}>  get user </button>
        </div>
    )
}

export default User;