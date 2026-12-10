
"use client";

import { useState } from "react";
import {
  FileText,
  Plus,
  Search,
  RotateCcw,
  SlidersHorizontal,
  AlertTriangle,
  Trash2,
  X,
} from "lucide-react";

import AppShell from "@/components/layout/AppShell";

import DocumentationStats from "@/components/documentations/DocumentationStats";
import DocumentationTable from "@/components/documentations/DocumentationTable";
import DocumentationForm from "@/components/documentations/DocumentationForm";

import { useDocumentations } from "@/components/providers/DocumentationProvider";
import { useBranches } from "@/components/providers/BranchProvider";
import { useDevices } from "@/components/providers/DeviceProvider";

import type { Documentation } from "@/types/documentation";
import type {
  DocumentationCategory,
  DocumentationRecordStatus,
} from "@/types/documentation";

type DocumentationFormData = Omit<
  Documentation,
  "id" | "createdAt" | "updatedAt"
>;

export default function DocumentationsPage() {
  const { documentations, setDocumentations } = useDocumentations();
  const { branches } = useBranches();
  const { devices } = useDevices();

  // Form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedDocumentation, setSelectedDocumentation] =
    useState<Documentation | null>(null);
  const [documentationToDelete, setDocumentationToDelete] =
    useState<Documentation | null>(null);

  // Search dan filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    DocumentationCategory | "all"
  >("all");
  const [selectedStatus, setSelectedStatus] = useState<
    DocumentationRecordStatus | "all"
  >("all");
  const [selectedBranch, setSelectedBranch] = useState("all");

  // Menghasilkan kode dokumentasi berikutnya
  const getNextDocumentationCode = () => {
    const highestNumber = documentations.reduce(
      (max, documentation) => {
        const match = documentation.code.match(/^DOC(\d+)$/i);
        const number = match ? Number(match[1]) : 0;

        return Math.max(max, number);
      },
      0
    );

    return `DOC${String(highestNumber + 1).padStart(3, "0")}`;
  };

  // Menambahkan dokumentasi
  const handleAddDocumentation = (formData: DocumentationFormData) => {
    const timestamp = new Date().toISOString();

    const newDocumentation: Documentation = {
      ...formData,
      id: `documentation-${Date.now()}`,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    setDocumentations((currentDocumentations) => [
      ...currentDocumentations,
      newDocumentation,
    ]);

    setIsFormOpen(false);
  };

  // Membuka form edit
  const handleEditDocumentation = (documentation: Documentation) => {
    setSelectedDocumentation(documentation);
    setIsFormOpen(true);
  };

  // Memperbarui dokumentasi
  const handleUpdateDocumentation = (formData: DocumentationFormData) => {
    if (!selectedDocumentation) return;

    setDocumentations((currentDocumentations) =>
      currentDocumentations.map((documentation) =>
        documentation.id === selectedDocumentation.id
          ? {
              ...documentation,
              ...formData,
              code: documentation.code,
              updatedAt: new Date().toISOString(),
            }
          : documentation
      )
    );

    setSelectedDocumentation(null);
    setIsFormOpen(false);
  };

  // Menutup form tambah/edit
  const handleCloseForm = () => {
    setSelectedDocumentation(null);
    setIsFormOpen(false);
  };

  // Membuka modal konfirmasi hapus
  const handleDeleteDocumentation = (documentation: Documentation) => {
    setDocumentationToDelete(documentation);
  };

  // Menghapus dokumentasi
  const handleConfirmDelete = () => {
    if (!documentationToDelete) return;

    setDocumentations((currentDocumentations) =>
      currentDocumentations.filter(
        (documentation) =>
          documentation.id !== documentationToDelete.id
      )
    );

    setDocumentationToDelete(null);
  };

  // Mendapatkan nama cabang
  const getBranchName = (branchId: string) => {
    return (
      branches.find((branch) => branch.id === branchId)?.name ??
      "Cabang Tidak Ditemukan"
    );
  };

  // Filter dokumentasi berdasarkan pencarian dan pilihan filter
  const filteredDocumentations = documentations.filter(
    (documentation) => {
      const keyword = searchQuery.trim().toLowerCase();

      const searchableValues = [
        documentation.code,
        documentation.title,
        documentation.description,
        documentation.author,
        getBranchName(documentation.branchId),
      ];

      const matchesSearch = searchableValues.some((value) =>
        value.toLowerCase().includes(keyword)
      );

      const matchesCategory =
        selectedCategory === "all" ||
        documentation.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "all" ||
        documentation.status === selectedStatus;

      const matchesBranch =
        selectedBranch === "all" ||
        documentation.branchId === selectedBranch;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesBranch
      );
    }
  );

  // Reset seluruh pencarian dan filter
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedStatus("all");
    setSelectedBranch("all");
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCategory !== "all" ||
    selectedStatus !== "all" ||
    selectedBranch !== "all";

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Page Heading */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-700">
              <FileText size={17} />
              <span>Manajemen Infrastruktur</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900">
              Dokumentasi Infrastruktur
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Kelola dan pantau dokumentasi server, jaringan, keamanan,
              serta konfigurasi infrastruktur.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedDocumentation(null);
              setIsFormOpen(true);
            }}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            <Plus size={18} />
            Tambah Dokumentasi
          </button>
        </section>

        {/* Documentation Statistics */}
        <DocumentationStats documentations={documentations} />

        {/* Search and Filter */}
        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-4 flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-emerald-700" />

            <h2 className="font-semibold text-gray-900">
              Pencarian dan Filter
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Search Input */}
            <div className="lg:col-span-2">
              <label
                htmlFor="documentation-search"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Cari Dokumentasi
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="documentation-search"
                  type="text"
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  placeholder="Kode, judul, deskripsi, penulis..."
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label
                htmlFor="documentation-category-filter"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Kategori Dokumentasi
              </label>

              <select
                id="documentation-category-filter"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(
                    event.target.value as DocumentationCategory | "all"
                  )
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="all">Semua Kategori</option>
                <option value="server">Server</option>
                <option value="network">Jaringan</option>
                <option value="security">Keamanan</option>
                <option value="configuration">Konfigurasi</option>
                <option value="topology">Topologi</option>
                <option value="maintenance">Pemeliharaan</option>
                <option value="general">Umum</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label
                htmlFor="documentation-status-filter"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Status Dokumentasi
              </label>

              <select
                id="documentation-status-filter"
                value={selectedStatus}
                onChange={(event) =>
                  setSelectedStatus(
                    event.target.value as DocumentationRecordStatus | "all"
                  )
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="all">Semua Status</option>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            {/* Branch Filter */}
            <div>
              <label
                htmlFor="documentation-branch-filter"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Cabang
              </label>

              <select
                id="documentation-branch-filter"
                value={selectedBranch}
                onChange={(event) =>
                  setSelectedBranch(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="all">Semua Cabang</option>

                {branches.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="mt-4 flex flex-col justify-between gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center">
            <p className="text-sm text-gray-500">
              Menampilkan{" "}
              <span className="font-semibold text-gray-900">
                {filteredDocumentations.length}
              </span>{" "}
              dari{" "}
              <span className="font-semibold text-gray-900">
                {documentations.length}
              </span>{" "}
              dokumentasi
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center justify-center gap-2 text-sm font-medium text-gray-600 transition hover:text-emerald-700"
              >
                <RotateCcw size={15} />
                Reset Filter
              </button>
            )}
          </div>
        </section>

        {/* Documentation Table */}
        <DocumentationTable
          documentations={filteredDocumentations}
          getBranchName={getBranchName}
          onEdit={handleEditDocumentation}
          onDelete={handleDeleteDocumentation}
        />

        {/* Add / Edit Documentation Modal */}
        {isFormOpen && (
          <DocumentationForm
            key={selectedDocumentation?.id ?? "new-documentation"}
            initialCode={
              selectedDocumentation?.code ??
              getNextDocumentationCode()
            }
            initialData={selectedDocumentation}
            branches={branches}
            devices={devices}
            onClose={handleCloseForm}
            onSubmit={
              selectedDocumentation
                ? handleUpdateDocumentation
                : handleAddDocumentation
            }
          />
        )}

        {/* Delete Confirmation Modal */}
        {documentationToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-documentation-title"
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                  <AlertTriangle
                    size={24}
                    className="text-red-600"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setDocumentationToDelete(null)}
                  aria-label="Tutup modal"
                  className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-5">
                <h2
                  id="delete-documentation-title"
                  className="text-lg font-semibold text-gray-900"
                >
                  Hapus Dokumentasi?
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Apakah kamu yakin ingin menghapus dokumentasi berikut?
                  Tindakan ini tidak dapat dibatalkan.
                </p>
              </div>

              <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-900">
                  {documentationToDelete.title}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Kode Dokumen: {documentationToDelete.code}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {getBranchName(documentationToDelete.branchId)}
                </p>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setDocumentationToDelete(null)}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Batal
                </button>

                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  <Trash2 size={16} />
                  Ya, Hapus Dokumentasi
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
