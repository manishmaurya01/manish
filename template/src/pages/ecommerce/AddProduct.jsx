import { useNavigate } from "react-router-dom";
import { ArrowLeft, ImagePlus, PackagePlus, Save, Tag } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PageHeader from "../../components/ui/PageHeader";
import FormField from "../../components/ui/FormField";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
import { showToast } from "../../utils/toast";

const schema = z.object({
  name: z.string().min(3, "Product name is required"),
  sku: z.string().min(3, "Add a unique SKU"),
  category: z.enum(["Electronics", "Fashion", "Home", "Beauty", "Sports"]),
  price: z.coerce.number().positive("Price must be greater than zero"),
  compareAt: z.coerce.number().optional(),
  stock: z.coerce.number().int().min(0, "Stock cannot be negative"),
  description: z.string().min(10, "Add a short description"),
  status: z.enum(["Draft", "Active", "Low stock", "Out of stock"]),
  featured: z.boolean().optional(),
});

const categories = ["Electronics", "Fashion", "Home", "Beauty", "Sports"];

export default function AddProduct() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      category: "Electronics",
      status: "Draft",
      stock: 25,
      price: 89,
      featured: true,
    },
  });

  const name = watch("name") || "New product";
  const price = Number(watch("price")) || 0;
  const category = watch("category") || "Electronics";
  const stock = Number(watch("stock")) || 0;
  const status = watch("status") || "Draft";

  async function onSubmit(values) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    showToast.success("Product created", {
      description: `${values.name} was saved as ${values.status.toLowerCase()} (demo).`,
    });
    navigate("/ecommerce/products");
  }

  return (
    <div>
      <PageHeader
        eyebrow="Ecommerce"
        title="Add a product"
        subtitle="Create a new catalogue item with pricing, inventory and presentation details."
        actions={<button type="button" className="btn btn-outline btn-sm" onClick={() => navigate("/ecommerce/products")}><ArrowLeft size={15} /> Back to products</button>}
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid-2-1">
          <div className="stack">
            <Card>
              <CardHeader title="Product details" subtitle="The information customers will see." />
              <div className="card-body">
                <div className="form-grid">
                  <div className="full">
                    <FormField label="Product name" htmlFor="p-name" error={errors.name?.message}>
                      <input id="p-name" className={`input ${errors.name ? "error" : ""}`} placeholder="Orbit Wireless Headphones" {...register("name")} />
                    </FormField>
                  </div>
                  <FormField label="SKU" htmlFor="p-sku" error={errors.sku?.message} hint="Unique internal reference">
                    <input id="p-sku" className={`input ${errors.sku ? "error" : ""}`} placeholder="ORB-101" {...register("sku")} />
                  </FormField>
                  <FormField label="Category" htmlFor="p-category" error={errors.category?.message}>
                    <select id="p-category" className="select" {...register("category")}>
                      {categories.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </FormField>
                  <div className="full">
                    <FormField label="Description" htmlFor="p-description" error={errors.description?.message}>
                      <textarea id="p-description" className={`textarea ${errors.description ? "error" : ""}`} rows={4} placeholder="Describe the product, materials and key benefits…" {...register("description")} />
                    </FormField>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Pricing & inventory" subtitle="Set the selling price and track stock." />
              <div className="card-body">
                <div className="form-grid">
                  <FormField label="Price" htmlFor="p-price" error={errors.price?.message}>
                    <div className="input-icon-wrap">
                      <span>$</span>
                      <input id="p-price" type="number" step="0.01" className={`input ${errors.price ? "error" : ""}`} {...register("price")} />
                    </div>
                  </FormField>
                  <FormField label="Compare at" htmlFor="p-compare" hint="Optional original price" error={errors.compareAt?.message}>
                    <div className="input-icon-wrap">
                      <span>$</span>
                      <input id="p-compare" type="number" step="0.01" className="input" placeholder="0.00" {...register("compareAt")} />
                    </div>
                  </FormField>
                  <FormField label="Stock quantity" htmlFor="p-stock" error={errors.stock?.message}>
                    <input id="p-stock" type="number" className={`input ${errors.stock ? "error" : ""}`} {...register("stock")} />
                  </FormField>
                  <FormField label="Status" htmlFor="p-status" error={errors.status?.message}>
                    <select id="p-status" className="select" {...register("status")}>
                      {["Draft", "Active", "Low stock", "Out of stock"].map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </FormField>
                  <div className="full">
                    <label className="check">
                      <input type="checkbox" {...register("featured")} />
                      Feature this product on the storefront
                    </label>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Media" subtitle="Drag and drop a product image placeholder." />
              <div className="card-body">
                <div className="dropzone product-drop">
                  <ImagePlus size={24} />
                  <div>
                    <strong className="text-sm">Drop images here</strong>
                    <p className="text-xs muted">PNG or JPG · up to 5 MB per file</p>
                  </div>
                  <label className="btn btn-outline btn-sm">
                    Browse
                    <input type="file" hidden accept="image/*" onChange={() => showToast.info("Image selected", { description: "Image uploads are mocked in this demo." })} />
                  </label>
                </div>
              </div>
            </Card>

            <div className="row gap-10">
              <button type="submit" className="btn" disabled={isSubmitting}>
                {isSubmitting ? <span className="spinner light" /> : <><Save size={15} /> Save product</>}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => showToast.success("Draft saved", { description: "The product draft was stored (demo)." })}>
                Save as draft
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => navigate("/ecommerce/products")}>Cancel</button>
            </div>
          </div>

          <div className="stack">
            <Card>
              <CardHeader title="Live preview" subtitle="How the listing card will appear" />
              <div className="card-body">
                <div className="product-preview">
                  <span className="product-preview-media"><PackagePlus size={30} /></span>
                  <div className="row-between mt-16">
                    <span className="text-xs muted">{category}</span>
                    <Badge tone={status === "Active" ? "success" : status === "Draft" ? "info" : "warning"}>{status}</Badge>
                  </div>
                  <h3>{name}</h3>
                  <div className="price-line">
                    <strong>${price.toFixed(2)}</strong>
                    <span className="text-xs muted">{stock} in stock</span>
                  </div>
                  <div className="row gap-6 mt-12">
                    <Avatar name="Nexora Store" size="sm" />
                    <span className="text-xs muted">Sold by Nexora Store</span>
                  </div>
                </div>
                <div className="divider my-16" />
                <div className="stack">
                  {[
                    ["Catalogue visibility", "Public"],
                    ["Shipping", "Calculated at checkout"],
                    ["Tax", "Standard rate"],
                  ].map(([label, value]) => (
                    <div className="row-between" key={label}>
                      <span className="text-xs muted">{label}</span>
                      <strong className="text-xs">{value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="card-dark">
              <div className="card-body">
                <span className="badge badge-info"><Tag size={12} /> Merchandising tip</span>
                <h3 className="mt-12" style={{ fontSize: "1rem" }}>Price with intent</h3>
                <p className="mt-8" style={{ color: "#aab5d0", fontSize: "0.8125rem" }}>
                  Products with a compare-at price convert better when the
                  discount is between 15% and 30%. Anything higher reads as a
                  clearance item.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
