import React from 'react';
import { toast } from 'react-toastify';

const Report = ({ report, count, setCount, problems, setProblems }) => {
  const problemIssues = (reportItem) => {
    setCount(count + 1);
    setProblems([...problems, reportItem]);
    toast("Issue Added to the list")
  };

  
  const statusStyles = {
    Open: {
      bg: 'bg-green-100',
      text: 'text-green-700',
      dot: 'bg-green-500',
      label: 'Open',
    },
    'In Progress': {
      bg: 'bg-yellow-100',
      text: 'text-yellow-700',
      dot: 'bg-yellow-400',
      label: 'In- Progress',
    },
    Closed: {
      bg: 'bg-gray-100',
      text: 'text-gray-700',
      dot: 'bg-gray-500',
      label: 'Closed',
    },
  };

  const currentStatus = statusStyles[report.status] || statusStyles.Open;

  const priorityStyles = {
    High: 'text-red-500',
    Medium: 'text-yellow-500',
    Low: 'text-green-500',
  };

  const priorityClass = priorityStyles[report.priority] || 'text-gray-500';
  const priorityLabel = `${report.priority?.toUpperCase() || ''} PRIORITY`;

  return (
    <div
      className="w-full md:w-[480px] bg-white rounded-xl shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => problemIssues(report)}
    >
      <div className="flex justify-between items-start mb-2">
        <h5 className="font-semibold text-[16px] text-slate-800 leading-snug">
          {report.title}
        </h5>

        <div
          className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${currentStatus.bg} ${currentStatus.text}`}
        >
          <span className={`w-3 h-3 rounded-full ${currentStatus.dot}`} />
          <span>{currentStatus.label}</span>
        </div>
      </div>

      <p className="text-sm text-slate-600 mb-3 leading-snug">
        {report.description}
      </p>

      <div className="flex justify-between items-center text-xs md:text-sm text-slate-500">
        <div className="flex flex-col md:flex-row md:items-center gap-1">
          <span>#{report.id}</span>
          <span className={`md:ml-2 font-semibold ${priorityClass}`}>
            {priorityLabel}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span>{report.customer}</span>
          <div className="flex items-center gap-1">
            <span role="img" aria-label="calendar">
              
            </span>
            <span>{report.createdAt}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
