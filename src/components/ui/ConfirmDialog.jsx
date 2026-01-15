import { AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Modal from './Modal';
import Button from './Button';

function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText,
  cancelText,
  variant = 'danger', // 'danger' | 'warning'
  isLoading = false,
}) {
  const { t } = useTranslation();

  const variantStyles = {
    danger: {
      icon: 'text-error',
      iconBg: 'bg-error/10',
      button: 'bg-error hover:bg-error/90',
    },
    warning: {
      icon: 'text-yellow-500',
      iconBg: 'bg-yellow-500/10',
      button: 'bg-yellow-500 hover:bg-yellow-600',
    },
  };

  const styles = variantStyles[variant];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" showCloseButton={false}>
      <div className="flex flex-col items-center text-center">
        {/* Icon */}
        <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${styles.iconBg} mb-4`}>
          <AlertTriangle className={`h-6 w-6 ${styles.icon}`} />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-text mb-2">
          {title || t('confirmDelete')}
        </h3>

        {/* Message */}
        <p className="text-sm text-muted mb-6">
          {message || t('confirmDeleteMessage')}
        </p>

        {/* Actions */}
        <div className="flex gap-3 w-full">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelText || t('cancel')}
          </Button>
          <Button
            className={`flex-1 text-white ${styles.button}`}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? t('deleting') : (confirmText || t('delete'))}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
