import { createFileRoute } from "@tanstack/react-router";
import { CrudResource } from "@/components/admin/CrudResource";

export const Route = createFileRoute("/admin/pricing")({
  component: () => (
    <CrudResource
      table="pricing_plans"
      title="Pricing Plans"
      listColumns={[
        { key: "name", label: "Plan" },
        { key: "category", label: "Category" },
        { key: "price", label: "Price" },
        { key: "highlight", label: "Featured" },
        { key: "published", label: "Live" },
        { key: "sort_order", label: "Order" },
      ]}
      fields={[
        { key: "name", label: "Plan name", required: true, placeholder: "Signature Wedding" },
        { key: "tagline", label: "Tagline", placeholder: "Our most-loved coverage" },
        {
          key: "category",
          label: "Category",
          placeholder: "Weddings · Corporate · Brand Films · Commercial",
        },
        { key: "price", label: "Price (display)", required: true, placeholder: "$8,500" },
        { key: "billing_note", label: "Billing note", placeholder: "starting / per day / project" },
        {
          key: "features",
          label: "Features (JSON array of strings)",
          type: "json",
          placeholder:
            '["10 hours coverage","2 photographers","Cinematic film 5–7 min","500+ retouched photos"]',
          required: true,
        },
        { key: "cta_label", label: "Call-to-action label", placeholder: "Book Consultation" },
        { key: "highlight", label: "Highlight as 'most loved'", type: "boolean" },
        { key: "published", label: "Published", type: "boolean" },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  ),
});
