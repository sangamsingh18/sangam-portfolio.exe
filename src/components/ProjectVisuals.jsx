import {
  BarChart3,
  BrainCircuit,
  Database,
  FileText,
  GitFork,
  LayoutDashboard,
  MessageSquare,
  Mic,
  Play,
  Plus,
  Settings,
  Sparkles,
  Table2,
  Timer,
  UploadCloud,
  UserRound,
} from "lucide-react";

function WindowBar({ url, label }) {
  return (
    <div className="pv-windowbar">
      <span className="pv-window-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="pv-window-url">{url}</span>
      <span className="pv-window-tag">{label}</span>
    </div>
  );
}

function DatalyticsVisual() {
  return (
    <div className="pv pv--datalytics">
      <WindowBar url="datalytics / workspace" label="Interface study" />
      <div className="dt-app">
        <aside className="dt-side">
          <span className="dt-logo">D</span>
          <div className="dt-side-nav">
            <span className="is-active">
              <LayoutDashboard size={11} />
            </span>
            <span>
              <Table2 size={11} />
            </span>
            <span>
              <BarChart3 size={11} />
            </span>
            <span>
              <BrainCircuit size={11} />
            </span>
            <span>
              <Sparkles size={11} />
            </span>
          </div>
          <span className="dt-side-bottom">
            <Settings size={11} />
          </span>
        </aside>

        <div className="dt-main">
          <div className="dt-title-row">
            <div>
              <span className="dt-eyebrow">Workspace / Sales data</span>
              <h4>Revenue overview</h4>
            </div>
            <span className="dt-source-chip">
              <Database size={9} />
              1M+ rows
            </span>
          </div>

          <div className="dt-kpis">
            <div>
              <span>Total revenue</span>
              <strong>$2.48M</strong>
              <em>+18.2%</em>
            </div>
            <div>
              <span>Throughput</span>
              <strong>+60%</strong>
              <em>vs. baseline</em>
            </div>
            <div>
              <span>Models trained</span>
              <strong>08</strong>
              <em>AutoML</em>
            </div>
          </div>

          <div className="dt-grid">
            <div className="dt-chart-card">
              <div className="dt-card-head">
                <span>Revenue trend</span>
                <span>2026</span>
              </div>
              <svg viewBox="0 0 300 96" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="dtArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(103,232,255,0.28)" />
                    <stop offset="100%" stopColor="rgba(103,232,255,0)" />
                  </linearGradient>
                </defs>
                <g className="dt-chart-grid">
                  <line x1="0" y1="28" x2="300" y2="28" />
                  <line x1="0" y1="58" x2="300" y2="58" />
                  <line x1="0" y1="88" x2="300" y2="88" />
                </g>
                <path
                  className="dt-chart-area"
                  d="M0 79 C25 77 31 55 56 60 S88 76 111 58 S143 30 168 41 S202 62 224 44 S260 20 300 16 L300 96 L0 96 Z"
                  fill="url(#dtArea)"
                />
                <path
                  className="dt-chart-line"
                  d="M0 79 C25 77 31 55 56 60 S88 76 111 58 S143 30 168 41 S202 62 224 44 S260 20 300 16"
                />
                <circle className="dt-chart-point" cx="224" cy="44" r="3" />
                <circle className="dt-chart-point" cx="300" cy="16" r="3" />
              </svg>
              <div className="dt-chart-axis">
                <span>Jan</span>
                <span>Mar</span>
                <span>May</span>
                <span>Jul</span>
                <span>Sep</span>
                <span>Dec</span>
              </div>
            </div>

            <div className="dt-bars-card">
              <div className="dt-card-head">
                <span>Model accuracy</span>
                <span>Top 4</span>
              </div>
              <div className="dt-bars">
                {[62, 78, 54, 91, 70, 84].map((height, index) => (
                  <span key={height} style={{ "--bar": `${height}%`, "--delay": `${index * 0.08}s` }} />
                ))}
              </div>
              <div className="dt-bars-legend">
                <span>XGB</span>
                <span>RF</span>
                <span>KNN</span>
              </div>
            </div>
          </div>

          <div className="dt-insight">
            <span className="dt-insight-icon">
              <Sparkles size={10} />
            </span>
            <div>
              <span>AI insight</span>
              <p>Revenue peaks in Q4. The strongest segment is returning enterprise accounts.</p>
            </div>
            <span className="dt-insight-action">Ask</span>
          </div>
        </div>
      </div>
      <span className="pv-scanline" aria-hidden="true" />
    </div>
  );
}

