interface UserCardProps {
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

function UserCard({
  name,
  username,
  email,
  phone,
  website,
}: UserCardProps) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Username: {username}</p>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>Website: {website}</p>
    </div>
  );
}

export default UserCard;
