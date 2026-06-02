import { createFileRoute } from "@tanstack/react-router";
import { CrudResource } from "@/components/admin/CrudResource";

export const Route = createFileRoute("/admin/testimonials")({
  component: () => (
    <CrudResource
      table="testimonials"
      title="Testimonials"
      listColumns={[
        { key: "name", label: "Name" },
        { key: "event", label: "Event" },
        { key: "rating", label: "Rating" },
        { key: "published", label: "Live" },
      ]}
      fields={[
        { key: "name", label: "Client name", required: true },
        { key: "event", label: "Event / role", required: true },
        { key: "quote", label: "Quote", required: true, type: "textarea" },
        { key: "rating", label: "Rating (1-5)", type: "number" },
        { key: "image_url", label: "Client image URL" },
        { key: "published", label: "Published", type: "boolean" },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  ),
});
