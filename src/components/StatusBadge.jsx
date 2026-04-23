import React from 'react';
import { CheckCircle, Clock, CircleDashed } from 'lucide-react';

const StatusBadge = ({ status }) => {
  const styles = {
    Completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Ongoing: "bg-amber-100 text-amber-700 border-amber-200",
    Planning: "bg-blue-100 text-blue-700 border-blue-200"
  };

  const icons = {
    Completed: <CheckCircle className="w-3 h-3 mr-1" />,
    Ongoing: <Clock className="w-3 h-3 mr-1" />,
    Planning: <CircleDashed className="w-3 h-3 mr-1" />
  };

  return (
    <span className={`flex items-center px-3 py-1 rounded-full text-xs font-bold border ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
};

export default StatusBadge;
