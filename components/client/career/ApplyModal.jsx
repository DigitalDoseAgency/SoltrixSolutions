"use client";

import React, { useState } from "react";
import { submitJobApplicationAction } from "@/actions/jobapplication";
import {
  X,
  Upload,
  CheckCircle2,
  Briefcase,
  User,
  Mail,
  Phone,
  Link2,
  FileText,
  Send,
  Sparkles,
  Calendar,
  Clock,
  Users,
} from "lucide-react";

export default function ApplyModal({ isOpen, onClose, job }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    dateOfBirth: "",
    noticePeriod: "",
    linkedin: "",
    coverLetter: "",
  });
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Maximum allowed date of birth (must be at least 18 years old)
  const maxDobDate = (() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 18);
    return d.toISOString().split("T")[0];
  })();

  if (!isOpen || !job) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const maxSizeBytes = 3 * 1024 * 1024; // 3MB limit
      if (selectedFile.size > maxSizeBytes) {
        setErrorMessage("File size exceeds 3MB. Please upload a smaller file.");
        setFile(null);
        e.target.value = "";
        return;
      }
      setErrorMessage("");
      setFile(selectedFile);
    }
  };

  const convertFileToBase64 = (fileToConvert) => {
    return new Promise((resolve, reject) => {
      if (!fileToConvert) resolve("");
      const reader = new FileReader();
      reader.readAsDataURL(fileToConvert);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      let base64Data = "";
      if (file) {
        base64Data = await convertFileToBase64(file);
      }

      const payload = {
        jobId: job._id,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth,
        noticePeriod: formData.noticePeriod,
        linkedin: formData.linkedin,
        coverLetter: formData.coverLetter,
        resumeName: file ? file.name : "Resume",
        resumeData: base64Data,
      };

      const res = await submitJobApplicationAction(payload);
      if (res?.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(res?.error || "Failed to submit application.");
      }
    } catch (err) {
      console.error("Error submitting application:", err);
      setErrorMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      gender: "",
      dateOfBirth: "",
      noticePeriod: "",
      linkedin: "",
      coverLetter: "",
    });
    setFile(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop overlay */}
      <div
        onClick={handleResetAndClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
      />

      {/* Modal dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 my-8 transition-all duration-300">
        {/* Top header bar */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

          <button
            onClick={handleResetAndClose}
            className="absolute top-6 right-6 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 p-2 rounded-full transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2  font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <Sparkles className="w-4 h-4" /> Soltrix Careers
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {job.title}
          </h2>
          <div className="flex flex-wrap items-center gap-3 mt-3  text-slate-300">
            <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full  font-medium backdrop-blur-sm">
              <Briefcase className="w-3.5 h-3.5 text-orange-400" />{" "}
              {job.department}
            </span>
            <span className="bg-white/10 px-3 py-1 rounded-full  font-medium backdrop-blur-sm">
              📍 {job.location}
            </span>
            <span className="bg-orange-500/20 text-orange-300 border border-orange-500/30 px-3 py-1 rounded-full  font-semibold backdrop-blur-sm">
              {job.type}
            </span>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="py-12 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Application Received!
              </h3>
              <p className="text-slate-600 max-w-md mx-auto mb-8  leading-relaxed">
                Thank you for applying for the{" "}
                <strong className="text-slate-900">{job.title}</strong> role at
                Soltrix. Our Talent Acquisition team will review your profile
                and reach out within 48 hours.
              </p>
              <button
                onClick={handleResetAndClose}
                className="px-8 py-3.5 bg-slate-900 hover:bg-orange-600 text-white font-semibold rounded-xl shadow-lg shadow-slate-900/10 transition-all duration-300"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-center justify-between">
                  <span>{errorMessage}</span>
                  <button
                    type="button"
                    onClick={() => setErrorMessage("")}
                    className="text-red-500 hover:text-red-800"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block  font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Alex Morgan"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl  font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block  font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="alex.morgan@example.com"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl  font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="block  font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl  font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <label className="block  font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Gender *
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select
                      name="gender"
                      required
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl  font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all appearance-none cursor-pointer"
                    >
                      <option value="" hidden>
                        Select Gender
                      </option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date of Birth */}
                <div>
                  <label className="block  font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Date of Birth *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      type="date"
                      name="dateOfBirth"
                      required
                      max={maxDobDate}
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl  font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all cursor-pointer"
                    />
                  </div>
                </div>

                {/* Notice Period */}
                <div>
                  <label className="block  font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Notice Period *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select
                      name="noticePeriod"
                      required
                      value={formData.noticePeriod}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl  font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all appearance-none cursor-pointer"
                    >
                      <option value="" hidden>
                        Select Notice Period
                      </option>
                      <option value="Immediate">Immediate / 0 Days</option>
                      <option value="15 Days">15 Days</option>
                      <option value="30 Days">30 Days</option>
                      <option value="45 Days">45 Days</option>
                      <option value="60 Days">60 Days</option>
                      <option value="90 Days">90 Days</option>
                      <option value="Serving Notice">
                        Currently Serving Notice
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* LinkedIn */}
              <div>
                <label className="block  font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  LinkedIn Profile
                </label>
                <div className="relative">
                  <Link2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="url"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleInputChange}
                    placeholder="https://linkedin.com/in/profile"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl  font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Resume Upload */}
              <div>
                <label className="block  font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Attach Resume / CV (PDF, DOCX) *
                </label>
                <label className="relative flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-200 hover:border-orange-500 bg-slate-50 hover:bg-orange-50/30 rounded-2xl cursor-pointer transition-all">
                  <Upload className="w-8 h-8 text-orange-500 mb-2" />
                  <span className=" font-semibold text-slate-700">
                    {file ? file.name : "Click to upload or drag & drop resume"}
                  </span>
                  <span className=" text-slate-400 mt-1">
                    PDF or Word format, up to 3MB
                  </span>
                  <input
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>

              {/* Cover Letter */}
              <div>
                <label className="block  font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Cover Letter / Additional Notes
                </label>
                <div className="relative">
                  <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <textarea
                    name="coverLetter"
                    rows={3}
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    placeholder="Briefly tell us why you are a great fit for Soltrix..."
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl  font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all resize-none"
                  />
                </div>
              </div>

              {/* Submit Action */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl  transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold rounded-xl  shadow-lg shadow-orange-500/25 flex items-center gap-2 transition-all disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Submit Application
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
