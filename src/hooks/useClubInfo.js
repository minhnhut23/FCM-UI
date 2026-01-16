import { useEffect, useState } from 'react';
import { clubService } from '../services/clubService';

const clubCache = {}; // Simple in-memory cache

export function useClubInfo(clubId) {
  const [clubInfo, setClubInfo] = useState(clubCache[clubId] || null);
  const [loading, setLoading] = useState(!clubCache[clubId]);

  useEffect(() => {
    if (!clubId || clubCache[clubId]) return;

    const fetchInfo = async () => {
      try {
        setLoading(true);
        const data = await clubService.fetchClubDetails(clubId);
        clubCache[clubId] = data;
        setClubInfo(data);
      } catch (err) {
        console.error(`Failed to fetch info for club ${clubId}`, err);
      } finally {
        setLoading(false);
      }
    };

    fetchInfo();
  }, [clubId]);

  return { clubInfo, loading };
}
