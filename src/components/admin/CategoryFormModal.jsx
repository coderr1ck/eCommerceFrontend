import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function CategoryFormModal({ isOpen, onClose, onSave }) {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', description: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm({ name: '', description: '' });
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setErrors({ name: t('nameRequired') });
      return;
    }

    try {
      setIsSubmitting(true);
      await onSave({
        name: form.name.trim(),
        description: form.description.trim(),
      });
      onClose();
    } catch (err) {
      // Error is handled by parent, we just reset submitting state
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('addCategory')}
      size="sm"
    >
      <form onSubmit={handleSubmit}>
        <Input
          label={t('categoryName')}
          value={form.name}
          onChange={(val) => setForm({ ...form, name: val })}
          error={errors.name}
          required
          disabled={isSubmitting}
        />

        <Input
          label={t('description')}
          value={form.description}
          onChange={(val) => setForm({ ...form, description: val })}
          disabled={isSubmitting}
        />

        <div className="flex gap-3 mt-6">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={onClose}
            disabled={isSubmitting}
          >
            {t('cancel')}
          </Button>
          <Button type="submit" className="flex-1" disabled={isSubmitting}>
            {isSubmitting ? t('saving') : t('create')}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
