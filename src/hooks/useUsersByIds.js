// src/hooks/useUsersByIds.js
import { useEffect, useState } from 'react';
import { userService } from '../services/userService';

export function useUsersByIds(userIds = []) {
  const [usersMap, setUsersMap] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userIds.length) return;

    async function fetchUsers() {
      try {
        setLoading(true);

        const uniqueIds = [...new Set(userIds)];

        const results = await Promise.all(
          uniqueIds.map(id => userService.getUserById(id))
        );

        const map = {};
        results.forEach(user => {
          map[user.id] = user;
        });

        setUsersMap(map);
      } catch (err) {
        console.error('Fetch users failed:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, [JSON.stringify(userIds)]);

  return { usersMap, loading };
}
