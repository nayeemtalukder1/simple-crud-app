import React from 'react'
import { getUserById } from '../../lib/data';

const UserDetailsPage = async ({ params }) => {
  const { id } = params;

  const user = await getUserById(id);

  console.log(user);

  return (
    <div>
      <h1>{user?.name}</h1>
      <p>{user?.email}</p>
      <p>{user?.role}</p>
    </div>
  )
}

export default UserDetailsPage;