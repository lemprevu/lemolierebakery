import { getSettings } from "@/lib/settings";
import SettingsForm from "@/components/admin/SettingsForm";

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-noir">Settings</h1>
        <p className="mt-1 font-sans text-sm text-noir/50">
          Hours, address, phone and social links shown across the site.
        </p>
      </div>
      <SettingsForm initial={settings} />
    </div>
  );
}
