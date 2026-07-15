"use client";

import { useState, useTransition } from "react";
import { updateSettings } from "@/lib/actions/admin-settings";
import type { SettingKey } from "@/lib/settings";

export default function SettingsForm({
  initial,
}: {
  initial: Record<SettingKey, string>;
}) {
  const [values, setValues] = useState(initial);
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  const set = (key: SettingKey) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const onSave = () => {
    startTransition(async () => {
      await updateSettings(values);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  };

  return (
    <div className="max-w-xl space-y-5 rounded-sm border border-noir/10 bg-porcelaine p-6">
      <Field label="Street address" value={values.address_line} onChange={set("address_line")} placeholder="123 Main St, Palm Beach Gardens, FL" />
      <Field label="Phone number" value={values.phone} onChange={set("phone")} placeholder="(561) 555-0100" />
      <Field label="Hours" value={values.hours} onChange={set("hours")} />
      <Field label="Instagram link" value={values.instagram_url} onChange={set("instagram_url")} />
      <Field label="Facebook link" value={values.facebook_url} onChange={set("facebook_url")} placeholder="https://facebook.com/..." />
      <Field label="Homepage phrase" value={values.hero_phrase} onChange={set("hero_phrase")} />

      <button
        type="button"
        onClick={onSave}
        disabled={isPending}
        className="rounded-sm bg-noir px-5 py-2.5 font-sans text-sm text-ivoire hover:bg-orange disabled:opacity-50"
      >
        {saved ? "Saved" : isPending ? "Saving..." : "Save Settings"}
      </button>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block font-sans text-xs uppercase tracking-[0.08em] text-noir/50">{label}</label>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-1 w-full rounded-sm border border-noir/20 bg-ivoire px-3 py-2 font-sans text-sm focus:border-orange focus:outline-none"
      />
    </div>
  );
}
