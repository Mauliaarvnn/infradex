import {
  Files,
  CheckCircle2,
  FilePenLine,
  Archive,
} from "lucide-react";

import type { Documentation } from "@/types/documentation";

interface DocumentationStatsProps {
  documentations: Documentation[];
}

export default function DocumentationStats({
  documentations,
}: DocumentationStatsProps) {
  const totalDocuments = documentations.length;

  const publishedDocuments = documentations.filter(
    (documentation) => documentation.status === "published"
  ).length;

  const draftDocuments = documentations.filter(
    (documentation) => documentation.status === "draft"
  ).length;

  const archivedDocuments = documentations.filter(
    (documentation) => documentation.status === "archived"
  ).length;

  const stats = [
    {
      label: "Total Dokumen",
      value: totalDocuments,
      icon: Files,
      iconColor: "text-blue-600",
      iconBackground: "bg-blue-100",
    },
    {
      label: "Published",
      value: publishedDocuments,
      icon: CheckCircle2,
      iconColor: "text-emerald-600",
      iconBackground: "bg-emerald-100",
    },
    {
      label: "Draft",
      value: draftDocuments,
      icon: FilePenLine,
      iconColor: "text-amber-600",
      iconBackground: "bg-amber-100",
    },
    {
      label: "Archived",
      value: archivedDocuments,
      icon: Archive,
      iconColor: "text-gray-600",
      iconBackground: "bg-gray-100",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.label}
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBackground}`}
              >
                <Icon size={22} className={stat.iconColor} />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}