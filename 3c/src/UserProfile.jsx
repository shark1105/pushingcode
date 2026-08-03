import React from 'react'; 
 
function UserProfile(props) { 
  const { name, age, location } = props.user; 
 
  return ( 
    <div> 
      <h3>User Profile</h3> 
      <p><strong>Name:</strong> {name}</p> 
      <p><strong>Age:</strong> {age}</p> 
      <p><strong>Location:</strong> {location}</p> 
    </div> 
  ); 
} 
 
export default UserProfile;