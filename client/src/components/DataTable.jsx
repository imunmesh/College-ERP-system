import React from 'react';
import { Edit2, Trash2, Mail, Phone } from 'lucide-react';
import Badge from './ui/Badge';
import Button from './ui/Button';
import EmptyState from './ui/EmptyState';

const DataTable = ({
  students = [],
  onEdit = null,
  onDelete = null,
  onClearFilters = null
}) => {
  if (!students || students.length === 0) {
    return (
      <EmptyState
        title="No Students Found"
        description="No student records match your active search term or filter selection."
        actionLabel={onClearFilters ? "Reset Filters" : null}
        onAction={onClearFilters}
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200/80 dark:border-slate-800 text-slate-500 uppercase tracking-wider text-[11px] font-bold">
          <tr>
            <th scope="col" className="px-4 py-3.5">Roll Number</th>
            <th scope="col" className="px-4 py-3.5">Student Name</th>
            <th scope="col" className="px-4 py-3.5">Department</th>
            <th scope="col" className="px-4 py-3.5">Semester</th>
            <th scope="col" className="px-4 py-3.5">Contact</th>
            <th scope="col" className="px-4 py-3.5">Status</th>
            <th scope="col" className="px-4 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
          {students.map((student) => (
            <tr
              key={student.id}
              className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
            >
              {/* Roll Number */}
              <td className="px-4 py-3.5 font-mono font-bold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                {student.rollNumber}
              </td>

              {/* Student Name */}
              <td className="px-4 py-3.5 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                {student.name}
              </td>

              {/* Department */}
              <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                {student.department}
              </td>

              {/* Semester */}
              <td className="px-4 py-3.5 whitespace-nowrap">
                <Badge variant="indigo" size="sm">
                  Sem {student.semester}
                </Badge>
              </td>

              {/* Email & Mobile */}
              <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400 whitespace-nowrap space-y-0.5">
                <div className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-slate-400" />
                  <span>{student.email}</span>
                </div>
                {student.mobile && (
                  <div className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span>{student.mobile}</span>
                  </div>
                )}
              </td>

              {/* Status */}
              <td className="px-4 py-3.5 whitespace-nowrap">
                <Badge variant={student.status === 'Active' ? 'success' : 'slate'} size="sm">
                  {student.status || 'Active'}
                </Badge>
              </td>

              {/* Actions */}
              <td className="px-4 py-3.5 text-right whitespace-nowrap">
                <div className="flex items-center justify-end gap-1.5">
                  {onEdit && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(student)}
                      title="Edit Student"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(student.id)}
                      title="Delete Student"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                    </Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
