import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function History({ openUpload }) {

  const [searchTerm, setSearchTerm] = useState('');

  const [reports, setReports] = useState([]);

  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {

    const fetchReports = async () => {

      try {

        const response = await API.get('/reports');

        if (response.data?.reports) {
          setReports(response.data.reports);
        }

      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();

  }, []);

  const getIconClass = (type) => {

    switch (type) {

      case 'complete_blood_count':
        return 'bg-[#fee2e2] text-[#dc2626]';

      case 'thyroid_function':
        return 'bg-[#fef3c7] text-[#d97706]';

      case 'hba1c_diabetes':
        return 'bg-[#dcfce7] text-[#16a34a]';

      case 'lipid_profile':
        return 'bg-[#f3e8ff] text-[#7c3aed]';

      case 'vitamin_panel':
        return 'bg-[#dbeafe] text-[#2563eb]';

      default:
        return 'bg-bg text-text-secondary';
    }
  };

  const getIcon = (type) => {

    switch (type) {

      case 'complete_blood_count':
        return '🩸';

      case 'thyroid_function':
        return '🦋';

      case 'hba1c_diabetes':
        return '💉';

      case 'lipid_profile':
        return '💛';

      case 'vitamin_panel':
        return '🧬';

      default:
        return '🔬';
    }
  };

  const getBadge = (report) => {

    if (report.total_abnormal > 0) {
      return {
        text: `${report.total_abnormal} Abnormal`,
        class: 'badge-high'
      };
    }

    if (report.total_borderline > 0) {
      return {
        text: `${report.total_borderline} Borderline`,
        class: 'badge-borderline'
      };
    }

    return {
      text: 'All Normal',
      class: 'badge-normal'
    };
  };

  const formatReportType = (type) => {

    return type
      ?.split('_')
      .map(word =>
        word.charAt(0).toUpperCase() +
        word.slice(1)
      )
      .join(' ');
  };

  const groupedReports = reports.reduce((groups, report) => {

    const date = new Date(report.report_date);

    const monthYear = date.toLocaleString('default', {
      month: 'long',
      year: 'numeric'
    });

    if (!groups[monthYear]) {
      groups[monthYear] = [];
    }

    groups[monthYear].push(report);

    return groups;

  }, {});

  const filteredGroups = Object.entries(groupedReports)
    .map(([month, items]) => {

      const filteredItems = items.filter(item =>

        item.title
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase())

        ||

        item.doctor_name
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase())

        ||

        item.lab_name
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase())
      );

      return {
        month,
        items: filteredItems
      };

    })
    .filter(group => group.items.length > 0);

  const openReport = (reportId) => {

    localStorage.setItem(
      'currentReportId',
      reportId
    );

    navigate('/report');
  };

  return (
    <div className="max-w-[900px] mx-auto p-4 sm:p-6 md:p-8 flex-1 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>

          <h2 className="text-2xl md:text-[1.75rem] font-serif">            Report History
          </h2>

          <p className="text-text-secondary text-sm mt-1">
            All your uploaded medical reports
          </p>

        </div>

        <button
          className="btn btn-primary w-full sm:w-auto"
          onClick={openUpload}
        >
          <span className="flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>

            New Report
          </span>
        </button>

      </div>

      <div className="relative mb-8">

        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted">
          <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        </span>

        <input
          type="text"
          placeholder="Search by test name, doctor, or date…"
          className="w-full py-3 pr-4 pl-11 border-[1.5px] border-solid border-border rounded-xl text-sm md:text-[0.95rem] font-sans bg-white focus:outline-none focus:border-blue transition-colors" value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

      </div>

      <div>

        {loading ? (

          <div className="text-center py-12 text-text-secondary">
            Loading reports...
          </div>

        ) : filteredGroups.length === 0 ? (

          <div className="text-center py-12 text-text-secondary">
            No reports found matching your search.
          </div>

        ) : (

          filteredGroups.map((group, index) => (

            <div key={index} className="mb-8">

              <div className="text-[0.8rem] font-semibold uppercase tracking-wide text-text-muted py-2 border-b border-border mb-3">
                {group.month}
              </div>

              {group.items.map((item) => {

                const badge = getBadge(item);

                return (

                  <div
                    key={item._id}
                    className="flex items-center gap-3 md:gap-4 p-3 md:p-4 bg-white rounded-xl border border-border mb-2 cursor-pointer transition-all hover:border-blue-mid hover:shadow" onClick={() => openReport(item._id)}
                  >

                    <div
                      className={`w-10 h-10 md:w-11 md:h-11 rounded-xl flex items-center justify-center shrink-0 text-lg md:text-xl ${getIconClass(item.report_type)}`}
                    >
                      {getIcon(item.report_type)}
                    </div>

                    <div className="flex-1">

                      <div className="font-medium text-sm md:text-[0.95rem] mb-0.5 break-words">                        {item.title || formatReportType(item.report_type)}
                      </div>

                      <div className="text-xs md:text-[0.8rem] text-text-secondary break-words">                        {item.doctor_name || 'Unknown Doctor'}
                        {' · '}
                        {item.lab_name || 'Unknown Lab'}
                      </div>

                    </div>

                    <div className="text-right shrink-0">

                      <div className="text-[0.65rem] md:text-[0.75rem] text-text-muted mb-1">
                        {new Date(item.report_date).toLocaleDateString(
                          'en-IN',
                          {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          }
                        )}

                      </div>

                      <span className={`badge ${badge.class} text-[0.65rem] md:text-[0.75rem] whitespace-nowrap`}>                        {badge.text}
                      </span>

                    </div>

                  </div>
                );
              })}

            </div>
          ))
        )}

      </div>

    </div>
  );
}