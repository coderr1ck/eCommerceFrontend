import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  ArrowLeft, UploadCloud, Crown, Trash2, SwitchCamera, Loader2
} from 'lucide-react';
import Container from '../../components/ui/Container';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import FormCard from '../../components/ui/FormCard';
import FormDivider from '../../components/ui/FormDivider';
import { useAuth } from '../../context/AuthContext';
import { useCategories } from '../../hooks/useCategories';
import { 
  getProductById, updateProduct, 
  uploadProductImage, updateProductImage, 
  setProductImagePrimary, deleteProductImage 
} from '../../services/api';

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isAuthenticated, role } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);
  const replaceInputRef = useRef(null);
  const [replacingImageId, setReplacingImageId] = useState(null);

  // Form State
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    categoryId: '',
    stock: '',
  });
  
  const { categories, fetchCategories } = useCategories();

  // Redirect if not admin
  useEffect(() => {
    if (!isAuthenticated) navigate('/login');
    else if (role !== 'ADMIN') navigate('/');
  }, [isAuthenticated, role, navigate]);

  const loadProduct = async () => {
    try {
      setIsLoading(true);
      const data = await getProductById(id);
      setProduct(data);
      
      // We must match category name to categoryId for the select box
      // Since fetchCategories might not be done yet, we handle this in another effect
    } catch (err) {
      setError(t('fetchError'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (role === 'ADMIN') {
      fetchCategories({ size: 50 });
      loadProduct();
    }
  }, [id, role]);

  // Sync form when product & categories are loaded
  useEffect(() => {
    if (product) {
      const matchedCategory = categories.find(c => c.name === product.category);
      setForm({
        name: product.name || '',
        description: product.description || '',
        price: product.price?.toString() || '',
        categoryId: matchedCategory ? matchedCategory.id : (form.categoryId || ''),
        stock: product.stock?.toString() || '',
      });
    }
    console.log(categories);
  }, [product, categories]);

  const handleUpdateDetails = async (e) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      await updateProduct(id, {
        name: form.name.trim(),
        description: form.description.trim(),
        price: parseFloat(form.price) || 0,
        categoryId: form.categoryId,
        stock: parseInt(form.stock) || 0,
      });
      await loadProduct();
      // Show success toast here if you have a toast system
    } catch (err) {
      console.error(err);
      setError(t('saveError'));
    } finally {
      setIsSaving(false);
    }
  };

  // --- Image Handlers ---

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    
    try {
      setImageLoading(true);
      await uploadProductImage(id, files);
      await loadProduct(); // Refresh images list
    } catch (err) {
      console.error('Upload error', err);
    } finally {
      setImageLoading(false);
    }
  };

  const handleDeleteImage = async (imageId) => {
    try {
      setImageLoading(true);
      await deleteProductImage(id, imageId);
      await loadProduct();
    } catch (err) {
      console.error('Delete error', err);
    } finally {
      setImageLoading(false);
    }
  };

  const handleSetPrimary = async (imageId) => {
    try {
      setImageLoading(true);
      await setProductImagePrimary(id, imageId);
      await loadProduct();
    } catch (err) {
      console.error('Primary error', err);
    } finally {
      setImageLoading(false);
    }
  };

  const handleReplaceClick = (imageId) => {
    setReplacingImageId(imageId);
    replaceInputRef.current?.click();
  };

  const handleReplaceFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !replacingImageId) return;

    try {
      setImageLoading(true);
      await updateProductImage(id, replacingImageId, file);
      await loadProduct();
    } catch (err) {
      console.error('Replace error', err);
    } finally {
      setImageLoading(false);
      setReplacingImageId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="min-h-screen bg-background py-8">
      <Container>
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate('/admin/products')} className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-text mb-1">{t('editProduct')}</h1>
            <p className="text-muted">{product.name}</p>
          </div>
        </div>

        {error && <p className="text-error mb-4">{error}</p>}

        <div className="flex flex-col gap-8">
          {/* Top Section: Form + Primary Image */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Side: Details Form */}
            <section className="lg:col-span-2 bg-surface border border-muted/20 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-text">{t('productDetails')}</h2>
                <p className="text-sm text-muted">{t('updateProductInformation')}</p>
              </div>
              
              <form onSubmit={handleUpdateDetails} className="space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label={t('productName')}
                      value={form.name}
                      onChange={(val) => setForm({ ...form, name: val })}
                      required
                    />
                    
                    <div>
                      <label className="block text-sm font-medium text-text mb-1">
                        {t('category')} <span className="text-error">*</span>
                      </label>
                      <select
                        value={form.categoryId}
                        onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                        className="w-full px-4 py-2.5 border border-muted/30 rounded-lg bg-background text-text focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors"
                        required
                      >
                        <option value="">{t('selectCategory')}</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <Input
                    label={t('description')}
                    value={form.description}
                    onChange={(val) => setForm({ ...form, description: val })}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label={t('price')}
                      type="number"
                      value={form.price}
                      onChange={(val) => setForm({ ...form, price: val })}
                      required
                    />
                    <Input
                      label={t('stock')}
                      type="number"
                      value={form.stock}
                      onChange={(val) => setForm({ ...form, stock: val })}
                      required
                    />
                  </div>
                </div>

                <div className="pt-6 flex justify-end">
                  <Button type="submit" disabled={isSaving} className="min-w-[150px]">
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : t('saveChanges')}
                  </Button>
                </div>
              </form>
            </section>

            {/* Right Side: Primary Image Preview */}
            <section className="lg:col-span-1 bg-surface border border-muted/20 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-text">{t('primaryImage')}</h2>
                <p className="text-sm text-muted">{t('primaryImageDesc') || 'This image is displayed to users.'}</p>
              </div>
              <div className="flex-1 w-full rounded-xl border border-muted/10 bg-background overflow-hidden relative flex items-center justify-center min-h-[300px]">
                {product.primaryImageUrl ? (
                  <img 
                    src={product.primaryImageUrl} 
                    alt="Primary" 
                    className="w-full h-full object-cover absolute inset-0" 
                  />
                ) : (
                  <div className="text-center p-6 text-muted">
                    <Crown className="w-12 h-12 mx-auto mb-2 opacity-20" />
                    <p className="text-sm">{t('noPrimaryImage') || 'No primary image selected'}</p>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Image Gallery Section */}
          <section className="bg-surface border border-muted/20 rounded-2xl p-6 lg:p-8 shadow-sm">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-text">{t('uploadImages')}</h2>
              <p className="text-sm text-muted">{t('uploadImagesMax') || 'Upload 0 to 10 images.'}</p>
            </div>

            <input 
              type="file" 
              multiple 
              accept="image/*" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
            />
            <input 
              type="file" 
              accept="image/*" 
              ref={replaceInputRef} 
              onChange={handleReplaceFileChange} 
              className="hidden" 
            />

            {/* Scaled down grid layout */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 auto-rows-max">
              {/* Dropzone - Spans 2x2 for prominence, but in a tighter overall grid */}
              <div 
                onClick={!imageLoading ? handleUploadClick : undefined}
                className={`col-span-2 row-span-2 border-2 border-dashed border-muted/30 rounded-xl p-4 text-center flex flex-col items-center justify-center gap-2 transition-colors aspect-square
                  ${imageLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-primary/50 hover:bg-primary/5'}`}
              >
                {imageLoading ? (
                  <Loader2 className="w-6 h-6 animate-spin text-primary" />
                ) : (
                  <>
                    <UploadCloud className="w-8 h-8 text-muted mb-1" />
                    <span className="text-sm font-semibold text-text">{t('uploadOrDrag') || 'Upload or drag'}</span>
                    <span className="text-xs text-muted max-w-[120px]">{t('maxFileSize') || 'Max file size 5MB'}</span>
                  </>
                )}
              </div>

              {/* Render Images - Smaller square tiles */}
              {product.images?.map((img) => (
                <div key={img.id} className="relative group rounded-xl overflow-hidden bg-background border border-muted/10 aspect-square">
                  <img 
                    src={img.url} 
                    alt="Product visual" 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Primary Badge */}
                  {product.primaryImageUrl === img.url && (
                    <div className="absolute top-1 left-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow-sm">
                      <Crown className="w-3 h-3" />
                    </div>
                  )}

                  {/* Hover Overlay Actions */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-wrap items-center justify-center gap-2 p-2">
                    {product.primaryImageUrl !== img.url && (
                      <button 
                        onClick={() => handleSetPrimary(img.id)}
                        className="p-1.5 bg-white/40 hover:bg-primary backdrop-blur-md rounded-full text-white transition-all transform hover:scale-110 shadow-lg"
                        title={t('setPrimary')}
                        disabled={imageLoading}
                      >
                        <Crown className="w-5 h-5 drop-shadow-lg" />
                      </button>
                    )}
                    <button 
                      onClick={() => handleReplaceClick(img.id)}
                      className="p-1.5 bg-white/40 hover:bg-blue-500 backdrop-blur-md rounded-full text-white transition-all transform hover:scale-110 shadow-lg"
                      title={t('replace')}
                      disabled={imageLoading}
                    >
                      <SwitchCamera className="w-5 h-5 drop-shadow-lg" />
                    </button>
                    {product.primaryImageUrl !== img.url && (
                      <button 
                        onClick={() => handleDeleteImage(img.id)}
                        className="p-1.5 bg-white/40 hover:bg-error backdrop-blur-md rounded-full text-white transition-all transform hover:scale-110 shadow-lg"
                        title={t('delete')}
                        disabled={imageLoading}
                      >
                        <Trash2 className="w-5 h-5 drop-shadow-lg" />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Empty Placeholders */}
              {Array.from({ length: Math.max(0, 9 - (product.images?.length || 0)) }).map((_, i) => (
                <div key={`empty-${i}`} className="rounded-xl border border-muted/10 bg-muted/5 aspect-square hidden lg:block"></div>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
