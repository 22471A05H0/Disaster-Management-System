import { useState, useEffect } from 'react';
import { usersAPI, donationsAPI, volunteersAPI, loginHistoryAPI, emergencyAPI } from '../../services/api';
import './Dashboard.css';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('users');
    const [users, setUsers] = useState([]);
    const [donations, setDonations] = useState([]);
    const [volunteers, setVolunteers] = useState([]);
    const [loginHistory, setLoginHistory] = useState([]);
    const [emergencies, setEmergencies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingItem, setEditingItem] = useState(null);
    const [editData, setEditData] = useState({});
    const [message, setMessage] = useState({ text: '', type: '' });

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            switch (activeTab) {
                case 'users':
                    const usersRes = await usersAPI.getAll();
                    setUsers(usersRes.data.data);
                    break;
                case 'donations':
                    const donationsRes = await donationsAPI.getAll();
                    setDonations(donationsRes.data.data);
                    break;
                case 'volunteers':
                    const volunteersRes = await volunteersAPI.getAll();
                    setVolunteers(volunteersRes.data.data);
                    break;
                case 'history':
                    const historyRes = await loginHistoryAPI.getAll();
                    setLoginHistory(historyRes.data.data);
                    break;
                case 'emergencies':
                    const emergenciesRes = await emergencyAPI.getAll();
                    setEmergencies(emergenciesRes.data.data);
                    break;
            }
        } catch (error) {
            showMessage('Error fetching data', 'error');
        }
        setLoading(false);
    };

    const showMessage = (text, type) => {
        setMessage({ text, type });
        setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    };

    const handleEdit = (item) => {
        setEditingItem(item._id);
        setEditData({ ...item });
    };

    const handleCancelEdit = () => {
        setEditingItem(null);
        setEditData({});
    };

    const handleSave = async () => {
        try {
            switch (activeTab) {
                case 'users':
                    await usersAPI.update(editingItem, editData);
                    break;
                case 'donations':
                    await donationsAPI.update(editingItem, editData);
                    break;
                case 'volunteers':
                    await volunteersAPI.update(editingItem, editData);
                    break;
                case 'emergencies':
                    await emergencyAPI.update(editingItem, editData);
                    break;
            }
            showMessage('Updated successfully!', 'success');
            setEditingItem(null);
            setEditData({});
            fetchData();
        } catch (error) {
            showMessage('Error updating item', 'error');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;

        console.log('Attempting to delete:', activeTab, id);

        try {
            let response;
            switch (activeTab) {
                case 'users':
                    response = await usersAPI.remove(id);
                    break;
                case 'donations':
                    response = await donationsAPI.remove(id);
                    break;
                case 'volunteers':
                    response = await volunteersAPI.remove(id);
                    break;
                case 'history':
                    response = await loginHistoryAPI.remove(id);
                    break;
                case 'emergencies':
                    response = await emergencyAPI.remove(id);
                    break;
            }
            console.log('Delete successful:', response);
            showMessage('Deleted successfully!', 'success');
            fetchData();
        } catch (error) {
            console.error('Delete error:', error);
            const errorMsg = error.response?.data?.message || 'Error deleting item';
            alert('Delete failed: ' + errorMsg);
            showMessage(errorMsg, 'error');
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const renderUsers = () => (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Phone</th>
                        <th>Joined</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user._id}>
                            {editingItem === user._id ? (
                                <>
                                    <td><input value={editData.name || ''} onChange={(e) => setEditData({ ...editData, name: e.target.value })} /></td>
                                    <td><input value={editData.email || ''} onChange={(e) => setEditData({ ...editData, email: e.target.value })} /></td>
                                    <td>
                                        <select value={editData.role || 'user'} onChange={(e) => setEditData({ ...editData, role: e.target.value })}>
                                            <option value="user">User</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </td>
                                    <td><input value={editData.phone || ''} onChange={(e) => setEditData({ ...editData, phone: e.target.value })} /></td>
                                    <td>{formatDate(user.createdAt)}</td>
                                    <td className="actions">
                                        <button type="button" className="btn-save" onClick={handleSave}>Save</button>
                                        <button type="button" className="btn-cancel" onClick={handleCancelEdit}>Cancel</button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td><span className={`badge ${user.role}`}>{user.role}</span></td>
                                    <td>{user.phone || '-'}</td>
                                    <td>{formatDate(user.createdAt)}</td>
                                    <td className="actions">
                                        <button type="button" className="btn-edit" onClick={() => handleEdit(user)}>Edit</button>
                                        <button type="button" className="btn-delete" onClick={() => handleDelete(user._id)}>Delete</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const renderDonations = () => (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Donor</th>
                        <th>Email</th>
                        <th>Amount</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {donations.map((donation) => (
                        <tr key={donation._id}>
                            {editingItem === donation._id ? (
                                <>
                                    <td><input value={editData.donorName || ''} onChange={(e) => setEditData({ ...editData, donorName: e.target.value })} /></td>
                                    <td><input value={editData.email || ''} onChange={(e) => setEditData({ ...editData, email: e.target.value })} /></td>
                                    <td><input type="number" value={editData.amount || ''} onChange={(e) => setEditData({ ...editData, amount: e.target.value })} /></td>
                                    <td>
                                        <select value={editData.donationType || 'money'} onChange={(e) => setEditData({ ...editData, donationType: e.target.value })}>
                                            <option value="money">Money</option>
                                            <option value="food">Food</option>
                                            <option value="clothes">Clothes</option>
                                            <option value="medicine">Medicine</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </td>
                                    <td>
                                        <select value={editData.status || 'pending'} onChange={(e) => setEditData({ ...editData, status: e.target.value })}>
                                            <option value="pending">Pending</option>
                                            <option value="confirmed">Confirmed</option>
                                            <option value="completed">Completed</option>
                                        </select>
                                    </td>
                                    <td>{formatDate(donation.createdAt)}</td>
                                    <td className="actions">
                                        <button className="btn-save" onClick={handleSave}>Save</button>
                                        <button className="btn-cancel" onClick={handleCancelEdit}>Cancel</button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{donation.donorName}</td>
                                    <td>{donation.email}</td>
                                    <td className="amount">₹{donation.amount?.toLocaleString()}</td>
                                    <td><span className="badge type">{donation.donationType}</span></td>
                                    <td><span className={`badge status-${donation.status}`}>{donation.status}</span></td>
                                    <td>{formatDate(donation.createdAt)}</td>
                                    <td className="actions">
                                        <button className="btn-edit" onClick={() => handleEdit(donation)}>Edit</button>
                                        <button className="btn-delete" onClick={() => handleDelete(donation._id)}>Delete</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const renderVolunteers = () => (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Skills</th>
                        <th>Availability</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {volunteers.map((volunteer) => (
                        <tr key={volunteer._id}>
                            {editingItem === volunteer._id ? (
                                <>
                                    <td><input value={editData.name || ''} onChange={(e) => setEditData({ ...editData, name: e.target.value })} /></td>
                                    <td><input value={editData.email || ''} onChange={(e) => setEditData({ ...editData, email: e.target.value })} /></td>
                                    <td><input value={editData.phone || ''} onChange={(e) => setEditData({ ...editData, phone: e.target.value })} /></td>
                                    <td>{volunteer.skills?.join(', ')}</td>
                                    <td>
                                        <select value={editData.availability || 'oncall'} onChange={(e) => setEditData({ ...editData, availability: e.target.value })}>
                                            <option value="fulltime">Full-time</option>
                                            <option value="parttime">Part-time</option>
                                            <option value="weekends">Weekends</option>
                                            <option value="oncall">On-call</option>
                                        </select>
                                    </td>
                                    <td>
                                        <select value={editData.status || 'pending'} onChange={(e) => setEditData({ ...editData, status: e.target.value })}>
                                            <option value="pending">Pending</option>
                                            <option value="approved">Approved</option>
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                        </select>
                                    </td>
                                    <td className="actions">
                                        <button className="btn-save" onClick={handleSave}>Save</button>
                                        <button className="btn-cancel" onClick={handleCancelEdit}>Cancel</button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{volunteer.name}</td>
                                    <td>{volunteer.email}</td>
                                    <td>{volunteer.phone}</td>
                                    <td><span className="skills">{volunteer.skills?.join(', ')}</span></td>
                                    <td>{volunteer.availability}</td>
                                    <td><span className={`badge status-${volunteer.status}`}>{volunteer.status}</span></td>
                                    <td className="actions">
                                        <button className="btn-edit" onClick={() => handleEdit(volunteer)}>Edit</button>
                                        <button className="btn-delete" onClick={() => handleDelete(volunteer._id)}>Delete</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const renderLoginHistory = () => (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>IP Address</th>
                        <th>Login Time</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {loginHistory.map((entry) => (
                        <tr key={entry._id}>
                            <td>{entry.userName || 'Unknown'}</td>
                            <td>{entry.email}</td>
                            <td><span className={`badge login-${entry.status}`}>{entry.status}</span></td>
                            <td>{entry.ipAddress || '-'}</td>
                            <td>{formatDate(entry.loginTime)}</td>
                            <td className="actions">
                                <button className="btn-delete" onClick={() => handleDelete(entry._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const renderEmergencies = () => (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Type</th>
                        <th>Severity</th>
                        <th>Location</th>
                        <th>Active</th>
                        <th>Created</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {emergencies.map((emergency) => (
                        <tr key={emergency._id}>
                            {editingItem === emergency._id ? (
                                <>
                                    <td><input value={editData.title || ''} onChange={(e) => setEditData({ ...editData, title: e.target.value })} /></td>
                                    <td>
                                        <select value={editData.type || 'news'} onChange={(e) => setEditData({ ...editData, type: e.target.value })}>
                                            <option value="news">News</option>
                                            <option value="sos">SOS</option>
                                            <option value="alert">Alert</option>
                                            <option value="warning">Warning</option>
                                        </select>
                                    </td>
                                    <td>
                                        <select value={editData.severity || 'medium'} onChange={(e) => setEditData({ ...editData, severity: e.target.value })}>
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>
                                            <option value="critical">Critical</option>
                                        </select>
                                    </td>
                                    <td><input value={editData.location || ''} onChange={(e) => setEditData({ ...editData, location: e.target.value })} /></td>
                                    <td>
                                        <select value={editData.isActive ? 'true' : 'false'} onChange={(e) => setEditData({ ...editData, isActive: e.target.value === 'true' })}>
                                            <option value="true">Yes</option>
                                            <option value="false">No</option>
                                        </select>
                                    </td>
                                    <td>{formatDate(emergency.createdAt)}</td>
                                    <td className="actions">
                                        <button className="btn-save" onClick={handleSave}>Save</button>
                                        <button className="btn-cancel" onClick={handleCancelEdit}>Cancel</button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{emergency.title}</td>
                                    <td><span className={`badge type-${emergency.type}`}>{emergency.type}</span></td>
                                    <td><span className={`badge severity-${emergency.severity}`}>{emergency.severity}</span></td>
                                    <td>{emergency.location || '-'}</td>
                                    <td><span className={`badge ${emergency.isActive ? 'active' : 'inactive'}`}>{emergency.isActive ? 'Yes' : 'No'}</span></td>
                                    <td>{formatDate(emergency.createdAt)}</td>
                                    <td className="actions">
                                        <button className="btn-edit" onClick={() => handleEdit(emergency)}>Edit</button>
                                        <button className="btn-delete" onClick={() => handleDelete(emergency._id)}>Delete</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const renderContent = () => {
        if (loading) {
            return <div className="loading">Loading...</div>;
        }

        switch (activeTab) {
            case 'users':
                return users.length > 0 ? renderUsers() : <div className="no-data">No users found</div>;
            case 'donations':
                return donations.length > 0 ? renderDonations() : <div className="no-data">No donations found</div>;
            case 'volunteers':
                return volunteers.length > 0 ? renderVolunteers() : <div className="no-data">No volunteers found</div>;
            case 'history':
                return loginHistory.length > 0 ? renderLoginHistory() : <div className="no-data">No login history found</div>;
            case 'emergencies':
                return emergencies.length > 0 ? renderEmergencies() : <div className="no-data">No emergencies found</div>;
            default:
                return null;
        }
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>⚙️ Admin Dashboard</h1>
                <p>Manage users, donations, volunteers, and emergency alerts</p>
            </div>

            {message.text && (
                <div className={`message ${message.type}`}>{message.text}</div>
            )}

            <div className="dashboard-tabs">
                <button className={`tab ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
                    👥 Users ({users.length})
                </button>
                <button className={`tab ${activeTab === 'donations' ? 'active' : ''}`} onClick={() => setActiveTab('donations')}>
                    💝 Donations ({donations.length})
                </button>
                <button className={`tab ${activeTab === 'volunteers' ? 'active' : ''}`} onClick={() => setActiveTab('volunteers')}>
                    🤝 Volunteers ({volunteers.length})
                </button>
                <button className={`tab ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>
                    📋 Login History
                </button>
                <button className={`tab ${activeTab === 'emergencies' ? 'active' : ''}`} onClick={() => setActiveTab('emergencies')}>
                    🚨 Emergencies ({emergencies.length})
                </button>
            </div>

            <div className="dashboard-content">
                {renderContent()}
            </div>
        </div>
    );
};

export default Dashboard;
