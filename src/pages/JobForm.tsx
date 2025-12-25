import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Upload, Camera, X } from "lucide-react";
import { toast } from "sonner";
import { useCreateJobSeeker } from "@/hooks/use-job-seekers";
import { validatePhoneNumber, validateAge, validateSalary, validateExperience, validateRequired } from "@/utils/validation";

const JobForm = () => {
  const navigate = useNavigate();
  const photoInputRef = useRef<HTMLInputElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    photo: null as File | null,
    fullName: "",
    age: "",
    location: "",
    jobProfile: "",
    experience: "",
    phone: "",
    lastSalary: "",
    expectedSalary: "",
    resume: null as File | null,
  });

  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });
      const reader = new FileReader();
      reader.onload = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, resume: file });
    }
  };

  const { mutate: createJobSeeker, isPending } = useCreateJobSeeker();

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate required fields
    const fullNameValidation = validateRequired(formData.fullName, "Full Name");
    if (!fullNameValidation.valid) {
      newErrors.fullName = fullNameValidation.error || "";
    }

    const jobProfileValidation = validateRequired(formData.jobProfile, "Job Profile");
    if (!jobProfileValidation.valid) {
      newErrors.jobProfile = jobProfileValidation.error || "";
    }

    // Validate phone number
    const phoneValidation = validatePhoneNumber(formData.phone);
    if (!phoneValidation.valid) {
      newErrors.phone = phoneValidation.error || "";
    }

    // Validate age if provided
    if (formData.age) {
      const ageValidation = validateAge(formData.age);
      if (!ageValidation.valid) {
        newErrors.age = ageValidation.error || "";
      }
    }

    // Validate experience if provided
    if (formData.experience) {
      const experienceValidation = validateExperience(formData.experience);
      if (!experienceValidation.valid) {
        newErrors.experience = experienceValidation.error || "";
      }
    }

    // Validate last salary if provided
    if (formData.lastSalary) {
      const lastSalaryValidation = validateSalary(formData.lastSalary);
      if (!lastSalaryValidation.valid) {
        newErrors.lastSalary = lastSalaryValidation.error || "";
      }
    }

    // Validate expected salary if provided
    if (formData.expectedSalary) {
      const expectedSalaryValidation = validateSalary(formData.expectedSalary);
      if (!expectedSalaryValidation.valid) {
        newErrors.expectedSalary = expectedSalaryValidation.error || "";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    // Create FormData for multipart/form-data
    const submitData = new FormData();
    if (formData.photo) submitData.append("photo", formData.photo);
    submitData.append("fullName", formData.fullName);
    if (formData.age) submitData.append("age", formData.age);
    if (formData.location) submitData.append("location", formData.location);
    submitData.append("jobProfile", formData.jobProfile);
    if (formData.experience) submitData.append("experience", formData.experience);
    submitData.append("phone", formData.phone);
    if (formData.lastSalary) submitData.append("lastSalary", formData.lastSalary);
    if (formData.expectedSalary) submitData.append("expectedSalary", formData.expectedSalary);
    if (formData.resume) submitData.append("resume", formData.resume);

    createJobSeeker(submitData, {
      onSuccess: () => {
        navigate("/success");
      },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/50">
        <div className="px-4 py-4 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/home")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg font-display font-semibold">Looking For Job</h1>
            <p className="text-sm text-muted-foreground">Submit your profile</p>
          </div>
        </div>
      </header>

      {/* Form - Single Column */}
      <form onSubmit={handleSubmit} className="px-5 py-6 space-y-5 pb-32 max-w-lg mx-auto">
        {/* Photo Upload */}
        <div className="flex flex-col items-center gap-3">
          <div 
            className="w-24 h-24 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center overflow-hidden bg-secondary cursor-pointer hover:border-primary transition-colors"
            onClick={() => photoInputRef.current?.click()}
          >
            {photoPreview ? (
              <div className="relative w-full h-full">
                <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhotoPreview(null);
                    setFormData({ ...formData, photo: null });
                  }}
                  className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-1"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <Camera className="w-7 h-7 text-muted-foreground" />
            )}
          </div>
          <Label className="text-xs text-muted-foreground">Upload Professional Photo</Label>
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </div>

        {/* Form Fields - Single Column */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) {
                  setErrors({ ...errors, fullName: "" });
                }
              }}
              className={errors.fullName ? "border-destructive" : ""}
            />
            {errors.fullName && (
              <p className="text-sm text-destructive">{errors.fullName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              placeholder="e.g. 25"
              min="18"
              value={formData.age}
              onChange={(e) => {
                setFormData({ ...formData, age: e.target.value });
                if (errors.age) {
                  setErrors({ ...errors, age: "" });
                }
              }}
              className={errors.age ? "border-destructive" : ""}
            />
            {errors.age && (
              <p className="text-sm text-destructive">{errors.age}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              placeholder="City, State"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="jobProfile">Job Profile *</Label>
            <Input
              id="jobProfile"
              placeholder="Enter your job profile (e.g. Chef, Manager)"
              value={formData.jobProfile}
              onChange={(e) => {
                setFormData({ ...formData, jobProfile: e.target.value });
                if (errors.jobProfile) {
                  setErrors({ ...errors, jobProfile: "" });
                }
              }}
              className={errors.jobProfile ? "border-destructive" : ""}
            />
            {errors.jobProfile && (
              <p className="text-sm text-destructive">{errors.jobProfile}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="experience">Work Experience (Years)</Label>
            <Input
              id="experience"
              type="number"
              placeholder="e.g. 3"
              min="0"
              value={formData.experience}
              onChange={(e) => {
                setFormData({ ...formData, experience: e.target.value });
                if (errors.experience) {
                  setErrors({ ...errors, experience: "" });
                }
              }}
              className={errors.experience ? "border-destructive" : ""}
            />
            {errors.experience && (
              <p className="text-sm text-destructive">{errors.experience}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value });
                if (errors.phone) {
                  setErrors({ ...errors, phone: "" });
                }
              }}
              className={errors.phone ? "border-destructive" : ""}
            />
            {errors.phone && (
              <p className="text-sm text-destructive">{errors.phone}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastSalary">Last In-Hand Salary (₹/month)</Label>
            <Input
              id="lastSalary"
              type="number"
              placeholder="e.g. 25000"
              min="0"
              value={formData.lastSalary}
              onChange={(e) => {
                setFormData({ ...formData, lastSalary: e.target.value });
                if (errors.lastSalary) {
                  setErrors({ ...errors, lastSalary: "" });
                }
              }}
              className={errors.lastSalary ? "border-destructive" : ""}
            />
            {errors.lastSalary && (
              <p className="text-sm text-destructive">{errors.lastSalary}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="expectedSalary">Expected Salary (₹/month)</Label>
            <Input
              id="expectedSalary"
              type="number"
              placeholder="e.g. 30000"
              min="0"
              value={formData.expectedSalary}
              onChange={(e) => {
                setFormData({ ...formData, expectedSalary: e.target.value });
                if (errors.expectedSalary) {
                  setErrors({ ...errors, expectedSalary: "" });
                }
              }}
              className={errors.expectedSalary ? "border-destructive" : ""}
            />
            {errors.expectedSalary && (
              <p className="text-sm text-destructive">{errors.expectedSalary}</p>
            )}
          </div>

          {/* Resume Upload */}
          <div className="space-y-2">
            <Label>Upload Resume (PDF)</Label>
            <div
              className="border-2 border-dashed border-border rounded-xl p-5 text-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => resumeInputRef.current?.click()}
            >
              <Upload className="w-7 h-7 mx-auto text-muted-foreground mb-2" />
              {formData.resume ? (
                <p className="text-sm text-primary font-medium">{formData.resume.name}</p>
              ) : (
                <p className="text-sm text-muted-foreground">Tap to upload PDF</p>
              )}
            </div>
            <input
              ref={resumeInputRef}
              type="file"
              accept=".pdf"
              onChange={handleResumeChange}
              className="hidden"
            />
          </div>
        </div>
      </form>

      {/* Sticky Submit Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border/50 p-4">
        <Button 
          type="submit" 
          variant="hero" 
          size="xl" 
          className="w-full max-w-lg mx-auto block text-center justify-center p-0" 
          onClick={handleSubmit}
          disabled={isPending}
        >
          {isPending ? "Submitting..." : "Submit Application"}
        </Button>
      </div>
    </div>
  );
};

export default JobForm;
