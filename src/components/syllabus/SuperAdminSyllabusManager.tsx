import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Upload,
  RefreshCw,
  Trash2,
  Eye,
  Download,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Plus,
  X,
  FileUp,
  Sparkles,
  ExternalLink,
  Layers,
  GraduationCap
} from 'lucide-react';
import { SyllabusDocument, AcademicYear, User } from '../../types';
import { api } from '../../services/api';
import { OfficialPdfViewer } from './OfficialPdfViewer';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';

interface SuperAdminSyllabusManagerProps {
  currentUser: User;
}

export const SuperAdminSyllabusManager: React.FC<SuperAdminSyllabusManagerProps> = ({ currentUser }) => {
  const [docs, setDocs] = useState<SyllabusDocument[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  // Upload / Replace Modal state
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadLevel, setUploadLevel] = useState<'FY' | 'SY' | 'TY'>('FY');
  const [uploadYearSession, setUploadYearSession] = useState<string>('2025-2026');
  const [uploadSemester, setUploadSemester] = useState<string>('ALL');
  const [uploadTitle, setUploadTitle] = useState<string>('');
  const [uploadVersion, setUploadVersion] = useState<string>('');
  const [replaceTargetDoc, setReplaceTargetDoc] = useState<SyllabusDocument | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // Delete Confirmation Modal state
  const [docToDelete, setDocToDelete] = useState<SyllabusDocument | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // Preview Modal state
  const [previewDoc, setPreviewDoc] = useState<SyllabusDocument | null>(null);

  const loadDocuments = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const data = await api.getSyllabusDocs();
      setDocs(data || []);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load official syllabus records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const openUploadModal = (level: 'FY' | 'SY' | 'TY', replaceDoc?: SyllabusDocument) => {
    setSelectedFile(null);
    setUploadLevel(level);
    setUploadYearSession('2025-2026');
    setUploadSemester('ALL');
    setReplaceTargetDoc(replaceDoc || null);

    if (replaceDoc) {
      setUploadTitle(replaceDoc.title);
      setUploadVersion(replaceDoc.version || `Revised 2025-26`);
    } else {
      const yearName = level === 'FY' ? 'F.Y.' : level === 'SY' ? 'S.Y.' : 'T.Y.';
      setUploadTitle(`Official ${yearName} B.Sc. (Information Technology) SPPU Syllabus`);
      setUploadVersion(`Circular Ac Year 2025-26`);
    }

    setShowUploadModal(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      if (!f.name.toLowerCase().endsWith('.pdf') && f.type !== 'application/pdf') {
        setErrorMsg('Only valid original PDF documents (.pdf) can be uploaded.');
        return;
      }
      setSelectedFile(f);
      setErrorMsg('');
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setErrorMsg('Please select a valid original PDF file.');
      return;
    }

    setIsUploading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const formData = new FormData();
      formData.append('pdfFile', selectedFile);
      formData.append('academicLevel', uploadLevel);
      formData.append('academicYear', uploadLevel === 'FY' ? 'FY B.Sc. IT' : uploadLevel === 'SY' ? 'SY B.Sc. IT' : 'TY B.Sc. IT');
      formData.append('academicYearSession', uploadYearSession);
      formData.append('semester', uploadSemester);
      formData.append('title', uploadTitle || `Official ${uploadLevel}.B.Sc.IT Syllabus`);
      formData.append('version', uploadVersion || 'Official NEP 2025-26');
      if (replaceTargetDoc) {
        formData.append('replaceDocId', replaceTargetDoc.id);
      }
      formData.append('actorId', currentUser.id);
      formData.append('actorName', currentUser.name);
      formData.append('actorRole', currentUser.role);

      await api.uploadSyllabusPdf(formData);

      setSuccessMsg(
        replaceTargetDoc
          ? `Successfully replaced official syllabus PDF for ${uploadLevel}.B.Sc.IT.`
          : `Successfully uploaded official syllabus PDF for ${uploadLevel}.B.Sc.IT to Firebase Storage.`
      );
      setShowUploadModal(false);
      setSelectedFile(null);
      setReplaceTargetDoc(null);
      await loadDocuments();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to upload syllabus PDF.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!docToDelete) return;
    setIsDeleting(true);
    setErrorMsg('');
    try {
      await api.deleteSyllabusDoc(docToDelete.id, {
        id: currentUser.id,
        name: currentUser.name,
        role: currentUser.role
      });
      setSuccessMsg(`Official syllabus PDF '${docToDelete.fileName}' deleted successfully.`);
      setDocToDelete(null);
      await loadDocuments();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete syllabus PDF.');
    } finally {
      setIsDeleting(false);
    }
  };

  const getDocForLevel = (level: 'FY' | 'SY' | 'TY'): SyllabusDocument | undefined => {
    return docs.find(d => {
      if (d.academicLevel === level) return true;
      if (level === 'FY' && d.academicYear?.startsWith('FY')) return true;
      if (level === 'SY' && d.academicYear?.startsWith('SY')) return true;
      if (level === 'TY' && d.academicYear?.startsWith('TY')) return true;
      return false;
    });
  };

  const fyDoc = getDocForLevel('FY');
  const syDoc = getDocForLevel('SY');
  const tyDoc = getDocForLevel('TY');

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={collegeLogo}
              alt="Official College Logo"
              className="w-12 h-12 rounded-xl object-cover border border-slate-700 shadow-md shadow-blue-500/20 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20 uppercase tracking-wider">
                  Super Admin Management
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Official Source of Truth
                </span>
              </div>
              <h2 className="text-xl font-black text-white mt-1">
                Official SPPU Syllabus PDF Management
              </h2>
              <p className="text-xs text-slate-400">
                Manage, upload, replace, and audit official Savitribai Phule Pune University curriculum PDF documents. Original PDFs are preserved without plain text conversion.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => openUploadModal('FY')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-4 h-4" /> Upload Syllabus PDF
            </button>
            <button
              onClick={loadDocuments}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold border border-slate-700 transition-all cursor-pointer"
              title="Refresh syllabus registry"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-blue-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Feedback Messages */}
        {errorMsg && (
          <div className="mt-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}
      </div>

      {/* Academic Level Separation Grid (FY / SY / TY) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* FY B.Sc. IT CARD */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                FY.B.Sc.IT
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                fyDoc ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-amber-400 border border-amber-800/40'
              }`}>
                {fyDoc ? 'Official PDF Active' : 'Currently Unavailable'}
              </span>
            </div>

            <h3 className="text-base font-bold text-white mt-3">
              First Year (Semesters I & II)
            </h3>

            {fyDoc ? (
              <div className="mt-3 space-y-2 text-xs text-slate-300">
                <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="font-semibold text-slate-200 truncate">{fyDoc.fileName}</div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2">
                    <span>{fyDoc.fileSize}</span>
                    <span>•</span>
                    <span>{fyDoc.pageCount || 4} Pages</span>
                    <span>•</span>
                    <span className="text-emerald-400">Verified</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-3 p-3 bg-slate-950/80 rounded-xl border border-dashed border-amber-500/30 text-xs space-y-1.5">
                <p className="text-amber-300 font-medium">
                  &ldquo;FY syllabus is currently unavailable. The official FY syllabus will be added when it is provided.&rdquo;
                </p>
                <p className="text-[11px] text-slate-400">
                  Students registered in FY are protected and will only see this official notice until you upload the official PDF.
                </p>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2">
            {fyDoc ? (
              <>
                <button
                  onClick={() => setPreviewDoc(fyDoc)}
                  className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-400" /> Preview
                </button>
                <button
                  onClick={() => openUploadModal('FY', fyDoc)}
                  className="p-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 rounded-xl text-xs font-semibold cursor-pointer"
                  title="Replace with updated PDF"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDocToDelete(fyDoc)}
                  className="p-2 bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-500/20 rounded-xl text-xs font-semibold cursor-pointer"
                  title="Delete PDF with confirmation"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                onClick={() => openUploadModal('FY')}
                className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileUp className="w-4 h-4" /> Upload Official FY PDF
              </button>
            )}
          </div>
        </div>

        {/* SY B.Sc. IT CARD */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                SY.B.Sc.IT
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                syDoc ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-amber-400'
              }`}>
                {syDoc ? 'Official PDF Active' : 'Not Uploaded'}
              </span>
            </div>

            <h3 className="text-base font-bold text-white mt-3">
              Second Year (Semesters III & IV)
            </h3>

            {syDoc ? (
              <div className="mt-3 space-y-2 text-xs text-slate-300">
                <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="font-semibold text-slate-200 truncate">{syDoc.fileName}</div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2">
                    <span>{syDoc.fileSize}</span>
                    <span>•</span>
                    <span>{syDoc.pageCount || 4} Pages</span>
                    <span>•</span>
                    <span className="text-emerald-400">NEP Framework</span>
                  </div>
                </div>
                <div className="text-[11px] text-slate-400">
                  Available exclusively to SY students (Sem 3 & 4).
                </div>
              </div>
            ) : (
              <div className="mt-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-400">
                No active official PDF file registered for SY.B.Sc.IT.
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2">
            {syDoc ? (
              <>
                <button
                  onClick={() => setPreviewDoc(syDoc)}
                  className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-400" /> Preview
                </button>
                <button
                  onClick={() => openUploadModal('SY', syDoc)}
                  className="p-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 rounded-xl text-xs font-semibold cursor-pointer"
                  title="Replace with updated PDF"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDocToDelete(syDoc)}
                  className="p-2 bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-500/20 rounded-xl text-xs font-semibold cursor-pointer"
                  title="Delete PDF with confirmation"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                onClick={() => openUploadModal('SY')}
                className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileUp className="w-4 h-4" /> Upload Official SY PDF
              </button>
            )}
          </div>
        </div>

        {/* TY B.Sc. IT CARD */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                TY.B.Sc.IT
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                tyDoc ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-amber-400'
              }`}>
                {tyDoc ? 'Official PDF Active' : 'Not Uploaded'}
              </span>
            </div>

            <h3 className="text-base font-bold text-white mt-3">
              Third Year (Semesters V & VI)
            </h3>

            {tyDoc ? (
              <div className="mt-3 space-y-2 text-xs text-slate-300">
                <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="font-semibold text-slate-200 truncate">{tyDoc.fileName}</div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2">
                    <span>{tyDoc.fileSize}</span>
                    <span>•</span>
                    <span>{tyDoc.pageCount || 4} Pages</span>
                    <span>•</span>
                    <span className="text-emerald-400">Final Year CBCS</span>
                  </div>
                </div>
                <div className="text-[11px] text-slate-400">
                  Available exclusively to TY students (Sem 5 & 6).
                </div>
              </div>
            ) : (
              <div className="mt-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-400">
                No active official PDF file registered for TY.B.Sc.IT.
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2">
            {tyDoc ? (
              <>
                <button
                  onClick={() => setPreviewDoc(tyDoc)}
                  className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-400" /> Preview
                </button>
                <button
                  onClick={() => openUploadModal('TY', tyDoc)}
                  className="p-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 rounded-xl text-xs font-semibold cursor-pointer"
                  title="Replace with updated PDF"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDocToDelete(tyDoc)}
                  className="p-2 bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-500/20 rounded-xl text-xs font-semibold cursor-pointer"
                  title="Delete PDF with confirmation"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                onClick={() => openUploadModal('TY')}
                className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileUp className="w-4 h-4" /> Upload Official TY PDF
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Registered Syllabus Documents Audit Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" />
              Official Syllabus Document Registry
            </h3>
            <p className="text-xs text-slate-400">
              Verified records in Firestore and structured storage paths in Firebase Storage
            </p>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            {docs.length} Active {docs.length === 1 ? 'Document' : 'Documents'}
          </span>
        </div>

        {docs.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500 bg-slate-950 rounded-xl border border-slate-800">
            No official syllabus PDFs currently registered in the database. Use the upload button above to add official documents.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 bg-slate-950/60 border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Academic Level</th>
                  <th className="py-3 px-4">Document Title & File</th>
                  <th className="py-3 px-4">Storage Path</th>
                  <th className="py-3 px-4">Size & Pages</th>
                  <th className="py-3 px-4">Upload Info</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {docs.map(doc => {
                  const level = doc.academicLevel || (doc.academicYear?.startsWith('FY') ? 'FY' : doc.academicYear?.startsWith('SY') ? 'SY' : 'TY');
                  return (
                    <tr key={doc.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                          level === 'TY'
                            ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                            : level === 'SY'
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          {level}.B.Sc.IT
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-bold text-white">{doc.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5 mt-0.5">
                          <FileText className="w-3 h-3 text-blue-400" />
                          <span>{doc.fileName}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-mono text-[10px] text-slate-400">
                        {doc.storagePath || `syllabus/${level}/2025-2026/${doc.fileName}`}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap text-slate-300">
                        <div>{doc.fileSize}</div>
                        <div className="text-[10px] text-slate-500">{doc.pageCount || 4} Pages</div>
                      </td>

                      <td className="py-3.5 px-4 text-[11px] text-slate-400 whitespace-nowrap">
                        <div>{doc.uploadedBy || 'Super Admin'}</div>
                        <div className="text-[10px] text-slate-500">
                          {doc.uploadDate ? new Date(doc.uploadDate).toLocaleDateString() : 'Active'}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setPreviewDoc(doc)}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-all cursor-pointer"
                            title="Preview PDF"
                          >
                            <Eye className="w-3.5 h-3.5 text-blue-400" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void api.openProtectedPdf(`/api/syllabus/download/${doc.id}`, doc.fileName, true)}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-all cursor-pointer"
                            title="Download original file"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => openUploadModal(level, doc)}
                            className="p-1.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 rounded-lg transition-all cursor-pointer"
                            title="Replace PDF"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDocToDelete(doc)}
                            className="p-1.5 bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 rounded-lg transition-all cursor-pointer"
                            title="Delete PDF"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* UPLOAD / REPLACE MODAL */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {replaceTargetDoc ? `Replace Official Syllabus PDF` : `Upload Official Syllabus PDF`}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Target: {uploadLevel}.B.Sc.IT • Preserved in original format
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4">
              {/* File Drop / Select Area */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Select Official PDF Document (.pdf) *
                </label>
                <div className="border-2 border-dashed border-slate-700 hover:border-blue-500 rounded-xl p-5 text-center transition-all bg-slate-950/60 cursor-pointer relative">
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="space-y-1">
                    <FileUp className="w-8 h-8 mx-auto text-blue-400" />
                    {selectedFile ? (
                      <div>
                        <div className="text-xs font-bold text-white truncate max-w-xs mx-auto">
                          {selectedFile.name}
                        </div>
                        <div className="text-[11px] text-emerald-400">
                          {(selectedFile.size / 1024).toFixed(1)} KB • Ready to upload
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="text-xs font-semibold text-slate-300">
                          Click to browse or drop official PDF here
                        </div>
                        <div className="text-[10px] text-slate-500">
                          Must be original unaltered PDF document
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Form Fields Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Academic Level *
                  </label>
                  <select
                    value={uploadLevel}
                    onChange={e => setUploadLevel(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="FY">FY.B.Sc.IT (First Year)</option>
                    <option value="SY">SY.B.Sc.IT (Second Year)</option>
                    <option value="TY">TY.B.Sc.IT (Third Year)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Academic Year *
                  </label>
                  <input
                    type="text"
                    value={uploadYearSession}
                    onChange={e => setUploadYearSession(e.target.value)}
                    placeholder="2025-2026"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Semester Scope *
                </label>
                <select
                  value={uploadSemester}
                  onChange={e => setUploadSemester(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="ALL">All Semesters for this Academic Level</option>
                  {uploadLevel === 'FY' && (
                    <>
                      <option value="1">Semester I</option>
                      <option value="2">Semester II</option>
                    </>
                  )}
                  {uploadLevel === 'SY' && (
                    <>
                      <option value="3">Semester III</option>
                      <option value="4">Semester IV</option>
                    </>
                  )}
                  {uploadLevel === 'TY' && (
                    <>
                      <option value="5">Semester V</option>
                      <option value="6">Semester VI</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Official Document Title
                </label>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={e => setUploadTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  placeholder="Official SPPU Syllabus Specification"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  SPPU Circular / Version Code
                </label>
                <input
                  type="text"
                  value={uploadVersion}
                  onChange={e => setUploadVersion(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  placeholder="e.g. Ac Year 2025-26_14102025"
                />
              </div>

              {replaceTargetDoc && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>
                    This will safely replace the file for &lsquo;{replaceTargetDoc.title}&rsquo; with the new uploaded file.
                  </span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white rounded-xl transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!selectedFile || isUploading}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center gap-2 cursor-pointer"
                >
                  {isUploading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Uploading & Verifying...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      <span>{replaceTargetDoc ? 'Confirm & Replace' : 'Upload to Storage'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {docToDelete && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-800 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Delete Syllabus PDF</h3>
                <p className="text-xs text-slate-400">Irreversible Action Confirmation</p>
              </div>
            </div>

            <div className="p-5 space-y-3">
              <p className="text-xs text-slate-300 leading-relaxed">
                Are you sure you want to delete the official syllabus document for{' '}
                <strong className="text-white">{docToDelete.academicYear}</strong>?
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1">
                <div className="font-semibold text-rose-300">{docToDelete.title}</div>
                <div className="text-[11px] text-slate-500 font-mono">{docToDelete.fileName}</div>
              </div>
              <p className="text-[11px] text-amber-400">
                Note: Students of this academic level will see the official unavailable notice until a replacement PDF is uploaded.
              </p>
            </div>

            <div className="p-4 bg-slate-950/60 border-t border-slate-800 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDocToDelete(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-rose-500/20 flex items-center gap-1.5 cursor-pointer"
              >
                {isDeleting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                <span>{isDeleting ? 'Deleting...' : 'Confirm Delete'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DIRECT IN-MODAL PREVIEW */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col p-4 sm:p-8">
          <div className="max-w-6xl w-full mx-auto flex-1 flex flex-col">
            <div className="flex items-center justify-between pb-3">
              <div className="flex items-center gap-2 text-white text-sm font-bold">
                <Eye className="w-4 h-4 text-blue-400" />
                <span>Super Admin Document Verification: {previewDoc.fileName}</span>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              >
                <X className="w-4 h-4" /> Close Preview
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <OfficialPdfViewer
                document={previewDoc}
                academicYear={previewDoc.academicYear}
                academicLevel={previewDoc.academicLevel || (previewDoc.academicYear?.startsWith('FY') ? 'FY' : previewDoc.academicYear?.startsWith('SY') ? 'SY' : 'TY')}
                userRole="SUPER_ADMIN"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
