import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Loader2, Save, X, Navigation } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';

function AddressForm({ onSubmit, onCancel, initialData = null, isSubmitting = false }) {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState({
    fullName: initialData?.fullName || '',
    phoneNumber: initialData?.phoneNumber || '',
    line1: initialData?.line1 || '',
    line2: initialData?.line2 || '',
    landmark: initialData?.landmark || '',
    city: initialData?.city || '',
    state: initialData?.state || '',
    country: initialData?.country || '',
    postalCode: initialData?.postalCode || '',
    defaultAddress: initialData?.defaultAddress || false,
  });

  const [errors, setErrors] = useState({});
  const [isLocating, setIsLocating] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    else if (!/^[a-zA-Z][a-zA-Z\s'.-]*$/.test(formData.fullName)) newErrors.fullName = "Invalid name format";
    
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = "Phone number is required";
    else if (!/^[0-9]{10,15}$/.test(formData.phoneNumber)) newErrors.phoneNumber = "Invalid phone number";
    
    if (!formData.line1.trim()) newErrors.line1 = "Address line 1 is required";
    
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.country.trim()) newErrors.country = "Country is required";
    
    if (!formData.postalCode.trim()) newErrors.postalCode = "Postal code is required";
    else if (!/^[1-9][0-9]{5}$/.test(formData.postalCode)) newErrors.postalCode = "Must be a 6-digit PIN code";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (name) => (valueOrEvent) => {
    // Handle both our custom Input (which passes value directly) and standard inputs
    const value = valueOrEvent?.target ? valueOrEvent.target.value : valueOrEvent;
    
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCheckboxChange = (e) => {
    setFormData(prev => ({ ...prev, defaultAddress: e.target.checked }));
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await response.json();
          
          if (data && data.address) {
            setFormData(prev => ({
              ...prev,
              city: data.address.city || data.address.town || data.address.village || data.address.county || prev.city,
              state: data.address.state || prev.state,
              country: data.address.country || prev.country,
              postalCode: data.address.postcode || prev.postalCode,
              // Attempt to piece together a reasonable street address
              line1: prev.line1 || [data.address.road, data.address.suburb].filter(Boolean).join(', ') || ''
            }));
            
            // Clear location-related errors since we just auto-filled them
            setErrors(prev => {
              const newErrors = { ...prev };
              delete newErrors.city;
              delete newErrors.state;
              delete newErrors.country;
              delete newErrors.postalCode;
              if (data.address.road || data.address.suburb) delete newErrors.line1;
              return newErrors;
            });
          }
        } catch (error) {
          console.error("Error fetching location:", error);
          alert("Failed to auto-fill location. Please try typing it manually.");
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert("Location access denied or failed. Please enter your address manually.");
        setIsLocating(false);
      },
      { timeout: 10000 }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-xl border border-muted/20 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-text">
          {initialData ? "Edit Address" : "Add New Address"}
        </h3>
        {onCancel && (
          <button type="button" onClick={onCancel} className="p-2 text-muted hover:text-text rounded-full hover:bg-muted/10 transition-colors">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="mb-6 p-4 bg-primary/5 border border-primary/20 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-full text-primary">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-medium text-text text-sm">Auto-fill Address</h4>
            <p className="text-xs text-muted">Use your current location to quickly fill city, state, and PIN.</p>
          </div>
        </div>
        <Button 
          type="button" 
          variant="outline" 
          size="sm" 
          onClick={handleGeolocation}
          disabled={isLocating}
          className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 border-primary/50 text-primary hover:bg-primary/10"
        >
          {isLocating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Navigation className="h-4 w-4" />}
          {isLocating ? "Locating..." : "Use Current Location"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Input
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={handleInputChange('fullName')}
          error={errors.fullName}
          placeholder="John Doe"
          disabled={isSubmitting}
        />
        <Input
          label="Phone Number"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleInputChange('phoneNumber')}
          error={errors.phoneNumber}
          placeholder="9876543210"
          disabled={isSubmitting}
        />
      </div>

      <div className="space-y-4 mb-4">
        <Input
          label="Address Line 1 (Street, House No.)"
          name="line1"
          value={formData.line1}
          onChange={handleInputChange('line1')}
          error={errors.line1}
          placeholder="123 Main Street"
          disabled={isSubmitting}
        />
        <Input
          label="Address Line 2 (Apartment, Suite) - Optional"
          name="line2"
          value={formData.line2}
          onChange={handleInputChange('line2')}
          error={errors.line2}
          placeholder="Apt 4B"
          disabled={isSubmitting}
        />
        <Input
          label="Landmark - Optional"
          name="landmark"
          value={formData.landmark}
          onChange={handleInputChange('landmark')}
          error={errors.landmark}
          placeholder="Near City Mall"
          disabled={isSubmitting}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Input
          label="City"
          name="city"
          value={formData.city}
          onChange={handleInputChange('city')}
          error={errors.city}
          placeholder="Mumbai"
          disabled={isSubmitting}
        />
        <Input
          label="State"
          name="state"
          value={formData.state}
          onChange={handleInputChange('state')}
          error={errors.state}
          placeholder="Maharashtra"
          disabled={isSubmitting}
        />
        <Input
          label="Postal Code (6-digit PIN)"
          name="postalCode"
          value={formData.postalCode}
          onChange={handleInputChange('postalCode')}
          error={errors.postalCode}
          placeholder="400001"
          disabled={isSubmitting}
        />
        <Input
          label="Country"
          name="country"
          value={formData.country}
          onChange={handleInputChange('country')}
          error={errors.country}
          placeholder="India"
          disabled={isSubmitting}
        />
      </div>

      <div className="flex items-center gap-2 mb-6 mt-2">
        <input
          type="checkbox"
          id="defaultAddress"
          checked={formData.defaultAddress}
          onChange={handleCheckboxChange}
          className="w-4 h-4 text-primary rounded border-muted/30 focus:ring-primary focus:ring-offset-background bg-surface"
          disabled={isSubmitting}
        />
        <label htmlFor="defaultAddress" className="text-sm font-medium text-text cursor-pointer">
          Make this my default address
        </label>
      </div>

      <div className="flex gap-3 justify-end pt-4 border-t border-muted/20">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin mx-auto" />
          ) : (
            <span className="flex items-center gap-2 justify-center">
              <Save className="h-4 w-4" />
              Save Address
            </span>
          )}
        </Button>
      </div>
    </form>
  );
}

export default AddressForm;
