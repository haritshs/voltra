import { useState } from "react";
import { Plus } from "lucide-react";
import { PageControls } from "../components/layouts/PageControls";
import { PageHeader } from "../components/layouts/PageHeader";
import { Button } from "../components/ui/Button";
import { categories, deviceDetails, devices, fleet } from "../data/devices";
import { AllDevicesCard } from "../features/devices/AllDevicesCard";
import { CategoriesCard } from "../features/devices/CategoriesCard";
import { DeviceDetailCard } from "../features/devices/DeviceDetailCard";
import { DeviceHealthCard } from "../features/devices/DeviceHealthCard";
import { QuickControls } from "../features/overview/QuickControls";
import type { CategoryId, StatusFilter } from "../types/energy";
import { ThreeColumnLayout } from "../components/layouts/ThreeColumnLayout";

export function DevicesPage() {
  const [category, setCategory] = useState<CategoryId>("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>("HV-17B-02");
  const [power, setPower] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(devices.map((device) => [device.id, device.on])),
  );

  const query = search.trim().toLowerCase();
  const visibleDevices = devices.filter((device) => {
    if (category !== "all" && device.category !== category) return false;
    if (status === "alerts" && device.status !== "alert" && device.status !== "warning") return false;
    if (status === "offline" && device.status !== "offline") return false;
    if (status === "online" && device.status !== "online") return false;
    if (!query) return true;
    return [device.name, device.id, device.location].some((text) => text.toLowerCase().includes(query));
  });

  const counts: Record<StatusFilter, number> = {
    all: fleet.total,
    alerts: fleet.alerts,
    offline: fleet.offline,
    online: fleet.online,
  };

  const selectedDevice = devices.find((device) => device.id === selectedId) ?? null;
  const setDevicePower = (id: string, on: boolean) => setPower((prev) => ({ ...prev, [id]: on }));

  return (
    <>
      <PageHeader
        title="Devices"
        actions={
          <PageControls>
            <Button className="h-10 gap-2 px-4.5 text-[13.5px] font-normal">
              <Plus className="size-4" strokeWidth={1.75} />
              Add device
            </Button>
          </PageControls>
        }
      />

      <ThreeColumnLayout
        className="items-start"
        left={
          <>
            <DeviceHealthCard {...fleet} />
            <CategoriesCard categories={categories} selected={category} onSelect={setCategory} className="flex-1" />
          </>
        }
        main={
          <>
            <AllDevicesCard
            devices={visibleDevices}
            total={fleet.total}
            floors={fleet.floors}
            counts={counts}
            status={status}
            onStatusChange={setStatus}
            search={search}
            onSearchChange={setSearch}
            selectedId={selectedId}
            onSelect={setSelectedId}
            power={power}
            onPowerChange={setDevicePower}
            className="flex-1"
            />
          </>
        }
        right={
          <>
            <DeviceDetailCard
              key={selectedId ?? "none"}
              device={selectedDevice}
              detail={selectedId ? deviceDetails[selectedId] : undefined}
              isOn={selectedId ? power[selectedId] : false}
              onPowerChange={(on) => selectedId && setDevicePower(selectedId, on)}
              onClose={() => setSelectedId(null)}
              className="flex-1"
            />
          </>
        }
      />

      <QuickControls className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2" />
    </>
  );
}