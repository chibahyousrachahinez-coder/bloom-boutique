"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { createProduct, updateProduct, deleteProduct, updateStock } from "@/actions/product-actions";
import { UploadButton } from "@/lib/uploadthing";
import { Plus, Pencil, Trash2, Minus } from "lucide-react";
import { toast } from "sonner";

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

  const handleStock = async (id: string, delta: number, name: string) => {
    const result = await updateStock(id, delta);
    if (result && "stock" in result) {
      toast.success(`Stock updated`, { description: `${name}: ${result.stock} units` });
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

      <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/30 text-left">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                <td className="px-4 py-3 font-medium">
                  {product.name}
                  {product.featured && <Badge variant="secondary" className="ml-2 text-[10px]">Featured</Badge>}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{product.category.name}</td>
                <td className="px-4 py-3 font-semibold text-blush-dark">{formatPrice(product.price)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleStock(product.id, -1, product.name)}>
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className={`w-8 text-center font-semibold ${product.stock <= 5 ? "text-red-500" : ""}`}>
                      {product.stock}
                    </span>
                    <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleStock(product.id, 1, product.name)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                    {product.stock === 0 && <Badge variant="destructive" className="text-[10px]">Out of stock</Badge>}
                    {product.stock > 0 && product.stock <= 5 && <Badge className="text-[10px] bg-orange-100 text-orange-700">Low</Badge>}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(product)} title="Edit">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)} title="Delete">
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
