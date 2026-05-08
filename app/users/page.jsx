import React from 'react'
import { getUsers } from '../lib/data';
import UserTable from '../components/UserTable';

const Usermanagement = async () => {
  const users = await getUsers();
  return (
    <div>
      <h2>User Management: {users.length}</h2>
      <UserTable users={users}/>
    </div>
  )
}

export default Usermanagement
