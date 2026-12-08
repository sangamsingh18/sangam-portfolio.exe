export default function EvolutionVisual({ type }) {
  if (type === "code") {
    return (
      <div className="evo-art evo-art--code" aria-hidden="true">
        <div className="evo-code-bar">
          <span />
          <span />
          <span />
          <p>foundations.py</p>
        </div>
        <div className="evo-code-lines">
          <p>
            <span>01</span>
            <code>
              def <b>solve</b>(problem):
            </code>
          </p>
          <p>
            <span>02</span>
            <code> understand(problem)</code>
          </p>
          <p>
            <span>03</span>
            <code> build(</code>
            <i>solution</i>
            <code>)</code>
          </p>
          <p>
            <span>04</span>
            <code> return test_and_refine()</code>
          </p>
        </div>
        <div className="evo-code-cursor" />
        <div className="evo-art-foot">
          <span>Python</span>
          <span>C++</span>
          <span>Logic</span>
        </div>
      </div>
    );
  }

  if (type === "dsa") {
    return (
      <div className="evo-art evo-art--dsa" aria-hidden="true">
        <div className="evo-dsa-label">structure / complexity</div>
        <svg viewBox="0 0 240 200" className="evo-svg">
          <g className="evo-tree-lines">
            <path d="M120 36 L72 92 M120 36 L168 92 M72 92 L42 152 M72 92 L102 152 M168 92 L138 152 M168 92 L198 152" />
          </g>
          <g className="evo-tree-nodes">
            <circle cx="120" cy="36" r="15" />
            <circle cx="72" cy="92" r="13" />
            <circle cx="168" cy="92" r="13" />
            <circle cx="42" cy="152" r="11" />
            <circle cx="102" cy="152" r="11" />
            <circle cx="138" cy="152" r="11" />
            <circle cx="198" cy="152" r="11" />
          </g>
          <g className="evo-tree-values">
            <text x="120" y="41">1</text>
            <text x="72" y="96">2</text>
            <text x="168" y="96">3</text>
            <text x="42" y="156">4</text>
            <text x="102" y="156">5</text>
            <text x="138" y="156">6</text>
            <text x="198" y="156">7</text>
          </g>
        </svg>
        <div className="evo-dsa-metrics">
          <span>O(n)</span>
          <span>O(log n)</span>
          <span>O(1)</span>
        </div>
      </div>
    );
  }

  if (type === "swe") {
    return (
      <div className="evo-art evo-art--dsa" aria-hidden="true">
        <div className="evo-dsa-label">system / architecture</div>
        <svg viewBox="0 0 240 200" className="evo-svg">
          <g className="evo-tree-lines">
            <path d="M120 44 L120 76 M64 100 L100 100 M140 100 L176 100 M120 124 L120 156 M64 100 L64 156 L120 156 M176 100 L176 156 L120 156" />
          </g>
          <g className="evo-tree-nodes">
            <rect x="96" y="22" width="48" height="22" rx="6" />
            <circle cx="120" cy="100" r="22" />
            <rect x="34" y="88" width="30" height="24" rx="5" />
            <rect x="176" y="88" width="30" height="24" rx="5" />
            <rect x="92" y="146" width="56" height="22" rx="6" />
          </g>
          <g className="evo-tree-values">
            <text x="120" y="37">API</text>
            <text x="120" y="104">CORE</text>
            <text x="49" y="104">UI</text>
            <text x="191" y="104">DB</text>
            <text x="120" y="161">TESTS</text>
          </g>
        </svg>
        <div className="evo-dsa-metrics">
          <span>MODULAR</span>
          <span>GIT</span>
          <span>CI / CD</span>
        </div>
      </div>
    );
  }

  if (type === "fullstack") {
    return (
      <div className="evo-art evo-art--fullstack" aria-hidden="true">
        <div className="evo-browser">
          <div className="evo-browser-bar">
            <span />
            <span />
            <span />
            <p>app.sangam.dev</p>
          </div>
          <div className="evo-browser-body">
            <div className="evo-browser-nav" />
            <div className="evo-browser-hero">
              <span />
              <span />
            </div>
            <div className="evo-browser-grid">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
        <div className="evo-stack-rail">
          <span>UI</span>
          <span>API</span>
          <span>DB</span>
          <span>DEPLOY</span>
        </div>
        <div className="evo-stack-note">
          <span>React</span>
          <span>Node</span>
          <span>Express</span>
        </div>
      </div>
    );
  }

  if (type === "data") {
    return (
      <div className="evo-art evo-art--data" aria-hidden="true">
        <div className="evo-data-head">
          <span>exploratory analysis</span>
          <span>df.describe()</span>
        </div>
        <svg viewBox="0 0 280 180" className="evo-svg evo-chart">
          <defs>
            <linearGradient id="data-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(103,232,255,0.24)" />
              <stop offset="100%" stopColor="rgba(103,232,255,0)" />
            </linearGradient>
          </defs>
          <g className="evo-chart-grid">
            <line x1="18" y1="30" x2="264" y2="30" />
            <line x1="18" y1="72" x2="264" y2="72" />
            <line x1="18" y1="114" x2="264" y2="114" />
            <line x1="18" y1="156" x2="264" y2="156" />
          </g>
          <path
            d="M18 137 C42 132 49 104 74 110 S109 138 129 112 S165 66 186 80 S218 103 240 62 S253 40 264 38 L264 156 L18 156 Z"
            fill="url(#data-fill)"
          />
          <path
            className="evo-chart-line"
            d="M18 137 C42 132 49 104 74 110 S109 138 129 112 S165 66 186 80 S218 103 240 62 S253 40 264 38"
          />
          <g className="evo-chart-points">
            <circle cx="74" cy="110" r="3" />
            <circle cx="129" cy="112" r="3" />
            <circle cx="186" cy="80" r="3" />
            <circle cx="240" cy="62" r="3" />
          </g>
        </svg>
        <div className="evo-data-chips">
          <span>missing values</span>
          <span>feature engineering</span>
          <span>trend</span>
        </div>
      </div>
    );
  }

  if (type === "ml") {
    return (
      <div className="evo-art evo-art--ml" aria-hidden="true">
        <div className="evo-ml-head">
          <span>forward pass</span>
          <span>neural network</span>
        </div>
        <svg viewBox="0 0 280 190" className="evo-svg">
          <g className="evo-net-edges">
            {[0, 1, 2, 3].map((input) =>
              [0, 1, 2, 3, 4].map((hidden) => (
                <line
                  key={`in-${input}-${hidden}`}
                  x1="46"
                  y1={32 + input * 38}
                  x2="140"
                  y2={22 + hidden * 34}
                />
              ))
            )}
            {[0, 1, 2, 3, 4].map((hidden) =>
              [0, 1, 2].map((output) => (
                <line
                  key={`out-${hidden}-${output}`}
                  x1="140"
                  y1={22 + hidden * 34}
                  x2="234"
                  y2={50 + output * 45}
                />
              ))
            )}
          </g>
          <g className="evo-net-nodes">
            {[0, 1, 2, 3].map((input) => (
              <circle key={`i-${input}`} cx="46" cy={32 + input * 38} r="6" />
            ))}
            {[0, 1, 2, 3, 4].map((hidden) => (
              <circle
                key={`h-${hidden}`}
                className="is-hidden"
                cx="140"
                cy={22 + hidden * 34}
                r="7"
              />
            ))}
            {[0, 1, 2].map((output) => (
              <circle key={`o-${output}`} cx="234" cy={50 + output * 45} r="6" />
            ))}
          </g>
          <g className="evo-net-labels">
            <text x="20" y="187">input</text>
            <text x="114" y="187">hidden</text>
            <text x="211" y="187">output</text>
          </g>
        </svg>
        <div className="evo-data-chips">
          <span>TensorFlow</span>
          <span>PyTorch</span>
          <span>CNN</span>
          <span>NLP</span>
        </div>
      </div>
    );
  }

  return (
    <div className="evo-art evo-art--rag" aria-hidden="true">
      <div className="evo-rag-head">
        <span>retrieval augmented generation</span>
        <span>3 sources</span>
      </div>
      <div className="evo-rag-canvas">
        <svg viewBox="0 0 280 200" className="evo-svg">
          <g className="evo-rag-edges">
            <path d="M48 54 C94 54 110 92 142 100" />
            <path d="M52 154 C98 154 112 116 142 105" />
            <path d="M236 56 C188 58 172 93 144 101" />
            <path d="M236 150 C190 148 172 114 144 105" />
          </g>
          <circle className="evo-rag-core-halo" cx="142" cy="102" r="35" />
          <circle className="evo-rag-core" cx="142" cy="102" r="19" />
          <g className="evo-rag-nodes">
            <circle cx="46" cy="54" r="9" />
            <circle cx="48" cy="154" r="9" />
            <circle cx="236" cy="56" r="9" />
            <circle cx="234" cy="150" r="9" />
          </g>
          <text className="evo-rag-core-label" x="142" y="106">
            RAG
          </text>
        </svg>
        <span className="evo-rag-node-label evo-rag-node-label--tl">repo</span>
        <span className="evo-rag-node-label evo-rag-node-label--bl">pdf</span>
        <span className="evo-rag-node-label evo-rag-node-label--tr">video</span>
        <span className="evo-rag-node-label evo-rag-node-label--br">cite</span>
      </div>
      <div className="evo-rag-query">
        <span className="evo-rag-prompt">ask across your sources</span>
        <span className="evo-rag-answer">
          <i /> retrieved context · cited answer
        </span>
      </div>
    </div>
  );
}
