"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateProfile } from "@/actions/auth-actions";

export function ProfileForm({ userId, name }: { userId: string; name: string }) {
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("userId", userId);
    await updateProfile(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-border bg-card p-6">
      <div>
        <Label htmlFor="name">Display Name</Label>
        <Input id="name" name="name" defaultValue={name} className="mt-1.5" />
      </div>
      <Button type="submit">{saved ? "Saved!" : "Save Changes"}</Button>
    </form>
  );
}
