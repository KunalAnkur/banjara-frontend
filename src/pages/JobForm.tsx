import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Upload, Camera, X } from "lucide-react";
import { toast } from "sonner";

const jobProfiles = [
  "Chef",
  "Sous Chef",
  "Line Cook",
  "Kitchen Helper",
  "Server",
  "Host/Hostess",
  "Bartender",
  "Housekeeping",
  "Front Desk",
  "Manager",
  "Receptionist",
  "Security",
  "Maintenance",
  "Other",
];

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phone || !formData.jobProfile) {
      toast.error("Please fill in all required fields");
      return;
    }

    // In production, this would send to backend
    console.log("Job form submitted:", formData);
    navigate("/success");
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

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6 pb-32">
        {/* Photo Upload */}
        <div className="flex flex-col items-center gap-4">
          <div 
            className="w-28 h-28 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center overflow-hidden bg-secondary cursor-pointer hover:border-primary transition-colors"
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
              <Camera className="w-8 h-8 text-muted-foreground" />
            )}
          </div>
          <Label className="text-sm text-muted-foreground">Upload Professional Photo</Label>
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                placeholder="e.g. 25"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience">Experience (Years)</Label>
              <Input
                id="experience"
                type="number"
                placeholder="e.g. 3"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              />
            </div>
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
            <Label>Job Profile *</Label>
            <Select
              value={formData.jobProfile}
              onValueChange={(value) => setFormData({ ...formData, jobProfile: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select your job profile" />
              </SelectTrigger>
              <SelectContent>
                {jobProfiles.map((profile) => (
                  <SelectItem key={profile} value={profile}>
                    {profile}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="lastSalary">Last Salary (₹/month)</Label>
              <Input
                id="lastSalary"
                type="number"
                placeholder="e.g. 25000"
                value={formData.lastSalary}
                onChange={(e) => setFormData({ ...formData, lastSalary: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expectedSalary">Expected Salary</Label>
              <Input
                id="expectedSalary"
                type="number"
                placeholder="e.g. 30000"
                value={formData.expectedSalary}
                onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
              />
            </div>
          </div>

          {/* Resume Upload */}
          <div className="space-y-2">
            <Label>Upload Resume (PDF)</Label>
            <div
              className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => resumeInputRef.current?.click()}
            >
              <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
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
        <Button type="submit" variant="hero" size="xl" className="w-full" onClick={handleSubmit}>
          Submit Application
        </Button>
      </div>
    </div>
  );
};

export default JobForm;
