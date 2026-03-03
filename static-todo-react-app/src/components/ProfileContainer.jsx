import React from "react";
import ProfileCard from "./ProfileCard";

const ProfileContainer = () => {
  return (
    <div className="profile-container">
      <h2>User Profiles</h2>

      <ProfileCard
        name="Nancy"
        age={25}
        bio="A software engineer who loves hiking."
      />

      <ProfileCard
        name="Nikita"
        age={30}
        bio="A designer passionate about photography."
      />

    </div>
  );
};

export default ProfileContainer;