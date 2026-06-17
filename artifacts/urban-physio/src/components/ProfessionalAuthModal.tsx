import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle, Eye, EyeOff, ShieldCheck, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

type Tab = "login" | "register";

function maskAadhaar(v: string) {
  return v.replace(/\D/g, "").slice(0, 12).replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function formatPAN(v: string) {
  return v.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
}

export default function ProfessionalAuthModal({ open, onClose, onSuccess }: Props) {
  const { register, profile, isLoggedIn } = useAuth();
  const [tab, setTab] = useState<Tab>("register");
  const [step, setStep] = useState(0);
  const [showAadhaar, setShowAadhaar] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [pan, setPan] = useState("");
  const [degreeFile, setDegreeFile] = useState<File | null>(null);
  const [licenseFile, setLicenseFile] = useState<File | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginAadhaar, setLoginAadhaar] = useState("");

  const degreeRef = useRef<HTMLInputElement>(null);
  const licenseRef = useRef<HTMLInputElement>(null);

  const handleRegister = () => {
    register({
      name,
      email,
      phone,
      aadhaar: aadhaar.replace(/\s/g, ""),
      pan,
      degreeCertificate: degreeFile?.name ?? "",
      licenses: licenseFile?.name ?? "",
      registeredAt: new Date().toISOString(),
    });
    onSuccess();
    onClose();
  };

  const handleLogin = () => {
    if (profile && profile.email === loginEmail && profile.aadhaar === loginAadhaar.replace(/\s/g, "")) {
      onSuccess();
      onClose();
    }
  };

  const step0Valid = name.trim().length > 1 && email.includes("@") && phone.replace(/\D/g, "").length >= 10;
  const step1Valid = aadhaar.replace(/\s/g, "").length === 12 && pan.length === 10;
  const step2Valid = !!degreeFile;

  if (!open) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.25 }}
          className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white z-10 px-6 pt-6 pb-4 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <ShieldCheck size={16} className="text-white" />
                </div>
                <span className="font-bold text-foreground">Professional Verification</span>
              </div>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex rounded-lg bg-muted p-1 gap-1">
              {(["register", "login"] as Tab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`flex-1 py-1.5 text-sm font-medium rounded-md capitalize transition-all ${
                    tab === t ? "bg-white text-foreground shadow-sm" : "text-muted-foreground"
                  }`}
                >
                  {t === "register" ? "New Professional" : "Already Registered"}
                </button>
              ))}
            </div>
          </div>

          <div className="px-6 py-5">
            {tab === "login" ? (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Enter your registered email and Aadhaar number to continue.</p>
                <div className="space-y-2">
                  <Label>Email address</Label>
                  <Input value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="you@example.com" type="email" />
                </div>
                <div className="space-y-2">
                  <Label>Aadhaar number</Label>
                  <Input value={loginAadhaar} onChange={(e) => setLoginAadhaar(maskAadhaar(e.target.value))} placeholder="XXXX XXXX XXXX" maxLength={14} />
                </div>
                <Button
                  className="w-full"
                  onClick={handleLogin}
                  disabled={!loginEmail || loginAadhaar.replace(/\s/g, "").length < 12}
                >
                  Sign In & Continue
                </Button>
                {!profile && (
                  <p className="text-xs text-center text-muted-foreground">No account found? Switch to <button className="text-primary underline" onClick={() => setTab("register")}>New Professional</button></p>
                )}
              </div>
            ) : (
              <>
                {/* Step indicator */}
                <div className="flex items-center mb-6">
                  {["Personal Info", "ID Verification", "Documents"].map((s, i) => (
                    <div key={s} className="flex items-center flex-1 last:flex-none">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        i < step ? "bg-primary text-white" : i === step ? "bg-primary text-white ring-4 ring-primary/20" : "bg-muted text-muted-foreground"
                      }`}>
                        {i < step ? <CheckCircle size={14} /> : i + 1}
                      </div>
                      {i < 2 && <div className={`flex-1 h-0.5 mx-2 ${i < step ? "bg-primary" : "bg-muted"}`} />}
                    </div>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                  >
                    {step === 0 && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold text-foreground mb-0.5">Personal information</h3>
                          <p className="text-xs text-muted-foreground">This will appear on your booking records</p>
                        </div>
                        <div className="space-y-2">
                          <Label>Full name *</Label>
                          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Dr. Priya Sharma" />
                        </div>
                        <div className="space-y-2">
                          <Label>Email address *</Label>
                          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="priya@clinic.com" />
                        </div>
                        <div className="space-y-2">
                          <Label>Mobile number *</Label>
                          <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold text-foreground mb-0.5">Identity verification</h3>
                          <p className="text-xs text-muted-foreground">Required under FSSAI/healthcare professional regulations</p>
                        </div>
                        <div className="space-y-2">
                          <Label>Aadhaar number *</Label>
                          <div className="relative">
                            <Input
                              value={showAadhaar ? aadhaar : aadhaar.replace(/\d(?=\d{4})/g, "•").replace(/•{4}/g, "•••• ")}
                              onChange={(e) => setAadhaar(maskAadhaar(e.target.value))}
                              placeholder="XXXX XXXX XXXX"
                              maxLength={14}
                              className="pr-10"
                            />
                            <button type="button" onClick={() => setShowAadhaar((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                              {showAadhaar ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                          </div>
                          <p className="text-[10px] text-muted-foreground">Your Aadhaar is encrypted and never shared with third parties.</p>
                        </div>
                        <div className="space-y-2">
                          <Label>PAN number *</Label>
                          <Input
                            value={pan}
                            onChange={(e) => setPan(formatPAN(e.target.value))}
                            placeholder="ABCDE1234F"
                            maxLength={10}
                            className="font-mono"
                          />
                          <p className="text-[10px] text-muted-foreground">Required for GST-compliant invoicing.</p>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold text-foreground mb-0.5">Professional documents</h3>
                          <p className="text-xs text-muted-foreground">Verified documents establish your credibility and unlock all booking types.</p>
                        </div>

                        <div className="space-y-2">
                          <Label>Degree / Diploma certificate *</Label>
                          <button
                            type="button"
                            onClick={() => degreeRef.current?.click()}
                            className={`w-full rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
                              degreeFile ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                            }`}
                          >
                            {degreeFile ? (
                              <div className="flex items-center justify-center gap-2 text-primary">
                                <CheckCircle size={16} />
                                <span className="text-sm font-medium truncate max-w-[200px]">{degreeFile.name}</span>
                              </div>
                            ) : (
                              <div className="text-muted-foreground">
                                <Upload size={20} className="mx-auto mb-1" />
                                <p className="text-sm">Upload degree / BPT / MPT certificate</p>
                                <p className="text-xs mt-0.5">PDF, JPG, PNG — max 5 MB</p>
                              </div>
                            )}
                          </button>
                          <input ref={degreeRef} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={(e) => setDegreeFile(e.target.files?.[0] ?? null)} />
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label>Licence / Registration certificate</Label>
                            <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">Optional</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => licenseRef.current?.click()}
                            className={`w-full rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
                              licenseFile ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                            }`}
                          >
                            {licenseFile ? (
                              <div className="flex items-center justify-center gap-2 text-primary">
                                <CheckCircle size={16} />
                                <span className="text-sm font-medium truncate max-w-[200px]">{licenseFile.name}</span>
                              </div>
                            ) : (
                              <div className="text-muted-foreground">
                                <FileText size={20} className="mx-auto mb-1" />
                                <p className="text-sm">Upload IAP / IPA / state council licence</p>
                                <p className="text-xs mt-0.5">PDF, JPG, PNG — max 5 MB</p>
                              </div>
                            )}
                          </button>
                          <input ref={licenseRef} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={(e) => setLicenseFile(e.target.files?.[0] ?? null)} />
                        </div>

                        <div className="bg-muted/60 rounded-lg p-3 text-xs text-muted-foreground leading-relaxed">
                          By registering you confirm that all submitted documents are genuine. False declarations may result in permanent ban from the platform.
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="flex justify-between mt-6 pt-4 border-t border-border">
                  {step > 0 ? (
                    <Button variant="ghost" size="sm" onClick={() => setStep((s) => s - 1)}>Back</Button>
                  ) : <div />}
                  {step < 2 ? (
                    <Button
                      size="sm"
                      onClick={() => setStep((s) => s + 1)}
                      disabled={step === 0 ? !step0Valid : !step1Valid}
                    >
                      Continue
                    </Button>
                  ) : (
                    <Button size="sm" onClick={handleRegister} disabled={!step2Valid}>
                      Complete Registration
                    </Button>
                  )}
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
