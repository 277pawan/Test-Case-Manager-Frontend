import React from "react";

type UserProps = {
  users: string[];
};
const UserPage = React.memo(function UserPage({ users }: UserProps) {
  console.log(users);
  return (
    <div>
      {" "}
      User Page
      <div>
        {users.map((data, index) => (
          <p key={index}>{data}</p>
        ))}
      </div>
    </div>
  );
});

export default UserPage;
