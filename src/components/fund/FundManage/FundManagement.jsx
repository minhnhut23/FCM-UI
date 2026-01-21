// FundManagement.jsx — Part 1: Imports + State
import { useEffect, useRef, useState } from 'react';
import { GiPayMoney, GiReceiveMoney } from 'react-icons/gi';
import {
  IoAddOutline,
  IoCheckmark,
  IoClose,
  IoPencilOutline,
  IoTrash,
} from 'react-icons/io5';
import { TbPigMoney } from 'react-icons/tb';
import { useParams } from 'react-router';
import { fundService } from '../../../services/fundService';
import PaginationComponent from '../../common/Frame/AttachedItem/PaginationComponent';
import RollbackButton from '../../common/Frame/AttachedItem/RollbackButton';
import SummaryCard from './SummaryCard';

export default function FundManagement() {
  const { id: clubId } = useParams();
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [summary, setSummary] = useState({
    balance: 0,
    totalExpense: 0,
    totalIncome: 0,
  });

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isAdding, setIsAdding] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    content: '',
    moneyInput: '',
    createdAt: '',
  });

  const [editingId, setEditingId] = useState(null);
  const [editedTransaction, setEditedTransaction] = useState({
    content: '',
    moneyInput: '',
    createdAt: '',
  });

  const [selectedTx, setSelectedTx] = useState(null);
  const tableRef = useRef(null);
  // FundManagement.jsx — Part 2: Effects + Handlers
  useEffect(() => {
    if (!clubId) return;
    fundService
      .fetchFundDetails(clubId)
      .then(data => {
        setSummary({
          balance: data.currentBalance ?? 0,
          totalExpense: data.totalExpense ?? 0,
          totalIncome: data.totalIncome ?? 0,
        });
      })
      .catch(() => setError('Unable to load summary data'));
  }, [clubId]);

  useEffect(() => {
    if (!clubId) return;
    setLoading(true);
    reloadTransactions();
  }, [clubId, page]);

  const handleContribution = () => {
    // Chuyển hướng đến trang danh sách đóng góp
    window.location.href = `/club/fund/contribute/${clubId}`;
  };

  const handleInformation = () => {
    window.location.href = `/club/fund/QR/${clubId}`;
  };

  const reloadTransactions = async () => {
    try {
      const data = await fundService.fetchTransactions(clubId, page - 1, 6);
      setTransactions(data.content || []);
      setTotalPages(data.totalPages || 1);
    } catch {
      setError('Unable to load transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = e => {
      if (tableRef.current && !tableRef.current.contains(e.target)) {
        // Không ẩn cụm nút khi đang edit
        if (editingId === null) {
          setSelectedTx(null);
        }
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [editingId]);

  const handleAddTransaction = () => {
    setIsAdding(true);
    setNewTransaction({ content: '', moneyInput: '', createdAt: '' });
  };

  const handleInputChange = (field, value) => {
    setNewTransaction(prev => ({ ...prev, [field]: value }));
  };

  const confirmSave = async () => {
    try {
      await fundService.createTransaction(clubId, newTransaction);
      setIsAdding(false);
      setNewTransaction({ content: '', moneyInput: '', createdAt: '' });
      await reloadTransactions();
      await reloadSummary();
    } catch {
      alert('Saving information failed. Please try again.');
    }
  };

  const cancelChanges = () => {
    setIsAdding(false);
    setNewTransaction({ content: '', moneyInput: '', createdAt: '' });
  };

  const startEditing = tx => {
    setEditingId(tx.id);
    setEditedTransaction({
      content: tx.content,
      moneyInput: String(tx.money), // giữ nguyên số tiền gốc
      createdAt: tx.createdAt.slice(0, 10),
    });
  };

  const confirmEdit = async () => {
    try {
      await fundService.updateTransaction(clubId, editingId, editedTransaction);
      setEditingId(null);
      setSelectedTx(null);
      await reloadTransactions();
      await reloadSummary();
    } catch {
      alert('Update failed. Please try again.');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setSelectedTx(null); // ẩn cụm nút sau khi hủy
  };

  const deleteTransaction = async id => {
    if (!window.confirm('Are you sure you want to delete this transaction?'))
      return;
    try {
      await fundService.deleteTransaction(clubId, id);
      await reloadTransactions();
      await reloadSummary();
    } catch {
      alert('Delete failed. Please try again.');
    }
  };

  const reloadSummary = async () => {
    if (!clubId) return;

    try {
      const data = await fundService.fetchFundDetails(clubId);
      setSummary({
        balance: data.currentBalance ?? 0,
        totalExpense: data.totalExpense ?? 0,
        totalIncome: data.totalIncome ?? 0,
      });
    } catch {
      setError('Unable to load summary data');
    }
  };

  // FundManagement.jsx — Part 3: Header + Action Buttons
  return (
    <div className='space-y-6 overflow-hidden px-2'>
      {/* Phần 1: Rollback + Tiêu đề + Số liệu */}
      <div className='space-y-4'>
        <RollbackButton
          onClick={() => window.history.back()}
          label='Back to club'
        />
        <h1 className='text-start text-2xl font-bold text-gray-800'>
          Fund Management
        </h1>

        <div className='flex flex-row gap-4'>
          <SummaryCard
            title='Club Balance'
            value={`${(summary.balance ?? 0).toLocaleString('en-US')}₫`}
            bgColor='bg-yellow-100'
            textColor='text-yellow-700'
            Icon={TbPigMoney}
          />
          <SummaryCard
            title='Total Expenses'
            value={`${(summary.totalExpense ?? 0).toLocaleString('en-US')}₫`}
            bgColor='bg-red-100'
            textColor='text-red-700'
            Icon={GiPayMoney}
          />
          <SummaryCard
            title='Total Income'
            value={`${(summary.totalIncome ?? 0).toLocaleString('en-US')}₫`}
            bgColor='bg-green-100'
            textColor='text-green-700'
            Icon={GiReceiveMoney}
          />
        </div>
      </div>

      {/* Phần 2: Nút + Bảng thu chi */}
      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          {/* Các nút bên trái */}
          <div className='flex gap-2'>
            {isAdding && (
              <>
                <button
                  onClick={confirmSave}
                  className='text-green-600 hover:text-green-800'
                >
                  <IoCheckmark className='h-5 w-5' />
                </button>
                <button
                  onClick={cancelChanges}
                  className='text-red-600 hover:text-red-800'
                >
                  <IoClose className='h-5 w-5' />
                </button>
              </>
            )}

            {selectedTx && !isAdding && (
              <>
                {editingId === selectedTx.id ? (
                  <>
                    <button
                      onClick={confirmEdit}
                      className='text-green-600 hover:text-green-800'
                    >
                      <IoCheckmark className='h-7 w-7' />
                    </button>
                    <button
                      onClick={cancelEdit}
                      className='text-red-600 hover:text-red-800'
                    >
                      <IoClose className='h-7 w-7' />
                    </button>
                  </>
                ) : (
                  <>
                    <div className='flex gap-4'>
                      <button
                        onClick={() => startEditing(selectedTx)}
                        disabled={isAdding} // đang add thì không cho edit
                        className={`${
                          isAdding
                            ? 'cursor-not-allowed text-gray-400'
                            : 'text-gray-600 hover:text-orange-600'
                        }`}
                      >
                        <IoPencilOutline className='h-6 w-6' />
                      </button>
                      <button
                        onClick={() => deleteTransaction(selectedTx.id)}
                        disabled={isAdding}
                        className={`${
                          isAdding
                            ? 'cursor-not-allowed text-gray-400'
                            : 'text-gray-600 hover:text-gray-800'
                        }`}
                      >
                        <IoTrash className='h-6 w-6' />
                      </button>
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          {/* Các nút bên phải */}
          <div className='flex gap-2'>
            <button
              onClick={handleInformation}
              disabled={editingId !== null} // nếu đang edit thì không cho add
              className={`rounded-full px-4 py-2 text-white ${
                editingId !== null
                  ? 'cursor-not-allowed bg-gray-400'
                  : 'bg-gray-400 hover:bg-gray-700'
              }`}
            >
              Payment Information
            </button>
            <button
              onClick={handleContribution}
              disabled={editingId !== null} // nếu đang edit thì không cho add
              className={`rounded-full px-4 py-2 text-white ${
                editingId !== null
                  ? 'cursor-not-allowed bg-gray-400'
                  : 'bg-gray-500 hover:bg-gray-700'
              }`}
            >
              Contribution List
            </button>
            <button
              onClick={handleAddTransaction}
              disabled={editingId !== null} // nếu đang edit thì không cho add
              className={`rounded-full px-4 py-2 text-white ${
                editingId !== null
                  ? 'cursor-not-allowed bg-gray-400'
                  : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              Add <IoAddOutline className='inline h-5 w-5' />
            </button>
          </div>
        </div>

        {loading ? (
          <p className='text-center text-gray-500'>Loading data...</p>
        ) : error ? (
          <p className='text-center text-red-500'>{error}</p>
        ) : (
          <div className='overflow-x-auto rounded-t-md' ref={tableRef}>
            <table className='w-full table-fixed border border-gray-300'>
              <thead>
                <tr className='bg-gray-300 text-center'>
                  <th className='w-2/4 px-4 py-2'>Description</th>
                  <th className='w-1/4 px-4 py-2'>Amount</th>
                  <th className='w-1/4 px-4 py-2'>Date</th>
                </tr>
              </thead>
              <tbody>
                {isAdding && (
                  <tr className='bg-gray-50'>
                    <td className='px-4 py-2'>
                      <input
                        type='text'
                        value={newTransaction.content}
                        onChange={e =>
                          handleInputChange('content', e.target.value)
                        }
                        className='w-full px-2'
                        placeholder='...'
                      />
                    </td>
                    <td className='px-4 py-2'>
                      <input
                        type='number'
                        value={newTransaction.moneyInput}
                        onChange={e =>
                          handleInputChange('moneyInput', e.target.value)
                        }
                        className='w-full px-2 text-center'
                        placeholder='...'
                      />
                    </td>
                    {/* Không cho nhập date, chỉ hiển thị ngày hiện tại */}
                    <td className='px-4 py-2 text-center'>
                      {new Date().toLocaleDateString('vi-VN', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })}
                    </td>
                  </tr>
                )}

                {transactions.map(tx => (
                  <tr
                    key={tx.id}
                    onClick={() => {
                      // chỉ cho chọn hàng khác nếu không đang edit và không đang add
                      if (editingId === null && !isAdding) {
                        setSelectedTx(tx);
                      }
                    }}
                    className={`cursor-pointer ${
                      selectedTx?.id === tx.id ? 'bg-gray-100' : ''
                    }`}
                  >
                    {editingId === tx.id ? (
                      <>
                        <td className='px-4 py-2'>
                          <input
                            type='text'
                            value={editedTransaction.content}
                            onChange={e =>
                              setEditedTransaction(prev => ({
                                ...prev,
                                content: e.target.value,
                              }))
                            }
                            className='w-full px-2'
                          />
                        </td>
                        <td className='px-4 py-2'>
                          <input
                            type='number'
                            value={
                              editedTransaction.moneyInput !== undefined &&
                              editedTransaction.moneyInput !== ''
                                ? editedTransaction.moneyInput
                                : tx.money
                            }
                            onChange={e =>
                              setEditedTransaction(prev => ({
                                ...prev,
                                moneyInput: e.target.value,
                              }))
                            }
                            className='w-full px-2 text-center'
                          />
                        </td>
                        {/* Không cho sửa date, chỉ hiển thị ngày gốc */}
                        <td className='px-4 py-2 text-center'>
                          {new Date(tx.createdAt).toLocaleDateString('vi-VN', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                          })}
                        </td>
                      </>
                    ) : (
                      <>
                        <td className='px-4 py-2'>{tx.content}</td>
                        <td
                          className={`px-4 py-2 text-center font-semibold ${
                            tx.type === 'INCOME'
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}
                        >
                          {tx.money}₫
                        </td>
                        <td className='px-4 py-2 text-center'>
                          {new Date(tx.createdAt).toLocaleDateString('vi-VN', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                          })}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
