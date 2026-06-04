import { createFileRoute } from "@tanstack/react-router";
import { CrudResource } from "@/components/admin/CrudResource";
import { PROJECT_CATEGORIES } from "@/lib/project-categories";

export const Route = createFileRoute("/admin/projects")({
  component: () => (
    <CrudResource
      table="projects"
      title="Projects"
      folderKey="slug"
      categoryKey="category"
      listColumns={[
        { key: "title", label: "Title" },
        { key: "category", label: "Category" },
        { key: "location", label: "Location" },
        { key: "gallery_urls", label: "Photos" },
        { key: "featured", label: "Featured" },
        { key: "published", label: "Live" },
        { key: "sort_order", label: "Order" },
      ]}
      fields={[
        { key: "title", label: "Title", required: true },
        {
          key: "slug",
          label: "Folder name (url-friendly, unique)",
          required: true,
          placeholder: "aurelia-james-lake-como",
          help: "This is also the folder photos are uploaded into and the public URL.",
        },
        {
          key: "category",
          label: "Category",
          type: "select",
          required: true,
          placeholder: "Choose category…",
          options: [...PROJECT_CATEGORIES],
        },
        { key: "location", label: "Location" },
        { key: "date_text", label: "Date (display)" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "cover_url", label: "Cover photo", type: "image", required: true },
        {
          key: "gallery_urls",
          label: "Photo gallery (folder)",
          type: "images",
          help: "Upload many photos at once — they live in the project's folder.",
        },
        { key: "video_url", label: "Video embed URL (Vimeo/YouTube)" },
        { key: "featured", label: "Featured on homepage", type: "boolean" },
        { key: "published", label: "Published", type: "boolean" },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  ),
});
