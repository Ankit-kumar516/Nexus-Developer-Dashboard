function ProfileSection({ user }) {
    if (!user) {
        return null;
    }

    const { name, role, bio, isAvailable } = user;
    return (
        <div style={{ padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
            <h2>Profile</h2>
            <p>Name: {name}</p>
            <p>Role: {role}</p>
            <p>Bio: {bio}</p>
            <p>Status: {isAvailable ? 'Available for new opportunities' : 'Not available for new opportunities'}</p>
            <span style={{ color: isAvailable ? 'green' : 'red' }}>●</span>
        </div>
    );
}
export default ProfileSection;