import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  Download,
  LogIn,
  LogOut,
  Mail,
  MessageCircle,
  Search,
  ShieldAlert,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { auth, OWNER_ADMIN_EMAIL } from '../lib/firebase';
import {
  checkPortalAccess,
  deleteEnquiryRecord,
  savePortalAllowedEmails,
  subscribeToEnquiries,
  updateEnquiryWorkflow,
  type EnquiryRecord,
  type EnquiryStatus,
} from '../lib/enquiries';

const STATUS_FILTERS: ('all' | EnquiryStatus)[] = ['all', 'new', 'reviewed', 'quoted', 'closed'];

const STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: 'New',
  reviewed: 'Reviewed',
  quoted: 'Quoted',
  closed: 'Closed',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatDate(record: EnquiryRecord): string {
  if (!record.createdAt) return 'Just now';
  return record.createdAt.toDate().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function AdminEnquiriesPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(false);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [allowedEmails, setAllowedEmails] = useState<string[]>([]);
  const [authError, setAuthError] = useState<string | null>(null);

  const [showAccountsPanel, setShowAccountsPanel] = useState(false);
  const [newAccountEmail, setNewAccountEmail] = useState('');
  const [savingAccounts, setSavingAccounts] = useState(false);
  const [accountFeedback, setAccountFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const isPrimaryOwner =
    Boolean(user?.emailVerified) &&
    user?.email?.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (!authReady) return;

    if (!user || !user.emailVerified || !user.email) {
      setIsAuthorizedAdmin(false);
      setAllowedEmails([]);
      setCheckingAccess(false);
      return;
    }

    setCheckingAccess(true);
    void checkPortalAccess(user.email)
      .then((res) => {
        if (cancelled) return;
        setIsAuthorizedAdmin(res.authorized);
        setAllowedEmails(res.allowedEmails);
      })
      .catch((err) => {
        if (cancelled) return;
        setIsAuthorizedAdmin(false);
        setDataError(err instanceof Error ? err.message : 'Could not verify portal access.');
      })
      .finally(() => {
        if (!cancelled) setCheckingAccess(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  useEffect(() => {
    if (!authReady || checkingAccess || !isAuthorizedAdmin) {
      setEnquiries([]);
      return;
    }

    setLoadingData(true);
    setDataError(null);
    const unsubscribe = subscribeToEnquiries(
      (items) => {
        setEnquiries(items);
        setLoadingData(false);
      },
      (err) => {
        setDataError(err.message);
        setLoadingData(false);
      }
    );

    return () => unsubscribe();
  }, [authReady, checkingAccess, isAuthorizedAdmin]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in could not be completed.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleAddAccount = async (e: FormEvent) => {
    e.preventDefault();
    setAccountFeedback(null);
    const candidate = newAccountEmail.trim().toLowerCase();

    if (!EMAIL_REGEX.test(candidate)) {
      setAccountFeedback({ type: 'error', text: 'Please enter a valid Google email address.' });
      return;
    }
    if (candidate === OWNER_ADMIN_EMAIL.toLowerCase()) {
      setAccountFeedback({
        type: 'error',
        text: `${OWNER_ADMIN_EMAIL} is already the primary owner account.`,
      });
      return;
    }
    if (allowedEmails.includes(candidate)) {
      setAccountFeedback({ type: 'error', text: 'This email account already has portal access.' });
      return;
    }
    if (allowedEmails.length >= 10) {
      setAccountFeedback({
        type: 'error',
        text: 'Maximum of 10 additional accounts reached. Remove one before adding another.',
      });
      return;
    }

    setSavingAccounts(true);
    try {
      const updated = await savePortalAllowedEmails([...allowedEmails, candidate]);
      setAllowedEmails(updated);
      setNewAccountEmail('');
      setAccountFeedback({
        type: 'success',
        text: `${candidate} added. That Google account can now sign in to this portal.`,
      });
    } catch (err) {
      setAccountFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not update portal accounts.',
      });
    } finally {
      setSavingAccounts(false);
    }
  };

  const handleRemoveAccount = async (emailToRemove: string) => {
    setAccountFeedback(null);
    setSavingAccounts(true);
    try {
      const updated = await savePortalAllowedEmails(
        allowedEmails.filter((email) => email !== emailToRemove)
      );
      setAllowedEmails(updated);
      setAccountFeedback({
        type: 'success',
        text: `Removed access for ${emailToRemove}.`,
      });
    } catch (err) {
      setAccountFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not remove account.',
      });
    } finally {
      setSavingAccounts(false);
    }
  };

  const filteredEnquiries = useMemo(() => {
    const queryText = searchTerm.trim().toLowerCase();
    return enquiries.filter((item) => {
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      if (!matchesStatus) return false;
      if (!queryText) return true;
      return (
        item.name.toLowerCase().includes(queryText) ||
        item.company.toLowerCase().includes(queryText) ||
        item.email.toLowerCase().includes(queryText) ||
        item.productSpec.toLowerCase().includes(queryText) ||
        item.referenceCode.toLowerCase().includes(queryText)
      );
    });
  }, [enquiries, statusFilter, searchTerm]);

  const counts = useMemo(() => {
    return {
      all: enquiries.length,
      new: enquiries.filter((e) => e.status === 'new').length,
      reviewed: enquiries.filter((e) => e.status === 'reviewed').length,
      quoted: enquiries.filter((e) => e.status === 'quoted').length,
      closed: enquiries.filter((e) => e.status === 'closed').length,
    };
  }, [enquiries]);

  const handleStatusUpdate = async (item: EnquiryRecord, nextStatus: EnquiryStatus) => {
    setSavingId(item.id);
    try {
      const notes = editingNotes[item.id] ?? item.adminNotes ?? '';
      await updateEnquiryWorkflow(item.id, nextStatus, notes);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to update enquiry.');
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveNotes = async (item: EnquiryRecord) => {
    setSavingId(item.id);
    try {
      const notes = editingNotes[item.id] ?? item.adminNotes ?? '';
      await updateEnquiryWorkflow(item.id, item.status, notes);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to save notes.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setSavingId(id);
    try {
      await deleteEnquiryRecord(id);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to delete enquiry.');
    } finally {
      setSavingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference',
      'Date',
      'Status',
      'Name',
      'Company',
      'Email',
      'Phone',
      'Category',
      'Material',
      'Item Spec',
      'Message',
      'Admin Notes',
    ];
    const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = filteredEnquiries.map((item) =>
      [
        item.referenceCode,
        formatDate(item),
        item.status,
        item.name,
        item.company,
        item.email,
        item.phone,
        item.category,
        item.material,
        item.productSpec,
        item.message,
        item.adminNotes ?? '',
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `aster-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (!authReady || checkingAccess) {
    return (
      <section className="bg-[#F7FAFC] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center text-sm text-slate-500">
          Checking session...
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="bg-[#F7FAFC] py-20">
        <div className="max-w-md mx-auto px-4 sm:px-6">
          <div className="rounded-xl border border-slate-200 bg-white p-8 space-y-5">
            <div>
              <div className="text-xs font-semibold text-[#0284B2]">
                Aster Engineering Internal
              </div>
              <h1 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
                Sales Enquiries Portal
              </h1>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Sign in with an authorized Google account to view, respond to, and export all
                customer quotation requests saved in the database.
              </p>
            </div>

            {authError && (
              <div className="rounded-md bg-red-50 border border-red-200 p-3 text-xs text-red-700">
                {authError}
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#D46212] hover:bg-[#B8510B] text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Sign in with Google</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <section className="bg-[#F7FAFC] py-20">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <div className="rounded-xl border border-slate-200 bg-white p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-red-700">
              <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h1 className="font-display text-xl font-bold text-slate-900">
                Access Restricted
              </h1>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Signed in as <span className="font-medium text-slate-900">{user.email}</span>. Only
              authorized Aster Engineering accounts can view customer enquiries. Ask the primary
              owner ({OWNER_ADMIN_EMAIL}) to add your email under Portal Accounts, or switch to an
              authorized Google account.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#D46212] hover:bg-[#B8510B] text-xs font-semibold text-white cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Switch Google Account</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F7FAFC] text-slate-900 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="text-xs font-semibold text-[#0284B2]">
              Live Cloud Firestore Inbox · {user.email}
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold text-slate-900 tracking-tight">
              Customer RFQ Enquiries
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isPrimaryOwner && (
              <button
                type="button"
                onClick={() => setShowAccountsPanel((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                  showAccountsPanel
                    ? 'bg-[#0284B2] text-white border-[#0284B2]'
                    : 'bg-white text-[#0284B2] border-sky-200 hover:border-[#0284B2]'
                }`}
              >
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Manage Accounts ({allowedEmails.length + 1})</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredEnquiries.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0284B2] bg-white border border-sky-200 hover:border-[#0284B2] disabled:opacity-50 rounded-md transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Switch Account</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Owner-Only Portal Access Management Panel */}
        {isPrimaryOwner && showAccountsPanel && (
          <div className="rounded-xl border border-sky-200 bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Authorized Portal Google Accounts
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Add additional Google email accounts (up to 10) so team members can sign in with
                  Google and manage customer enquiries.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAccountsPanel(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
                aria-label="Close portal accounts panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddAccount} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={newAccountEmail}
                onChange={(e) => setNewAccountEmail(e.target.value)}
                placeholder="Enter Google email to add (e.g. astervalves@gmail.com)"
                className="flex-1 rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284B2]"
              />
              <button
                type="submit"
                disabled={savingAccounts}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-md bg-[#D46212] hover:bg-[#B8510B] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{savingAccounts ? 'Saving...' : 'Add Google Account'}</span>
              </button>
            </form>

            {accountFeedback && (
              <div
                className={`rounded-md p-3 text-xs border ${
                  accountFeedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}
              >
                {accountFeedback.text}
              </div>
            )}

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
              <div className="px-4 py-3 flex items-center justify-between gap-4 bg-[#F7FAFC]">
                <div>
                  <div className="text-sm font-medium text-slate-900">{OWNER_ADMIN_EMAIL}</div>
                  <div className="text-xs text-slate-500">Primary Owner · Always Authorized</div>
                </div>
              </div>

              {allowedEmails.length === 0 ? (
                <div className="px-4 py-3 text-xs text-slate-500">
                  No additional Google accounts added yet. Use the field above to add one.
                </div>
              ) : (
                allowedEmails.map((email) => (
                  <div key={email} className="px-4 py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-slate-900">{email}</div>
                      <div className="text-xs text-[#0284B2]">
                        Authorized Sales Portal Account
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={savingAccounts}
                      onClick={() => void handleRemoveAccount(email)}
                      className="text-xs font-semibold text-red-600 hover:text-red-700 px-2.5 py-1 rounded hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Summary Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {STATUS_FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setStatusFilter(key)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                statusFilter === key
                  ? 'bg-[#F2F7FA] border-[#0284B2]'
                  : 'bg-white border-slate-200 hover:border-sky-200'
              }`}
            >
              <div className="text-xs text-slate-500 capitalize">
                {key === 'all' ? 'All Enquiries' : STATUS_LABELS[key]}
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                {counts[key]}
              </div>
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by buyer, company, product, or RFQ ref..."
            className="w-full rounded-md border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284B2]"
          />
        </div>

        {dataError && (
          <div className="rounded-md bg-red-50 border border-red-200 p-4 text-xs text-red-700">
            {dataError}
          </div>
        )}

        {/* Enquiries List */}
        {loadingData ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Loading enquiries from database...
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-2">
            <div className="font-display text-lg font-semibold text-slate-900">
              No enquiries found
            </div>
            <p className="text-sm text-slate-500">
              Submitted quotation requests from your Contact Us page will appear here immediately.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEnquiries.map((item) => {
              const currentNotes = editingNotes[item.id] ?? item.adminNotes ?? '';
              const digitsPhone = item.phone.replace(/[^\d]/g, '');
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="font-mono font-semibold text-[#D46212] tabular-nums">
                          {item.referenceCode}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="text-slate-500 tabular-nums">{formatDate(item)}</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="font-medium text-[#0284B2]">
                          Status: {STATUS_LABELS[item.status]}
                        </span>
                      </div>
                      <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                        {item.name}
                        {item.company ? ` — ${item.company}` : ''}
                      </h2>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
                        <span>{item.email}</span>
                        <span>{item.phone}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        aria-label={`Status for ${item.referenceCode}`}
                        value={item.status}
                        disabled={savingId === item.id}
                        onChange={(e) =>
                          void handleStatusUpdate(item, e.target.value as EnquiryStatus)
                        }
                        className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0284B2]"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="quoted">Quoted</option>
                        <option value="closed">Closed</option>
                      </select>

                      <a
                        href={`mailto:${item.email}?subject=${encodeURIComponent(
                          `Quotation Response — ${item.referenceCode} (Aster Engineering)`
                        )}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-sky-200 text-xs font-semibold text-[#0284B2] hover:bg-sky-50"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reply Email</span>
                      </a>

                      {digitsPhone.length >= 10 && (
                        <a
                          href={`https://wa.me/${digitsPhone}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#D46212]" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => void handleDelete(item.id)}
                        disabled={savingId === item.id}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        aria-label={`Delete enquiry ${item.referenceCode}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 block">Product Group</span>
                      <span className="font-medium text-slate-800">{item.category}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Material Grade</span>
                      <span className="font-medium text-slate-800">{item.material}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Item / Spec</span>
                      <span className="font-medium text-slate-800">
                        {item.productSpec || 'Not specified'}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#F7FAFC] border border-slate-200/80 p-3.5 text-sm text-slate-700 leading-relaxed">
                    {item.message}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={currentNotes}
                      onChange={(e) =>
                        setEditingNotes((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      placeholder="Add internal quote notes, pricing ref, or lead time..."
                      className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284B2]"
                    />
                    <button
                      type="button"
                      disabled={savingId === item.id}
                      onClick={() => void handleSaveNotes(item)}
                      className="px-4 py-2 rounded-md bg-slate-900 hover:bg-[#0284B2] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                    >
                      {savingId === item.id ? 'Saving...' : 'Save Note'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
