import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function ProductFormModal({ isOpen, onClose, product, categories, onSave }) {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    categoryId: '',
    stock: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (product) {
        const matchedCategory = categories.find(cat => cat.name === product.category);
        setForm({
          name: product.name || '',
          description: product.description || '',
          price: product.price?.toString() || '',
          categoryId: matchedCategory?.id || '',
          stock: product.stock?.toString() || '',
        });
      } else {
        setForm({ name: '', description: '', price: '', categoryId: '', stock: '' });
      }
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isOpen, product, categories]);

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = t('nameRequired');
    if (!form.categoryId) newErrors.categoryId = t('categoryRequired');
    if (form.price && isNaN(parseFloat(form.price))) {
      newErrors.price = t('invalidPrice');
    }
    if (form.stock && isNaN(parseInt(form.stock))) {
      newErrors.stock = t('invalidStock');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setIsSubmitting(true);
      const data = {
        name: form.name.trim(),
        description: form.description.trim(),
        price: form.price ? parseFloat(form.price) : 0,
        categoryId: form.categoryId,
        stock: form.stock ? parseInt(form.stock) : 0,
      };

      await onSave(data, product?.id);
    } catch (err) {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product ? t('editProduct') : t('addProduct')}
      size="md"
    >
      <form onSubmit={handleSubmit}>
        <Input
          label={t('productName')}
          value={form.name}
          onChange={(val) => setForm({ ...form, name: val })}
          error={errors.name}
          required
          disabled={isSubmitting}
        />

        <div className="mb-4">
          <label className="block text-sm font-medium text-text mb-1">
            {t('category')} <span className="text-error">*</span>
          </label>
          <select
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="w-full px-3 py-2 border border-muted/30 rounded-lg bg-background text-text focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            disabled={isSubmitting}
          >
            <option value="">{t('selectCategory')}</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <p className="mt-1 text-sm text-error">{errors.categoryId}</p>
          )}
        </div>

        <Input
          label={t('description')}
          value={form.description}
          onChange={(val) => setForm({ ...form, description: val })}
          disabled={isSubmitting}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label={t('price')}
            type="number"
            value={form.price}
            onChange={(val) => setForm({ ...form, price: val })}
            error={errors.price}
            disabled={isSubmitting}
          />
          <Input
            label={t('stock')}
            type="number"
            value={form.stock}
            onChange={(val) => setForm({ ...form, stock: val })}
            error={errors.stock}
            disabled={isSubmitting}
          />
        </div>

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
            {isSubmitting ? t('saving') : product ? t('update') : t('create')}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
