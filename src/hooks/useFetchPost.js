// hooks/useFetchPosts.js
import { useEffect, useState } from 'react';
import { postService } from '../services/postService';
import { userService } from '../services/userService';

export function useFetchPosts(clubId = null) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isSubscribed = true;
    const load = async () => {
      setLoading(true);
      try {
        const res = clubId
          ? await postService.getPostsByClubId(clubId)
          : await postService.getAllPost();
        const data = res.content || res || [];

        // Fetch User Info
        const uIds = [...new Set(data.map(p => p.userId).filter(id => id))];
        const uMap = {};
        if (uIds.length > 0) {
          const uRes = await Promise.all(
            uIds.map(id => userService.getUserById(id).catch(() => null))
          );
          uRes.forEach(u => {
            if (u) uMap[u.id] = u;
          });
        }

        if (isSubscribed) {
          setPosts(data.map(p => ({ ...p, author: uMap[p.userId] })));
        }
      } finally {
        if (isSubscribed) setLoading(false);
      }
    };
    load();
    return () => {
      isSubscribed = false;
    };
  }, [clubId]);

  return { posts, loading, setPosts };
}
