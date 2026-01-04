import React, { useState } from "react";
import { Copy, Play, Code2 } from "lucide-react";

const initialCode = {
  html: `<h1>Hello CodeAura 🚀</h1>
<p>Edit HTML, CSS & JS and click Run</p>`,

  css: `body {
  background: #0f172a;
  color: white;
  font-family: sans-serif;
}`,

  js: `console.log("CodeAura Running");`,
};

const CodeEditorSection = () => {
  const [activeTab, setActiveTab] = useState("html");

  // user typing
  const [draftCode, setDraftCode] = useState(initialCode);

  // actually running code
  const [runCode, setRunCode] = useState(initialCode);

  const handleRun = () => {
    setRunCode(draftCode);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(draftCode[activeTab]);
  };

  const srcDoc = `
    <html>
      <head>
        <style>${runCode.css}</style>
      </head>
      <body>
        ${runCode.html}
        <script>${runCode.js}<\/script>
      </body>
    </html>
  `;

  return (
    <section className="py-24 px-4 md:px-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold flex justify-center items-center gap-2">
            <Code2 className="text-indigo-400" />
            CodeAura Live Editor
          </h2>
          <p className="text-gray-400 mt-3">
            Write code and run it instantly in your browser
          </p>
        </div>

        {/* Editor */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Code Panel */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden shadow-xl">

            {/* Tabs */}
            <div className="flex justify-between items-center px-4 py-3 bg-gray-900 border-b border-gray-700">
              <div className="flex gap-2">
                {["html", "css", "js"].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-md text-sm ${
                      activeTab === tab
                        ? "bg-indigo-600 text-white"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCopy}
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white"
              >
                <Copy size={16} /> Copy
              </button>
            </div>

            {/* Editor Area */}
            <textarea
              value={draftCode[activeTab]}
              onChange={(e) =>
                setDraftCode({ ...draftCode, [activeTab]: e.target.value })
              }
              className="w-full h-72 p-4 bg-transparent font-mono text-sm outline-none resize-none"
            />

            {/* Run Button */}
            <div className="p-4 bg-gray-900 border-t border-gray-700 flex justify-end">
              <button
                onClick={handleRun}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded-lg font-medium"
              >
                <Play size={16} /> Run Code
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden shadow-xl">
            <div className="px-4 py-3 bg-gray-900 border-b border-gray-700 text-gray-300 text-sm">
              Live Preview
            </div>
            <iframe
              srcDoc={srcDoc}
              title="Preview"
              sandbox="allow-scripts"
              className="w-full h-[420px] bg-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodeEditorSection;
