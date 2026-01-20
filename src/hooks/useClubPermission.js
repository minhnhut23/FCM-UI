import { useEffect, useState } from 'react';
import { clubService } from '../services/clubService';

export const useClubPermission = clubId => {
  const [permissions, setPermissions] = useState({
    isPresident: false,
    isManager: false,
    loading: true,
  });
  console.log('Checking permissions for clubId:', clubId);
  useEffect(() => {
    const fetchPermissions = async () => {
      if (!clubId) return;
      try {
        const [presRes, mangRes] = await Promise.all([
          clubService.checkIsPresident(clubId),
          clubService.checkIsManager(clubId),
        ]);

        // Đảm bảo lấy đúng giá trị boolean từ response
        setPermissions({
          isPresident: presRes?.data ?? presRes === true,
          isManager: mangRes?.data ?? mangRes === true,
          loading: false,
        });
      } catch (err) {
        console.error('Permission check failed', err);
        setPermissions({
          isPresident: false,
          isManager: false,
          loading: false,
        });
      }
    };

    fetchPermissions();
  }, [clubId]);

  return permissions;
};
