import { createFileRoute } from "@tanstack/react-router";
import { CrudResource } from "@/components/admin/CrudResource";

export const Route = createFileRoute("/admin/services")({
  component: () => (
    <CrudResource
      table="services"
      title="Services"
      listColumns={[
        { key: "title", label: "Title" },
        { key: "icon_name", label: "Icon" },
        { key: "published", label: "Live" },
        { key: "sort_order", label: "Order" },
      ]}
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "slug", label: "Slug", required: true, placeholder: "wedding-photography" },
        {
          key: "icon_name",
          label: "Icon name (lucide-react)",
          placeholder: "Heart, Film, Briefcase, Video, CalendarCheck, Plane, Radio, Sparkles",
        },
        { key: "short_desc", label: "Short description", required: true, type: "textarea" },
        { key: "long_desc", label: "Long description", type: "textarea" },
        { key: "hero_url", label: "Hero image URL" },
        {
          key: "packages",
          label: "Packages (JSON)",
          type: "json",
          placeholder:
            '[{"name":"Essential","price":"$3,500","features":["6h coverage","Online gallery"]}]',
        },
        {
          key: "faq",
          label: "FAQ (JSON)",
          type: "json",
          placeholder: '[{"q":"How far do you travel?","a":"Worldwide."}]',
        },
        { key: "published", label: "Published", type: "boolean" },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  ),
});
