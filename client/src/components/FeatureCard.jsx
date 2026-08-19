import React from 'react';
import * as Icons from 'lucide-react';
import './FeatureCard.css';

// Map each feature to a short readable module code
const moduleCodes = {
  'Student Management':   'SM-01',
  'Faculty Management':   'FM-02',
  'Attendance Tracking':  'AT-03',
  'Assignments Portal':   'AP-04',
  'Results & Grading':    'RG-05',
  'Timetable Management': 'TM-06',
  'Smart Notifications':  'SN-07',
  'Analytics & Reports':  'AR-08',
};

// Short category tags for the badge
const badgeTags = {
  'Student Management':   'Students',
  'Faculty Management':   'Faculty',
  'Attendance Tracking':  'Tracking',
  'Assignments Portal':   'Academics',
  'Results & Grading':    'Results',
  'Timetable Management': 'Schedule',
  'Smart Notifications':  'Alerts',
  'Analytics & Reports':  'Analytics',
};

const FeatureCard = ({ iconName, title, description, index = 0 }) => {
  const IconComponent = Icons[iconName] || Icons.BookOpen;
  const moduleCode = moduleCodes[title] || `M-0${index + 1}`;
  const badge      = badgeTags[title]   || 'Module';
  const moduleNum  = String(index + 1).padStart(2, '0');

  return (
    <div className="feature-card-wrapper">
      <div className="feature-card">

        {/* ── Main body ── */}
        <div className="fc-main">
          <div className="fc-content">
            {/* Header row: icon + badge */}
            <div className="fc-header">
              <div className="fc-logo" aria-hidden="true">
                <IconComponent size={20} strokeWidth={1.8} />
              </div>
              <div className="fc-badge">{badge}</div>
            </div>

            {/* Title */}
            <div className="fc-title">{title}</div>

            {/* Description */}
            <p className="fc-desc">{description}</p>
          </div>

          {/* Perforation at the bottom of main body */}
          <div className="fc-perforation">
            <div className="fc-perf-circle" />
            <div className="fc-perf-line" />
            <div className="fc-perf-circle" />
          </div>
        </div>

        {/* ── Stub section ── */}
        <div className="fc-stub">
          <div className="fc-barcode-wrap">
            <div className="fc-barcode" />
            <div className="fc-barcode-id">{moduleCode}</div>
          </div>
          <div className="fc-module-label">
            <div className="fc-module-text">Module</div>
            <div className="fc-module-num">{moduleNum}</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FeatureCard;
