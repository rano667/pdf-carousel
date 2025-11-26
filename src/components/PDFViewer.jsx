import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "./PdfViewer.css";

// PDF worker
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PDFViewer() {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  function onLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  function goToNext() {
    setPageNumber((p) => Math.min(p + 1, numPages));
  }

  function goToPrev() {
    setPageNumber((p) => Math.max(p - 1, 1));
  }

  return (
    <div className="pdf-wrapper">
      {/* Top Controls */}
      <div className="pdf-controls">
        <button onClick={goToPrev} disabled={pageNumber <= 1}>
          ◀ Previous
        </button>

        <span className="pdf-page-info">
          Page {pageNumber} / {numPages || "?"}
        </span>

        <button onClick={goToNext} disabled={pageNumber >= numPages}>
          Next ▶
        </button>
      </div>

      {/* Scrollable Area */}
      <div className="pdf-scroll-area">
        <Document
          file="/sample.pdf"
          onLoadSuccess={onLoadSuccess}
        //   loading={<div className="pdf-loading">Loading PDF…</div>}
        //   error={<div className="pdf-error">Error loading PDF</div>}
        >
          <Page
            pageNumber={pageNumber}
            renderTextLayer={false}
            renderAnnotationLayer={false}
            // width={800} // Auto-scales with CSS
          />
        </Document>
      </div>
    </div>
  );
}
