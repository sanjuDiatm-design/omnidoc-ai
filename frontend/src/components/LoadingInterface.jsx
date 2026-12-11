import React from 'react';
import {
  Sparkles,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  Cpu,
  Clock,
  ScanSearch,
  BrainCircuit,
  Layers,
  Zap
} from 'lucide-react';

const STAGES = [
  {
    id: 'reading',
    label: 'Document Ingestion & Preview',
    desc: 'Reading file buffer & caching high-resolution preview',
    icon: FileText,
  },
  {
    id: 'ocr',
    label: 'Multimodal OCR & Layout Geometry',
    desc: 'Scanning document typography, bounds, and visual structures',
    icon: ScanSearch,
  },
  {
    id: 'gemini',
    label: 'Gemini Flash Vision Analysis',
    desc: 'Deep neural comprehension across visual & textual context',
    icon: BrainCircuit,
  },
  {
    id: 'structuring',
    label: 'Synthesizing Insights & Q&A Prompts',
    desc: 'Assembling executive summary, key metrics, and suggested queries',
    icon: Sparkles,
  },
];

export default function LoadingInterface({ uploadingDoc }) {
  const {
    filename = 'Document',
    size_bytes = 0,
    mime_type = '',
    progress = 25,
    stage = 'reading',
    elapsedSeconds = 0,
  } = uploadingDoc || {};

  const isPdf = (mime_type || '').toLowerCase().includes('pdf') || filename.toLowerCase().endsWith('.pdf');

  const formatBytes = (bytes) => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  // Determine active stage index
  const stageIndexMap = { reading: 0, ocr: 1, gemini: 2, structuring: 3, complete: 4 };
  const currentStageIndex = stageIndexMap[stage] ?? 1;

  return (
    <div className="loading-studio-container">
      {/* Hero progress banner */}
      <div className="glass-card loading-hero-card">
        <div className="loading-hero-header">
          <div className="loading-file-badge">
            <div className="file-avatar">
              {isPdf ? (
                <FileText size={22} color="var(--accent-rose)" />
              ) : (
                <ImageIcon size={22} color="var(--secondary)" />
              )}
            </div>
            <div className="file-meta">
              <span className="file-title" title={filename}>{filename}</span>
              <div className="file-tags">
                <span className="chip-mini">{isPdf ? 'PDF DOCUMENT' : 'IMAGE FILE'}</span>
                <span className="chip-mini chip-muted">{formatBytes(size_bytes)}</span>
              </div>
            </div>
          </div>

          <div className="loading-timer">
            <Clock size={13} />
            <span>{elapsedSeconds.toFixed(1)}s elapsed</span>
          </div>
        </div>

        {/* Dynamic progress track */}
        <div className="loading-progress-section">
          <div className="progress-labels">
            <span className="progress-status-text">
              <Zap size={14} className="pulse-icon" />
              {currentStageIndex === 0 && 'Reading file buffer & rendering preview...'}
              {currentStageIndex === 1 && 'Scanning layout & visual boundaries...'}
              {currentStageIndex === 2 && 'Gemini Flash vision comprehension...'}
              {currentStageIndex === 3 && 'Synthesizing structured intelligence...'}
              {currentStageIndex >= 4 && 'Finalizing workspace...'}
            </span>
            <span className="progress-percent">{Math.min(100, Math.round(progress))}%</span>
          </div>

          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${Math.min(100, Math.max(8, progress))}%` }}
            >
              <div className="progress-glow-thumb" />
            </div>
          </div>
        </div>
      </div>

      {/* Multi-step pipeline tracker */}
      <div className="glass-card loading-steps-card">
        <div className="card-header">
          <div className="card-title">
            <Cpu size={16} color="var(--primary)" />
            <span>AI Processing Pipeline</span>
          </div>
          <span className="status-live-tag">
            <span className="live-dot" /> Ultra-Fast Mode
          </span>
        </div>

        <div className="pipeline-steps-list">
          {STAGES.map((step, idx) => {
            const isFinished = idx < currentStageIndex || stage === 'complete';
            const isCurrent = idx === currentStageIndex && stage !== 'complete';
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className={`pipeline-step-item ${isFinished ? 'finished' : ''} ${isCurrent ? 'active' : ''}`}
              >
                <div className="step-marker">
                  {isFinished ? (
                    <CheckCircle2 size={16} className="step-done-icon" />
                  ) : isCurrent ? (
                    <div className="step-active-spinner" />
                  ) : (
                    <div className="step-pending-dot" />
                  )}
                </div>

                <div className="step-content">
                  <div className="step-title-row">
                    <span className="step-label">{step.label}</span>
                    {isCurrent && <span className="step-badge-processing">Processing</span>}
                    {isFinished && <span className="step-badge-done">Done</span>}
                  </div>
                  <p className="step-desc">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Real-time skeleton preview for Overview */}
      <div className="loading-skeleton-wrap">
        <div className="skeleton-header-row">
          <div className="skeleton-title-pulse">
            <Sparkles size={14} color="var(--primary)" />
            <span>Synthesizing Overview & Insights</span>
          </div>
          <span className="skeleton-eta">Near Instant (~3s)</span>
        </div>

        {/* Skeleton summary card */}
        <div className="glass-card skeleton-card">
          <div className="skeleton-line skeleton-title" style={{ width: '38%' }} />
          <div className="skeleton-line" style={{ width: '92%' }} />
          <div className="skeleton-line" style={{ width: '85%' }} />
          <div className="skeleton-line" style={{ width: '64%' }} />
        </div>

        {/* Skeleton key points card */}
        <div className="glass-card skeleton-card">
          <div className="skeleton-line skeleton-title" style={{ width: '45%' }} />
          <div className="skeleton-bullet-row">
            <div className="skeleton-bullet-dot" />
            <div className="skeleton-line" style={{ width: '80%' }} />
          </div>
          <div className="skeleton-bullet-row">
            <div className="skeleton-bullet-dot" />
            <div className="skeleton-line" style={{ width: '88%' }} />
          </div>
          <div className="skeleton-bullet-row">
            <div className="skeleton-bullet-dot" />
            <div className="skeleton-line" style={{ width: '70%' }} />
          </div>
        </div>

        {/* Skeleton questions */}
        <div className="glass-card skeleton-card">
          <div className="skeleton-line skeleton-title" style={{ width: '48%' }} />
          <div className="skeleton-chips-row">
            <div className="skeleton-chip" style={{ width: '140px' }} />
            <div className="skeleton-chip" style={{ width: '180px' }} />
            <div className="skeleton-chip" style={{ width: '120px' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
