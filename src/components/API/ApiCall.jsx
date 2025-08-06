// UserList.jsx
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import axiosInstance from './axios';

function ApiCall() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axiosInstance
            .get('/users') // 👈 baseURL + '/users' = https://jsonplaceholder.typicode.com/users
            .then((res) => {
                toast.success('Users loaded successfully!');
                console.log('User data:', res.data); // ✅ Print to console
                setUsers(res.data); // ✅ Store in state
            })
            .catch((err) => {
                toast.error('Failed to load users', err);
            });
    }, []);

    const handleCreatePost = () => {
        const data = {
            title: 'Test Title',
            body: 'This is a test body for the post API.',
            userId: 1,
        };

        axiosInstance
            .post('/posts', data)
            .then((res) => {
                toast.success('Post created successfully!');
                console.log('Response data:', res.data);
            })
            .catch((err) => {
                toast.error('Failed to create post');
                console.error(err);
            });
    };

    return (
        <>
            <div className="p-4">
                <h2 className="text-xl font-bold mb-4">User List</h2>
                <ul className="space-y-2 w-60">
                    {users.map((user) => (
                        <li key={user.id} className="p-3 border rounded shadow-sm">
                            <p><strong>Name:</strong> {user.name}</p>
                            <p><strong>Email:</strong> {user.email}</p>
                            <p><strong>Phone:</strong> {user.phone}</p>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="p-4">
                <button
                    onClick={handleCreatePost}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Create Post
                </button>
            </div>
        </>
    );
}

export default ApiCall;