function ApnaCoachVisual() {
  return (
    <div className="pv pv--apnacoach">
      <WindowBar url="apnacoach / interview" label="Interface study" />
      <div className="ac-app">
        <aside className="ac-side">
          <div className="ac-brand">
            apna<span>coach</span>
          </div>
          <div className="ac-nav">
            <span className="is-active">
              <Mic size={10} />
              Mock interview
            </span>
            <span>
              <FileText size={10} />
              Resume ATS
            </span>
            <span>
              <LayoutDashboard size={10} />
              Mock exams
            </span>
            <span>
              <BarChart3 size={10} />
              Reports
            </span>
          </div>
          <div className="ac-side-plan">
            <span>Weekly plan</span>
            <strong>3 / 5</strong>
            <div>
              <i />
            </div>
          </div>
          <span className="ac-user">
            <UserRound size={9} />
            SS
          </span>
        </aside>

        <div className="ac-main">
          <div className="ac-topbar">
            <span>
              <span className="ac-live-dot" /> HR interview
            </span>
            <span className="ac-timer">
              <Timer size={9} />
              12:48
            </span>
          </div>

          <div className="ac-stage">
            <div className="ac-avatar">
              <span className="ac-avatar-ring ac-avatar-ring--outer" />
              <span className="ac-avatar-ring ac-avatar-ring--inner" />
              <span className="ac-avatar-core">
                <Sparkles size={12} />
              </span>
            </div>
            <span className="ac-question-count">Question 04 / 08</span>
            <h4>Tell me about a project where you had to make a tradeoff.</h4>
            <div className="ac-wave" aria-hidden="true">
              {[18, 34, 50, 26, 66, 82, 44, 72, 36, 58, 24, 48, 30, 62, 42, 22].map(
                (height, index) => (
                  <span
                    key={`${height}-${index}`}
                    style={{ "--wave": `${height}%`, "--delay": `${index * 0.06}s` }}
                  />
                )
              )}
            </div>
            <div className="ac-answer-row">
              <span className="ac-mic">
                <Mic size={10} />
              </span>
              <span className="ac-answer-hint">Speak or type your answer…</span>
              <span className="ac-submit">Submit</span>
            </div>
          </div>

          <div className="ac-bottom">
            <div className="ac-scores">
              <div className="ac-score">
                <span className="ac-score-ring" style={{ "--score": "78%" }}>
                  <strong>78</strong>
                </span>
                <span>Confidence</span>
              </div>
              <div className="ac-score">
                <span className="ac-score-ring" style={{ "--score": "86%" }}>
                  <strong>86</strong>
                </span>
                <span>Clarity</span>
              </div>
              <div className="ac-score">
                <span className="ac-score-ring" style={{ "--score": "72%" }}>
                  <strong>72</strong>
                </span>
                <span>Depth</span>
              </div>
            </div>
            <div className="ac-ats">
              <span>
                <FileText size={9} />
                ATS match
              </span>
              <strong>86%</strong>
              <div>
                <i />
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="pv-scanline" aria-hidden="true" />
    </div>
  );
}

