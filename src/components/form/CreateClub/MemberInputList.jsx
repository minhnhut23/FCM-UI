import { MinusCircle, PlusCircle, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { clubService } from '../../../services/clubService';
import { userService } from '../../../services/userService';

export default function MemberInputList({
  members,
  onMemberChange,
  onAddMember,
  onRemoveMember,
}) {
  const [roles, setRoles] = useState([]);
  const [rolesLoaded, setRolesLoaded] = useState(false);
  const [presidentRoleId, setPresidentRoleId] = useState(null);
  const [searchResults, setSearchResults] = useState({});
  const [activeSearchId, setActiveSearchId] = useState(null);

  // 1. Fetch roles once and identify the "President" role
  useEffect(() => {
    async function loadRoles() {
      try {
        const data = await clubService.fetchRole();
        const roleList = data.map(r => ({ value: r.id, label: r.name }));
        setRoles(roleList);

        const pRole = roleList.find(r => r.label === 'President');
        if (pRole) setPresidentRoleId(pRole.value);
        setRolesLoaded(true);
      } catch (error) {
        console.error('Failed to load roles:', error);
      }
    }
    loadRoles();
  }, []);

  // 2. Fix the President Role ID sync issue
  useEffect(() => {
    if (!rolesLoaded || !presidentRoleId) return;
    const president = members.find(m => m.isPresident);
    // If president exists but role is not yet assigned, assign it
    if (president && president.role !== presidentRoleId) {
      onMemberChange(president.id, 'role', presidentRoleId);
    }
  }, [rolesLoaded, presidentRoleId, members, onMemberChange]);

  const handleUserSearch = useCallback(
    async (searchTerm, memberId) => {
      const term = searchTerm.trim();
      if (term.length < 3) {
        setSearchResults(prev => ({ ...prev, [memberId]: [] }));
        onMemberChange(memberId, 'userId', '');
        return;
      }
      try {
        const response = await userService.searchUsers(term);
        setSearchResults(prev => ({
          ...prev,
          [memberId]: response.data?.content || [],
        }));
        setActiveSearchId(memberId);
      } catch (error) {
        console.error('Search failed:', error);
      }
    },
    [onMemberChange]
  );

  const selectUser = (memberId, user) => {
    onMemberChange(memberId, 'userId', user.id);
    onMemberChange(memberId, 'name', user.name);
    onMemberChange(memberId, 'code', user.code);
    onMemberChange(memberId, 'role', ''); // Reset role for new selection
    setSearchResults(prev => ({ ...prev, [memberId]: [] }));
    setActiveSearchId(null);
  };

  return (
    <div className='space-y-4 border-t pt-6'>
      <h3 className='text-xl font-bold text-gray-800'>Founding Members</h3>
      {members.map((member, index) => (
        <div
          key={member.id}
          className='relative flex flex-col gap-3 sm:flex-row sm:items-center'
        >
          <label className='w-32 text-sm font-bold text-gray-600'>
            {member.isPresident ? 'President' : `Member ${index + 1}`}
          </label>

          {/* Search Input */}
          <div className='relative flex-1'>
            <input
              type='text'
              value={
                member.userId ? `${member.code} - ${member.name}` : member.name
              }
              onChange={e => {
                if (!member.isPresident) {
                  onMemberChange(member.id, 'name', e.target.value);
                  handleUserSearch(e.target.value, member.id);
                }
              }}
              onFocus={() => setActiveSearchId(member.id)}
              onBlur={() => setTimeout(() => setActiveSearchId(null), 200)}
              readOnly={member.isPresident}
              className={`w-full rounded-lg border p-2.5 ${member.isPresident ? 'bg-gray-100 italic' : 'bg-white'}`}
              placeholder={
                member.isPresident ? '' : 'Search name or student ID...'
              }
            />
            {!member.isPresident && (
              <Search
                size={16}
                className='absolute top-3 right-3 text-gray-400'
              />
            )}

            {/* Search Dropdown */}
            {activeSearchId === member.id && !member.isPresident && (
              <div className='absolute z-20 mt-1 max-h-48 w-full overflow-y-auto rounded-lg border bg-white shadow-2xl'>
                {(searchResults[member.id] || []).length > 0 ? (
                  searchResults[member.id].map(u => (
                    <div
                      key={u.id}
                      onClick={() => selectUser(member.id, u)}
                      className='cursor-pointer border-b p-3 last:border-0 hover:bg-blue-50'
                    >
                      <p className='text-sm font-semibold'>{u.name}</p>
                      <p className='text-xs text-gray-500'>{u.code}</p>
                    </div>
                  ))
                ) : (
                  <div className='p-3 text-xs text-gray-400'>
                    {member.name.length < 3
                      ? 'Type 3+ chars...'
                      : 'No users found.'}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Role Select */}
          <select
            value={member.role}
            onChange={e => onMemberChange(member.id, 'role', e.target.value)}
            disabled={member.isPresident || !rolesLoaded}
            className='w-40 rounded-lg border bg-white p-2.5 text-sm'
          >
            <option value='' disabled>
              Select Role
            </option>
            {roles
              .filter(r =>
                member.isPresident
                  ? r.value === presidentRoleId
                  : r.value !== presidentRoleId
              )
              .map(r => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
          </select>

          {!member.isPresident && (
            <button
              onClick={() => onRemoveMember(member.id)}
              className='text-red-400 hover:text-red-600'
            >
              <MinusCircle size={22} />
            </button>
          )}
        </div>
      ))}
      <button
        type='button'
        onClick={onAddMember}
        className='flex items-center text-sm font-bold text-blue-600 transition-colors hover:text-blue-800'
      >
        <PlusCircle size={18} className='mr-1' /> Add Founder Member
      </button>
    </div>
  );
}
