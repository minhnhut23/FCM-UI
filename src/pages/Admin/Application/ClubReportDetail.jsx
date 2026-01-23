import { ArrowLeft, Calendar, FileText, Loader2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import Swal from 'sweetalert2';
import { formService } from '../../../services/formService';

const ClubReportDetail = () => {
  const { id: formId, user: userId } = useParams();
  const navigate = useNavigate();

  const [template, setTemplate] = useState(null);
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // FETCH DATA
  // =========================
  const fetchDetail = useCallback(async () => {
    setLoading(true);
    try {
      const [templates, answerRecord] = await Promise.all([
        formService.getClubReportTemplates(),
        formService.getAnswerByFormAndUser(formId, userId),
      ]);

      // Tìm đúng template ứng với record
      const matchedTemplate = templates.find(t =>
        t.questions.some(q =>
          answerRecord.answers.some(a => a.questionId === q.id)
        )
      );

      setTemplate(matchedTemplate);
      setRecord(answerRecord);
    } catch (e) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load report detail.',
      });
    } finally {
      setLoading(false);
    }
  }, [formId, userId]);

  useEffect(() => {
    if (formId && userId) fetchDetail();
  }, [fetchDetail]);

  // =========================
  // MAP ANSWERS
  // =========================
  const answersMap = useMemo(() => {
    if (!record?.answers) return {};
    return Object.fromEntries(record.answers.map(a => [a.questionId, a.value]));
  }, [record]);

  // =========================
  // MERGE QUESTIONS + ANSWERS
  // =========================
  const mergedQuestions = useMemo(() => {
    if (!template) return [];
    return [...template.questions]
      .sort((a, b) => a.orderIndex - b.orderIndex)
      .map(q => ({
        ...q,
        value: answersMap[q.id] ?? '-',
      }));
  }, [template, answersMap]);

  // =========================
  // GROUP SECTIONS (by orderIndex)
  // =========================
  const sections = useMemo(() => {
    return {
      GENERAL: mergedQuestions.filter(q => q.orderIndex <= 10),
      FINANCIAL: mergedQuestions.filter(
        q => q.orderIndex > 10 && q.orderIndex <= 17
      ),
      ISSUE: mergedQuestions.filter(q => q.orderIndex > 17),
    };
  }, [mergedQuestions]);

  const renderValue = q => {
    if (Array.isArray(q.value)) return q.value.join(', ');
    return q.value ?? '-';
  };

  // =========================
  // LOADING
  // =========================
  if (loading)
    return (
      <div className='flex h-screen items-center justify-center bg-white'>
        <Loader2 className='animate-spin text-orange-600' size={32} />
      </div>
    );

  if (!template)
    return (
      <div className='p-10 text-center text-sm text-slate-500'>
        No matching template found.
      </div>
    );

  // =========================
  // RENDER
  // =========================
  return (
    <div className='min-h-screen bg-slate-50 px-4 py-10'>
      <div className='mx-auto max-w-3xl'>
        {/* TOP BAR */}
        <div className='mb-6 flex items-center justify-between border-slate-200 pb-4'>
          <button
            onClick={() => navigate(-1)}
            className='flex items-center text-sm font-semibold text-slate-500 hover:text-orange-600'
          >
            <ArrowLeft size={16} className='mr-1' /> Back
          </button>
        </div>

        {/* DOCUMENT */}
        <div className='rounded-sm border border-slate-200 bg-white p-8 shadow-sm md:p-12'>
          {/* HEADER */}
          <div className='mb-10 border-b border-slate-100 pb-8'>
            <h1 className='text-2xl font-bold text-slate-900 uppercase'>
              {template.title}
            </h1>

            <div className='mt-3 flex items-center gap-4 text-sm text-slate-500'>
              <span className='flex items-center gap-1'>
                <FileText size={14} />
                ID: {formId.slice(0, 8)}
              </span>
              <span className='flex items-center gap-1'>
                <Calendar size={14} />
                {new Date().toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* CONTENT */}
          <div className='space-y-12'>
            {/* GENERAL */}
            <section>
              <h3 className='mb-6 text-xs font-bold tracking-widest text-slate-400 uppercase'>
                01. General Information
              </h3>

              <div className='space-y-4 border-l-2 border-slate-100 pl-6'>
                {sections.GENERAL.map(q => (
                  <div key={q.id}>
                    <p className='text-xs font-medium text-slate-400'>
                      {q.question}
                    </p>
                    <p className='text-sm font-semibold text-slate-800'>
                      {renderValue(q)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* FINANCIAL */}
            <section>
              <h3 className='mb-6 text-xs font-bold tracking-widest text-slate-400 uppercase'>
                02. Financial & Member Summary
              </h3>

              <div className='overflow-hidden rounded border border-slate-100'>
                <table className='w-full text-sm'>
                  <tbody className='divide-y divide-slate-100'>
                    {sections.FINANCIAL.map(q => (
                      <tr key={q.id}>
                        <td className='px-4 py-3 text-slate-600'>
                          {q.question}
                        </td>
                        <td className='px-4 py-3 text-right font-medium text-slate-800'>
                          {renderValue(q)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ISSUES */}
            <section>
              <h3 className='mb-6 text-xs font-bold tracking-widest text-slate-400 uppercase'>
                03. Issues & Evaluation
              </h3>

              <div className='space-y-4 border-l-2 border-orange-100 pl-6'>
                {sections.ISSUE.map(q => (
                  <div
                    key={q.id}
                    className='rounded-md border border-slate-100 bg-white p-4'
                  >
                    <p className='mb-2 text-xs font-bold text-orange-500 uppercase'>
                      {q.question}
                    </p>
                    <p className='text-sm text-slate-600'>{renderValue(q)}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClubReportDetail;
