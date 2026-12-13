import { createFileRoute, Link } from "@tanstack/react-router";
import { Dialog, DialogClose, DialogPortal, DialogTrigger } from "@/components/ui/dialog";
import { Content, Overlay, Title } from "@radix-ui/react-dialog";

import reviewEvidenceSrc from "@/assets/purchasing-ai/review-evidence.png";
const reviewEvidence = { url: reviewEvidenceSrc };
import reviewGridSrc from "@/assets/purchasing-ai/review-grid.png";
const reviewGrid = { url: reviewGridSrc };
import replyDraftSrc from "@/assets/purchasing-ai/reply-draft.png";
const replyDraft = { url: replyDraftSrc };
import homeAttentionSrc from "@/assets/purchasing-ai/home-attention.png";
const homeAttention = { url: homeAttentionSrc };
import assistantSrc from "@/assets/purchasing-ai/assistant.png";
const assistant = { url: assistantSrc };

export const Route = createFileRoute("/projects/purchasing-ai")({
  head: () => ({
    meta: [
      { title: "Purchasing AI case study | Raed Alkurdi" },
      {
        name: "description",
        content:
          "A desktop prototype that compares supplier order confirmations with purchase orders and keeps the buyer in control of the decision.",
      },
      { property: "og:title", content: "Purchasing AI case study | Raed Alkurdi" },
      {
        property: "og:description",
        content:
          "AI extraction, deterministic checks and source evidence for reviewing supplier confirmations.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseStudy,
});

// Edit page content here.
const overview = [
  ["Role", "Product design and development"],
  ["Platform", "Windows desktop"],
  ["Stage", "Prototype"],
  ["Stack", "React, Electron, Python, FastAPI, LangGraph, OpenAI, SQLite"],
];

const shots = [
  {
    img: reviewGrid,
    title: "Review grid",
    alt: "Review grid listing supplier confirmations with status and number of findings",
    text: "Each confirmation gets a row with its status and number of findings. Marking a row as reviewed records the buyer's inspection. Accepting the order is a separate decision.",
  },
  {
    img: homeAttention,
    title: "What needs attention",
    alt: "Home screen summarizing two confirmations for PO 450127 and flagging a unit price difference",
    text: "The home screen summarizes two confirmations for the same purchase order and flags a unit price difference for the buyer to verify.",
  },
  {
    img: replyDraft,
    title: "Reply draft and inspection",
    alt: "Editable supplier reply draft listing price, revision, delivery date and freight questions",
    text: "The app drafts a reply that the buyer edits, then saves or copies. Nothing is sent from the app, and marking a review inspected does not accept the supplier's terms.",
  },
  {
    img: assistant,
    title: "Workspace questions",
    alt: "Home screen with a question box and suggested prompts about saved reviews",
    text: "Buyers can ask read-only questions about the workspace or a selected review, for example which confirmations lack a delivery date.",
  },
];

const decisions = [
  [
    "Buyer control",
    "The app prepares information and drafts. It does not send supplier emails, change purchase orders or make commercial commitments.",
  ],
  [
    "Original documents",
    "Source files stay in the local workspace so every finding can be checked.",
  ],
  [
    "Visible uncertainty",
    "Missing or ambiguous information is shown separately from confirmed discrepancies.",
  ],
  [
    "Focused scope",
    "One purchase-order CSV and one supplier PDF per review. Batch processing and ERP integration can come later.",
  ],
];

const nextSteps = [
  "Validate the workflow with purchasing professionals.",
  "Evaluate on authorized documents with buyer-reviewed ground truth.",
  "Measure review time, extraction and discrepancy errors, corrections, evidence quality and cost per review.",
  "Find out which integrations and supplier formats buyers actually need.",
];

const limits = [
  "Single-user Windows desktop prototype.",
  "No OCR for scanned PDFs.",
  "No live ERP connection, automatic supplier email or batch processing.",
  "A buyer still has to verify the findings.",
];

function Frame({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) {
  return (
    <div className="screen">
      <div className="flex h-8 items-center gap-1.5 border-b border-border px-3" aria-hidden>
        <span className="size-2.5 rounded-full bg-muted-foreground/40" />
        <span className="size-2.5 rounded-full bg-muted-foreground/40" />
        <span className="size-2.5 rounded-full bg-muted-foreground/40" />
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Enlarge: ${alt}`}
            className="block w-full cursor-zoom-in focus-visible:outline-offset-[-3px]"
          >
            <img
              src={src}
              alt={alt}
              loading={eager ? "eager" : "lazy"}
              className="block h-auto w-full"
            />
          </button>
        </DialogTrigger>
        <DialogPortal>
          <Overlay className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm" />
          <Content aria-describedby={undefined} className="zoom">
            <Title className="sr-only">Enlarged screenshot</Title>
            <div className="mb-3 flex justify-end">
              <DialogClose className="btn-outline">Close</DialogClose>
            </div>
            <div>
              <img src={src} alt={alt} className="zoom-image" />
            </div>
          </Content>
        </DialogPortal>
      </Dialog>
    </div>
  );
}

function CaseStudy() {
  const back = (
    <Link to="/" hash="projects" className="pill dark-ink">
      Back to projects
    </Link>
  );
  return (
    <div className="container-page study">
      <header className="mast">
        <Link to="/" className="wordmark" aria-label="Raed Alkurdi home">
          <img src={`${import.meta.env.BASE_URL}mark.svg`} alt="" />
        </Link>
        {back}
      </header>
      <main>
        <section className="study-lead">
          <div>
            <h1>Purchasing AI</h1>
            <p>
              I built a Windows app that compares a supplier’s confirmation with the original
              purchase order. Buyers can check each difference against the source before they reply.
            </p>
          </div>
          <dl>
            {overview.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="walkthrough" className="walkthrough">
          <div>
            <h2>A price change on line 10</h2>
            <p>
              In this synthetic example, supplier SUP-01 splits a delivery and changes the unit
              price. The buyer can see exactly where the confirmation differs from purchase order
              450127.
            </p>
          </div>
          <dl className="prices">
            <div>
              <dt>Ordered</dt>
              <dd>
                2.40 <small>SEK</small>
              </dd>
            </div>
            <div>
              <dt>Confirmed</dt>
              <dd>
                2.55 <small>SEK</small>
              </dd>
            </div>
          </dl>
          <figure>
            <Frame
              src={reviewEvidence.url}
              alt="Analysis for synthetic PO 450127 showing the unit price difference on line 10 and the Check the source button."
              eager
            />
            <figcaption>Select any screenshot to enlarge it.</figcaption>
          </figure>
        </section>

        <section className="study-section">
          <h2>How it works</h2>
          <div>
            <h3>Import the originals</h3>
            <p>
              The buyer imports one purchase order CSV and one supplier PDF with selectable text.
              For this review I used <code>confirmation-changed.pdf</code>. The app validates both
              files locally and keeps the originals.
            </p>
            <h3>Compare the order lines</h3>
            <p>
              AI extracts structured facts from the confirmation. Python matches lines and checks
              prices, quantities, delivery dates and extra charges. It skips totals when the values
              can’t be compared safely.
            </p>
            <h3>Verify the finding</h3>
            <p>
              A quote points to the relevant passage. The buyer selects{" "}
              <strong>Check the source</strong> to see the saved PDF beside the purchase order
              snapshot. This review includes manual corrections, so the app asks the buyer to verify
              them against the original PDF.
            </p>
          </div>
        </section>

        <section className="screens">
          <h2>Inside the prototype</h2>
          <div>
            {shots.map((s) => (
              <figure key={s.title}>
                <Frame src={s.img.url} alt={s.alt} />
                <figcaption>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="study-section">
          <h2>Design decisions</h2>
          <div>
            {decisions.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="study-section">
          <h2>Testing and limits</h2>
          <div>
            <p>
              I tested the review flow with synthetic documents. Automated tests cover parts of the
              prototype. I haven’t measured review time or accuracy on customer documents yet.
            </p>
            <h3>Current limitations</h3>
            <ul>
              {limits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>Next steps</h3>
            <ul>
              {nextSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="bottom">
        <Link to="/">Raed Alkurdi</Link>
        {back}
      </footer>
    </div>
  );
}
