
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FileText, ArrowLeft } from "lucide-react";

import AppShell from "@/components/layout/AppShell";
import DocumentationDetail from "@/components/documentations/DocumentationDetail";
import DocumentationForm from "@/components/documentations/DocumentationForm";

import { useDocumentations } from "@/components/providers/DocumentationProvider";
import { useBranches } from "@/components/providers/BranchProvider";
import { useDevices } from "@/components/providers/DeviceProvider";

import type { Documentation } from "@/types/documentation";

type DocumentationFormData = Omit<
  Documentation,
  "id" | "createdAt" | "updatedAt"
>;

export default function DocumentationDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { documentations, setDocumentations } = useDocumentations();
  const { branches } = useBranches();
  const { devices } = useDevices();

  const [isFormOpen, setIsFormOpen] = useState(false);

  const documentation = documentations.find(
    (item) => item.id === params.id
  );

  const branch = branches.find(
    (item) => item.id === documentation?.branchId
  );

  const device = devices.find(
    (item) => item.id === documentation?.deviceId
  );

  const handleUpdateDocumentation = (
    formData: DocumentationFormData
  ) => {
    if (!documentation) return;

    setDocumentations((currentDocumentations) =>
      currentDocumentations.map((item) =>
        item.id === documentation.id
          ? {
              ...item,
              ...formData,
              code: item.code,
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    );

    setIsFormOpen(false);
  };

  if (!documentation) {
    return (
      <AppShell>
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <FileText size={30} className="text-gray-400" />
          </div>

          <h1 className="mt-5 text-xl font-bold text-gray-900">
            Dokumentasi Tidak Ditemukan
          </h1>

          <p className="mt-2 max-w-md text-sm text-gray-500">
            Dokumentasi yang kamu cari tidak tersedia atau mungkin
            sudah dihapus.
          </p>

          <button
            type="button"
            onClick={() => router.push("/documentations")}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            <ArrowLeft size={17} />
            Kembali ke Dokumentasi
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <DocumentationDetail
        documentation={documentation}
        branchName={branch?.name ?? "Cabang Tidak Ditemukan"}
        deviceName={device?.name}
        onEdit={() => setIsFormOpen(true)}
      />

      {isFormOpen && (
        <DocumentationForm
          key={documentation.id}
          initialCode={documentation.code}
          initialData={documentation}
          branches={branches}
          devices={devices}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleUpdateDocumentation}
        />
      )}
    </AppShell>
  );
}
