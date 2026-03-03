import BackButton from '@/components/common/Frame/AttachedItem/BackButton';
import { clubService } from '@/services/clubService';
import { formService } from '@/services/formService';
import { userService } from '@/services/userService';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function ApplicationDetail() {
  const { formId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [submittedUser, setSubmittedUser] = useState(null);
  const [club, setClub] = useState(null);

  useEffect(() => {
    if (!formId) return;

    const fetchData = async () => {
      try {
        // ===== 1. FORM =====
        const formRes = await formService.getFormById(formId);
        setForm(formRes);

        setQuestions(
          (formRes.questions || []).sort(
            (a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0)
          )
        );

        // ===== 2. USER SUBMIT =====
        if (formRes.createdBy) {
          const user = await userService.getUserById(formRes.createdBy);
          setSubmittedUser(user);

          // ===== 3. ANSWERS =====
          const answerRes = await formService.getAnswerByFormAndUser(
            formId,
            formRes.createdBy
          );
          setAnswers(answerRes?.answers || []);
        }

        // ===== 4. CLUB =====
        if (formRes.clubId) {
          const clubRes = await clubService.fetchClubDetails(formRes.clubId);
          setClub(clubRes);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [formId]);

  const getAnswerValue = questionId => {
    const a = answers.find(x => x.questionId === questionId);
    if (!a || a.value == null) return '';
    return Array.isArray(a.value) ? a.value.join(', ') : a.value;
  };

  const handleApprove = async () => {
    await formService.approveReport(formId);
    navigate(-1);
  };

  const handleReject = async () => {
    await formService.rejectReport(formId);
    navigate(-1);
  };

  if (loading) {
    return <div className='p-10 text-center text-gray-400'>Loading...</div>;
  }

  return (
    <div className='mx-auto max-w-3xl p-6'>
      <BackButton />

      {/* ===== HEADER ===== */}
      <div className='mb-6 flex items-start justify-between'>
        <div>
          <h1 className='text-2xl font-bold text-orange-600'>
            Application Detail
          </h1>
          <p className='text-sm text-gray-400'>
            View submitted application information
          </p>
        </div>

        {form?.status === 'PENDING' && (
          <div className='flex gap-2'>
            <button
              onClick={handleApprove}
              className='rounded-lg bg-green-600 px-4 py-2 text-sm font-bold text-white hover:bg-green-700'
            >
              Approve
            </button>
            <button
              onClick={handleReject}
              className='rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700'
            >
              Reject
            </button>
          </div>
        )}
      </div>

      {/* ===== META ===== */}
      <div className='mb-6 rounded-xl border bg-white p-5 text-sm'>
        <div className='grid gap-2'>
          <div>
            <b>Club:</b> {club?.name || '--'}
          </div>
          <div>
            <b>Submitted by:</b> {submittedUser?.name || '--'}
          </div>
          <div>
            <b>Status:</b> <span className='font-semibold'>{form?.status}</span>
          </div>
        </div>
      </div>

      {/* ===== QUESTIONS & ANSWERS ===== */}
      <div className='rounded-xl border bg-white px-6 py-4'>
        {questions.map(q => (
          <div key={q.id} className='border-b py-4 last:border-b-0'>
            <div className='text-sm font-medium text-gray-500'>
              {q.question}
            </div>
            <div className='mt-1 text-base font-semibold text-gray-900'>
              {getAnswerValue(q.id) || '--'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
