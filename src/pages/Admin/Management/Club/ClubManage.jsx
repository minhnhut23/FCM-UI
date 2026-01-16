import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import ClubItem from '../../../../components/common/Club/ClubItem';
import ClubListFrame from '../../../../components/common/Club/ClubListFrame';
import ManagementFrame from '../../../../components/management/Club/ManagementFrame';
import PendingClub from '../../../../components/management/Club/PendingClub';
import { clubService } from '../../../../services/clubService';

export default function ClubManage() {
  const [activeTab, setActiveTab] = useState('Active');
  const navigate = useNavigate();

  const [activeClubs, setActiveClubs] = useState([]);
  const [pendingClubs, setPendingClubs] = useState([]);

  // Split Update states
  const [clubUpdateRequests, setClubUpdateRequests] = useState([]);
  const [memberUpdateRequests, setMemberUpdateRequests] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [allClubsRes, pendingClubsRes, clubUpdatesRes, memberUpdatesRes] =
          await Promise.all([
            clubService.fetchAllClubs(),
            clubService.fetchPendingClubs(),
            clubService.fetchAllUpdateClubRequests({ status: 'PENDING' }),
            clubService.getAllRequests({ status: 'PENDING' }), // New API call
          ]);

        // 1. Active Clubs
        if (Array.isArray(allClubsRes)) {
          setActiveClubs(allClubsRes.filter(club => club.status === 'ACTIVE'));
        }

        // 2. Pending Clubs (New Registrations)
        if (Array.isArray(pendingClubsRes)) {
          setPendingClubs(
            pendingClubsRes.filter(club => club.status === 'PENDING')
          );
        }

        // 3. Club Info Updates
        setClubUpdateRequests(clubUpdatesRes?.content || clubUpdatesRes || []);

        // 4. Member/Personnel Updates
        setMemberUpdateRequests(
          memberUpdatesRes?.content || memberUpdatesRes || []
        );
      } catch (err) {
        setError(err.message || 'Cannot load club data.');
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  const handleAllClubClick = useCallback(
    id => navigate(`/club/${id}`),
    [navigate]
  );
  const handlePendingClubClick = useCallback(
    id => navigate(`/management/club/create/${id}`),
    [navigate]
  );

  // Separate Navigation for the two update types
  const handleClubUpdateClick = useCallback(
    id => navigate(`/management/club/update-request/${id}`),
    [navigate]
  );
  const handleMemberUpdateClick = useCallback(
    id => navigate(`/management/club/member-update-request/${id}`),
    [navigate]
  );

  if (loading)
    return <p className='p-4 text-center text-gray-500'>Loading data...</p>;
  if (error)
    return (
      <p className='p-4 text-center font-medium text-red-500'>Error: {error}</p>
    );

  return (
    <ManagementFrame
      title='Club Management'
      placeholder='Search for a club...'
      extraButton='+ New Club'
      tabs={['Active', 'Pending', 'Update']}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* --- ACTIVE TAB --- */}
      {activeTab === 'Active' && (
        <ClubListFrame
          clubs={activeClubs}
          renderItem={club => (
            <div key={club.id}>
              <ClubItem club={club} onClubClick={handleAllClubClick} />
            </div>
          )}
        />
      )}

      {/* --- PENDING TAB (New Registrations) --- */}
      {activeTab === 'Pending' && (
        <ClubListFrame
          clubs={pendingClubs}
          renderItem={club => (
            <div key={club.id}>
              <PendingClub
                club={club}
                onClubClick={() => handlePendingClubClick(club.id)}
              />
            </div>
          )}
        />
      )}

      {/* --- UPDATE TAB (Split into two sections) --- */}
      {activeTab === 'Update' && (
        <div className='space-y-10'>
          {/* Section 1: Club Information Updates */}
          <section>
            <div className='mb-4 border-l-4 border-orange-500 pl-3'>
              <h2 className='text-lg font-bold text-gray-700'>
                Club Info Change Requests
              </h2>
              <p className='text-sm text-gray-500'>
                Requests to update club description, contact, or general
                details.
              </p>
            </div>
            {clubUpdateRequests.length > 0 ? (
              <ClubListFrame
                clubs={clubUpdateRequests}
                renderItem={request => (
                  <div key={request.requestId}>
                    <PendingClub
                      club={request}
                      onClubClick={handleClubUpdateClick}
                    />
                  </div>
                )}
              />
            ) : (
              <p className='rounded-lg bg-gray-50 py-6 text-center text-sm text-gray-400 italic'>
                No pending info updates.
              </p>
            )}
          </section>

          <hr className='border-gray-100' />

          {/* Section 2: Management/Member Updates */}
          <section>
            <div className='mb-4 border-l-4 border-blue-500 pl-3'>
              <h2 className='text-lg font-bold text-gray-700'>
                Personnel Change Requests
              </h2>
              <p className='text-sm text-gray-500'>
                Requests to change Club President, Vice President, or other
                managers.
              </p>
            </div>
            {memberUpdateRequests.length > 0 ? (
              <ClubListFrame
                clubs={memberUpdateRequests}
                renderItem={request => (
                  <div key={request.requestId}>
                    <PendingClub
                      club={request}
                      onClubClick={handleMemberUpdateClick}
                    />
                  </div>
                )}
              />
            ) : (
              <p className='rounded-lg bg-gray-50 py-6 text-center text-sm text-gray-400 italic'>
                No pending personnel updates.
              </p>
            )}
          </section>
        </div>
      )}
    </ManagementFrame>
  );
}
