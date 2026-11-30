
"use client";

import { useState } from "react";
import {
  Server,
  Plus,
  AlertTriangle,
  Trash2,
  X,
  Search,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";

import AppShell from "@/components/layout/AppShell";
import DeviceStats from "@/components/devices/DeviceStats";
import DeviceTable from "@/components/devices/DeviceTable";
import DeviceForm from "@/components/devices/DeviceForm";

import { useDevices } from "@/components/providers/DeviceProvider";
import { useBranches } from "@/components/providers/BranchProvider";

import type {
  Device,
  DeviceCategory,
  DeviceStatus,
} from "@/types/device";

type DeviceFormData = Omit<
  Device,
  "id" | "createdAt" | "updatedAt"
>;

export default function DevicesPage() {
  const { devices, setDevices } = useDevices();
  const { branches } = useBranches();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [deviceToDelete, setDeviceToDelete] = useState<Device | null>(null);

  // Search dan filter
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    DeviceCategory | "all"
  >("all");
  const [selectedStatus, setSelectedStatus] = useState<
    DeviceStatus | "all"
  >("all");
  const [selectedBranch, setSelectedBranch] = useState("all");

  // Menghasilkan kode inventaris berikutnya
  const getNextDeviceCode = () => {
    const highestNumber = devices.reduce((max, device) => {
      const match = device.code.match(/^INV(\d+)$/i);
      const number = match ? Number(match[1]) : 0;

      return Math.max(max, number);
    }, 0);

    return `INV${String(highestNumber + 1).padStart(3, "0")}`;
  };

  // Menambahkan perangkat
  const handleAddDevice = (formData: DeviceFormData) => {
    const timestamp = new Date().toISOString();

    const newDevice: Device = {
      ...formData,
      id: `device-${Date.now()}`,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    setDevices((currentDevices) => [
      ...currentDevices,
      newDevice,
    ]);

    setIsFormOpen(false);
  };

  // Membuka form edit
  const handleEditDevice = (device: Device) => {
    setSelectedDevice(device);
    setIsFormOpen(true);
  };

  // Memperbarui perangkat
  const handleUpdateDevice = (formData: DeviceFormData) => {
    if (!selectedDevice) return;

    setDevices((currentDevices) =>
      currentDevices.map((device) =>
        device.id === selectedDevice.id
          ? {
              ...device,
              ...formData,
              code: device.code,
              updatedAt: new Date().toISOString(),
            }
          : device
      )
    );

    setSelectedDevice(null);
    setIsFormOpen(false);
  };

  // Menutup form tambah/edit
  const handleCloseForm = () => {
    setSelectedDevice(null);
    setIsFormOpen(false);
  };

  // Membuka modal konfirmasi hapus
  const handleDeleteDevice = (device: Device) => {
    setDeviceToDelete(device);
  };

  // Menghapus perangkat
  const handleConfirmDelete = () => {
    if (!deviceToDelete) return;

    setDevices((currentDevices) =>
      currentDevices.filter(
        (device) => device.id !== deviceToDelete.id
      )
    );

    setDeviceToDelete(null);
  };

  // Mendapatkan nama cabang
  const getBranchName = (branchId: string) => {
    return (
      branches.find((branch) => branch.id === branchId)?.name ??
      "Cabang Tidak Ditemukan"
    );
  };

  // Filter perangkat berdasarkan pencarian dan pilihan filter
  const filteredDevices = devices.filter((device) => {
    const keyword = searchQuery.trim().toLowerCase();

    const searchableValues = [
      device.code,
      device.name,
      device.serialNumber,
      device.brand,
      device.model,
    ];

    const matchesSearch = searchableValues.some((value) =>
      value.toLowerCase().includes(keyword)
    );

    const matchesCategory =
      selectedCategory === "all" ||
      device.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "all" ||
      device.status === selectedStatus;

    const matchesBranch =
      selectedBranch === "all" ||
      device.branchId === selectedBranch;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus &&
      matchesBranch
    );
  });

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
              <Server size={17} />
              <span>Manajemen Infrastruktur</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900">
              Inventaris Perangkat
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Kelola dan pantau seluruh aset perangkat infrastruktur
              jaringan dan server.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedDevice(null);
              setIsFormOpen(true);
            }}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            <Plus size={18} />
            Tambah Perangkat
          </button>
        </section>

        {/* Inventory Statistics */}
        <DeviceStats devices={devices} />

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
                htmlFor="device-search"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Cari Perangkat
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="device-search"
                  type="text"
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  placeholder="Kode, nama, serial number, merek..."
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label
                htmlFor="category-filter"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Kategori Perangkat
              </label>

              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(
                    event.target.value as DeviceCategory | "all"
                  )
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="all">Semua Kategori</option>
                <option value="server">Server</option>
                <option value="router">Router</option>
                <option value="switch">Switch</option>
                <option value="firewall">Firewall</option>
                <option value="access-point">Access Point</option>
                <option value="computer">Komputer</option>
                <option value="laptop">Laptop</option>
                <option value="printer">Printer</option>
                <option value="ups">UPS</option>
                <option value="other">Lainnya</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label
                htmlFor="status-filter"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Status Perangkat
              </label>

              <select
                id="status-filter"
                value={selectedStatus}
                onChange={(event) =>
                  setSelectedStatus(
                    event.target.value as DeviceStatus | "all"
                  )
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="all">Semua Status</option>
                <option value="active">Aktif</option>
                <option value="maintenance">Maintenance</option>
                <option value="inactive">Tidak Aktif</option>
              </select>
            </div>

            {/* Branch Filter */}
            <div>
              <label
                htmlFor="branch-filter"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Cabang
              </label>

              <select
                id="branch-filter"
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
                {filteredDevices.length}
              </span>{" "}
              dari{" "}
              <span className="font-semibold text-gray-900">
                {devices.length}
              </span>{" "}
              perangkat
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

        {/* Device Table */}
        <DeviceTable
          devices={filteredDevices}
          getBranchName={getBranchName}
          onEdit={handleEditDevice}
          onDelete={handleDeleteDevice}
        />

        {/* Add / Edit Device Modal */}
        {isFormOpen && (
          <DeviceForm
            key={selectedDevice?.id ?? "new-device"}
            initialCode={
              selectedDevice?.code ?? getNextDeviceCode()
            }
            initialData={selectedDevice}
            branches={branches}
            onClose={handleCloseForm}
            onSubmit={
              selectedDevice
                ? handleUpdateDevice
                : handleAddDevice
            }
          />
        )}

        {/* Delete Confirmation Modal */}
        {deviceToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-modal-title"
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
                  onClick={() => setDeviceToDelete(null)}
                  aria-label="Tutup modal"
                  className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-5">
                <h2
                  id="delete-modal-title"
                  className="text-lg font-semibold text-gray-900"
                >
                  Hapus Perangkat?
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Apakah kamu yakin ingin menghapus perangkat berikut?
                  Tindakan ini tidak dapat dibatalkan.
                </p>
              </div>

              <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-900">
                  {deviceToDelete.name}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Kode Inventaris: {deviceToDelete.code}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {deviceToDelete.brand} {deviceToDelete.model}
                </p>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setDeviceToDelete(null)}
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
                  Ya, Hapus Perangkat
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
