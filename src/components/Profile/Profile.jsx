import React from 'react';
import { Outlet } from 'react-router';
const Profile = () => {
    return (
        <div>
            <h1>This is my profile</h1>
            <Outlet></Outlet>
        </div>
    );
};

export default Profile;