import { MapPin, CheckCircle2, Plus, Edit2, Trash2 } from 'lucide-react';
import Button from '../ui/Button';

function AddressList({ 
  addresses = [], 
  selectedAddressId, 
  onSelect, 
  onEdit, 
  onDelete, 
  onAddNew 
}) {
  return (
    <div className="space-y-4">
      {addresses.map((address) => {
        const isSelected = selectedAddressId === address.id;
        return (
          <div 
            key={address.id}
            onClick={() => onSelect(address.id)}
            className={`relative p-5 rounded-xl border-2 transition-all cursor-pointer flex flex-col sm:flex-row gap-4 sm:items-center justify-between ${
              isSelected 
                ? 'border-primary bg-primary/5 shadow-md' 
                : 'border-muted/20 bg-surface hover:border-primary/50 hover:shadow-sm'
            }`}
          >
            {isSelected && (
              <div className="absolute -top-3 -right-3 bg-background rounded-full p-0.5">
                <CheckCircle2 className="h-6 w-6 text-primary fill-primary text-white" />
              </div>
            )}
            
            <div className="flex gap-4 items-start flex-1">
              <div className={`p-3 rounded-full shrink-0 ${isSelected ? 'bg-primary/20 text-primary' : 'bg-muted/10 text-muted'}`}>
                <MapPin className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-text">{address.fullName}</h4>
                  {address.defaultAddress && (
                    <span className="text-[10px] uppercase tracking-wider font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted mb-1">{address.phoneNumber}</p>
                <p className="text-sm text-text/80 line-clamp-2">
                  {address.line1}
                  {address.line2 && `, ${address.line2}`}
                  {address.landmark && ` (Near ${address.landmark})`}
                  <br />
                  {address.city}, {address.state} {address.postalCode}, {address.country}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button 
                onClick={(e) => { e.stopPropagation(); onEdit(address); }}
                className="p-2 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                title="Edit Address"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(address.id); }}
                className="p-2 text-muted hover:text-error hover:bg-error/10 rounded-lg transition-colors"
                title="Delete Address"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      })}

      <button 
        onClick={onAddNew}
        className="w-full p-6 rounded-xl border-2 border-dashed border-muted/30 hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-3 text-muted hover:text-primary group"
      >
        <div className="p-3 bg-muted/10 group-hover:bg-primary/20 rounded-full transition-colors">
          <Plus className="h-6 w-6" />
        </div>
        <span className="font-medium">Add New Delivery Address</span>
      </button>
    </div>
  );
}

export default AddressList;
