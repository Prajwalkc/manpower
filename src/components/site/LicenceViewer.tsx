"use client";

import { useRef } from "react";
import { LICENCE } from "@/config/site";

/**
 * Opens the licence certificate in a native <dialog>.
 * "fact": the hero number with a text link. "scan": the certificate itself as the trigger.
 */
export default function LicenceViewer({ variant = "fact" }: { variant?: "fact" | "scan" }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      {variant === "fact" ? (
        <button type="button" className="lic-btn" onClick={() => ref.current?.showModal()} aria-haspopup="dialog">
          <b>{LICENCE.number}</b>
          <span>
            View licence certificate
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" /></svg>
          </span>
        </button>
      ) : (
        <button type="button" className="lic-scan" onClick={() => ref.current?.showModal()} aria-haspopup="dialog">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LICENCE.scan} alt={`Licence certificate ${LICENCE.number}`} width={1024} height={1280} />
          <span className="lic-zoom">
            <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14M7 5v4M5 7h4" /></svg>
            View full certificate
          </span>
        </button>
      )}
      <dialog
        ref={ref}
        className="lic-modal"
        aria-labelledby="lic-modal-title"
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <div className="lic-box">
          <div className="lic-head">
            <div>
              <p className="lic-k">{LICENCE.authority}</p>
              <p className="lic-t" id="lic-modal-title">Licence {LICENCE.number}</p>
            </div>
            <button type="button" className="lic-x" onClick={close} aria-label="Close">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
            </button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LICENCE.scan} alt={`Recruitment licence ${LICENCE.number} issued by the ${LICENCE.authority}, Government of Nepal`} width={1024} height={1280} />
          <p className="lic-note">Issued under the {LICENCE.act}. Renewed annually. A copy is included with our company profile.</p>
        </div>
      </dialog>
    </>
  );
}
