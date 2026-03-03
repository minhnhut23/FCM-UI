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
        // 1️⃣ FORM
        const formRes = await formService.getFormById(formId);
        setForm(formRes);

        setQuestions(
          (formRes.questions || []).sort(
            (a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0)
          )
        );

        // 2️⃣ USER NỘP FORM (createdBy)
        const userId = formRes.createdBy;
        if (userId) {
          const user = await userService.getUserById(userId);
          setSubmittedUser(user);

          // 3️⃣ ANSWERS
          const answerRes = await formService.getAnswerByFormAndUser(
            formId,
            userId
          );
          setAnswers(answerRes?.answers || []);
        }

        // 4️⃣ CLUB
        if (formRes.clubId) {
          const clubRes = await clubService.fetchClubDetails(formRes.clubId);
          setClub(clubRes);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [formId]);

  const getAnswer = questionId => {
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
    return <div className='p-10 text-center'>Loading...</div>;
  }

  return (
    <div className='mx-auto max-w-3xl p-6'>
      <BackButton />

      <h1 className='mb-6 text-2xl font-bold text-orange-600'>
        Application Detail
      </h1>

      {/* ===== META ===== */}
      <div className='mb-6 rounded-xl border bg-white p-5 text-sm'>
        <div className='flex items-start justify-between'>
          {/* LEFT */}
          <div className='space-y-1'>
            <div>
              <b>Club:</b> {club?.name}
            </div>

            <div>
              <b>Submitted by:</b> {submittedUser?.name}
            </div>

            <div>
              <b>Status:</b> {form?.status}
            </div>
          </div>

          {/* RIGHT */}
          {form?.status === 'PENDING' && (
            <div className='flex gap-2'>
              <button
                onClick={handleApprove}
                className='rounded bg-green-600 px-4 py-2 text-white'
              >
                Approve
              </button>
              <button
                onClick={handleReject}
                className='rounded bg-red-600 px-4 py-2 text-white'
              >
                Reject
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ===== Q&A ===== */}
      <div className='rounded-xl border bg-white px-6 py-4'>
        {questions.map((q, i) => (
          <div key={q.id} className='py-4'>
            <div className='text-sm font-medium text-gray-600'>
              {q.question}
            </div>
            <div className='text-base font-semibold text-gray-900'>
              {getAnswer(q.id)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