function InsightRAGVisual() {
  return (
    <div className="pv pv--insightrag">
      <WindowBar url="insightrag / chat" label="Interface study" />
      <div className="ir-app">
        <aside className="ir-sources">
          <div className="ir-sources-head">
            <span>Sources</span>
            <span>
              <Plus size={9} />
            </span>
          </div>
          <div className="ir-source is-indexed">
            <span className="ir-source-icon">
              <GitFork size={10} />
            </span>
            <div>
              <strong>InsightRAG</strong>
              <span>GitHub repository</span>
            </div>
            <i />
          </div>
          <div className="ir-source is-indexed">
            <span className="ir-source-icon">
              <FileText size={10} />
            </span>
            <div>
              <strong>system-design.pdf</strong>
              <span>PDF document</span>
            </div>
            <i />
          </div>
          <div className="ir-source is-indexed">
            <span className="ir-source-icon">
              <Play size={10} />
            </span>
            <div>
              <strong>RAG explainer</strong>
              <span>YouTube transcript</span>
            </div>
            <i />
          </div>
          <div className="ir-upload">
            <UploadCloud size={11} />
            <span>Add source</span>
          </div>
        </aside>

        <div className="ir-chat">
          <div className="ir-chat-head">
            <span>
              <span className="ir-chat-mark">IR</span>
              New session
            </span>
            <span>3 sources indexed</span>
          </div>

          <div className="ir-messages">
            <div className="ir-message ir-message--user">
              How does the rate-limit fallback work?
            </div>
            <div className="ir-message ir-message--assistant">
              <div className="ir-message-author">
                <Sparkles size={9} />
                InsightRAG
              </div>
              <p>
                When the primary model hits a provider limit, the chain retries
                against the fallback before the session stops.
              </p>
              <div className="ir-citations">
                <span>rag_chain.py</span>
                <span>README.md</span>
              </div>
            </div>
          </div>

          <div className="ir-input">
            <MessageSquare size={10} />
            <span>Ask across your sources…</span>
            <i />
          </div>
        </div>

        <aside className="ir-context">
          <div className="ir-context-head">
            <span>Retrieved context</span>
            <span>MMR</span>
          </div>
          <svg viewBox="0 0 150 150" aria-hidden="true" className="ir-graph">
            <g className="ir-graph-edges">
              <line x1="75" y1="75" x2="26" y2="38" />
              <line x1="75" y1="75" x2="122" y2="34" />
              <line x1="75" y1="75" x2="34" y2="116" />
              <line x1="75" y1="75" x2="116" y2="118" />
              <line x1="26" y1="38" x2="122" y2="34" />
              <line x1="34" y1="116" x2="116" y2="118" />
            </g>
            <circle className="ir-graph-core" cx="75" cy="75" r="15" />
            <g className="ir-graph-nodes">
              <circle cx="26" cy="38" r="6" />
              <circle cx="122" cy="34" r="6" />
              <circle cx="34" cy="116" r="6" />
              <circle cx="116" cy="118" r="6" />
            </g>
          </svg>
          <div className="ir-metrics">
            <div>
              <strong>12</strong>
              <span>chunks</span>
            </div>
            <div>
              <strong>35%</strong>
              <span>faster</span>
            </div>
          </div>
          <div className="ir-session">
            <span>Session saved</span>
            <span>Supabase</span>
          </div>
        </aside>
      </div>
      <span className="pv-scanline" aria-hidden="true" />
    </div>
  );
}

function TenderCopilotVisual() {
  return (
    <div className="pv pv--tender">
      <WindowBar url="tender-copilot / bid-workspace" label="AI Tender Copilot" />
      <div className="tc-app">
        <aside className="tc-sidebar">
          <div className="tc-side-head">
            <span>Documents</span>
            <span className="tc-pill">3 indexed</span>
          </div>
          <div className="tc-doc is-active">
            <FileText size={11} />
            <div>
              <strong>RFP_2026_Infra.pdf</strong>
              <span>48 pages · ChromaDB</span>
            </div>
          </div>
          <div className="tc-doc">
            <FileText size={11} />
            <div>
              <strong>Compliance_Matrix.docx</strong>
              <span>12 clauses · Verified</span>
            </div>
          </div>
          <div className="tc-doc">
            <Sparkles size={11} />
            <div>
              <strong>Company_Profile.md</strong>
              <span>ONNX + OpenAI RAG</span>
            </div>
          </div>

          <div className="tc-compliance">
            <div className="tc-comp-top">
              <span>Compliance</span>
              <strong>94%</strong>
            </div>
            <div className="tc-comp-bar">
              <i style={{ width: "94%" }} />
            </div>
            <span className="tc-comp-sub">11 of 12 clauses matched</span>
          </div>
        </aside>

        <div className="tc-main">
          <div className="tc-prompt">
            <span>Prompt</span>
            <p>Analyze SLA risks, verify compliance &amp; draft technical bid.</p>
          </div>

          <div className="tc-response">
            <div className="tc-res-head">
              <Sparkles size={10} />
              <span>Tender Copilot · SSE Stream</span>
              <span className="tc-badge">Grounded</span>
            </div>
            <p>
              Flagged 2 medium-risk SLA penalty clauses on p.14 &amp; p.29.
              Generated 3-section bid response grounded in Company Knowledge.
            </p>
            <div className="tc-tags">
              <span>RFP p.14</span>
              <span>RFP p.29</span>
              <span>Risk: Low</span>
              <span>Draft v3</span>
            </div>
          </div>

          <div className="tc-footer">
            <div className="tc-risks">
              <span className="tc-risk is-ok">Technical: Clear</span>
              <span className="tc-risk is-warn">SLA: 2 Flags</span>
            </div>
            <span className="tc-export">Export PDF</span>
          </div>
        </div>
      </div>
      <span className="pv-scanline" aria-hidden="true" />
    </div>
  );
}

