import React, { useEffect } from 'react';
import { EducationalVideo } from '../../types';
import { getYouTubeEmbedUrl, extractYouTubeId, getSafeExternalUrl } from '../../utils/youtube';
import { X, ExternalLink, Video } from 'lucide-react';

interface YouTubePlayerModalProps {
  video: EducationalVideo | null;
  onClose: () => void;
}

export const YouTubePlayerModal: React.FC<YouTubePlayerModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!video) return null;

  const embedUrl = getYouTubeEmbedUrl(video.url);
  const videoId = extractYouTubeId(video.url);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl space-y-0 my-auto">
        
        {/* Header */}
        <div className="p-4 sm:px-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-rose-600/20 border border-rose-500/30 text-rose-400 flex items-center justify-center shrink-0">
              <Video className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white truncate">{video.title}</h3>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className="text-rose-400 font-semibold">{video.academicYear}</span>
                <span>•</span>
                <span className="truncate">{video.subjectName}</span>
                {video.chapterTitle && (
                  <>
                    <span>•</span>
                    <span className="truncate text-slate-500">{video.chapterTitle}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={getSafeExternalUrl(video.url)}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Open video on YouTube website"
            >
              <ExternalLink className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden sm:inline">YouTube</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              title="Close Player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative w-full bg-black aspect-video">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3">
              <Video className="w-12 h-12 text-slate-600" />
              <div className="text-sm font-semibold text-slate-300">Unable to load direct YouTube preview</div>
              <p className="text-xs text-slate-500 max-w-sm">The provided link is not standard YouTube video ID.</p>
              <a
                href={getSafeExternalUrl(video.url)}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold inline-flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" /> Open Resource Link
              </a>
            </div>
          )}
        </div>

        {/* Footer Details */}
        <div className="p-4 sm:p-5 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="text-slate-300">
            {video.description || 'Educational video resource attached to college curriculum.'}
          </div>
          <div className="text-[11px] text-slate-500 shrink-0">
            Uploaded by: <strong className="text-slate-400 font-semibold">{video.addedBy || 'Faculty'}</strong>
          </div>
        </div>

      </div>
    </div>
  );
};
