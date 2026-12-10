"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  FileText,
  Building2,
  Monitor,
  UserRound,
  Tag,
  Pencil,
} from "lucide-react";

import type { Documentation } from "@/types/documentation";

interface DocumentationDetailProps {
  documentation: Documentation;
  branchName: string;
  deviceName?: string;
  onEdit: (documentation: Documentation) => void;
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

export default function DocumentationDetail({
  documentation,
  branchName,
  deviceName,
  onEdit,
}: DocumentationDetailProps) {
  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(`${date}T00:00:00`));
  };

  const formatDateTime = (date: string) => {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-700">
            <FileText size={17} />
            <span>Manajemen Infrastruktur</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Detail Dokumentasi
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Informasi lengkap dokumentasi infrastruktur.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            href="/documentations"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <ArrowLeft size={17} />
            Kembali
          </Link>

          <button
            type="button"
            onClick={() => onEdit(documentation)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            <Pencil size={17} />
            Edit Dokumentasi
          </button>
        </div>
      </section>

      {/* Document Information */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-sm font-medium text-emerald-700">
              {documentation.code}
            </p>

            <h2 className="mt-2 text-xl font-bold text-gray-900">
              {documentation.title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {documentation.description}
            </p>
          </div>

          <span
            className={`inline-flex w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[documentation.status]}`}
          >
            {statusLabels[documentation.status]}
          </span>
        </div>

        {/* Metadata */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50">
              <Tag size={19} className="text-blue-600" />
            </div>

            <div>
              <p className="text-xs text-gray-500">Kategori</p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {categoryLabels[documentation.category]}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
              <CalendarDays size={19} className="text-emerald-600" />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Tanggal Dokumentasi
              </p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {formatDate(documentation.documentDate)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50">
              <UserRound size={19} className="text-purple-600" />
            </div>

            <div>
              <p className="text-xs text-gray-500">Penulis</p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {documentation.author}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Relations */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-base font-semibold text-gray-900">
          Informasi Infrastruktur
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Informasi cabang dan perangkat yang berkaitan dengan dokumentasi.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="flex items-center gap-2 text-gray-500">
              <Building2 size={18} />
              <span className="text-xs font-medium">Cabang</span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-900">
              {branchName}
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 p-4">
            <div className="flex items-center gap-2 text-gray-500">
              <Monitor size={18} />
              <span className="text-xs font-medium">
                Perangkat Terkait
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-900">
              {deviceName ?? "Tidak ada perangkat terkait"}
            </p>
          </div>
        </div>
      </section>

      {/* Record Information */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-base font-semibold text-gray-900">
          Informasi Pencatatan
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-gray-500">Dibuat Pada</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {formatDateTime(documentation.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Terakhir Diperbarui</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {formatDateTime(documentation.updatedAt)}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
