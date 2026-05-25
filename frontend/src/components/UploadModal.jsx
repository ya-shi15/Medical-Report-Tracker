import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function UploadModal({ isOpen, onClose, onUploadStart }) {

  const [fileName, setFileName] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    doctorName: '',
    hospitalName: '',
    reportType: 'complete_blood_count',
    reportDate: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleFileChange = (e) => {

    if (e.target.files && e.target.files[0]) {

      setSelectedFile(e.target.files[0]);

      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async () => {

    try {

      setLoading(true);

      setError('');

      if (!selectedFile) {

        setError('Please select a report file');

        return;
      }

      const uploadData = new FormData();

      uploadData.append(
        'file',
        selectedFile
      );

      uploadData.append(
        'title',
        formData.reportType
      );

      uploadData.append(
        'report_type',
        formData.reportType
      );

      uploadData.append(
        'report_date',
        formData.reportDate
      );

      uploadData.append(
        'patient_name',
        formData.patientName
      );

      uploadData.append(
        'patient_age',
        formData.age
      );

      uploadData.append(
        'doctor_name',
        formData.doctorName
      );

      uploadData.append(
        'lab_name',
        formData.hospitalName
      );

      uploadData.append(
        'additional_notes',
        formData.notes
      );

      const response = await API.post(
        '/reports/upload',
        uploadData,
        {
          headers: {
            'Content-Type':
              'multipart/form-data',
          },
        }
      );

      console.log(response.data);

      if (response.data?.report?._id) {

        localStorage.setItem(
          'currentReportId',
          response.data.report._id
        );
      }

      onClose();

      onUploadStart();

      navigate('/report');

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.message ||
        'Upload failed'
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay fixed inset-0 bg-black/45 z-[1000] flex items-center justify-center opacity-100 pointer-events-auto transition-opacity duration-250">

      <div className="modal bg-surface rounded-2xl w-[min(560px,90vw)] max-h-[85vh] overflow-y-auto p-8 shadow-lg transform translate-y-0 transition-transform duration-250">

        <div className="modal-header flex justify-between items-center mb-6">

          <h3 className="modal-title text-[1.25rem] font-medium">
            Upload Medical Report
          </h3>

          <button
            className="modal-close bg-bg border-none w-8 h-8 rounded-lg cursor-pointer text-[1.1rem] text-text-secondary transition-colors hover:bg-border"
            onClick={onClose}
          >
            ✕
          </button>

        </div>

        <div
          className="upload-zone"
          onClick={() =>
            document
              .getElementById('file-input')
              .click()
          }
        >

          <div className="upload-icon text-3xl mb-2">
            📄
          </div>

          <div className="upload-text text-text-secondary text-[0.9rem]">

            <strong>
              Click to upload
            </strong>

            {' '}or drag and drop

          </div>

          <div className="upload-text mt-1 text-[0.8rem] text-text-secondary">

            PDF, JPG, PNG up to 20 MB

          </div>

          <input
            type="file"
            id="file-input"
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={handleFileChange}
          />

        </div>

        {fileName && (

          <div className="mt-3 px-3.5 py-2.5 bg-blue-light rounded-[10px] flex items-center gap-2.5">

            <span>📄</span>

            <span className="text-[0.875rem] text-blue font-medium">
              {fileName}
            </span>

          </div>
        )}

        <div className="mt-5">

          <div className="form-row">

            <div className="form-group">

              <label className="form-label">
                Patient Name <span>*</span>
              </label>

              <input
                type="text"
                className="form-input"
                placeholder="Patient full name"
                value={formData.patientName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    patientName: e.target.value,
                  })
                }
              />

            </div>

            <div className="form-group">

              <label className="form-label">
                Age <span>*</span>
              </label>

              <input
                type="number"
                className="form-input"
                placeholder="Patient age"
                value={formData.age}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    age: e.target.value,
                  })
                }
              />

            </div>

          </div>

          <div className="form-row">

            <div className="form-group">

              <label className="form-label">
                Doctor Name <span>*</span>
              </label>

              <input
                type="text"
                className="form-input"
                placeholder="Consulting doctor name"
                value={formData.doctorName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    doctorName: e.target.value,
                  })
                }
              />

            </div>

            <div className="form-group">

              <label className="form-label">
                Lab / Hospital <span>*</span>
              </label>

              <input
                type="text"
                className="form-input"
                placeholder="Laboratory or hospital name"
                value={formData.hospitalName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    hospitalName: e.target.value,
                  })
                }
              />

            </div>

          </div>

          <div className="form-row">

            <div className="form-group">

              <label className="form-label">
                Report Type <span>*</span>
              </label>

              <select
                className="form-input"
                value={formData.reportType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    reportType: e.target.value,
                  })
                }
              >

                <option value="complete_blood_count">
                  Complete Blood Count (CBC)
                </option>

                <option value="lipid_profile">
                  Lipid Profile
                </option>

                <option value="thyroid_function">
                  Thyroid Function Test
                </option>

                <option value="hba1c_diabetes">
                  HbA1c / Diabetes
                </option>

                <option value="kidney_function">
                  Kidney Function Test
                </option>

                <option value="liver_function">
                  Liver Function Test
                </option>

                <option value="vitamin_panel">
                  Vitamin Panel
                </option>

                <option value="other">
                  Other
                </option>

              </select>

            </div>

            <div className="form-group">

              <label className="form-label">
                Report Date <span>*</span>
              </label>

              <input
                type="date"
                className="form-input"
                value={formData.reportDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    reportDate: e.target.value,
                  })
                }
              />

            </div>

          </div>

          <div className="form-group">

            <label className="form-label">
              Additional Notes
            </label>

            <textarea
              className="form-input"
              rows="2"
              placeholder="Add symptoms, medications, or additional context..."
              value={formData.notes}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  notes: e.target.value,
                })
              }
              style={{
                resize: 'vertical'
              }}
            ></textarea>

          </div>

        </div>

        {error && (

          <div className="text-red-500 text-sm mt-4">
            {error}
          </div>
        )}

        <div className="flex gap-3 justify-end mt-6">

          <button
            className="btn btn-ghost"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={loading}
          >

            <span>

              {loading
                ? 'Uploading...'
                : 'Analyse Report'}

            </span>

          </button>

        </div>

      </div>

    </div>
  );
}