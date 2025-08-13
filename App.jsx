import User from "./User";



function App() {
 const displayName=(name)=>{
  alert(name)
 }

 const getUser=()=>{
  alert("get user fun called")
 }

   return (
 
 < >
  
 <User displayName={displayName}  name="aparna"  onClick={getUser} />
  <User displayName={displayName}  name="aparna1"  onClick={getUser}/>
   <User displayName={displayName}  name="aparna2"  onClick={getUser} />
    <User displayName={displayName} name="aparna3" onClick={getUser} />
</>


  
   
  );
}

export default App;
