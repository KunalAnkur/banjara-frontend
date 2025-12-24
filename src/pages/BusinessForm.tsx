import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Upload, Building2, X } from "lucide-react";
import { toast } from "sonner";
import { useCreateStaffRequirement } from "@/hooks/use-staff-requirements";
import { useCreateKitchenRequirement } from "@/hooks/use-kitchen-requirements";
import { useCreateCCGRequirement } from "@/hooks/use-ccg-requirements";
import { validatePhoneNumber, validateRequired } from "@/utils/validation";

interface BusinessFormProps {
  title: string;
  subtitle: string;
  documentLabel: string;
  type: "staff" | "kitchen" | "ccg";
}

const BusinessForm = ({ title, subtitle, documentLabel, type }: BusinessFormProps) => {
  const navigate = useNavigate();
  const logoInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    logo: null as File | null,
    hotelName: "",
    location: "",
    ownerName: "",
    contactNumber: "",
    document: null as File | null,
  });

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, logo: file });
      const reader = new FileReader();
      reader.onload = () => setLogoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDocChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, document: file });
    }
  };

  const createStaff = useCreateStaffRequirement();
  const createKitchen = useCreateKitchenRequirement();
  const createCCG = useCreateCCGRequirement();

  const isPending = 
    createStaff.isPending || 
    createKitchen.isPending || 
    createCCG.isPending;

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate required fields
    const hotelNameValidation = validateRequired(formData.hotelName, "Hotel Name");
    if (!hotelNameValidation.valid) {
      newErrors.hotelName = hotelNameValidation.error || "";
    }

    const ownerNameValidation = validateRequired(formData.ownerName, "Owner Name");
    if (!ownerNameValidation.valid) {
      newErrors.ownerName = ownerNameValidation.error || "";
    }

    // Validate phone number
    const phoneValidation = validatePhoneNumber(formData.contactNumber);
    if (!phoneValidation.valid) {
      newErrors.contactNumber = phoneValidation.error || "";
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
    if (formData.logo) submitData.append("photo", formData.logo);
    submitData.append("hotelName", formData.hotelName);
    if (formData.location) submitData.append("location", formData.location);
    submitData.append("ownerName", formData.ownerName);
    submitData.append("contactNumber", formData.contactNumber);
    if (formData.document) submitData.append("document", formData.document);

    const onSuccess = () => {
      navigate("/success");
    };

    if (type === "staff") {
      createStaff.mutate(submitData, { onSuccess });
    } else if (type === "kitchen") {
      createKitchen.mutate(submitData, { onSuccess });
    } else {
      createCCG.mutate(submitData, { onSuccess });
    }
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
            <h1 className="text-lg font-display font-semibold">{title}</h1>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>
        </div>
      </header>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6 pb-32">
        {/* Logo Upload */}
        <div className="flex flex-col items-center gap-4">
          <div 
            className="w-28 h-28 rounded-2xl border-2 border-dashed border-primary/30 flex items-center justify-center overflow-hidden bg-secondary cursor-pointer hover:border-primary transition-colors"
            onClick={() => logoInputRef.current?.click()}
          >
            {logoPreview ? (
              <div className="relative w-full h-full">
                <img src={logoPreview} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLogoPreview(null);
                    setFormData({ ...formData, logo: null });
                  }}
                  className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-1"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <Building2 className="w-8 h-8 text-muted-foreground" />
            )}
          </div>
          <Label className="text-sm text-muted-foreground">Upload Hotel Photo / Logo</Label>
          <input
            ref={logoInputRef}
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            className="hidden"
          />
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="hotelName">Hotel Name *</Label>
            <Input
              id="hotelName"
              placeholder="Enter hotel/restaurant name"
              value={formData.hotelName}
              onChange={(e) => {
                setFormData({ ...formData, hotelName: e.target.value });
                if (errors.hotelName) {
                  setErrors({ ...errors, hotelName: "" });
                }
              }}
              className={errors.hotelName ? "border-destructive" : ""}
            />
            {errors.hotelName && (
              <p className="text-sm text-destructive">{errors.hotelName}</p>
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
            <Label htmlFor="ownerName">Owner Name *</Label>
            <Input
              id="ownerName"
              placeholder="Enter owner's name"
              value={formData.ownerName}
              onChange={(e) => {
                setFormData({ ...formData, ownerName: e.target.value });
                if (errors.ownerName) {
                  setErrors({ ...errors, ownerName: "" });
                }
              }}
              className={errors.ownerName ? "border-destructive" : ""}
            />
            {errors.ownerName && (
              <p className="text-sm text-destructive">{errors.ownerName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactNumber">Contact Number *</Label>
            <Input
              id="contactNumber"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.contactNumber}
              onChange={(e) => {
                setFormData({ ...formData, contactNumber: e.target.value });
                if (errors.contactNumber) {
                  setErrors({ ...errors, contactNumber: "" });
                }
              }}
              className={errors.contactNumber ? "border-destructive" : ""}
            />
            {errors.contactNumber && (
              <p className="text-sm text-destructive">{errors.contactNumber}</p>
            )}
          </div>

          {/* Document Upload */}
          <div className="space-y-2">
            <Label>{documentLabel}</Label>
            <div
              className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => docInputRef.current?.click()}
            >
              <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
              {formData.document ? (
                <p className="text-sm text-primary font-medium">{formData.document.name}</p>
              ) : (
                <p className="text-sm text-muted-foreground">Tap to upload PDF/Image</p>
              )}
            </div>
            <input
              ref={docInputRef}
              type="file"
              accept=".pdf,image/*"
              onChange={handleDocChange}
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
          className="w-full" 
          onClick={handleSubmit}
          disabled={isPending}
        >
          {isPending ? "Submitting..." : "Submit Requirement"}
        </Button>
      </div>
    </div>
  );
};

export const StaffForm = () => (
  <BusinessForm
    title="Looking For Staff"
    subtitle="Submit your requirement"
    documentLabel="Upload Staff Requirement Document"
    type="staff"
  />
);

export const KitchenForm = () => (
  <BusinessForm
    title="Looking For Kitchen Equipment"
    subtitle="Submit your requirement"
    documentLabel="Upload Equipment Requirement Document"
    type="kitchen"
  />
);

export const CCGForm = () => (
  <BusinessForm
    title="Looking For CCG"
    subtitle="Cutlery, Crockery & Glassware"
    documentLabel="Upload CCG Requirement Document"
    type="ccg"
  />
);

export default BusinessForm;
