import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  ClipboardList,
  FileText,
  Globe,
  Image as ImageIcon,
  Info,
  Link2,
  Loader2,
  Lock,
  Mail,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { isBackendConfigured } from '../services/apiClient';
import { scanService } from '../services/scanService';
import type { ScanCategory, ScanInputMode, ScanResult } from '../types';

interface CheckerErrors {
  imageFile?: string;
  documentFile?: string;
  senderEmail?: string;
  emailSubject?: string;
  emailBody?: string;
  offerUrl?: string;
  messageText?: string;
}

const inputModes: {
  id: ScanInputMode;
  label: string;
  shortDesc: string;
  icon: typeof ImageIcon;
}[] = [
  { id: 'image', label: 'Image Scanner', shortDesc: 'JPG, PNG, WEBP preview', icon: ImageIcon },
  { id: 'file', label: 'File Scanner', shortDesc: 'PDF, DOCX, TXT upload', icon: FileText },
  { id: 'email', label: 'Email Scanner', shortDesc: 'Phishing & sender check', icon: Mail },
  { id: 'sms', label: 'SMS / WhatsApp', shortDesc: 'Messages & payment traps', icon: MessageSquare },
  { id: 'link', label: 'Website URL', shortDesc: 'URL & domain scanner', icon: Link2 },
];

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ScamCheckerPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategory: ScanCategory =
    searchParams.get('category') === 'investment' ? 'investment' : 'job_offer';
  const paramMode = searchParams.get('mode');
  const initialMode: ScanInputMode =
    paramMode === 'image' ||
    paramMode === 'file' ||
    paramMode === 'email' ||
    paramMode === 'link' ||
    paramMode === 'sms'
      ? paramMode
      : 'sms';

  const [category, setCategory] = useState<ScanCategory>(initialCategory);
  const [inputMode, setInputMode] = useState<ScanInputMode>(initialMode);

  // Image mode state
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>('');
  const [imageNotes, setImageNotes] = useState('');
  const imageInputRef = useRef<HTMLInputElement>(null);

  // File mode state
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [documentExtractedText, setDocumentExtractedText] = useState('');
  const [documentNotes, setDocumentNotes] = useState('');
  const docInputRef = useRef<HTMLInputElement>(null);

  // Email mode state
  const [senderEmail, setSenderEmail] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  // Link mode state
  const [offerUrl, setOfferUrl] = useState('');
  const [linkContext, setLinkContext] = useState('');

  // SMS / Messages mode state
  const [messageChannel, setMessageChannel] = useState('SMS Text');
  const [messageSender, setMessageSender] = useState('');
  const [messageText, setMessageText] = useState('');

  const [errors, setErrors] = useState<CheckerErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [demoResult, setDemoResult] = useState<ScanResult | null>(null);

  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam === 'investment' || catParam === 'job_offer') {
      setCategory(catParam);
    }
    const modeParam = searchParams.get('mode');
    if (
      modeParam === 'image' ||
      modeParam === 'file' ||
      modeParam === 'email' ||
      modeParam === 'link' ||
      modeParam === 'sms'
    ) {
      setInputMode(modeParam);
    }
  }, [searchParams]);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  const handleImageSelect = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        imageFile: 'Please choose an image file (PNG, JPG, JPEG, or WEBP).',
      }));
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        imageFile: 'Image must be 10 MB or smaller.',
      }));
      return;
    }
    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, imageFile: undefined }));
    setDemoResult(null);
  };

  const handleDocumentSelect = async (file: File | undefined) => {
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const allowedExts = ['pdf', 'doc', 'docx', 'txt', 'eml', 'csv'];
    if (!allowedExts.includes(ext)) {
      setErrors((prev) => ({
        ...prev,
        documentFile: 'Unsupported format. Please upload PDF, DOC, DOCX, TXT, EML, or CSV.',
      }));
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        documentFile: 'File must be 10 MB or smaller.',
      }));
      return;
    }
    setDocumentFile(file);
    setErrors((prev) => ({ ...prev, documentFile: undefined }));
    setDemoResult(null);

    if (ext === 'txt' || ext === 'eml' || ext === 'csv') {
      try {
        const text = await file.text();
        setDocumentExtractedText(text.slice(0, 6000));
      } catch {
        setDocumentExtractedText('');
      }
    } else {
      setDocumentExtractedText('');
    }
  };

  const handleDropImage = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleImageSelect(e.dataTransfer.files?.[0]);
  };

  const handleDropDocument = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleDocumentSelect(e.dataTransfer.files?.[0]);
  };

  const handleLoadSample = () => {
    setErrors({});
    setDemoResult(null);

    if (inputMode === 'email') {
      setSenderEmail(
        category === 'investment'
          ? 'vip-desk@quantyield-vault.example'
          : 'hr-apexlogistics.careers@gmail.com'
      );
      setEmailSubject(
        category === 'investment'
          ? 'VIP Crypto Arbitrage Allocation — 18% Weekly Guaranteed'
          : 'Immediate Remote Data Entry Offer — Onboarding Step'
      );
      setEmailBody(
        category === 'investment'
          ? 'Exclusive invitation: Join our AI arbitrage pool and earn guaranteed 18% weekly returns with zero risk. Minimum deposit is $500 USDT. Withdrawals require a 15% tax clearance fee paid upfront.'
          : 'Congratulations! You have been selected for our Remote Data Entry Clerk role paying $45/hr with no interview needed. Please reply with your bank details and send a $250 refundable deposit for your company laptop setup.'
      );
    } else if (inputMode === 'link') {
      setOfferUrl(
        category === 'investment'
          ? 'https://quantyield-vault.example/vip-deposit'
          : 'https://apex-careers-portal.example/onboarding'
      );
      setLinkContext(
        category === 'investment'
          ? 'Received inside a Telegram crypto trading group promising guaranteed weekly profits.'
          : 'Sent by an unsolicited recruiter asking me to pay an equipment fee on this portal.'
      );
    } else if (inputMode === 'sms') {
      setMessageChannel(category === 'investment' ? 'WhatsApp' : 'Telegram');
      setMessageSender(category === 'investment' ? '+1 (555) 014-8892' : '@ApexHireDesk');
      setMessageText(
        category === 'investment'
          ? 'Hi! Our VIP crypto group guarantees 18% weekly profits with zero risk. Deposit $500 USDT today before slots close in 2 hours.'
          : 'Congratulations! You are hired for Remote Data Entry at $45/hr without an interview. Send a $250 Apple Gift Card deposit today to ship your laptop.'
      );
    } else if (inputMode === 'image') {
      setImageNotes(
        category === 'investment'
          ? 'Sample screenshot note: Trading dashboard showing locked withdrawal asking for a 15% tax clearance fee before releasing USDT balance.'
          : 'Sample screenshot note: Telegram recruiter chat requesting a $250 Apple Gift Card deposit for home-office equipment.'
      );
    } else if (inputMode === 'file') {
      const sampleFileContent =
        category === 'investment'
          ? 'Offer Letter / Investment Prospectus: Guaranteed 15% weekly profit via USDT transfer. Upfront clearance fee required.'
          : 'Official Offer Letter: Remote Data Entry Clerk ($45/hr). No interview required. Send $250 Zelle deposit for laptop shipping.';
      const sampleFile = new File([sampleFileContent], 'sample-offer-letter.txt', {
        type: 'text/plain',
      });
      setDocumentFile(sampleFile);
      setDocumentExtractedText(sampleFileContent);
      setDocumentNotes('Sample TXT offer document loaded for demo check.');
    }
  };

  const validate = (): boolean => {
    const nextErrors: CheckerErrors = {};

    if (inputMode === 'image') {
      if (!imageFile && imageNotes.trim().length < 15) {
        nextErrors.imageFile =
          'Upload a screenshot image or describe what appears in the image (at least 15 characters).';
      }
    } else if (inputMode === 'file') {
      if (!documentFile) {
        nextErrors.documentFile = 'Please select a file (PDF, DOCX, TXT, EML, or CSV) to check.';
      }
    } else if (inputMode === 'email') {
      if (!senderEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
        nextErrors.senderEmail = 'Enter a valid sender email address.';
      }
      if (!emailSubject.trim() || emailSubject.trim().length < 3) {
        nextErrors.emailSubject = 'Enter the email subject line.';
      }
      if (!emailBody.trim() || emailBody.trim().length < 20) {
        nextErrors.emailBody = 'Paste at least 20 characters from the email body.';
      }
    } else if (inputMode === 'link') {
      if (!offerUrl.trim()) {
        nextErrors.offerUrl = 'Enter the suspicious link or website URL to check.';
      } else {
        try {
          const parsed = new URL(
            offerUrl.trim().startsWith('http')
              ? offerUrl.trim()
              : `https://${offerUrl.trim()}`
          );
          if (!parsed.hostname.includes('.')) {
            nextErrors.offerUrl = 'Please enter a valid web address (e.g., https://example.com).';
          }
        } catch {
          nextErrors.offerUrl = 'Please enter a valid web address (e.g., https://example.com).';
        }
      }
    } else if (inputMode === 'sms') {
      if (!messageText.trim() || messageText.trim().length < 20) {
        nextErrors.messageText = 'Paste at least 20 characters from the SMS or chat message.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setDemoResult(null);
    setIsLoading(true);

    let payloadSubject = '';
    let payloadContact = '';
    let payloadContent = '';
    let payloadUrl: string | undefined;
    let attachmentFile: File | undefined;
    let attachmentName: string | undefined;

    if (inputMode === 'image') {
      attachmentFile = imageFile ?? undefined;
      attachmentName = imageFile?.name;
      payloadSubject = imageFile ? `Screenshot: ${imageFile.name}` : 'Screenshot Description Check';
      payloadContact = imageFile ? `Image (${formatBytes(imageFile.size)})` : 'Image Context';
      payloadContent = imageNotes.trim() || `Uploaded image file: ${imageFile?.name ?? 'screenshot'}`;
    } else if (inputMode === 'file') {
      attachmentFile = documentFile ?? undefined;
      attachmentName = documentFile?.name;
      payloadSubject = documentFile ? `Document: ${documentFile.name}` : 'Uploaded File Check';
      payloadContact = documentFile ? `File (${formatBytes(documentFile.size)})` : 'Uploaded Document';
      payloadContent = [documentExtractedText, documentNotes].filter(Boolean).join('\n\n') || `Uploaded file: ${documentFile?.name ?? ''}`;
    } else if (inputMode === 'email') {
      payloadSubject = emailSubject.trim();
      payloadContact = senderEmail.trim();
      payloadContent = emailBody.trim();
    } else if (inputMode === 'link') {
      payloadSubject = `URL Check: ${offerUrl.trim()}`;
      payloadContact = offerUrl.trim();
      payloadUrl = offerUrl.trim();
      payloadContent = linkContext.trim() || offerUrl.trim();
    } else {
      payloadSubject = `${messageChannel} Message${messageSender.trim() ? ` from ${messageSender.trim()}` : ''}`;
      payloadContact = messageSender.trim() || messageChannel;
      payloadContent = messageText.trim();
    }

    try {
      const response = await scanService.analyzeOpportunity({
        category: inputMode === 'link' || inputMode === 'sms' ? (category === 'investment' ? 'investment' : 'message_url') : category,
        inputMode,
        subject: payloadSubject,
        contactOrDomain: payloadContact,
        suspiciousUrl: payloadUrl,
        senderEmail: inputMode === 'email' ? senderEmail.trim() : undefined,
        emailSubject: inputMode === 'email' ? emailSubject.trim() : undefined,
        messageChannel: inputMode === 'sms' ? messageChannel : undefined,
        attachmentName,
        attachmentFile,
        content: payloadContent,
      });

      if (response.dataSource === 'api') {
        navigate(`/results/${response.data.id}`, { state: { scan: response.data } });
      } else {
        setDemoResult(response.data);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
    setImageFile(null);
    setImagePreviewUrl('');
    setImageNotes('');
    setDocumentFile(null);
    setDocumentExtractedText('');
    setDocumentNotes('');
    setSenderEmail('');
    setEmailSubject('');
    setEmailBody('');
    setOfferUrl('');
    setLinkContext('');
    setMessageSender('');
    setMessageText('');
    setErrors({});
    setDemoResult(null);
  };

  const backendReady = isBackendConfigured();

  return (
    <AppShell
      title="Scam Checker"
      headerAction={
        <Link
          to="/results/demo-scan-101"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white text-[#101D32] border border-[#CBD5E1] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 text-sm font-semibold"
        >
          <span className="hidden sm:inline">View Sample Result</span>
          <span className="sm:hidden">Sample Result</span>
        </Link>
      }
    >
      <div className="max-w-4xl w-full mx-auto px-6 py-8 flex flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] text-[#101D32]">
            Check an Opportunity
          </h1>
          <p className="text-sm leading-[22px] text-[#475569] max-w-prose">
            Check suspicious job offers or investment pitches using an image screenshot, document file, email, link, or SMS/chat message.
          </p>
        </header>

        <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            {/* Step 1: Opportunity Category */}
            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm font-semibold text-[#101D32] mb-2">
                1. What are you checking?
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  className={`relative flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                    category === 'job_offer'
                      ? 'border-[#2563EB] bg-[#EEF0FF]/40'
                      : 'border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]'
                  }`}
                >
                  <input
                    type="radio"
                    name="category"
                    value="job_offer"
                    checked={category === 'job_offer'}
                    onChange={() => setCategory('job_offer')}
                    className="mt-1 text-[#2563EB] focus:ring-[#2563EB]"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101D32]">
                      <Briefcase className="w-4 h-4 text-[#2563EB]" />
                      <span>Job Offer</span>
                    </span>
                    <span className="text-sm text-[#475569]">
                      Recruiter emails, remote jobs, internships
                    </span>
                  </div>
                </label>

                <label
                  className={`relative flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                    category === 'investment'
                      ? 'border-[#2563EB] bg-[#EEF0FF]/40'
                      : 'border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]'
                  }`}
                >
                  <input
                    type="radio"
                    name="category"
                    value="investment"
                    checked={category === 'investment'}
                    onChange={() => setCategory('investment')}
                    className="mt-1 text-[#2563EB] focus:ring-[#2563EB]"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101D32]">
                      <TrendingUp className="w-4 h-4 text-[#2563EB]" />
                      <span>Investment Offer</span>
                    </span>
                    <span className="text-sm text-[#475569]">
                      Crypto groups, trading platforms, high-yield pitches
                    </span>
                  </div>
                </label>
              </div>
            </fieldset>

            {/* Step 2: Check Using (Image, File, Email, Link, SMS / Messages) */}
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#101D32]">
                  2. Choose how to check
                </span>
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                >
                  <ClipboardList className="w-3.5 h-3.5" />
                  <span>Load Sample for {inputModes.find((m) => m.id === inputMode)?.label}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {inputModes.map(({ id, label, shortDesc, icon: Icon }) => {
                  const active = inputMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setInputMode(id);
                        setErrors({});
                        setDemoResult(null);
                      }}
                      className={`flex flex-col items-start gap-1 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EEF0FF] border-[#2563EB] text-[#002A78]'
                          : 'bg-white border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC] hover:text-[#101D32]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[#2563EB]' : 'text-[#475569]'
                        }`}
                      />
                      <span className="text-xs font-semibold leading-tight text-[#101D32]">
                        {label}
                      </span>
                      <span className="text-[11px] leading-tight text-[#475569] line-clamp-1">
                        {shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Mode Inputs */}
            {inputMode === 'image' && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-[#101D32]">
                    Upload screenshot or photo
                  </span>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDropImage}
                    className={`rounded-xl border border-dashed p-6 text-center transition-colors ${
                      errors.imageFile
                        ? 'border-[#EF4444] bg-[#FEF2F2]/40'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#2563EB]'
                    }`}
                  >
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp,image/png,image/jpeg,image/webp"
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        handleImageSelect(e.target.files?.[0])
                      }
                      className="hidden"
                      aria-label="Upload screenshot image"
                    />
                    {imageFile ? (
                      <div className="flex flex-col sm:flex-row items-center gap-4 text-left">
                        {imagePreviewUrl && (
                          <img
                            src={imagePreviewUrl}
                            alt="Uploaded screenshot preview"
                            className="w-28 h-20 object-cover rounded-lg border border-[#E2E8F0] shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#101D32] truncate">
                            {imageFile.name}
                          </p>
                          <p className="font-mono text-xs text-[#475569] tabular-nums">
                            {formatBytes(imageFile.size)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => imageInputRef.current?.click()}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#2563EB] hover:bg-[#EEF0FF] cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Replace</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
                              setImageFile(null);
                              setImagePreviewUrl('');
                              if (imageInputRef.current) imageInputRef.current.value = '';
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#475569] hover:text-[#B91A24] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <span className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-[#2563EB] inline-flex items-center justify-center">
                          <Upload className="w-5 h-5" />
                        </span>
                        <p className="text-sm font-semibold text-[#101D32]">
                          Drop a screenshot here or{' '}
                          <button
                            type="button"
                            onClick={() => imageInputRef.current?.click()}
                            className="text-[#2563EB] hover:underline cursor-pointer"
                          >
                            browse image
                          </button>
                        </p>
                        <p className="text-xs text-[#475569]">
                          PNG, JPG, or WEBP up to 10 MB (e.g., chat screenshot, job flyer, payment screen)
                        </p>
                      </div>
                    )}
                  </div>
                  {errors.imageFile && (
                    <p className="text-xs font-semibold text-[#B91A24]" role="alert">
                      {errors.imageFile}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="image-notes" className="text-sm font-semibold text-[#101D32]">
                    Context or text shown in image (optional)
                  </label>
                  <textarea
                    id="image-notes"
                    rows={3}
                    value={imageNotes}
                    onChange={(e) => {
                      setImageNotes(e.target.value);
                      if (errors.imageFile) setErrors((prev) => ({ ...prev, imageFile: undefined }));
                    }}
                    placeholder="Optional: mention where you received this image or key text inside it..."
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {inputMode === 'file' && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-[#101D32]">
                    Upload offer letter, PDF, or email file
                  </span>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDropDocument}
                    className={`rounded-xl border border-dashed p-6 text-center transition-colors ${
                      errors.documentFile
                        ? 'border-[#EF4444] bg-[#FEF2F2]/40'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#2563EB]'
                    }`}
                  >
                    <input
                      ref={docInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,.txt,.eml,.csv"
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        handleDocumentSelect(e.target.files?.[0])
                      }
                      className="hidden"
                      aria-label="Upload document file"
                    />
                    {documentFile ? (
                      <div className="flex items-center justify-between gap-4 text-left">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-10 h-10 rounded-lg bg-[#EEF0FF] text-[#2563EB] inline-flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#101D32] truncate">
                              {documentFile.name}
                            </p>
                            <p className="font-mono text-xs text-[#475569] tabular-nums">
                              {formatBytes(documentFile.size)}
                              {documentExtractedText ? ' · Text preview extracted' : ''}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => docInputRef.current?.click()}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#2563EB] hover:bg-[#EEF0FF] cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Replace</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setDocumentFile(null);
                              setDocumentExtractedText('');
                              if (docInputRef.current) docInputRef.current.value = '';
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#475569] hover:text-[#B91A24] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <span className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-[#2563EB] inline-flex items-center justify-center">
                          <Upload className="w-5 h-5" />
                        </span>
                        <p className="text-sm font-semibold text-[#101D32]">
                          Drop a document here or{' '}
                          <button
                            type="button"
                            onClick={() => docInputRef.current?.click()}
                            className="text-[#2563EB] hover:underline cursor-pointer"
                          >
                            choose file
                          </button>
                        </p>
                        <p className="text-xs text-[#475569]">
                          Supports PDF, DOC, DOCX, TXT, EML, and CSV up to 10 MB
                        </p>
                      </div>
                    )}
                  </div>
                  {errors.documentFile && (
                    <p className="text-xs font-semibold text-[#B91A24]" role="alert">
                      {errors.documentFile}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="doc-notes" className="text-sm font-semibold text-[#101D32]">
                    Additional notes about this file (optional)
                  </label>
                  <textarea
                    id="doc-notes"
                    rows={3}
                    value={documentNotes}
                    onChange={(e) => setDocumentNotes(e.target.value)}
                    placeholder="Optional: who sent this document and what they are asking you to sign or pay..."
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {inputMode === 'email' && (
              <div className="flex flex-col gap-4">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#002A78]">
                  <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Phishing Detection Interface — Inspect sender domain spoofing, fake HR outreach, and urgent action links.</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#101D32]">
                      Sender email address
                    </span>
                    <div className="relative flex items-center">
                      <span aria-hidden="true" className="absolute left-3.5 text-[#475569] pointer-events-none">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        value={senderEmail}
                        onChange={(e) => {
                          setSenderEmail(e.target.value);
                          if (errors.senderEmail) setErrors((prev) => ({ ...prev, senderEmail: undefined }));
                        }}
                        placeholder="recruiter@gmail.com"
                        aria-invalid={Boolean(errors.senderEmail)}
                        className={`w-full rounded-lg border bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 ${
                          errors.senderEmail
                            ? 'border-[#EF4444] focus:ring-[#EF4444]/20'
                            : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                        }`}
                      />
                    </div>
                    {errors.senderEmail && (
                      <span className="text-xs font-semibold text-[#B91A24]" role="alert">
                        {errors.senderEmail}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#101D32]">
                      Email subject line
                    </span>
                    <input
                      type="text"
                      value={emailSubject}
                      onChange={(e) => {
                        setEmailSubject(e.target.value);
                        if (errors.emailSubject) setErrors((prev) => ({ ...prev, emailSubject: undefined }));
                      }}
                      placeholder="e.g., Remote Offer — Onboarding Action"
                      aria-invalid={Boolean(errors.emailSubject)}
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 ${
                        errors.emailSubject
                          ? 'border-[#EF4444] focus:ring-[#EF4444]/20'
                          : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                      }`}
                    />
                    {errors.emailSubject && (
                      <span className="text-xs font-semibold text-[#B91A24]" role="alert">
                        {errors.emailSubject}
                      </span>
                    )}
                  </label>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email-body" className="text-sm font-semibold text-[#101D32]">
                    Full email message
                  </label>
                  <textarea
                    id="email-body"
                    rows={6}
                    value={emailBody}
                    onChange={(e) => {
                      setEmailBody(e.target.value);
                      if (errors.emailBody) setErrors((prev) => ({ ...prev, emailBody: undefined }));
                    }}
                    placeholder="Paste the email content, salary/return claims, payment instructions, or links..."
                    aria-invalid={Boolean(errors.emailBody)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 ${
                      errors.emailBody
                        ? 'border-[#EF4444] focus:ring-[#EF4444]/20'
                        : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                    }`}
                  />
                  {errors.emailBody && (
                    <span className="text-xs font-semibold text-[#B91A24]" role="alert">
                      {errors.emailBody}
                    </span>
                  )}
                </div>
              </div>
            )}

            {inputMode === 'link' && (
              <div className="flex flex-col gap-4">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#002A78]">
                  <Globe className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Website Analysis Interface — Check lookalike domains, shortened URLs, and suspicious login or deposit portals.</span>
                </div>
                <label className="flex flex-col gap-1.5 w-full">
                  <span className="text-sm font-semibold text-[#101D32]">
                    Suspicious website or shortened URL
                  </span>
                  <div className="relative flex items-center">
                    <span aria-hidden="true" className="absolute left-3.5 text-[#475569] pointer-events-none">
                      <Globe className="w-4 h-4" />
                    </span>
                    <input
                      type="url"
                      value={offerUrl}
                      onChange={(e) => {
                        setOfferUrl(e.target.value);
                        if (errors.offerUrl) setErrors((prev) => ({ ...prev, offerUrl: undefined }));
                      }}
                      placeholder="https://apex-careers-portal.example/onboarding"
                      aria-invalid={Boolean(errors.offerUrl)}
                      className={`w-full rounded-lg border bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 ${
                        errors.offerUrl
                          ? 'border-[#EF4444] focus:ring-[#EF4444]/20'
                          : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                      }`}
                    />
                  </div>
                  {errors.offerUrl && (
                    <span className="text-xs font-semibold text-[#B91A24]" role="alert">
                      {errors.offerUrl}
                    </span>
                  )}
                </label>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="link-context" className="text-sm font-semibold text-[#101D32]">
                    Where did this link come from? (optional)
                  </label>
                  <textarea
                    id="link-context"
                    rows={4}
                    value={linkContext}
                    onChange={(e) => setLinkContext(e.target.value)}
                    placeholder="Optional: explain what the page asks you to do (login, deposit crypto, pay onboarding fee)..."
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-3 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {inputMode === 'sms' && (
              <div className="flex flex-col gap-4">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#002A78]">
                  <MessageSquare className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>SMS / WhatsApp Scanner — Detect fraudulent payment requests, gift card demands, and suspicious links.</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#101D32]">
                      Messaging platform
                    </span>
                    <select
                      value={messageChannel}
                      onChange={(e) => setMessageChannel(e.target.value)}
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    >
                      <option value="SMS Text">SMS Text Message</option>
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Telegram">Telegram</option>
                      <option value="LinkedIn DM">LinkedIn / Social DM</option>
                      <option value="Other Chat">Other Messaging App</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#101D32]">
                      Sender phone or handle (optional)
                    </span>
                    <input
                      type="text"
                      value={messageSender}
                      onChange={(e) => setMessageSender(e.target.value)}
                      placeholder="e.g., +1 555-0192 or @ApexHireDesk"
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="sms-text" className="text-sm font-semibold text-[#101D32]">
                    SMS or chat message text
                  </label>
                  <textarea
                    id="sms-text"
                    rows={6}
                    value={messageText}
                    onChange={(e) => {
                      setMessageText(e.target.value);
                      if (errors.messageText) setErrors((prev) => ({ ...prev, messageText: undefined }));
                    }}
                    placeholder="Paste the SMS, WhatsApp, or Telegram message here..."
                    aria-invalid={Boolean(errors.messageText)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-[#101D32] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 ${
                      errors.messageText
                        ? 'border-[#EF4444] focus:ring-[#EF4444]/20'
                        : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                    }`}
                  />
                  {errors.messageText ? (
                    <span className="text-xs font-semibold text-[#B91A24]" role="alert">
                      {errors.messageText}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[#475569]">
                      Tip: Remove any personal phone numbers or SSNs before pasting.
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Clear Privacy Notice */}
            <div
              role="status"
              className="flex items-start gap-4 p-4 rounded-xl bg-[#EEF0FF] text-[#002A78] border border-[#E2E8F0]"
            >
              <Lock className="w-5 h-5 shrink-0 mt-0.5" />
              <span className="text-sm leading-[22px]">
                Privacy Notice: Your uploaded files, screenshots, links, and messages are checked privately for risk patterns and are never published or shared with third-party recruiters.
              </span>
            </div>

            {/* Submit Button */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/dashboard'))}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#101D32] hover:bg-[#F1F5F9] transition-colors text-sm font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 transition-colors text-sm font-semibold cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Analyze Opportunity</span>
                </button>
              </div>
              <span className="text-xs font-semibold text-[#475569]">
                {backendReady
                  ? 'Connected to FastAPI analysis endpoint'
                  : 'Demo preview mode — no live AI backend connected'}
              </span>
            </div>
          </form>

          {/* Loading State */}
          {isLoading && (
            <div className="border-t border-[#E2E8F0] pt-6 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-[#2563EB]">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="text-base font-semibold text-[#101D32]">
                  Checking {inputModes.find((m) => m.id === inputMode)?.label.toLowerCase()} signals...
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#F1F5F9] overflow-hidden">
                <div className="h-full w-2/3 bg-[#2563EB] rounded-full" />
              </div>
              <p className="text-sm text-[#475569]">Preparing risk summary...</p>
            </div>
          )}

          {/* Demo Mode Result Notice */}
          {demoResult && !isLoading && (
            <div className="border-t border-[#E2E8F0] pt-6 flex flex-col gap-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FFFBEB] text-[#855300] border border-[#E2E8F0]">
                <Info className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span className="text-base font-semibold">
                    Live AI analysis is not connected in this prototype
                  </span>
                  <span className="text-sm leading-[22px]">
                    To avoid pretending demo heuristics are live AI verdicts, this preview marks the check as Demo Data. You can open the Demo Pattern Result for your input or inspect our Sample Scan Result below.
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/results/${demoResult.id}`}
                  state={{ scan: demoResult }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] text-sm font-semibold"
                >
                  <span>Open Demo Pattern Result</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/results/demo-scan-101"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#101D32] hover:bg-[#F1F5F9] text-sm font-semibold"
                >
                  <span>View Sample Scan Result (Demo Data)</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setDemoResult(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#101D32] hover:bg-[#F1F5F9] text-sm font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Edit Input</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#101D32] hover:bg-[#F1F5F9] text-sm font-semibold cursor-pointer"
                >
                  Clear Form
                </button>
              </div>
            </div>
          )}
        </article>
      </div>
    </AppShell>
  );
}
