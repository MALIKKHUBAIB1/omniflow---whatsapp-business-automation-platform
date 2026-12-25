'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import {
  ShoppingBag,
  Plus,
  RefreshCw,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  ExternalLink,
  X,
  MessageSquare
} from 'lucide-react';

export const CatalogView: React.FC = () => {
  const { products, addProduct, deleteProduct, showConfirm, addToast } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  // New product form
  const [name, setName] = useState('');
  const [price, setPrice] = useState(1999);
  const [sku, setSku] = useState('APX-NEW-01');
  const [inventory, setInventory] = useState(50);
  const [category, setCategory] = useState('Accessories');
  const [description, setDescription] = useState('');

  const handleSyncShopify = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      addToast('Shopify Catalog Synced', '142 products updated with real-time stock levels', 'success');
    }, 1200);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addProduct({
      name: name.trim(),
      price: Number(price),
      sku: sku.trim(),
      inventory: Number(inventory),
      category,
      status: Number(inventory) > 10 ? 'In Stock' : Number(inventory) > 0 ? 'Low Stock' : 'Out of Stock',
      image: products[0].image, // default to high quality generated image
      description: description.trim() || 'Premium electronics collection item.'
    });

    setShowAddModal(false);
    setName('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-emerald-600" />
            WhatsApp Commerce & Product Catalog
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Publish products to WhatsApp Native Catalog and sync orders directly with Shopify & WooCommerce.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Sync Shopify */}
          <button
            onClick={handleSyncShopify}
            disabled={isSyncing}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors shadow-2xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>Sync Shopify / Woo</span>
          </button>

          {/* Add Product */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(prod => (
          <div
            key={prod.id}
            className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between group hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
          >
            <div>
              {/* Product Image */}
              <div className="relative aspect-4/3 bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <img
                  src={prod.image}
                  alt={prod.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
                <span
                  className={`absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-semibold backdrop-blur-md shadow-xs ${
                    prod.status === 'In Stock'
                      ? 'bg-emerald-600/90 text-white'
                      : prod.status === 'Low Stock'
                      ? 'bg-amber-600/90 text-white'
                      : 'bg-rose-600/90 text-white'
                  }`}
                >
                  {prod.status}
                </span>
              </div>

              {/* Product Info */}
              <div className="p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                    {prod.category}
                  </span>
                  <span className="font-mono text-[11px] text-neutral-400">{prod.sku}</span>
                </div>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 line-clamp-1">
                  {prod.name}
                </h3>
                <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                  {prod.description}
                </p>
                <div className="pt-2 flex items-baseline justify-between">
                  <span className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400">
                    ₹{prod.price.toLocaleString()}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">
                    {prod.inventory} units available
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-3 border-t border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/60 flex items-center justify-between">
              <button
                onClick={() => setPreviewProduct(prod)}
                className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>WhatsApp Preview</span>
              </button>

              <button
                onClick={() => {
                  showConfirm(
                    `Remove "${prod.name}"`,
                    'Are you sure you want to remove this item from your WhatsApp catalog?',
                    () => deleteProduct(prod.id),
                    true
                  );
                }}
                className="p-1.5 text-neutral-400 hover:text-rose-600 rounded"
                title="Delete product"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* WhatsApp Product Preview Modal */}
      {previewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl flex flex-col items-center">
            <div className="w-full flex justify-between items-center pb-3 border-b border-neutral-200 dark:border-neutral-800 mb-4">
              <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                WhatsApp In-Chat Product Card
              </h3>
              <button onClick={() => setPreviewProduct(null)} className="text-neutral-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* In-Chat Card Mockup */}
            <div className="w-full bg-[#DCF8C6] dark:bg-emerald-950/40 p-3 rounded-2xl rounded-tr-xs border border-emerald-200 dark:border-emerald-900 text-xs shadow-md">
              <img
                src={previewProduct.image}
                alt={previewProduct.name}
                className="w-full aspect-4/3 object-cover rounded-xl mb-2"
              />
              <h4 className="font-bold text-neutral-900 dark:text-neutral-100">
                {previewProduct.name}
              </h4>
              <p className="text-emerald-700 dark:text-emerald-300 font-bold font-mono text-sm mt-0.5">
                ₹{previewProduct.price.toLocaleString()}
              </p>
              <p className="text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-2">
                {previewProduct.description}
              </p>

              <div className="mt-3 space-y-1.5">
                <div className="w-full p-2 bg-white dark:bg-neutral-800 text-emerald-600 font-semibold rounded-xl text-center shadow-2xs border border-neutral-200/40">
                  View Product in Catalog
                </div>
                <div className="w-full p-2 bg-emerald-600 text-white font-semibold rounded-xl text-center shadow-2xs">
                  Buy Now via WhatsApp UPI
                </div>
              </div>
            </div>

            <button
              onClick={() => setPreviewProduct(null)}
              className="mt-5 px-4 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                Add Catalog Product
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-neutral-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Product Title *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Apex Studio Headphones"
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Price (INR) *
                  </label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 font-mono bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    SKU Identifier
                  </label>
                  <input
                    type="text"
                    value={sku}
                    onChange={e => setSku(e.target.value)}
                    className="w-full px-3 py-2 font-mono bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Inventory Stock
                  </label>
                  <input
                    type="number"
                    value={inventory}
                    onChange={e => setInventory(Number(e.target.value))}
                    className="w-full px-3 py-2 font-mono bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Key features and specifications..."
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl outline-none resize-none"
                />
              </div>

              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs"
                >
                  Save to WhatsApp Catalog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};