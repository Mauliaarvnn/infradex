"use client";

import { Eye, Pencil, Trash2, FileText } from "lucide-react";
import Link from "next/link";

import type { Documentation } from "@/types/documentation";

interface DocumentationTableProps {
  documentations: Documentation[];
  getBranchName: (branchId: string) => string;
  onEdit: (documentation: Documentation) => void;
  onDelete: (documentation: Documentation) => void;
}

const categoryLabels: Record<Documentation["category"], string> = {
  server: "Server",
  network: "Jaringan",
  security: "Keamanan",
  configuration: "Konfigurasi",
  topology: "Topologi",
  maintenance: "Pemeliharaan",
  general: "Umum",
};

const statusLabels: Record<Documentation["status"], string> = {
  draft: "Draft",
  published: "Published",
  archived: "Archived",
};

const statusStyles: Record<Documentation["status"], string> = {
  draft: "bg-amber-100 text-amber-700",
  published: "bg-emerald-100 text-emerald-700",
  archived: "bg-gray-100 text-gray-600",
};

export default function DocumentationTable({
  documentations,
  getBranchName,
  onEdit,
  onDelete,
}: DocumentationTableProps) {
  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(`${date}T00:00:00`));
  };

  if (documentations.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
          <FileText size={26} className="text-gray-400" />
        </div>

        <h3 className="mt-4 text-base font-semibold text-gray-900">
          Dokumentasi Tidak Ditemukan
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Belum ada dokumentasi yang sesuai dengan pencarian atau filter.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-5 py-4 font-semibold text-gray-600">
                Kode Dokumen
              </th>

              <th className="px-5 py-4 font-semibold text-gray-600">
                Dokumentasi
              </th>

              <th className="px-5 py-4 font-semibold text-gray-600">
                Kategori
              </th>

              <th className="px-5 py-4 font-semibold text-gray-600">
                Cabang
              </th>

              <th className="px-5 py-4 font-semibold text-gray-600">
                Tanggal
              </th>

              <th className="px-5 py-4 font-semibold text-gray-600">
                Status
              </th>

              <th className="px-5 py-4 text-center font-semibold text-gray-600">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {documentations.map((documentation) => (
              <tr
                key={documentation.id}
                className="transition hover:bg-gray-50"
              >
                <td className="px-5 py-4">
                  <span className="font-medium text-emerald-700">
                    {documentation.code}
                  </span>
                </td>

                <td className="max-w-xs px-5 py-4">
                  <p className="font-medium text-gray-900">
                    {documentation.title}
                  </p>

                  <p className="mt-1 truncate text-xs text-gray-500">
                    {documentation.description}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <span className="inline-flex rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                    {categoryLabels[documentation.category]}
                  </span>
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {getBranchName(documentation.branchId)}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                  {formatDate(documentation.documentDate)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[documentation.status]}`}
                  >
                    {statusLabels[documentation.status]}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <Link
                      href={`/documentations/${documentation.id}`}
                      title="Lihat detail"
                      aria-label={`Lihat detail ${documentation.title}`}
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={17} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => onEdit(documentation)}
                      title="Edit dokumentasi"
                      aria-label={`Edit ${documentation.title}`}
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-amber-50 hover:text-amber-700"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(documentation)}
                      title="Hapus dokumentasi"
                      aria-label={`Hapus ${documentation.title}`}
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 size={17} />
                    </button>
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