
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Server,
  MapPin,
  CalendarDays,
  Clock,
  Pencil,
  Hash,
  Tag,
  Barcode,
  Building2,
  Activity,
  ShieldCheck,
  FileText,
} from "lucide-react";

import AppShell from "@/components/layout/AppShell";
import DeviceForm from "@/components/devices/DeviceForm";
import { useDevices } from "@/components/providers/DeviceProvider";
import { useBranches } from "@/components/providers/BranchProvider";

import type {
  Device,
  DeviceCategory,
  DeviceStatus,
  DeviceCondition,
} from "@/types/device";

type DeviceFormData = Omit<
  Device,
  "id" | "createdAt" | "updatedAt"
>;

const categoryLabels: Record<DeviceCategory, string> = {
  server: "Server",
  router: "Router",
  switch: "Switch",
  firewall: "Firewall",
  "access-point": "Access Point",
  computer: "Komputer",
  laptop: "Laptop",
  printer: "Printer",
  ups: "UPS",
  other: "Lainnya",
};

const statusConfig: Record<
  DeviceStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Aktif",
    className: "bg-emerald-100 text-emerald-700",
  },
  maintenance: {
    label: "Maintenance",
    className: "bg-amber-100 text-amber-700",
  },
  inactive: {
    label: "Tidak Aktif",
    className: "bg-gray-100 text-gray-600",
  },
};

const conditionConfig: Record<
  DeviceCondition,
  { label: string; className: string }
> = {
  good: {
    label: "Baik",
    className: "bg-emerald-100 text-emerald-700",
  },
  "minor-damage": {
    label: "Rusak Ringan",
    className: "bg-amber-100 text-amber-700",
  },
  "major-damage": {
    label: "Rusak Berat",
    className: "bg-red-100 text-red-700",
  },
};