function TypelessFormVisual() {
  return (
    <div className="pv pv--typeless">
      <WindowBar url="apply.company.com / careers" label="Chrome Extension" />
      <div className="tf-app">
        <div className="tf-form">
          <div className="tf-form-head">
            <span>Application Form</span>
            <span className="tf-matched">4/4 matched</span>
          </div>
          <div className="tf-field is-filled">
            <label>Full Name</label>
            <div>Sangam Singh</div>
          </div>
          <div className="tf-field is-filled">
            <label>Email Address</label>
            <div>singhsangam1800@gmail.com</div>
          </div>
          <div className="tf-field is-filled">
            <label>GitHub URL</label>
            <div>github.com/sangamsingh18</div>
          </div>
          <div className="tf-field is-filled">
            <label>University</label>
            <div>Parul University · B.Tech CSE</div>
          </div>
        </div>

        <aside className="tf-popup">
          <div className="tf-popup-head">
            <Sparkles size={10} />
            <span>Typeless Forms</span>
            <span className="tf-local">Local</span>
          </div>
          <div className="tf-pairs">
            <div className="tf-pair">
              <span>name</span>
              <strong>Sangam Singh</strong>
            </div>
            <div className="tf-pair">
              <span>email</span>
              <strong>singhsangam1800@…</strong>
            </div>
            <div className="tf-pair">
              <span>github</span>
              <strong>/sangamsingh18</strong>
            </div>
          </div>
          <div className="tf-popup-foot">
            <span className="tf-btn">Auto-Fill Page</span>
            <span className="tf-storage">chrome.storage.local</span>
          </div>
        </aside>
      </div>
      <span className="pv-scanline" aria-hidden="true" />
    </div>
  );
}

function NeuralForgeVisual() {
  return (
    <div className="pv pv--neuralforge">
      <WindowBar url="neuralforge.ai / automl-studio" label="ML + DL Pipeline" />
      <div className="nf-app">
        <aside className="nf-models">
          <div className="nf-head">
            <span>Model Arena</span>
            <span className="nf-pill">ML + DL</span>
          </div>
          <div className="nf-model is-best">
            <div className="nf-model-top">
              <strong>MLP Neural Net</strong>
              <span>95.4%</span>
            </div>
            <div className="nf-bar">
              <i style={{ width: "95.4%" }} />
            </div>
            <span className="nf-meta">PyTorch · 3 Dense Layers</span>
          </div>
          <div className="nf-model">
            <div className="nf-model-top">
              <strong>XGBoost</strong>
              <span>94.1%</span>
            </div>
            <div className="nf-bar">
              <i style={{ width: "94.1%" }} />
            </div>
            <span className="nf-meta">Gradient Boosted Trees</span>
          </div>
          <div className="nf-model">
            <div className="nf-model-top">
              <strong>Random Forest</strong>
              <span>91.8%</span>
            </div>
            <div className="nf-bar">
              <i style={{ width: "91.8%" }} />
            </div>
            <span className="nf-meta">Scikit-learn · 200 trees</span>
          </div>
        </aside>

        <div className="nf-nn">
          <div className="nf-head">
            <span>Neural Architecture</span>
            <span className="nf-epoch">Epoch 24/30</span>
          </div>
          <svg viewBox="0 0 220 120" className="nf-svg" aria-hidden="true">
            <g className="nf-edges">
              <path d="M36 28 L110 22 M36 28 L110 60 M36 28 L110 98 M36 60 L110 22 M36 60 L110 60 M36 60 L110 98 M36 92 L110 22 M36 92 L110 60 M36 92 L110 98" />
              <path d="M110 22 L184 42 M110 22 L184 78 M110 60 L184 42 M110 60 L184 78 M110 98 L184 42 M110 98 L184 78" />
            </g>
            <g className="nf-nodes">
              <circle cx="36" cy="28" r="7" />
              <circle cx="36" cy="60" r="7" />
              <circle cx="36" cy="92" r="7" />
              <circle cx="110" cy="22" r="8" />
              <circle cx="110" cy="60" r="8" />
              <circle cx="110" cy="98" r="8" />
              <circle cx="184" cy="42" r="8" />
              <circle cx="184" cy="78" r="8" />
            </g>
          </svg>
          <div className="nf-foot">
            <span>Loss: 0.042</span>
            <span>F1: 0.95</span>
            <span className="nf-export">Deploy API</span>
          </div>
        </div>
      </div>
      <span className="pv-scanline" aria-hidden="true" />
    </div>
  );
}

export default function ProjectVisual({ type }) {
  if (type === "datalytics") return <DatalyticsVisual />;
  if (type === "apnacoach") return <ApnaCoachVisual />;
  if (type === "tender-copilot") return <TenderCopilotVisual />;
  if (type === "chrome-extension") return <TypelessFormVisual />;
  if (type === "neuralforge") return <NeuralForgeVisual />;
  return <InsightRAGVisual />;
}
