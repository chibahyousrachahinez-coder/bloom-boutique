"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/utils";
import { createProduct, updateProduct, deleteProduct } from "@/actions/product-actions";
import { UploadButton } from "@/lib/uploadthing";
import { Plus, Pencil, Trash2 } from "lucide-react";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  featured: boolean;
  images: string[];
  categoryId: string;
  category: { name: string };
};

type Category = { id: string; name: string; slug: string };

export function AdminProductsClient({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [images, setImages] = useState<string[]>([]);

  const resetForm = () => {
    setShowForm(false);
    setEditing(null);
    setImages([]);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("images", images.join(", "));
    if (editing) {
      formData.set("id", editing.id);
      await updateProduct(formData);
    } else {
      await createProduct(formData);
    }
    resetForm();
    window.location.reload();
  };

  const handleEdit = (product: Product) => {
    setEditing(product);
    setImages(product.images);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this product?")) {
      await deleteProduct(id);
      window.location.reload();
    }
  };

  return (
    <div className="mt-8">
      <Button onClick={() => { resetForm(); setShowForm(true); }}>
        <Plus className="h-4 w-4" /> Add Product
      </Button>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-6">
          <h2 className="font-serif text-xl">{editing ? "Edit Product" : "New Product"}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Name</Label>
              <Input name="name" defaultValue={editing?.name} required className="mt-1" />
            </div>
            <div>
              <Label>Category</Label>
              <select name="categoryId" defaultValue={editing?.categoryId} required className="mt-1 w-full rounded-2xl border border-border bg-card px-3 py-2 text-sm">
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <Label>Price</Label>
              <Input name="price" type="number" step="0.01" defaultValue={editing?.price} required className="mt-1" />
            </div>
            <div>
              <Label>Compare At Price</Label>
              <Input name="compareAtPrice" type="number" step="0.01" defaultValue={editing?.compareAtPrice ?? ""} className="mt-1" />
            </div>
            <div>
              <Label>Stock</Label>
              <Input name="stock" type="number" defaultValue={editing?.stock ?? 0} required className="mt-1" />
            </div>
            <div className="flex items-end gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="featured" defaultChecked={editing?.featured} />
                Featured
              </label>
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <textarea name="description" defaultValue={editing?.description} required rows={3} className="mt-1 w-full rounded-2xl border border-border bg-card px-3 py-2 text-sm" />
          </div>
          <div>
            <Label>Images</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {images.map((url, i) => (
                <span key={i} className="rounded-lg bg-muted px-2 py-1 text-xs">{url.slice(0, 40)}...</span>
              ))}
            </div>
            <UploadButton
              endpoint="productImage"
              onClientUploadComplete={(res) => {
                setImages((prev) => [...prev, ...res.map((f) => f.url)]);
              }}
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit">{editing ? "Update" : "Create"}</Button>
            <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>
          </div>
        </form>
      )}

      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="pb-3 pr-4">Name</th>
              <th className="pb-3 pr-4">Category</th>
              <th className="pb-3 pr-4">Price</th>
              <th className="pb-3 pr-4">Stock</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-border/50">
                <td className="py-3 pr-4 font-medium">{product.name}</td>
                <td className="py-3 pr-4 text-muted-foreground">{product.category.name}</td>
                <td className="py-3 pr-4">{formatPrice(product.price)}</td>
                <td className="py-3 pr-4">{product.stock}</td>
                <td className="py-3">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(product)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
