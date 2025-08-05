import React, { useState, useEffect } from 'react';
import ApiRequest from '../helpers/ApiRequest';
import '../css/Home.css';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const [data, setData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            const response = await ApiRequest('users', "GET", null);
            const data = await response.json();

            if (response.ok) {
                setData(data);
                console.log("Data fetched successfully:", data);
            } else {
                console.error("Failed to fetch data:", data);
            }
        }

        fetchData();
    }, []);

    const groupUsersByDate = (users) => {
        const grouped = {};
        users.forEach(user => {
            const date = new Date(user.createdAt).toLocaleDateString();
            if (!grouped[date]) grouped[date] = []; 
            grouped[date].push(user);
        });
        return grouped;
    };

    const groupedUsers = groupUsersByDate(data);

    return (
        <div className='home-div'>
            <div className='table-header'>
                <h1>Users' Informations</h1>
            </div>

            {Object.entries(groupedUsers).map(([date, users]) => (
                <div key={date} className='grouped-table'>
                    <h3>{date} Tarihinde Oluşturulanlar</h3>
                    <div className='table-container'>
                        <table className='info-table'>
                            <thead>
                                <tr>
                                    <th>Device Id</th>
                                    <th>User Id</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user._id} onClick={() => navigate(`/user/${user._id}/messages`)}>
                                        <td>{user.deviceId}</td>
                                        <td>{user._id}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ))}
        </div>
    );
}