function DeviceDetailContent() {
  const params = useParams<{ id: string }>();

  const { devices, setDevices } = useDevices();
  const { branches } = useBranches();

  const [isFormOpen, setIsFormOpen] = useState(false);

  const device = devices.find(
    (item) => item.id === params.id
  );

  if (!device) {
    return (
      <AppShell>
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
          <Server
            className="mx-auto mb-3 text-gray-400"
            size={36}
          />

          <h1 className="text-lg font-semibold text-gray-900">
            Perangkat Tidak Ditemukan
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Data perangkat yang kamu cari tidak tersedia.
          </p>

          <Link
            href="/devices"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            <ArrowLeft size={16} />
            Kembali ke Inventaris
          </Link>
        </div>
      </AppShell>
    );
  }

  // Memperbarui data perangkat
  const handleUpdateDevice = (data: DeviceFormData) => {
    setDevices((currentDevices) =>
      currentDevices.map((item) =>
        item.id === device.id
          ? {
              ...item,
              ...data,
              code: item.code,
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    );

    setIsFormOpen(false);
  };

  // Mendapatkan nama cabang
  const branchName =
    branches.find((branch) => branch.id === device.branchId)?.name ??
    "Cabang Tidak Ditemukan";

  // Format tanggal
  const formatDate = (date: string) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const status = statusConfig[device.status];
  const condition = conditionConfig[device.condition];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Navigasi Kembali */}
        <Link
          href="/devices"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-emerald-700"
        >
          <ArrowLeft size={18} />
          Kembali ke Inventaris
        </Link>

        {/* Header Detail */}
        <section className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
              <Server size={17} />
              <span>Manajemen Infrastruktur</span>
              <span>/</span>
              <span>Detail Perangkat</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900">
              {device.name}
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Kode Inventaris: {device.code}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${status.className}`}
            >
              {status.label}
            </span>

            <button
              type="button"
              onClick={() => setIsFormOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800"
            >
              <Pencil size={17} />
              Edit Perangkat
            </button>
          </div>
        </section>

        {/* Informasi Perangkat */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Identitas Perangkat */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-2">
              <Server size={19} className="text-emerald-700" />
              <h2 className="text-lg font-semibold text-gray-900">
                Identitas Perangkat
              </h2>
            </div>

            <div className="space-y-5">
              <div className="flex gap-3">
                <Hash size={19} className="mt-0.5 shrink-0 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Kode Inventaris
                  </p>
                  <p className="mt-1 font-medium text-gray-900">
                    {device.code}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Tag size={19} className="mt-0.5 shrink-0 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Nama Perangkat
                  </p>
                  <p className="mt-1 font-medium text-gray-900">
                    {device.name}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Server size={19} className="mt-0.5 shrink-0 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Kategori
                  </p>
                  <p className="mt-1 font-medium text-gray-900">
                    {categoryLabels[device.category]}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Barcode size={19} className="mt-0.5 shrink-0 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Serial Number
                  </p>
                  <p className="mt-1 break-all font-medium text-gray-900">
                    {device.serialNumber || "-"}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Merek / Brand
                </p>
                <p className="mt-1 font-medium text-gray-900">
                  {device.brand || "-"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Model
                </p>
                <p className="mt-1 font-medium text-gray-900">
                  {device.model || "-"}
                </p>
              </div>
            </div>
          </section>

          {/* Informasi Penempatan */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-2">
              <MapPin size={19} className="text-emerald-700" />
              <h2 className="text-lg font-semibold text-gray-900">
                Informasi Penempatan
              </h2>
            </div>

            <div className="space-y-5">
              <div className="flex gap-3">
                <Building2
                  size={19}
                  className="mt-0.5 shrink-0 text-gray-400"
                />
                <div>
                  <p className="text-sm text-gray-500">
                    Cabang
                  </p>
                  <p className="mt-1 font-medium text-gray-900">
                    {branchName}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin
                  size={19}
                  className="mt-0.5 shrink-0 text-gray-400"
                />
                <div>
                  <p className="text-sm text-gray-500">
                    Lokasi Penempatan
                  </p>
                  <p className="mt-1 font-medium text-gray-900">
                    {device.location || "-"}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <CalendarDays
                  size={19}
                  className="mt-0.5 shrink-0 text-gray-400"
                />
                <div>
                  <p className="text-sm text-gray-500">
                    Tanggal Pengadaan
                  </p>
                  <p className="mt-1 font-medium text-gray-900">
                    {formatDate(device.purchaseDate)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Status dan Kondisi */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-2">
              <Activity size={19} className="text-emerald-700" />
              <h2 className="text-lg font-semibold text-gray-900">
                Status dan Kondisi
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-sm text-gray-500">
                  Status Perangkat
                </p>
                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1.5 text-sm font-medium ${status.className}`}
                >
                  {status.label}
                </span>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Kondisi Perangkat
                </p>
                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1.5 text-sm font-medium ${condition.className}`}
                >
                  {condition.label}
                </span>
              </div>
            </div>
          </section>

          {/* Keterangan */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-2">
              <FileText size={19} className="text-emerald-700" />
              <h2 className="text-lg font-semibold text-gray-900">
                Keterangan
              </h2>
            </div>

            <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-600">
              {device.notes || "Tidak ada keterangan."}
            </p>
          </section>

          {/* Riwayat Data */}
          <section className="rounded-xl border border-gray-200 bg-white p-6 lg:col-span-2">
            <div className="mb-5 flex items-center gap-2">
              <Clock size={19} className="text-emerald-700" />
              <h2 className="text-lg font-semibold text-gray-900">
                Riwayat Data
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex gap-3">
                <CalendarDays
                  size={19}
                  className="mt-0.5 text-gray-400"
                />
                <div>
                  <p className="text-sm text-gray-500">
                    Tanggal Dibuat
                  </p>
                  <p className="mt-1 font-medium text-gray-900">
                    {formatDate(device.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 text-gray-400"
                />
                <div>
                  <p className="text-sm text-gray-500">
                    Terakhir Diperbarui
                  </p>
                  <p className="mt-1 font-medium text-gray-900">
                    {formatDate(device.updatedAt)}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Form Edit Perangkat */}
        {isFormOpen && (
          <DeviceForm
            key={device.id}
            initialCode={device.code}
            initialData={device}
            branches={branches}
            onClose={() => setIsFormOpen(false)}
            onSubmit={handleUpdateDevice}
          />
        )}
      </div>
    </AppShell>
  );
}

export default function DeviceDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-gray-500">
          Memuat detail perangkat...
        </div>
      }
    >
      <DeviceDetailContent />
    </Suspense>
  );
}
