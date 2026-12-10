
"use client";

import { useState, type FormEvent } from "react";
import { X, FileText } from "lucide-react";

import type { Branch } from "@/types/branch";
import type { Device } from "@/types/device";
import type {
  Documentation,
  DocumentationCategory,
  DocumentationRecordStatus,
} from "@/types/documentation";

type DocumentationFormData = Omit<
  Documentation,
  "id" | "createdAt" | "updatedAt"
>;

interface DocumentationFormProps {
  initialCode: string;
  initialData: Documentation | null;
  branches: Branch[];
  devices: Device[];
  onClose: () => void;
  onSubmit: (formData: DocumentationFormData) => void;
}

const categoryOptions: {
  value: DocumentationCategory;
  label: string;
}[] = [
  { value: "server", label: "Server" },
  { value: "network", label: "Jaringan" },
  { value: "security", label: "Keamanan" },
  { value: "configuration", label: "Konfigurasi" },
  { value: "topology", label: "Topologi" },
  { value: "maintenance", label: "Pemeliharaan" },
  { value: "general", label: "Umum" },
];

const statusOptions: {
  value: DocumentationRecordStatus;
  label: string;
}[] = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
];

const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function DocumentationForm({
  initialCode,
  initialData,
  branches,
  devices,
  onClose,
  onSubmit,
}: DocumentationFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [category, setCategory] = useState<DocumentationCategory>(
    initialData?.category ?? "general"
  );
  const [description, setDescription] = useState(
    initialData?.description ?? ""
  );
  const [branchId, setBranchId] = useState(
    initialData?.branchId ?? branches[0]?.id ?? ""
  );
  const [deviceId, setDeviceId] = useState(
    initialData?.deviceId ?? ""
  );
  const [documentDate, setDocumentDate] = useState(
    initialData?.documentDate ?? getTodayDate()
  );
  const [author, setAuthor] = useState(
    initialData?.author ?? ""
  );
  const [status, setStatus] = useState<DocumentationRecordStatus>(
    initialData?.status ?? "draft"
  );

  const availableDevices = devices.filter(
    (device) => device.branchId === branchId
  );

  const handleBranchChange = (newBranchId: string) => {
    setBranchId(newBranchId);
    setDeviceId("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData: DocumentationFormData = {
      code: initialCode,
      title: title.trim(),
      category,
      description: description.trim(),
      branchId,
      deviceId: deviceId || undefined,
      documentDate,
      author: author.trim(),
      status,
    };

    onSubmit(formData);
  };

  const inputClassName =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

  const labelClassName =
    "mb-2 block text-sm font-medium text-gray-700";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="documentation-form-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100">
              <FileText size={21} className="text-emerald-700" />
            </div>

            <div>
              <h2
                id="documentation-form-title"
                className="text-lg font-semibold text-gray-900"
              >
                {initialData
                  ? "Edit Dokumentasi"
                  : "Tambah Dokumentasi"}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Lengkapi informasi dokumentasi infrastruktur.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-5 p-6">
            {/* Document Code */}
            <div>
              <label className={labelClassName}>
                Kode Dokumen
              </label>

              <input
                type="text"
                value={initialCode}
                readOnly
                className={`${inputClassName} cursor-not-allowed bg-gray-50 font-medium text-emerald-700`}
              />

              <p className="mt-1.5 text-xs text-gray-400">
                Kode dokumen dibuat secara otomatis oleh sistem.
              </p>
            </div>

            {/* Document Title */}
            <div>
              <label htmlFor="document-title" className={labelClassName}>
                Judul Dokumentasi <span className="text-red-500">*</span>
              </label>

              <input
                id="document-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Masukkan judul dokumentasi"
                maxLength={150}
                required
                className={inputClassName}
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="document-category" className={labelClassName}>
                Kategori <span className="text-red-500">*</span>
              </label>

              <select
                id="document-category"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value as DocumentationCategory)
                }
                required
                className={inputClassName}
              >
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="document-description"
                className={labelClassName}
              >
                Deskripsi <span className="text-red-500">*</span>
              </label>

              <textarea
                id="document-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Jelaskan isi dan tujuan dokumentasi..."
                rows={4}
                maxLength={1000}
                required
                className={`${inputClassName} resize-y`}
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {description.length}/1000 karakter
              </p>
            </div>

            {/* Branch */}
            <div>
              <label htmlFor="document-branch" className={labelClassName}>
                Cabang <span className="text-red-500">*</span>
              </label>

              <select
                id="document-branch"
                value={branchId}
                onChange={(event) =>
                  handleBranchChange(event.target.value)
                }
                required
                className={inputClassName}
              >
                <option value="" disabled>
                  Pilih Cabang
                </option>

                {branches.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Related Device */}
            <div>
              <label htmlFor="document-device" className={labelClassName}>
                Perangkat Terkait
                <span className="ml-1 font-normal text-gray-400">
                  (Opsional)
                </span>
              </label>

              <select
                id="document-device"
                value={deviceId}
                onChange={(event) => setDeviceId(event.target.value)}
                disabled={!branchId || availableDevices.length === 0}
                className={`${inputClassName} disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400`}
              >
                <option value="">
                  Tidak ada perangkat terkait
                </option>

                {availableDevices.map((device) => (
                  <option key={device.id} value={device.id}>
                    {device.code} - {device.name}
                  </option>
                ))}
              </select>

              <p className="mt-1.5 text-xs text-gray-400">
                Pilihan perangkat menyesuaikan cabang yang dipilih.
              </p>
            </div>

            {/* Date and Author */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="document-date"
                  className={labelClassName}
                >
                  Tanggal Dokumentasi{" "}
                  <span className="text-red-500">*</span>
                </label>

                <input
                  id="document-date"
                  type="date"
                  value={documentDate}
                  onChange={(event) =>
                    setDocumentDate(event.target.value)
                  }
                  required
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="document-author"
                  className={labelClassName}
                >
                  Penulis <span className="text-red-500">*</span>
                </label>

                <input
                  id="document-author"
                  type="text"
                  value={author}
                  onChange={(event) => setAuthor(event.target.value)}
                  placeholder="Nama penulis"
                  maxLength={100}
                  required
                  className={inputClassName}
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label htmlFor="document-status" className={labelClassName}>
                Status Dokumentasi <span className="text-red-500">*</span>
              </label>

              <select
                id="document-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as DocumentationRecordStatus)
                }
                required
                className={inputClassName}
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={branches.length === 0}
              className="rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {initialData ? "Simpan Perubahan" : "Simpan Dokumentasi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
