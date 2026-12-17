import React, { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building2, Landmark, CheckCircle, AlertCircle, Clock, 
  Search, LogOut, FileText, ChevronRight, User, Phone, 
  Download, Calendar, ShieldCheck, DollarSign, Loader2, X, Upload, Copy, Check, Trash2,
  Eye, EyeOff, Wallet, ArrowUpRight
} from "lucide-react";
import logo from "../assets/niyogin-logo-white.png";
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [loans, setLoans] = useState(() => {
    try {
      const cached = localStorage.getItem("avivaa_dashboard_loans_cache");
      const parsed = cached ? JSON.parse(cached) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(() => {
    try {
      const cached = localStorage.getItem("avivaa_dashboard_loans_cache");
      const parsed = cached ? JSON.parse(cached) : [];
      return !Array.isArray(parsed) || parsed.length === 0;
    } catch {
      return true;
    }
  });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [updatingStatusId, setUpdatingStatusId] = useState(null);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const activeLoanRequestIdRef = useRef(null);
  const [copiedId, setCopiedId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [selectedLoanIds, setSelectedLoanIds] = useState([]);
  const [isBatchDeleting, setIsBatchDeleting] = useState(false);
  const [promotingLoanId, setPromotingLoanId] = useState(null);
  const [dialog, setDialog] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info",
    onConfirm: null,
  });

  const [isEditingAccount, setIsEditingAccount] = useState(false);
  const [tempAccountNumber, setTempAccountNumber] = useState("");
  const [savingAccount, setSavingAccount] = useState(false);
  
  const [isEditingWallet, setIsEditingWallet] = useState(false);
  const [tempWalletAmount, setTempWalletAmount] = useState(0);
  const [savingWallet, setSavingWallet] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [isEditingAll, setIsEditingAll] = useState(false);
  const [editFormData, setEditFormData] = useState({});
  const [savingAllDetails, setSavingAllDetails] = useState(false);

  useEffect(() => {
    if (selectedLoan) {
      setTempAccountNumber(selectedLoan.bankDetails?.accountNumber || "");
      setIsEditingAccount(false);
      setTempWalletAmount(selectedLoan.walletAmount || 0);
      setIsEditingWallet(false);
      setShowPassword(false);
      setIsEditingAll(false);
      setEditFormData({
        fullName: selectedLoan.fullName || "",
        mobileNumber: selectedLoan.mobileNumber || "",
        email: selectedLoan.email || "",
        dob: selectedLoan.dob || "",
        panNumber: selectedLoan.panNumber || "",
        aadhaarNumber: selectedLoan.aadhaarNumber || "",
        employmentType: selectedLoan.employmentType || "Salaried",
        companyName: selectedLoan.companyName || "",
        monthlyIncome: selectedLoan.monthlyIncome || 0,
        nomineeName: selectedLoan.nomineeName || "",
        nomineeRelation: selectedLoan.nomineeRelation || "",
        password: selectedLoan.password || "",
        loanAmount: selectedLoan.loanAmount || 0,
        loanDuration: selectedLoan.loanDuration || 0,
        emi: selectedLoan.emi || 0,
        interestRate: selectedLoan.interestRate || 0,
        walletAmount: selectedLoan.walletAmount || 0,
        bankName: selectedLoan.bankDetails?.bankName || "",
        ifscCode: selectedLoan.bankDetails?.ifscCode || "",
        accountHolder: selectedLoan.bankDetails?.accountHolder || "",
        accountNumber: selectedLoan.bankDetails?.accountNumber || ""
      });
    }
  }, [selectedLoan]);

  const handleSaveAllDetails = async () => {
    setSavingAllDetails(true);
    try {
      const token = localStorage.getItem("avivaa_dashboard_token");
      const response = await fetch(`${API_BASE_URL}/loans/${selectedLoan._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          fullName: editFormData.fullName,
          mobileNumber: editFormData.mobileNumber,
          email: editFormData.email,
          dob: editFormData.dob,
          panNumber: editFormData.panNumber,
          aadhaarNumber: editFormData.aadhaarNumber,
          employmentType: editFormData.employmentType,
          companyName: editFormData.companyName,
          monthlyIncome: Number(editFormData.monthlyIncome),
          nomineeName: editFormData.nomineeName,
          nomineeRelation: editFormData.nomineeRelation,
          password: editFormData.password,
          loanAmount: Number(editFormData.loanAmount),
          loanDuration: Number(editFormData.loanDuration),
          emi: Number(editFormData.emi),
          interestRate: Number(editFormData.interestRate),
          walletAmount: Number(editFormData.walletAmount),
          bankDetails: {
            bankName: editFormData.bankName,
            ifscCode: editFormData.ifscCode,
            accountHolder: editFormData.accountHolder,
            accountNumber: editFormData.accountNumber
          }
        })
      });

      if (!response.ok) {
        throw new Error("Failed to update loan details");
      }

      const updated = await response.json();
      
      setLoans(loans.map(loan => loan._id === selectedLoan._id ? updated : loan));
      setSelectedLoan(updated);
      setIsEditingAll(false);
      showAlert("Loan details updated successfully!", "success");
    } catch (err) {
      showAlert(err.message, "error");
    } finally {
      setSavingAllDetails(false);
    }
  };

  const handleSaveAccountNumber = async () => {
    if (!tempAccountNumber.trim()) {
      showAlert("Account number cannot be empty", "error");
      return;
    }
    setSavingAccount(true);
    try {
      const token = localStorage.getItem("avivaa_dashboard_token");
      const response = await fetch(`${API_BASE_URL}/loans/${selectedLoan._id}/account-number`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ accountNumber: tempAccountNumber })
      });

      if (!response.ok) {
        throw new Error("Failed to update account number");
      }

      const updated = await response.json();
      
      // Update local state
      setLoans(loans.map(loan => loan._id === selectedLoan._id ? updated : loan));
      setSelectedLoan(updated);
      setIsEditingAccount(false);
      showAlert("Account number updated successfully!", "success");
    } catch (err) {
      showAlert(err.message, "error");
    } finally {
      setSavingAccount(false);
    }
  };

  const handleSaveWalletAmount = async () => {
    if (tempWalletAmount === "" || isNaN(Number(tempWalletAmount))) {
      showAlert("Please enter a valid wallet amount", "error");
      return;
    }
    setSavingWallet(true);
    try {
      const token = localStorage.getItem("avivaa_dashboard_token");
      const response = await fetch(`${API_BASE_URL}/loans/${selectedLoan._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ walletAmount: Number(tempWalletAmount) })
      });

      if (!response.ok) {
        throw new Error("Failed to update wallet balance");
      }

      const updated = await response.json();
      
      // Update local state
      setLoans(loans.map(loan => loan._id === selectedLoan._id ? updated : loan));
      setSelectedLoan(updated);
      setIsEditingWallet(false);
      showAlert("Wallet balance updated successfully!", "success");
    } catch (err) {
      showAlert(err.message, "error");
    } finally {
      setSavingWallet(false);
    }
  };

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("avivaa_dashboard_token");
    const userStr = localStorage.getItem("avivaa_dashboard_user");
    
    if (!token || !userStr) {
      navigate("/dashboard/login");
      return;
    }

    try {
      setAdminUser(JSON.parse(userStr));
    } catch {
      localStorage.removeItem("avivaa_dashboard_user");
    }
    fetchLoans(token);
  }, [navigate]);

  const fetchLoans = async (token, retries = 1) => {
    if (loans.length > 0) {
      setIsRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/loans`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!response.ok) {
        if (response.status === 401) {
          handleLogout();
          return;
        }
        throw new Error("Failed to fetch applications (status " + response.status + ")");
      }

      const data = await response.json();
      const validData = Array.isArray(data) ? data : [];
      setLoans(validData);
      try {
        localStorage.setItem("avivaa_dashboard_loans_cache", JSON.stringify(validData));
      } catch (e) {
        console.warn("Storage quota exceeded", e);
      }
    } catch (err) {
      if (retries > 0) {
        setTimeout(() => fetchLoans(token, retries - 1), 2500);
        return;
      }
      if (loans.length === 0) {
        setError(err.message || "Could not connect to API");
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleSelectLoan = async (loan) => {
    if (!loan) return;
    activeLoanRequestIdRef.current = loan._id || null;
    setSelectedLoan(loan);
    const hasFiles = loan?.kycFiles?.panCard?.data || loan?.kycFiles?.selfieImage || loan?.adminPdf?.data;
    if (loan?._id && !hasFiles) {
      setLoadingDetails(true);
      try {
        const token = localStorage.getItem("avivaa_dashboard_token");
        const res = await fetch(`${API_BASE_URL}/loans/${loan._id}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (res.ok) {
          const fullLoan = await res.json();
          if (fullLoan && fullLoan._id) { if (activeLoanRequestIdRef.current === loan._id) setSelectedLoan(fullLoan); setLoans(prev => prev.map(l => (l._id === fullLoan._id ? fullLoan : l))); }
          // updated in guard above
        }
      } catch (err) {
        console.warn("Could not fetch full loan details:", err);
      } finally {
        if (activeLoanRequestIdRef.current === loan._id) setLoadingDetails(false);
      }
    }
  };

  const handleUpdateStatus = async (loanId, newStatus) => {
    setUpdatingStatusId(loanId);
    try {
      const token = localStorage.getItem("avivaa_dashboard_token");
      const response = await fetch(`${API_BASE_URL}/loans/${loanId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      const updated = await response.json();
      
      // Update local state
      setLoans(loans.map(loan => loan._id === loanId ? updated : loan));
      if (selectedLoan && selectedLoan._id === loanId) {
        setSelectedLoan(updated);
      }
    } catch (err) {
      showAlert(err.message, "error");
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("avivaa_dashboard_token");
    localStorage.removeItem("avivaa_dashboard_user");
    navigate("/dashboard/login");
  };

  const handlePdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      showAlert("Please upload a valid PDF file", "error");
      return;
    }

    setUploadingPdf(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64Data = reader.result;
        const token = localStorage.getItem("avivaa_dashboard_token");
        const response = await fetch(`${API_BASE_URL}/loans/${selectedLoan._id}/upload-pdf`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            name: file.name,
            data: base64Data
          })
        });

        if (!response.ok) {
          throw new Error("Failed to upload PDF");
        }

        const updated = await response.json();
        setLoans(loans.map(loan => loan._id === selectedLoan._id ? updated : loan));
        setSelectedLoan(updated);
        showAlert("PDF uploaded and linked to user successfully!", "success");
      };
    } catch (err) {
      showAlert(err.message, "error");
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleCopyLink = (loan) => {
    const downloadUrl = `${API_BASE_URL}/loans/${loan._id}/pdf-proxy`;
    navigator.clipboard.writeText(downloadUrl);
    setCopiedId(loan._id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const showAlert = (message, type = "info", title = "") => {
    setDialog({
      isOpen: true,
      title: title || (type === "success" ? "Success" : type === "error" ? "Error" : "Notice"),
      message,
      type,
      onConfirm: null
    });
  };

  const showConfirm = (title, message, onConfirm) => {
    setDialog({
      isOpen: true,
      title,
      message,
      type: "confirm",
      onConfirm
    });
  };

  const handleDeleteLoan = (loanId) => {
    showConfirm(
      "Confirm Deletion",
      "Are you sure you want to permanently delete this application record? This action cannot be undone and will delete all associated media files from Cloudinary storage.",
      async () => {
        setDeletingId(loanId);
        try {
          const token = localStorage.getItem("avivaa_dashboard_token");
          const response = await fetch(`${API_BASE_URL}/loans/${loanId}`, {
            method: "DELETE",
            headers: {
              "Authorization": `Bearer ${token}`
            }
          });

          if (!response.ok) {
            throw new Error("Failed to delete application record");
          }

          setLoans(prev => prev.filter(loan => loan._id !== loanId));
          setSelectedLoanIds(prev => prev.filter(id => id !== loanId));
          if (selectedLoan && selectedLoan._id === loanId) {
            setSelectedLoan(null);
          }
          showAlert("Application record and associated files deleted successfully.", "success");
        } catch (err) {
          showAlert(err.message, "error");
        } finally {
          setDeletingId(null);
        }
      }
    );
  };

  // Toggle selection for a single loan
  const toggleSelectLoan = (loanId, e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    setSelectedLoanIds(prev => 
      prev.includes(loanId) ? prev.filter(id => id !== loanId) : [...prev, loanId]
    );
  };

  // Toggle select all visible/filtered loans
  const toggleSelectAll = () => {
    const visibleIds = filteredLoans.map(l => l._id);
    const allSelected = visibleIds.length > 0 && visibleIds.every(id => selectedLoanIds.includes(id));
    if (allSelected) {
      setSelectedLoanIds(prev => prev.filter(id => !visibleIds.includes(id)));
    } else {
      setSelectedLoanIds(prev => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  // Batch delete selected loans
  const handleBatchDelete = () => {
    if (selectedLoanIds.length === 0) return;
    const count = selectedLoanIds.length;

    showConfirm(
      "Confirm Batch Deletion",
      `Are you sure you want to permanently delete ${count} selected user application(s)? This action cannot be undone and will delete all associated media files from storage.`,
      async () => {
        setIsBatchDeleting(true);
        try {
          const token = localStorage.getItem("avivaa_dashboard_token");

          // Try dedicated batch delete endpoint
          let batchSuccess = false;
          try {
            const response = await fetch(`${API_BASE_URL}/loans/batch-delete`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
              },
              body: JSON.stringify({ ids: selectedLoanIds })
            });
            if (response.ok) {
              batchSuccess = true;
            }
          } catch (e) {
            console.warn("Batch delete endpoint call failed, falling back to sequential delete...", e);
          }

          // Fallback to sequential deletion if endpoint not reachable
          if (!batchSuccess) {
            await Promise.all(
              selectedLoanIds.map(id =>
                fetch(`${API_BASE_URL}/loans/${id}`, {
                  method: "DELETE",
                  headers: { "Authorization": `Bearer ${token}` }
                })
              )
            );
          }

          setLoans(prev => prev.filter(loan => !selectedLoanIds.includes(loan._id)));
          if (selectedLoan && selectedLoanIds.includes(selectedLoan._id)) {
            setSelectedLoan(null);
          }
          setSelectedLoanIds([]);
          showAlert(`${count} user application(s) deleted successfully.`, "success");
        } catch (err) {
          showAlert(err.message || "Failed to delete selected applications", "error");
        } finally {
          setIsBatchDeleting(false);
        }
      }
    );
  };

  const getWithdrawalStatusText = (loan) => {
    if (!loan.withdrawalTriggered) return "Not Initiated";
    
    if (loan.withdrawalStatus === 'Failed') {
      return "Failed: Incorrect Account Number";
    }

    const startedTime = new Date(loan.withdrawalStartedAt).getTime();
    const now = Date.now();
    const elapsedMinutes = (now - startedTime) / (1000 * 60);
    
    if (elapsedMinutes >= 30) {
      return "Failed: Incorrect Account Number (30m elapsed)";
    } else {
      const remaining = Math.max(0, Math.ceil(30 - elapsedMinutes));
      return `Withdrawal Timer Active (${remaining} min remaining)`;
    }
  };

  // Promote an incomplete lead directly to complete application (Step 8: Pending)
  const handlePromoteLoan = (loan) => {
    showConfirm(
      "Make Complete Application",
      `Are you sure you want to promote ${loan.fullName}'s lead (Loan ID: ${loan.loanId || loan._id}) to a full completed application? It will be marked as complete (Step 8: Pending) and will become available for full underwriting, agreement generation, and disbursal.`,
      async () => {
        setPromotingLoanId(loan._id);
        try {
          const token = localStorage.getItem("avivaa_dashboard_token");
          const response = await fetch(`${API_BASE_URL}/loans/${loan._id}/promote-lead`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            }
          });

          if (!response.ok) {
            const data = await response.json().catch(() => ({}));
            throw new Error(data.message || "Failed to promote lead");
          }

          const result = await response.json();
          const updatedLoan = result.loan || {
            ...loan,
            currentStep: 8,
            status: loan.status && loan.status !== "Hold" ? loan.status : "Pending"
          };

          setLoans(prev => prev.map(l => (l._id === loan._id ? updatedLoan : l)));
          if (selectedLoan && selectedLoan._id === loan._id) {
            setSelectedLoan(updatedLoan);
          }
          showAlert(
            `${loan.fullName}'s application is now converted to a Full Completed Application (Step 8)! You can now approve, reject, or disburse funds.`,
            "success"
          );
        } catch (err) {
          showAlert(err.message || "Could not convert lead", "error");
        } finally {
          setPromotingLoanId(null);
        }
      }
    );
  };

  // Only show completed applications (currentStep is 8 or undefined/not specified)
  const completedLoans = loans.filter(l => l.currentStep === undefined || l.currentStep >= 8);
  const incompleteLoans = loans.filter(l => l.currentStep !== undefined && l.currentStep < 8);

  // Calculate statistics
  const totalApps = completedLoans.length;
  const pendingApps = completedLoans.filter(l => l.status === "Pending").length;
  const approvedApps = completedLoans.filter(l => l.status === "Approved").length;
  const rejectedApps = completedLoans.filter(l => l.status === "Rejected").length;
  const holdApps = completedLoans.filter(l => l.status === "Hold").length;
  const totalApprovedVolume = completedLoans
    .filter(l => l.status === "Approved")
    .reduce((sum, curr) => sum + (Number(curr.loanAmount) || 0), 0);

  // Base list for filtering:
  // - If "Incomplete" filter is chosen, show incomplete leads
  // - If searching, search across all records (both completed and incomplete)
  // - Otherwise, show completed loans
  const baseLoans = statusFilter === "Incomplete"
    ? incompleteLoans
    : (searchTerm.trim() ? loans : completedLoans);

  const filteredLoans = baseLoans.filter(loan => {
    const matchesSearch = 
      loan.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.mobileNumber?.includes(searchTerm) ||
      (loan.loanId && loan.loanId.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (loan.panNumber && loan.panNumber.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (loan.aadhaarNumber && loan.aadhaarNumber.includes(searchTerm));
    
    if (statusFilter === "Incomplete" || searchTerm.trim()) return matchesSearch;
    const matchesFilter = statusFilter === "All" || loan.status === statusFilter;

    return matchesSearch && matchesFilter;
  });

  const totalPages = itemsPerPage === 0 ? 1 : Math.ceil(filteredLoans.length / itemsPerPage) || 1;
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedLoans = useMemo(() => {
    if (itemsPerPage === 0) return filteredLoans;
    const start = (safeCurrentPage - 1) * itemsPerPage;
    return filteredLoans.slice(start, start + itemsPerPage);
  }, [filteredLoans, safeCurrentPage, itemsPerPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved": return "bg-[#0074c8]/20 text-[#38b6ff] border-[#0074c8]/40";
      case "Rejected": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "Hold": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      default: return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    }
  };

  const formatCurrency = (val) => {
    if (val === undefined || val === null || val === "" || Number.isNaN(Number(val))) return "N/A"; return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  const isKycFilePdf = (fileObj) => {
    if (!fileObj || typeof fileObj.data !== "string" || !fileObj.data) return false;
    return (
      fileObj.data.startsWith("data:application/pdf") ||
      (typeof fileObj.name === "string" && fileObj.name.toLowerCase().endsWith(".pdf")) ||
      fileObj.data.toLowerCase().endsWith(".pdf") ||
      fileObj.data.includes("/raw/upload/")
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c1838] via-[#09122c] to-[#070e24] text-slate-100 font-sans relative overflow-x-hidden">
      {/* Background radial overlays in blue & cyan */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#0074c8]/15 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#38b6ff]/15 blur-[150px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="border-b border-[#1b2750] bg-[#0b1638]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Niyogin Logo" className="h-7 object-contain" />
            <div className="h-5 w-px bg-[#202c54]" />
            <span className="text-sm font-bold tracking-wider text-slate-300 uppercase">Underwriting Desk</span>
            {isRefreshing && (
              <span className="text-[11px] text-[#38b6ff] animate-pulse flex items-center gap-1 font-semibold ml-2">
                <Loader2 size={12} className="animate-spin" /> Syncing...
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            {adminUser && (
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-white">{adminUser.username}</p>
                <p className="text-[10px] text-[#38b6ff] uppercase tracking-widest">{adminUser.role}</p>
              </div>
            )}
            <Link 
              to="/dashboard/leads"
              className="p-2 bg-[#141d3b] hover:bg-[#1a254c] border border-[#202c54] rounded-xl text-slate-300 hover:text-[#38b6ff] transition-all cursor-pointer flex items-center gap-2 text-xs font-semibold"
            >
              <User size={16} /> 
              <span className="hidden sm:inline">Incomplete Leads</span>
              {incompleteLoans.length > 0 && (
                <span className="h-4.5 w-4.5 bg-amber-500 text-slate-950 font-black rounded-full text-[9px] flex items-center justify-center animate-pulse">
                  {incompleteLoans.length}
                </span>
              )}
            </Link>
            <button 
              onClick={handleLogout}
              className="p-2 bg-[#141d3b] hover:bg-red-950/40 border border-[#202c54] hover:border-red-900/50 rounded-xl text-slate-300 hover:text-red-400 transition-all cursor-pointer flex items-center gap-2 text-xs font-semibold"
            >
              <LogOut size={16} /> <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 space-y-8">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Applications Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Audit credentials, evaluate risk metrics, and control disbursal workflows.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <div className="bg-[#141d3b]/80 border border-[#202c54] p-5 rounded-2xl flex flex-col justify-between shadow-sm">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Total Requests</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black text-white">{totalApps}</span>
              <span className="text-xs text-slate-500">files</span>
            </div>
          </div>
          <div className="bg-[#141d3b]/80 border border-[#202c54] p-5 rounded-2xl flex flex-col justify-between shadow-sm">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Pending Evaluation</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black text-amber-400">{pendingApps}</span>
              <span className="text-xs text-slate-500">in queue</span>
            </div>
          </div>
          <div className="bg-[#141d3b]/80 border border-[#202c54] p-5 rounded-2xl flex flex-col justify-between shadow-sm">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Approved Loans</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#38b6ff]">{approvedApps}</span>
              <span className="text-xs text-slate-500">cleared</span>
            </div>
          </div>
          <div className="bg-[#141d3b]/80 border border-[#202c54] p-5 rounded-2xl flex flex-col justify-between shadow-sm">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Declined Loans</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black text-red-400">{rejectedApps}</span>
              <span className="text-xs text-slate-500">rejected</span>
            </div>
          </div>
          <div className="bg-[#141d3b]/80 border border-[#202c54] p-5 rounded-2xl flex flex-col justify-between shadow-sm">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">On Hold</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black text-amber-400">{holdApps}</span>
              <span className="text-xs text-slate-500">paused</span>
            </div>
          </div>
          <div 
            onClick={() => setStatusFilter(statusFilter === "Incomplete" ? "All" : "Incomplete")}
            className={`border p-5 rounded-2xl flex flex-col justify-between cursor-pointer transition-all shadow-sm ${
              statusFilter === "Incomplete"
                ? "bg-amber-500/15 border-amber-500 shadow-lg shadow-amber-500/10"
                : "bg-[#141d3b]/80 border-[#202c54] hover:border-amber-500/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400">Incomplete Leads</span>
              {incompleteLoans.length > 0 && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              )}
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black text-amber-400">{incompleteLoans.length}</span>
              <span className="text-xs text-slate-500">drafts</span>
            </div>
          </div>
          <div className="bg-[#0074c8]/15 border border-[#0074c8]/30 p-5 rounded-2xl flex flex-col justify-between col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-6 shadow-sm">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#38b6ff]">Approved Capital Volume</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-white">{formatCurrency(totalApprovedVolume)}</span>
            </div>
          </div>
        </div>

        {/* Filter and Search controls */}
        <div className="bg-[#141d3b]/80 border border-[#202c54] rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text"
              placeholder="Search by name, phone, PAN, Aadhaar or Loan ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0b142e] border border-[#202c54] focus:border-[#38b6ff] focus:ring-1 focus:ring-[#38b6ff]/30 text-white placeholder:text-slate-500 text-xs pl-11 pr-4 py-3 rounded-xl outline-none transition-all"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            {["All", "Pending", "Approved", "Rejected", "Hold", "Incomplete"].map(filterVal => (
              <button
                key={filterVal}
                onClick={() => setStatusFilter(filterVal)}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  statusFilter === filterVal 
                    ? filterVal === "Incomplete"
                      ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10 font-black"
                      : "bg-[#0074c8] text-white shadow-md shadow-[#0074c8]/25 font-bold" 
                    : "bg-[#0b142e] hover:bg-[#1a254c] text-slate-300 border border-[#202c54]"
                }`}
              >
                {filterVal === "Incomplete" ? "Incomplete Leads" : filterVal}
                {filterVal === "Incomplete" && incompleteLoans.length > 0 && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-black ${
                    statusFilter === "Incomplete" ? "bg-slate-950 text-amber-400" : "bg-amber-500/20 text-amber-400"
                  }`}>
                    {incompleteLoans.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Batch Actions Bar (Visible when 1 or more users selected) */}
        <AnimatePresence>
          {selectedLoanIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-[#0b142e] border-2 border-[#0074c8] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#0074c8]/20 border border-[#0074c8]/40 flex items-center justify-center text-[#38b6ff] font-bold text-sm">
                  {selectedLoanIds.length}
                </span>
                <div>
                  <span className="text-white font-bold text-sm block">
                    {selectedLoanIds.length} user application{selectedLoanIds.length > 1 ? "s" : ""} selected
                  </span>
                  <span className="text-slate-400 text-xs">
                    Bulk action controls
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={toggleSelectAll}
                  className="px-3.5 py-2 bg-[#141d3b] hover:bg-[#1a254c] border border-[#202c54] text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  {filteredLoans.length > 0 && filteredLoans.every(l => selectedLoanIds.includes(l._id)) 
                    ? "Deselect All Visible" 
                    : `Select All Visible (${filteredLoans.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLoanIds([])}
                  className="px-3.5 py-2 bg-[#141d3b] hover:bg-[#1a254c] border border-[#202c54] text-slate-400 hover:text-slate-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Clear Selection
                </button>
                <button
                  type="button"
                  onClick={handleBatchDelete}
                  disabled={isBatchDeleting}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-red-900/30 flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  {isBatchDeleting ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} />
                  )}
                  {isBatchDeleting ? "Deleting..." : `Delete Selected (${selectedLoanIds.length})`}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Applications List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 size={36} className="text-[#38b6ff] animate-spin" />
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Synchronizing secure pipeline ledger...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16 border border-[#202c54] rounded-2xl bg-[#141d3b]/40">
            <AlertCircle size={44} className="text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-1">Failed to Synchronize</h3>
            <p className="text-slate-400 text-xs mb-4">{error}</p>
            <button
              onClick={() => {
                const token = localStorage.getItem("avivaa_dashboard_token");
                if (token) fetchLoans(token);
              }}
              className="px-5 py-2.5 bg-[#0074c8] hover:bg-[#0063ab] text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              Retry Connection
            </button>
          </div>
        ) : filteredLoans.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-[#202c54] rounded-2xl bg-[#141d3b]/30">
            <FileText size={44} className="text-slate-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-1">No applications found</h3>
            <p className="text-slate-400 text-xs">There are no records matching your current filter guidelines.</p>
          </div>
        ) : (
          <div className="bg-[#141d3b]/90 border border-[#202c54] rounded-3xl overflow-hidden shadow-2xl">
            {/* Desktop Table View */}
            <div className="overflow-x-auto hidden md:block">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#202c54] bg-[#0b142e] text-[10px] uppercase font-bold tracking-wider text-[#38b6ff]">
                    <th className="py-4 px-4 w-12 text-center">
                      <input
                        type="checkbox"
                        checked={filteredLoans.length > 0 && filteredLoans.every(l => selectedLoanIds.includes(l._id))}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 rounded border-slate-700 bg-[#0b142e] text-[#0074c8] accent-[#0074c8] cursor-pointer"
                        title="Select All"
                      />
                    </th>
                    <th className="py-4 px-6">Applicant</th>
                    <th className="py-4 px-6">Required Amount</th>
                    <th className="py-4 px-6">Monthly EMI</th>
                    <th className="py-4 px-6">Bank Name</th>
                    <th className="py-4 px-6">Audit Status</th>
                    <th className="py-4 px-6">Date Submitted</th>
                    <th className="py-4 px-6 text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#202c54]/70">
                  {paginatedLoans.map(loan => (
                    <tr 
                      key={loan._id}
                      onClick={() => handleSelectLoan(loan)}
                      className={`hover:bg-[#1a254c]/60 transition-colors cursor-pointer group ${
                        selectedLoanIds.includes(loan._id) ? "bg-[#0074c8]/15 border-l-4 border-l-[#38b6ff]" : ""
                      }`}
                    >
                      <td className="py-4 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={selectedLoanIds.includes(loan._id)}
                          onChange={(e) => toggleSelectLoan(loan._id, e)}
                          className="w-4 h-4 rounded border-slate-700 bg-[#0b142e] text-[#0074c8] accent-[#0074c8] cursor-pointer"
                        />
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-100">{loan.fullName}</span>
                          {loan.loanId && (
                            <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold text-[#38b6ff] bg-[#0074c8]/15 border border-[#0074c8]/30 rounded">
                              {loan.loanId}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                          <Phone size={10} /> {loan.mobileNumber}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-extrabold text-sm text-white">{formatCurrency(loan.loanAmount)}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{loan.loanDuration} Months tenure</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-bold text-sm text-slate-300">{formatCurrency(loan.emi)}</div>
                        <div className="text-[11px] text-[#38b6ff] font-semibold mt-0.5">{loan.interestRate}% Flat Flat</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-xs font-bold text-slate-300 truncate max-w-[120px]">
                          {loan.bankDetails?.bankName || "Pending Setup"}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                          {loan.bankDetails?.ifscCode || "No IFSC"}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-1 items-start">
                          <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full border ${getStatusColor(loan.status)}`}>
                            {loan.status}
                          </span>
                          {loan.currentStep !== undefined && loan.currentStep < 8 && (
                            <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                              Step {loan.currentStep}: Incomplete
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-400">
                        {new Date(loan.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric"
                        })}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {loan.currentStep !== undefined && loan.currentStep < 8 && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePromoteLoan(loan);
                              }}
                              disabled={promotingLoanId === loan._id}
                              className="px-2.5 py-1.5 bg-[#0074c8] hover:bg-[#0063ab] disabled:opacity-50 text-white font-bold rounded-xl text-[10px] flex items-center gap-1 transition-all shadow-md shadow-[#0074c8]/20 cursor-pointer"
                              title="Make this incomplete lead a full completed application"
                            >
                              {promotingLoanId === loan._id ? (
                                <Loader2 size={11} className="animate-spin" />
                              ) : (
                                <CheckCircle size={11} />
                              )}
                              Make Complete
                            </button>
                          )}
                          {/* Quick single delete button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteLoan(loan._id);
                            }}
                            disabled={deletingId !== null}
                            className="p-1.5 bg-[#0b142e] hover:bg-red-500/20 border border-[#202c54] hover:border-red-500/40 rounded-lg text-slate-400 hover:text-red-400 transition-all cursor-pointer"
                            title="Delete this application"
                          >
                            {deletingId === loan._id ? (
                              <Loader2 size={16} className="animate-spin text-red-400" />
                            ) : (
                              <Trash2 size={16} />
                            )}
                          </button>
                          <button className="p-1.5 bg-[#0b142e] border border-[#202c54] rounded-lg text-slate-400 group-hover:text-[#38b6ff] transition-all">
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List View */}
            <div className="block md:hidden divide-y divide-[#202c54]/70">
              {paginatedLoans.map(loan => (
                <div 
                  key={loan._id}
                  onClick={() => handleSelectLoan(loan)}
                  className={`p-5 hover:bg-[#1a254c]/30 active:bg-[#1a254c]/50 transition-colors cursor-pointer space-y-4 ${
                    selectedLoanIds.includes(loan._id) ? "bg-[#0074c8]/15 border-l-4 border-l-[#38b6ff]" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="pt-0.5" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={selectedLoanIds.includes(loan._id)}
                          onChange={(e) => toggleSelectLoan(loan._id, e)}
                          className="w-4 h-4 rounded border-slate-700 bg-[#0b142e] text-[#0074c8] accent-[#0074c8] cursor-pointer"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <div className="font-bold text-base text-slate-100">{loan.fullName}</div>
                          {loan.loanId && (
                            <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold text-[#38b6ff] bg-[#0074c8]/15 border border-[#0074c8]/30 rounded">
                              {loan.loanId}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-1 font-mono">
                          <Phone size={12} /> {loan.mobileNumber}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-wider rounded-full border ${getStatusColor(loan.status)}`}>
                        {loan.status}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteLoan(loan._id);
                        }}
                        disabled={deletingId !== null}
                        className="p-1.5 bg-[#0b142e] hover:bg-red-500/20 border border-[#202c54] rounded-lg text-slate-400 hover:text-red-400 transition-all cursor-pointer"
                        title="Delete single record"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-[#0b142e] p-3.5 rounded-xl border border-[#202c54]">
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider block">Requested Loan</span>
                      <span className="text-sm font-extrabold text-white mt-0.5 block">{formatCurrency(loan.loanAmount)}</span>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">{loan.loanDuration} Months term</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider block">Monthly EMI</span>
                      <span className="text-sm font-bold text-slate-200 mt-0.5 block">{formatCurrency(loan.emi)}</span>
                      <span className="text-[10px] text-[#38b6ff] font-semibold mt-0.5 block">{loan.interestRate}% Interest</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <div className="text-slate-400">
                      Target Bank: <span className="font-bold text-slate-200">{loan.bankDetails?.bankName || "Pending Setup"}</span>
                    </div>
                    <div className="text-slate-400">
                      {new Date(loan.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short"
                      })}
                    </div>
                  </div>

                  {loan.currentStep !== undefined && loan.currentStep < 8 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePromoteLoan(loan);
                      }}
                      disabled={promotingLoanId === loan._id}
                      className="w-full py-2.5 bg-[#0074c8] hover:bg-[#0063ab] disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-[#0074c8]/20 cursor-pointer"
                    >
                      {promotingLoanId === loan._id ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : (
                        <CheckCircle size={13} />
                      )}
                      Make Complete Application
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {filteredLoans.length > 0 && (
              <div className="p-4 border-t border-[#202c54] bg-[#0b142e]/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <span>
                    Showing <strong className="text-white">{itemsPerPage === 0 ? 1 : (safeCurrentPage - 1) * itemsPerPage + 1}</strong> to <strong className="text-white">{itemsPerPage === 0 ? filteredLoans.length : Math.min(safeCurrentPage * itemsPerPage, filteredLoans.length)}</strong> of <strong className="text-white">{filteredLoans.length}</strong> applications
                  </span>
                  <div className="flex items-center gap-1.5 ml-2">
                    <span className="text-[11px] text-slate-500">Rows:</span>
                    <select
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="bg-[#141d3b] border border-[#202c54] text-slate-200 rounded-lg px-2 py-1 text-xs cursor-pointer focus:outline-none focus:border-[#38b6ff]"
                    >
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                      <option value={0}>All</option>
                    </select>
                  </div>
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safeCurrentPage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="px-3 py-1.5 bg-[#141d3b] hover:bg-[#1a254c] disabled:opacity-30 disabled:cursor-not-allowed border border-[#202c54] text-slate-300 rounded-lg font-semibold transition-all cursor-pointer"
                    >
                      Previous
                    </button>
                    <span className="px-2 font-medium text-slate-300">
                      Page <strong className="text-white">{safeCurrentPage}</strong> of <strong className="text-white">{totalPages}</strong>
                    </span>
                    <button
                      type="button"
                      disabled={safeCurrentPage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="px-3 py-1.5 bg-[#141d3b] hover:bg-[#1a254c] disabled:opacity-30 disabled:cursor-not-allowed border border-[#202c54] text-slate-300 rounded-lg font-semibold transition-all cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Applicant Audit Details Modal */}
      <AnimatePresence>
        {selectedLoan && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" data-lenis-prevent>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#141d3b] border border-[#202c54] rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-[#202c54] bg-[#0b142e] backdrop-blur-md flex items-center justify-between shrink-0">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-white">{selectedLoan.fullName}</h2>
                    <span className={`px-2 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-full border ${getStatusColor(selectedLoan.status)}`}>
                      {selectedLoan.status}
                    </span>
                    {selectedLoan.currentStep !== undefined && selectedLoan.currentStep < 8 && (
                      <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        Step {selectedLoan.currentStep}: Incomplete Lead
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    {selectedLoan.loanId && (
                      <span className="px-2 py-0.5 text-[10px] font-mono font-bold text-[#38b6ff] bg-[#0074c8]/15 border border-[#0074c8]/30 rounded">
                        LOAN ID: {selectedLoan.loanId}
                      </span>
                    )}
                    <span className="text-slate-500 text-[10px] font-mono">System ID: {selectedLoan._id}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {selectedLoan.currentStep !== undefined && selectedLoan.currentStep < 8 && !isEditingAll && (
                    <button
                      onClick={() => handlePromoteLoan(selectedLoan)}
                      disabled={promotingLoanId === selectedLoan._id}
                      className="px-3.5 py-2.5 bg-[#0074c8] hover:bg-[#0063ab] disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all shadow-lg shadow-[#0074c8]/25"
                      title="Convert this incomplete lead into a full completed application"
                    >
                      {promotingLoanId === selectedLoan._id ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : (
                        <ArrowUpRight size={14} />
                      )}
                      Make Complete Application
                    </button>
                  )}
                  {isEditingAll ? (
                    <>
                      <button
                        onClick={handleSaveAllDetails}
                        disabled={savingAllDetails}
                        className="px-4 py-2.5 bg-[#0074c8] hover:bg-[#0063ab] disabled:bg-[#0074c8]/50 text-white font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        {savingAllDetails ? <Loader2 size={12} className="animate-spin" /> : "Save Changes"}
                      </button>
                      <button
                        onClick={() => setIsEditingAll(false)}
                        className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-xl text-xs cursor-pointer transition-colors"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setIsEditingAll(true)}
                      className="px-4 py-2.5 bg-[#0074c8] hover:bg-[#0063ab] text-white font-bold rounded-xl text-xs cursor-pointer transition-colors"
                    >
                      Edit All Details
                    </button>
                  )}
                  <button 
                    onClick={() => {
                      activeLoanRequestIdRef.current = null;
                      setSelectedLoan(null);
                    }}
                    className="p-2 bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-400 hover:text-slate-200 transition-all cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-8 flex-1" data-lenis-prevent>
                {selectedLoan.currentStep !== undefined && selectedLoan.currentStep < 8 && (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <AlertCircle size={20} className="text-amber-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-200">
                          Incomplete Lead (Applicant stopped at Step {selectedLoan.currentStep})
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Click below to convert this record into a complete application (Step 8: Pending) to enable full approval, loan agreement generation, and disbursal.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handlePromoteLoan(selectedLoan)}
                      disabled={promotingLoanId === selectedLoan._id}
                      className="px-4 py-2 bg-[#0074c8] hover:bg-[#0063ab] disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors shadow-md shadow-[#0074c8]/20"
                    >
                      {promotingLoanId === selectedLoan._id ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <CheckCircle size={13} />
                      )}
                      Make Complete Now
                    </button>
                  </div>
                )}
                
                {/* 1. Loan Parameters & Disbursal Bank */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Loan Parameters */}
                  <div className="bg-[#0b142e] border border-[#202c54] p-5 rounded-2xl space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-wider text-[#38b6ff] flex items-center gap-1.5">
                      <DollarSign size={14} /> Underwriting Risk Parameters
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">Requested Loan</span>
                        {isEditingAll ? (
                          <input
                            type="number"
                            value={editFormData.loanAmount || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, loanAmount: e.target.value })}
                            className="bg-slate-950 border border-slate-850 text-white font-mono text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                          />
                        ) : (
                          <span className="text-base font-extrabold text-white">{formatCurrency(selectedLoan.loanAmount)}</span>
                        )}
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">Tenure Term</span>
                        {isEditingAll ? (
                          <input
                            type="number"
                            value={editFormData.loanDuration || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, loanDuration: e.target.value })}
                            className="bg-slate-950 border border-slate-850 text-white font-mono text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                          />
                        ) : (
                          <span className="text-base font-bold text-slate-200">{selectedLoan.loanDuration ? `${selectedLoan.loanDuration} Months` : "N/A"}</span>
                        )}
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">Monthly flat rate EMI</span>
                        {isEditingAll ? (
                          <input
                            type="number"
                            value={editFormData.emi || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, emi: e.target.value })}
                            className="bg-slate-950 border border-slate-850 text-white font-mono text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                          />
                        ) : (
                          <span className="text-base font-bold text-slate-200">{formatCurrency(selectedLoan.emi)}</span>
                        )}
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">Interest rate</span>
                        {isEditingAll ? (
                          <input
                            type="number"
                            step="0.01"
                            value={editFormData.interestRate || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, interestRate: e.target.value })}
                            className="bg-slate-950 border border-slate-850 text-white font-mono text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                          />
                        ) : (
                          <span className="text-base font-bold text-[#38b6ff]">
                            {selectedLoan.interestRate !== undefined && selectedLoan.interestRate !== null
                              ? `${selectedLoan.interestRate}% Flat Flat`
                              : "N/A"}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
 
                  {/* Disbursal Target Bank */}
                  <div className="bg-[#0b142e] border border-[#202c54] p-5 rounded-2xl space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                      <Landmark size={14} /> Disbursal Bank Coordinates
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">Bank Provider</span>
                        {isEditingAll ? (
                          <input
                            type="text"
                            value={editFormData.bankName || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, bankName: e.target.value })}
                            className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                          />
                        ) : (
                          <span className="text-sm font-bold text-white truncate block">{selectedLoan.bankDetails?.bankName || "Pending Setup"}</span>
                        )}
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">IFSC Code</span>
                        {isEditingAll ? (
                          <input
                            type="text"
                            value={editFormData.ifscCode || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, ifscCode: e.target.value })}
                            className="bg-slate-950 border border-slate-850 text-white font-mono text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                          />
                        ) : (
                          <span className="text-sm font-mono font-bold text-slate-200">{selectedLoan.bankDetails?.ifscCode || "N/A"}</span>
                        )}
                      </div>
                      <div className="col-span-2">
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">Account Holder Name</span>
                        {isEditingAll ? (
                          <input
                            type="text"
                            value={editFormData.accountHolder || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, accountHolder: e.target.value })}
                            className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                          />
                        ) : (
                          <span className="text-sm font-bold text-slate-200">{selectedLoan.bankDetails?.accountHolder || "N/A"}</span>
                        )}
                      </div>
                      <div className="col-span-2">
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">Disbursal Account Number</span>
                        {isEditingAll ? (
                          <input
                            type="text"
                            value={editFormData.accountNumber || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, accountNumber: e.target.value })}
                            className="bg-slate-950 border border-slate-850 text-white font-mono text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                          />
                        ) : isEditingAccount ? (
                          <div className="flex items-center gap-2 mt-1">
                            <input
                              type="text"
                              value={tempAccountNumber}
                              onChange={(e) => setTempAccountNumber(e.target.value.replace(/\D/g, ""))}
                              className="bg-slate-955 border border-slate-800 text-white font-mono text-sm px-3 py-1.5 rounded-xl outline-none focus:border-[#38b6ff]/50 w-full"
                              placeholder="Enter new account number"
                            />
                            <button
                              onClick={handleSaveAccountNumber}
                              disabled={savingAccount}
                              className="px-3 py-1.5 bg-[#0074c8] hover:bg-[#0063ab] disabled:bg-[#0074c8]/50 text-white font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              {savingAccount ? <Loader2 size={12} className="animate-spin" /> : "Save"}
                            </button>
                            <button
                              onClick={() => {
                                setTempAccountNumber(selectedLoan.bankDetails?.accountNumber || "");
                                setIsEditingAccount(false);
                              }}
                              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-xl text-xs cursor-pointer transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-sm font-mono font-bold text-white tracking-widest">
                              {selectedLoan.bankDetails?.accountNumber || "N/A"}
                            </span>
                            <button
                              onClick={() => setIsEditingAccount(true)}
                              className="text-xs font-bold text-[#38b6ff] hover:text-white transition-colors"
                            >
                              Edit
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Customer Credentials */}
                <div className="bg-[#0b142e] border border-[#202c54] p-5 rounded-2xl space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                    <User size={14} /> KYC Profile Information
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Full Name</span>
                      {isEditingAll ? (
                        <input
                          type="text"
                          value={editFormData.fullName || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, fullName: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-bold text-white">{selectedLoan.fullName}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Mobile Number</span>
                      {isEditingAll ? (
                        <input
                          type="text"
                          value={editFormData.mobileNumber || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, mobileNumber: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-bold text-white">{selectedLoan.mobileNumber}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Email ID</span>
                      {isEditingAll ? (
                        <input
                          type="email"
                          value={editFormData.email || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-bold text-white truncate block">{selectedLoan.email || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Date of Birth</span>
                      {isEditingAll ? (
                        <input
                          type="text"
                          value={editFormData.dob || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, dob: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-bold text-white">{selectedLoan.dob}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">PAN Number</span>
                      {isEditingAll ? (
                        <input
                          type="text"
                          value={editFormData.panNumber || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, panNumber: e.target.value.toUpperCase() })}
                          className="bg-slate-950 border border-slate-850 text-white font-mono text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-mono font-bold text-white">{selectedLoan.panNumber}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Aadhaar Card</span>
                      {isEditingAll ? (
                        <input
                          type="text"
                          value={editFormData.aadhaarNumber || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, aadhaarNumber: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white font-mono text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-mono font-bold text-white">{selectedLoan.aadhaarNumber}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Employment Profile</span>
                      {isEditingAll ? (
                        <select
                          value={editFormData.employmentType || "Salaried"}
                          onChange={(e) => setEditFormData({ ...editFormData, employmentType: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        >
                          <option value="Salaried">Salaried</option>
                          <option value="SelfEmployed">SelfEmployed</option>
                        </select>
                      ) : (
                        <span className="text-xs font-bold text-white">{selectedLoan.employmentType}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Establishment Name</span>
                      {isEditingAll ? (
                        <input
                          type="text"
                          value={editFormData.companyName || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, companyName: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-bold text-white truncate block">{selectedLoan.companyName || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Monthly Earnings</span>
                      {isEditingAll ? (
                        <input
                          type="number"
                          value={editFormData.monthlyIncome || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, monthlyIncome: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-bold text-[#38b6ff]">{formatCurrency(selectedLoan.monthlyIncome)}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Nominee Name</span>
                      {isEditingAll ? (
                        <input
                          type="text"
                          value={editFormData.nomineeName || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, nomineeName: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-bold text-slate-350">{selectedLoan.nomineeName || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Nominee Relation</span>
                      {isEditingAll ? (
                        <input
                          type="text"
                          value={editFormData.nomineeRelation || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, nomineeRelation: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <span className="text-xs font-bold text-slate-350">{selectedLoan.nomineeRelation || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">User Password</span>
                      {isEditingAll ? (
                        <input
                          type="text"
                          value={editFormData.password || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, password: e.target.value })}
                          className="bg-slate-950 border border-slate-850 text-white text-xs px-2 py-1 rounded w-full mt-1 outline-none focus:border-[#38b6ff]/50"
                        />
                      ) : (
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-xs font-mono font-bold text-white">
                            {showPassword ? selectedLoan.password || "N/A" : "••••••"}
                          </span>
                          {selectedLoan.password && (
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
                            >
                              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. User Wallet Balance */}
                <div className="bg-[#0b142e] border border-[#202c54] p-5 rounded-2xl space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                    <Wallet size={14} /> User Wallet Balance Configuration
                  </h3>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Wallet Amount</span>
                      {isEditingAll ? (
                        <div className="relative mt-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">₹</span>
                          <input
                            type="number"
                            value={editFormData.walletAmount || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, walletAmount: e.target.value })}
                            className="bg-slate-950 border border-slate-850 text-white font-mono text-xs pl-6 pr-3 py-1.5 rounded-xl outline-none focus:border-amber-500/50 w-44"
                            placeholder="Enter amount"
                          />
                        </div>
                      ) : isEditingWallet ? (
                        <div className="flex items-center gap-2 mt-1">
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">₹</span>
                            <input
                              type="number"
                              value={tempWalletAmount}
                              onChange={(e) => setTempWalletAmount(e.target.value)}
                              className="bg-slate-955 border border-slate-800 text-white font-mono text-sm pl-6 pr-3 py-1.5 rounded-xl outline-none focus:border-amber-500/50 w-44"
                              placeholder="Enter amount"
                            />
                          </div>
                          <button
                            onClick={handleSaveWalletAmount}
                            disabled={savingWallet}
                            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/55 text-white font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            {savingWallet ? <Loader2 size={12} className="animate-spin" /> : "Save"}
                          </button>
                          <button
                            onClick={() => {
                              setTempWalletAmount(selectedLoan.walletAmount || 0);
                              setIsEditingWallet(false);
                            }}
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-xl text-xs cursor-pointer transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xl font-black text-amber-400">
                            {formatCurrency(selectedLoan.walletAmount || 0)}
                          </span>
                          <button
                            onClick={() => setIsEditingWallet(true)}
                            className="text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors"
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 max-w-sm leading-relaxed text-right">
                      This setting determines the wallet balance shown to the user on their status dashboard. When configured, it will reflect immediately on the client-side wallet display.
                    </span>
                  </div>
                </div>

                {/* Underwriting & Disbursal Workflow (Admin Control Panel) */}
                <div className="bg-[#0b142e] border border-[#202c54] p-5 rounded-2xl space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                    <ShieldCheck size={14} /> Underwriting & Disbursal Workflow
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Withdrawal Status</span>
                      <span className={`text-sm font-bold block mt-1 ${
                        (selectedLoan.withdrawalStatus === 'Failed' || (selectedLoan.withdrawalStartedAt && (Date.now() - new Date(selectedLoan.withdrawalStartedAt).getTime()) / (1000 * 60) >= 30))
                          ? 'text-red-400'
                          : selectedLoan.withdrawalTriggered
                          ? 'text-[#38b6ff]'
                          : 'text-slate-400'
                      }`}>
                        {getWithdrawalStatusText(selectedLoan)}
                      </span>
                      {selectedLoan.withdrawalTriggered && (
                        <span className="text-[10px] text-slate-400 font-mono block mt-1">
                          Started at: {selectedLoan.withdrawalStartedAt ? new Date(selectedLoan.withdrawalStartedAt).toLocaleString() : "N/A"}
                        </span>
                      )}
                      {(selectedLoan.withdrawalStatus === 'Failed' || (selectedLoan.withdrawalStartedAt && (Date.now() - new Date(selectedLoan.withdrawalStartedAt).getTime()) / (1000 * 60) >= 30)) && (
                        <span className="text-[11px] text-red-400 block mt-1.5 font-medium bg-red-950/30 border border-red-900/40 px-2 py-1 rounded">
                          ⚠ Reason: {selectedLoan.withdrawalFailureReason || 'Transfer not completed. Verify the status with the payment provider.'}
                        </span>
                      )}
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block mb-2">Loan Agreement (PDF for Client)</span>
                      {selectedLoan.adminPdf && (selectedLoan.adminPdf.name || selectedLoan.adminPdf.data) ? (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                            <FileText size={16} className="text-[#38b6ff]" />
                            <span className="truncate max-w-[180px]">{selectedLoan.adminPdf.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <a 
                              href={`${API_BASE_URL}/loans/${selectedLoan._id}/pdf-proxy`}
                              download={selectedLoan.adminPdf.name || "loan-agreement.pdf"}
                              className="py-1 px-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer"
                            >
                              <Download size={10} /> Download PDF
                            </a>
                            <button
                              onClick={() => handleCopyLink(selectedLoan)}
                              className="py-1 px-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer"
                            >
                              {copiedId === selectedLoan._id ? (
                                <>
                                  <Check size={10} className="text-[#38b6ff]" /> Copied!
                                </>
                              ) : (
                                <>
                                  <Copy size={10} /> Copy Link
                                </>
                              )}
                            </button>
                            <label className="py-1 px-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer">
                              <Upload size={10} /> Replace
                              <input 
                                type="file" 
                                accept=".pdf" 
                                onChange={handlePdfUpload}
                                className="hidden" 
                              />
                            </label>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <label className="py-2 px-3 bg-[#0074c8] hover:bg-[#0063ab] text-slate-950 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors">
                            {uploadingPdf ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
                            Upload PDF
                            <input 
                              type="file" 
                              accept=".pdf" 
                              onChange={handlePdfUpload}
                              disabled={uploadingPdf}
                              className="hidden" 
                            />
                          </label>
                          <span className="text-[10px] text-slate-500 leading-tight">Link a PDF document for user withdrawal access.</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. Inline KYC Document Attachments */}
                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <FileText size={14} /> Live Biometric & File Credentials
                  </h3>
                                    {loadingDetails ? (
                    <div className="flex items-center justify-center p-8 bg-[#0b142e] border border-[#202c54] rounded-2xl">
                      <Loader2 size={18} className="animate-spin text-[#38b6ff] mr-2" />
                      <span className="text-xs text-slate-400 font-medium">Loading document credentials...</span>
                    </div>
                  ) : (!selectedLoan.kycFiles?.selfieImage && !selectedLoan.kycFiles?.panCard?.data && !selectedLoan.kycFiles?.aadhaarFront?.data && !selectedLoan.kycFiles?.aadhaarBack?.data && !selectedLoan.kycFiles?.nomineeDoc?.data) ? (
                    <div className="p-6 bg-[#0b142e] border border-[#202c54] rounded-2xl text-center">
                      <p className="text-xs text-slate-400">No KYC documents uploaded for this application.</p>
                    </div>
                  ) : (
  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {/* Selfie Biometric */}
                    {typeof selectedLoan.kycFiles?.selfieImage === "string" && selectedLoan.kycFiles.selfieImage && (
                      <div className="bg-[#0b142e] p-4 border border-[#202c54] rounded-2xl flex flex-col items-center">
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-3 block">Selfie Audit Image</span>
                        <img 
                          src={selectedLoan.kycFiles.selfieImage} 
                          alt="Biometric Selfie" 
                          className="w-36 h-36 rounded-full object-cover border-4 border-slate-900 shadow-md"
                        />
                      </div>
                    )}

                    {/* PAN Card File */}
                    {typeof selectedLoan.kycFiles?.panCard?.data === "string" && selectedLoan.kycFiles.panCard.data && (
                      <div className="bg-[#0b142e] p-4 border border-[#202c54] rounded-2xl flex flex-col items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-3 block truncate max-w-full">
                          PAN: {selectedLoan.kycFiles.panCard.name || "pan_card.jpg"}
                        </span>
                        
                        {isKycFilePdf(selectedLoan.kycFiles.panCard) ? (
                          <div className="h-32 w-full flex items-center justify-center bg-slate-900 rounded-xl">
                            <span className="text-xs font-bold text-slate-400">PDF Document</span>
                          </div>
                        ) : (
                          <img 
                            src={selectedLoan.kycFiles.panCard.data} 
                            alt="PAN Card" 
                            className="max-h-32 object-contain rounded-lg border border-slate-900"
                          />
                        )}

                        <a 
                          href={selectedLoan.kycFiles.panCard.data}
                          download={selectedLoan.kycFiles.panCard.name || "pan_card"}
                          target={typeof selectedLoan.kycFiles.panCard.data === "string" && selectedLoan.kycFiles.panCard.data.startsWith("http") ? "_blank" : undefined}
                          rel={typeof selectedLoan.kycFiles.panCard.data === "string" && selectedLoan.kycFiles.panCard.data.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="mt-3 py-1.5 px-3 bg-slate-900 hover:bg-slate-850 rounded-lg text-[10px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Download size={12} /> Download File
                        </a>
                      </div>
                    )}

                    {/* Aadhaar Front */}
                    {typeof selectedLoan.kycFiles?.aadhaarFront?.data === "string" && selectedLoan.kycFiles.aadhaarFront.data && (
                      <div className="bg-[#0b142e] p-4 border border-[#202c54] rounded-2xl flex flex-col items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-3 block truncate max-w-full">
                          Aadhaar Front: {selectedLoan.kycFiles.aadhaarFront.name || "front.jpg"}
                        </span>
                        
                        {isKycFilePdf(selectedLoan.kycFiles.aadhaarFront) ? (
                          <div className="h-32 w-full flex items-center justify-center bg-slate-900 rounded-xl">
                            <span className="text-xs font-bold text-slate-400">PDF Document</span>
                          </div>
                        ) : (
                          <img 
                            src={selectedLoan.kycFiles.aadhaarFront.data} 
                            alt="Aadhaar Front" 
                            className="max-h-32 object-contain rounded-lg border border-slate-900"
                          />
                        )}

                        <a 
                          href={selectedLoan.kycFiles.aadhaarFront.data}
                          download={selectedLoan.kycFiles.aadhaarFront.name || "aadhaar_front"}
                          target={typeof selectedLoan.kycFiles.aadhaarFront.data === "string" && selectedLoan.kycFiles.aadhaarFront.data.startsWith("http") ? "_blank" : undefined}
                          rel={typeof selectedLoan.kycFiles.aadhaarFront.data === "string" && selectedLoan.kycFiles.aadhaarFront.data.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="mt-3 py-1.5 px-3 bg-slate-900 hover:bg-slate-850 rounded-lg text-[10px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Download size={12} /> Download File
                        </a>
                      </div>
                    )}

                    {/* Aadhaar Back */}
                    {typeof selectedLoan.kycFiles?.aadhaarBack?.data === "string" && selectedLoan.kycFiles.aadhaarBack.data && (
                      <div className="bg-[#0b142e] p-4 border border-[#202c54] rounded-2xl flex flex-col items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-3 block truncate max-w-full">
                          Aadhaar Back: {selectedLoan.kycFiles.aadhaarBack.name || "back.jpg"}
                        </span>
                        
                        {isKycFilePdf(selectedLoan.kycFiles.aadhaarBack) ? (
                          <div className="h-32 w-full flex items-center justify-center bg-slate-900 rounded-xl">
                            <span className="text-xs font-bold text-slate-400">PDF Document</span>
                          </div>
                        ) : (
                          <img 
                            src={selectedLoan.kycFiles.aadhaarBack.data} 
                            alt="Aadhaar Back" 
                            className="max-h-32 object-contain rounded-lg border border-slate-900"
                          />
                        )}

                        <a 
                          href={selectedLoan.kycFiles.aadhaarBack.data}
                          download={selectedLoan.kycFiles.aadhaarBack.name || "aadhaar_back"}
                          target={typeof selectedLoan.kycFiles.aadhaarBack.data === "string" && selectedLoan.kycFiles.aadhaarBack.data.startsWith("http") ? "_blank" : undefined}
                          rel={typeof selectedLoan.kycFiles.aadhaarBack.data === "string" && selectedLoan.kycFiles.aadhaarBack.data.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="mt-3 py-1.5 px-3 bg-slate-900 hover:bg-slate-850 rounded-lg text-[10px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Download size={12} /> Download File
                        </a>
                      </div>
                    )}

                    {/* Nominee Doc */}
                    {typeof selectedLoan.kycFiles?.nomineeDoc?.data === "string" && selectedLoan.kycFiles.nomineeDoc.data && (
                      <div className="bg-[#0b142e] p-4 border border-[#202c54] rounded-2xl flex flex-col items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-3 block truncate max-w-full">
                          Nominee ID: {selectedLoan.kycFiles.nomineeDoc.name || "nominee.jpg"}
                        </span>
                        
                        {isKycFilePdf(selectedLoan.kycFiles.nomineeDoc) ? (
                          <div className="h-32 w-full flex items-center justify-center bg-slate-900 rounded-xl">
                            <span className="text-xs font-bold text-slate-450">PDF Document</span>
                          </div>
                        ) : (
                          <img 
                            src={selectedLoan.kycFiles.nomineeDoc.data} 
                            alt="Nominee Document" 
                            className="max-h-32 object-contain rounded-lg border border-slate-900"
                          />
                        )}

                        <a 
                          href={selectedLoan.kycFiles.nomineeDoc.data}
                          download={selectedLoan.kycFiles.nomineeDoc.name || "nominee_doc"}
                          target={typeof selectedLoan.kycFiles.nomineeDoc.data === "string" && selectedLoan.kycFiles.nomineeDoc.data.startsWith("http") ? "_blank" : undefined}
                          rel={typeof selectedLoan.kycFiles.nomineeDoc.data === "string" && selectedLoan.kycFiles.nomineeDoc.data.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="mt-3 py-1.5 px-3 bg-slate-900 hover:bg-slate-855 rounded-lg text-[10px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Download size={12} /> Download File
                        </a>
                      </div>
                    )}

                    </div>
                  )}
                </div>
              </div>

              {/* Modal Actions Footer */}
              <div className="p-6 border-t border-[#202c54] bg-[#0b142e] backdrop-blur-md flex flex-col sm:flex-row gap-4 justify-between items-center shrink-0">
                <div>
                  <button
                    onClick={() => handleDeleteLoan(selectedLoan._id)}
                    disabled={deletingId !== null}
                    className="w-full sm:w-auto px-5 py-3 border border-red-500/30 bg-red-950/20 hover:bg-red-900/20 text-red-550 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    {deletingId === selectedLoan._id ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Trash2 size={14} />
                    )}
                    Delete Record
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-end">
                  {selectedLoan.status === "Pending" || selectedLoan.status === "Hold" ? (
                    <>
                      <button
                        onClick={() => handleUpdateStatus(selectedLoan._id, "Rejected")}
                        disabled={updatingStatusId !== null}
                        className="px-6 py-3 border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        {updatingStatusId === selectedLoan._id ? <Loader2 size={14} className="animate-spin" /> : null}
                        Decline Application
                      </button>
                      {selectedLoan.status === "Pending" ? (
                        <button
                          onClick={() => handleUpdateStatus(selectedLoan._id, "Hold")}
                          disabled={updatingStatusId !== null}
                          className="px-6 py-3 border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          {updatingStatusId === selectedLoan._id ? <Loader2 size={14} className="animate-spin" /> : null}
                          Put on Hold
                        </button>
                      ) : (
                        <button
                          onClick={() => handleUpdateStatus(selectedLoan._id, "Pending")}
                          disabled={updatingStatusId !== null}
                          className="px-6 py-3 border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          {updatingStatusId === selectedLoan._id ? <Loader2 size={14} className="animate-spin" /> : null}
                          Resume Processing
                        </button>
                      )}
                      <button
                        onClick={() => handleUpdateStatus(selectedLoan._id, "Approved")}
                        disabled={updatingStatusId !== null}
                        className="px-6 py-3 bg-[#0074c8] hover:bg-[#0063ab] text-white font-bold rounded-xl text-xs shadow-lg shadow-[#0074c8]/20 hover:shadow-[#0074c8]/25 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        {updatingStatusId === selectedLoan._id ? <Loader2 size={14} className="animate-spin" /> : null}
                        Approve & Disburse Loan
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-end">
                      <div className="text-slate-500 text-xs font-semibold flex items-center gap-2">
                        <ShieldCheck size={16} className="text-slate-400" /> This application has been locked under audit decision: <span className={`uppercase font-black ${selectedLoan.status === 'Approved' ? 'text-[#38b6ff]' : 'text-red-400'}`}>{selectedLoan.status}</span>
                      </div>
                      <div className="flex gap-2">
                        {selectedLoan.status === "Approved" && (
                          <button
                            onClick={() => handleUpdateStatus(selectedLoan._id, "Hold")}
                            disabled={updatingStatusId !== null}
                            className="px-4 py-2 border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            {updatingStatusId === selectedLoan._id ? <Loader2 size={12} className="animate-spin" /> : null}
                            Put on Hold
                          </button>
                        )}
                        <button
                          onClick={() => handleUpdateStatus(selectedLoan._id, "Pending")}
                          disabled={updatingStatusId !== null}
                          className="px-4 py-2 border border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          {updatingStatusId === selectedLoan._id ? <Loader2 size={12} className="animate-spin" /> : null}
                          Reset to Pending
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Custom Dialog Alert / Confirm */}
      <AnimatePresence>
        {dialog.isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-[#141d3b] border border-[#202c54] rounded-3xl w-full max-w-md shadow-2xl p-6 overflow-hidden relative"
            >
              {/* Type Accent Bar or Icon */}
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-2xl shrink-0 ${
                  dialog.type === 'success' ? 'bg-[#0074c8]/15 text-[#38b6ff]' :
                  dialog.type === 'error' ? 'bg-red-500/10 text-red-400' :
                  dialog.type === 'confirm' ? 'bg-amber-500/10 text-amber-400' :
                  'bg-cyan-500/10 text-cyan-400'
                }`}>
                  {dialog.type === 'success' && <CheckCircle size={24} />}
                  {dialog.type === 'error' && <AlertCircle size={24} />}
                  {dialog.type === 'confirm' && <Trash2 size={24} />}
                  {dialog.type === 'info' && <FileText size={24} />}
                </div>
                
                <div className="space-y-1.5 flex-1">
                  <h3 className="text-base font-bold text-white leading-tight">
                    {dialog.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {dialog.message}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex justify-end gap-3">
                {dialog.type === 'confirm' ? (
                  <>
                    <button
                      onClick={() => setDialog({ ...dialog, isOpen: false })}
                      className="px-4 py-2.5 bg-slate-955 hover:bg-slate-850 border border-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        setDialog({ ...dialog, isOpen: false });
                        if (dialog.onConfirm) dialog.onConfirm();
                      }}
                      className="px-5 py-2.5 bg-red-500 hover:bg-red-400 text-white font-bold rounded-xl text-xs shadow-lg shadow-red-500/10 transition-colors cursor-pointer"
                    >
                      Confirm
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setDialog({ ...dialog, isOpen: false })}
                    className={`px-6 py-2.5 font-bold rounded-xl text-xs transition-colors cursor-pointer ${
                      dialog.type === 'success' ? 'bg-[#0074c8] hover:bg-[#0063ab] text-slate-950' :
                      dialog.type === 'error' ? 'bg-red-500 hover:bg-red-400 text-slate-950' :
                      'bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-800'
                    }`}
                  >
                    OK
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
