import React, { useState } from 'react';
import { FaCamera } from 'react-icons/fa';
import User from '../../../assets/Me.jpg';

function UserProfile() {
  const [user, setUser] = useState({
    image: User,
    name: 'Arif Ur Rahman',
    email: 'arifurrahman.it.doc@gmail.com',
    phone: '01680728065',
    address: 'Aftabnagar, Dhaka'
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setUser({ ...user, image: reader.result });
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
    // Handle form submission logic (e.g., send data to an API)
    console.log('Updated user:', user);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] p-4 sm:p-8">
    <div className="mx-auto flex w-full max-w-[600px] flex-col items-center rounded-[10px] bg-gradient-to-b from-[#221a68] via-[#302b63] to-[#24243e] p-4 text-[#333] shadow-[5px_20px_50px_#000] sm:p-5">
      <img src={user.image} alt="User" className="mb-2.5 h-[120px] w-[120px] rounded-full object-cover shadow-[5px_20px_50px_#000] sm:h-[150px] sm:w-[150px]" />
      <label className="relative mb-5 inline-block cursor-pointer text-[24px] text-[#b6b6b6]">
        <FaCamera />
        <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
      </label>
      <form className="w-full" onSubmit={handleSubmit}>
        <div className="mb-[15px]">
          <label htmlFor="name" className="mb-[5px] block font-bold text-white">Name</label>
          {isEditing ? (
            <input
              type="text"
              id="name"
              name="name"
              value={user.name}
              onChange={handleChange}
              className="w-full rounded-[5px] border border-[#ccc] p-2.5"
            />
          ) : (
            <div className="rounded-[5px] border border-[#ccc] bg-[#e9ecef] p-2.5">{user.name}</div>
          )}
        </div>
        <div className="mb-[15px]">
          <label htmlFor="email" className="mb-[5px] block font-bold text-white">Email</label>
          {isEditing ? (
            <input
              type="email"
              id="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              className="w-full rounded-[5px] border border-[#ccc] p-2.5"
            />
          ) : (
            <div className="rounded-[5px] border border-[#ccc] bg-[#e9ecef] p-2.5">{user.email}</div>
          )}
        </div>
        <div className="mb-[15px]">
          <label htmlFor="phone" className="mb-[5px] block font-bold text-white">Phone</label>
          <div className="rounded-[5px] border border-[#ccc] bg-[#e9ecef] p-2.5">{user.phone}</div>
        </div>
        <div className="mb-[15px]">
          <label htmlFor="address" className="mb-[5px] block font-bold text-white">Address</label>
          <div className="rounded-[5px] border border-[#ccc] bg-[#e9ecef] p-2.5">{user.address}</div>
        </div>
        {isEditing && (
          <button
            type="submit"
            className="mt-5 cursor-pointer rounded-[5px] border-none bg-[#007bff] px-5 py-2.5 text-white hover:bg-[#0056b3]"
          >
            Update Profile
          </button>
        )}
      </form>
      <button
        onClick={() => setIsEditing(!isEditing)}
        className="mt-5 cursor-pointer rounded-[5px] border-none bg-[#007bff] px-5 py-2.5 text-white hover:bg-[#0056b3]"
      >
        {isEditing ? 'Cancel' : 'Edit Profile'}
      </button>
    </div>
    </div>
  );
}

export default UserProfile;
