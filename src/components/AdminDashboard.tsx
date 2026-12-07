"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Calendar,
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  Image as ImageIcon,
  Inbox,
  LogOut,
  Pencil,
  Plus,
  Settings,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import {
  EventItem,
  GalleryItem,
  ProgramItem,
  SiteData,
  TeamMember,
} from "@/lib/types";

type AdminTab =
  | "team"
  | "events"
  | "programs"
  | "gallery"
  | "impact"
  | "inbox"
  | "settings";

function ImageUploadInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Upload failed");
      onChange(data.url);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Image upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
        {label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste image URL or upload a photo →"
          className="flex-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B195A]"
        />
        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f8f0f6] px-4 py-2.5 text-xs font-bold text-[#6B195A] transition hover:bg-[#6B195A] hover:text-white">
          <Upload className="h-4 w-4" />
          <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={handleFile}
            className="hidden"
          />
        </label>
      </div>
      {value && (
        <div className="mt-2 h-20 w-28 overflow-hidden rounded-xl border border-purple-100 bg-purple-50">
          <img src={value} alt="Preview" className="h-full w-full object-cover" />
        </div>
      )}
    </div>
  );
}

export function AdminDashboard({ initialData }: { initialData: SiteData }) {
  const router = useRouter();
  const [data, setData] = useState<SiteData>(initialData);
  const [tab, setTab] = useState<AdminTab>("team");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  // Team editing state
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  // Event editing state
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  // Program editing state
  const [editingProgram, setEditingProgram] = useState<ProgramItem | null>(null);
  // Gallery editing state
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);

  async function persistPatch(patch: Partial<SiteData>, message = "Saved & published!") {
    setSaving(true);
    setToast("");
    try {
      const res = await fetch("/api/admin/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!res.ok) throw new Error("Failed to save");
      const updated = (await res.json()) as SiteData;
      setData(updated);
      setToast(message);
      setTimeout(() => setToast(""), 3500);
    } catch {
      alert("Could not save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  // --- Team handlers ---
  function startNewMember() {
    setEditingMember({
      id: `team-${Date.now()}`,
      name: "",
      role: "",
      department: "Programs",
      bio: "",
      photoUrl: "",
      email: "",
      linkedin: "",
      twitter: "",
      facebook: "",
      order: data.team.length + 1,
      active: true,
    });
  }

  async function saveMember(e: React.FormEvent) {
    e.preventDefault();
    if (!editingMember || !editingMember.name.trim()) return;
    const exists = data.team.some((m) => m.id === editingMember.id);
    const nextTeam = exists
      ? data.team.map((m) => (m.id === editingMember.id ? editingMember : m))
      : [...data.team, editingMember];
    await persistPatch({ team: nextTeam }, "Team updated!");
    setEditingMember(null);
  }

  async function deleteMember(id: string) {
    if (!confirm("Remove this team member?")) return;
    const nextTeam = data.team.filter((m) => m.id !== id);
    await persistPatch({ team: nextTeam }, "Team member removed.");
  }

  async function moveMember(index: number, direction: -1 | 1) {
    const sorted = [...data.team].sort((a, b) => a.order - b.order);
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;
    const swapped = [...sorted];
    const [moved] = swapped.splice(index, 1);
    swapped.splice(targetIdx, 0, moved);
    const reordered = swapped.map((m, idx) => ({ ...m, order: idx + 1 }));
    await persistPatch({ team: reordered }, "Team order updated!");
  }

  // --- Events handlers ---
  function startNewEvent() {
    setEditingEvent({
      id: `evt-${Date.now()}`,
      title: "",
      date: new Date().toISOString().slice(0, 10),
      location: "Kampala, Uganda",
      status: "upcoming",
      programTag: data.programs[0]?.title || "Community Outreach",
      summary: "",
      imageUrl: "https://sgenu.org/wp-content/uploads/2025/08/SGENUG-5.png",
    });
  }

  async function saveEvent(e: React.FormEvent) {
    e.preventDefault();
    if (!editingEvent || !editingEvent.title.trim()) return;
    const exists = data.events.some((ev) => ev.id === editingEvent.id);
    const nextEvents = exists
      ? data.events.map((ev) => (ev.id === editingEvent.id ? editingEvent : ev))
      : [editingEvent, ...data.events];
    await persistPatch({ events: nextEvents }, "Events updated!");
    setEditingEvent(null);
  }

  async function deleteEvent(id: string) {
    if (!confirm("Delete this event?")) return;
    await persistPatch({ events: data.events.filter((ev) => ev.id !== id) }, "Event deleted.");
  }

  // --- Program handlers ---
  function startNewProgram() {
    setEditingProgram({
      id: `prog-${Date.now()}`,
      slug: `program-${Date.now()}`,
      title: "",
      subtitle: "",
      description: "",
      fullDescription: "",
      imageUrl: "https://sgenu.org/wp-content/uploads/2025/04/sgenu-education-1024x683.png",
      icon: "Sparkles",
      badgeColor: "#6B195A",
      goalUsd: 1000,
      raisedUsd: 0,
      order: data.programs.length + 1,
      active: true,
    });
  }

  async function saveProgram(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProgram || !editingProgram.title.trim()) return;
    const slug =
      editingProgram.slug ||
      editingProgram.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    const item = { ...editingProgram, slug };
    const exists = data.programs.some((p) => p.id === item.id);
    const nextPrograms = exists
      ? data.programs.map((p) => (p.id === item.id ? item : p))
      : [...data.programs, item];
    await persistPatch({ programs: nextPrograms }, "Programs updated!");
    setEditingProgram(null);
  }

  // --- Gallery handlers ---
  function startNewGallery() {
    setEditingGallery({
      id: `gal-${Date.now()}`,
      title: "",
      category: "Community",
      imageUrl: "",
      caption: "",
    });
  }

  async function saveGallery(e: React.FormEvent) {
    e.preventDefault();
    if (!editingGallery || !editingGallery.imageUrl.trim()) return;
    const exists = data.gallery.some((g) => g.id === editingGallery.id);
    const nextGallery = exists
      ? data.gallery.map((g) => (g.id === editingGallery.id ? editingGallery : g))
      : [editingGallery, ...data.gallery];
    await persistPatch({ gallery: nextGallery }, "Gallery updated!");
    setEditingGallery(null);
  }

  async function markDonationCompleted(id: string) {
    const target = data.donations.find((d) => d.id === id);
    if (!target || target.status === "completed") return;
    const usdEq = target.currency === "UGX" ? Math.round(target.amount / 3700) : target.amount;
    const nextDonations = data.donations.map((d) =>
      d.id === id ? { ...d, status: "completed" as const } : d
    );
    const nextPrograms = data.programs.map((p) =>
      p.title.toLowerCase() === target.programTitle.toLowerCase()
        ? { ...p, raisedUsd: p.raisedUsd + usdEq }
        : p
    );
    await persistPatch(
      { donations: nextDonations, programs: nextPrograms },
      "Donation marked completed & program total updated!"
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; count?: number }> = [
    { id: "team", label: "Team Members", icon: Users, count: data.team.length },
    { id: "events", label: "Events", icon: Calendar, count: data.events.length },
    { id: "programs", label: "Programs", icon: HeartHandshake, count: data.programs.length },
    { id: "gallery", label: "Gallery", icon: ImageIcon, count: data.gallery.length },
    { id: "impact", label: "Stats & Voices", icon: BarChart3 },
    {
      id: "inbox",
      label: "Inbox & Pledges",
      icon: Inbox,
      count: data.submissions.length + data.donations.length,
    },
    { id: "settings", label: "Site & MoMo Settings", icon: Settings },
  ];

  const sortedTeam = [...data.team].sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-[#f8f3f7]">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-40 border-b border-purple-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={data.settings.logoUrl}
              alt="SGENU"
              className="h-10 w-10 rounded-xl border border-purple-100 object-contain p-1"
            />
            <div>
              <h1 className="font-display text-lg font-extrabold text-[#270C21]">
                SGENU Easy Admin
              </h1>
              <p className="text-xs text-[#5f5261]">
                Add team members, events, photos & view donations without touching code
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {toast && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                {toast}
              </span>
            )}
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 px-3.5 py-2 text-xs font-bold text-[#6B195A] hover:bg-purple-50"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#270C21] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#3f1435]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1 rounded-2xl border border-purple-100 bg-white p-3 shadow-sm">
            {tabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-bold transition ${
                    active
                      ? "bg-[#6B195A] text-white"
                      : "text-[#270C21] hover:bg-[#f8f0f6] hover:text-[#6B195A]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.count === "number" && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] ${
                        active ? "bg-white/20 text-white" : "bg-purple-100 text-[#6B195A]"
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Panel */}
        <main className="lg:col-span-9">
          {/* TEAM TAB */}
          {tab === "team" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                    Team Members
                  </h2>
                  <p className="text-sm text-[#5f5261]">
                    Add, edit, or reorder staff and board members. Changes appear immediately on{" "}
                    <Link href="/team" target="_blank" className="font-semibold text-[#D81B8E] underline">
                      /team
                    </Link>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewMember}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D81B8E] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#b81478]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Team Member</span>
                </button>
              </div>

              {editingMember && (
                <form
                  onSubmit={saveMember}
                  className="space-y-4 rounded-2xl border-2 border-[#6B195A] bg-white p-6 shadow-md"
                >
                  <h3 className="font-display text-lg font-extrabold text-[#6B195A]">
                    {data.team.some((m) => m.id === editingMember.id)
                      ? `Editing: ${editingMember.name}`
                      : "New Team Member"}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={editingMember.name}
                        onChange={(e) =>
                          setEditingMember({ ...editingMember, name: e.target.value })
                        }
                        placeholder="e.g. Sarah Namukasa"
                        className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B195A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                        Job Title / Role *
                      </label>
                      <input
                        type="text"
                        required
                        value={editingMember.role}
                        onChange={(e) =>
                          setEditingMember({ ...editingMember, role: e.target.value })
                        }
                        placeholder="e.g. Programs Coordinator"
                        className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B195A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                        Department
                      </label>
                      <select
                        value={editingMember.department}
                        onChange={(e) =>
                          setEditingMember({
                            ...editingMember,
                            department: e.target.value as TeamMember["department"],
                          })
                        }
                        className="w-full rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6B195A]"
                      >
                        <option value="Leadership">Leadership</option>
                        <option value="Programs">Programs</option>
                        <option value="Board">Board</option>
                        <option value="Volunteers">Volunteers</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                      Short Bio *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={editingMember.bio}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, bio: e.target.value })
                      }
                      placeholder="1–3 sentences about their role and impact at SGENU..."
                      className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B195A]"
                    />
                  </div>

                  <ImageUploadInput
                    label="Portrait Photo"
                    value={editingMember.photoUrl}
                    onChange={(url) => setEditingMember({ ...editingMember, photoUrl: url })}
                  />

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <input
                      type="email"
                      value={editingMember.email || ""}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, email: e.target.value })
                      }
                      placeholder="Email (optional)"
                      className="rounded-xl border border-purple-200 px-3.5 py-2 text-sm outline-none"
                    />
                    <input
                      type="url"
                      value={editingMember.linkedin || ""}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, linkedin: e.target.value })
                      }
                      placeholder="LinkedIn URL"
                      className="rounded-xl border border-purple-200 px-3.5 py-2 text-sm outline-none"
                    />
                    <input
                      type="url"
                      value={editingMember.twitter || ""}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, twitter: e.target.value })
                      }
                      placeholder="X / Twitter URL"
                      className="rounded-xl border border-purple-200 px-3.5 py-2 text-sm outline-none"
                    />
                    <label className="flex items-center gap-2 text-sm font-semibold text-[#270C21]">
                      <input
                        type="checkbox"
                        checked={editingMember.active}
                        onChange={(e) =>
                          setEditingMember({ ...editingMember, active: e.target.checked })
                        }
                      />
                      <span>Visible on public site</span>
                    </label>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="rounded-xl bg-[#6B195A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#531246]"
                    >
                      {saving ? "Saving..." : "Save Member"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingMember(null)}
                      className="rounded-xl border border-purple-200 px-5 py-2.5 text-sm font-bold text-[#5f5261]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                {sortedTeam.map((member, idx) => (
                  <div
                    key={member.id}
                    className="flex gap-4 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-purple-50">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#6B195A] font-bold text-white">
                          {member.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display font-bold text-[#270C21]">
                            {member.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#D81B8E]">{member.role}</p>
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            member.active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {member.active ? "Visible" : "Hidden"}
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs text-[#5f5261]">{member.bio}</p>
                      <div className="mt-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingMember(member)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#f8f0f6] px-2.5 py-1.5 text-xs font-bold text-[#6B195A]"
                        >
                          <Pencil className="h-3 w-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => moveMember(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move up"
                          className="rounded-lg border border-purple-100 p-1.5 text-[#5f5261] disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveMember(idx, 1)}
                          disabled={idx === sortedTeam.length - 1}
                          aria-label="Move down"
                          className="rounded-lg border border-purple-100 p-1.5 text-[#5f5261] disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMember(member.id)}
                          aria-label="Delete"
                          className="ml-auto rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EVENTS TAB */}
          {tab === "events" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                    Events & Outreaches
                  </h2>
                  <p className="text-sm text-[#5f5261]">
                    Publish upcoming drives and past impact highlights.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewEvent}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D81B8E] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#b81478]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Event</span>
                </button>
              </div>

              {editingEvent && (
                <form
                  onSubmit={saveEvent}
                  className="space-y-4 rounded-2xl border-2 border-[#6B195A] bg-white p-6 shadow-md"
                >
                  <h3 className="font-display text-lg font-extrabold text-[#6B195A]">
                    Event Details
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={editingEvent.title}
                      onChange={(e) =>
                        setEditingEvent({ ...editingEvent, title: e.target.value })
                      }
                      placeholder="Event title *"
                      className="rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none"
                    />
                    <input
                      type="date"
                      required
                      value={editingEvent.date}
                      onChange={(e) =>
                        setEditingEvent({ ...editingEvent, date: e.target.value })
                      }
                      className="rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={editingEvent.location}
                      onChange={(e) =>
                        setEditingEvent({ ...editingEvent, location: e.target.value })
                      }
                      placeholder="Location (e.g. Bukoto, Kampala)"
                      className="rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none"
                    />
                    <select
                      value={editingEvent.status}
                      onChange={(e) =>
                        setEditingEvent({
                          ...editingEvent,
                          status: e.target.value === "past" ? "past" : "upcoming",
                        })
                      }
                      className="rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-sm outline-none"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="past">Past Highlight</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={editingEvent.programTag}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, programTag: e.target.value })
                    }
                    placeholder="Program tag (e.g. Education & Dignity)"
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none"
                  />
                  <textarea
                    rows={3}
                    required
                    value={editingEvent.summary}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, summary: e.target.value })
                    }
                    placeholder="Summary of what happens at this event..."
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none"
                  />
                  <ImageUploadInput
                    label="Event Cover Photo"
                    value={editingEvent.imageUrl}
                    onChange={(url) => setEditingEvent({ ...editingEvent, imageUrl: url })}
                  />
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="rounded-xl bg-[#6B195A] px-5 py-2.5 text-sm font-bold text-white"
                    >
                      Save Event
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingEvent(null)}
                      className="rounded-xl border border-purple-200 px-5 py-2.5 text-sm font-bold text-[#5f5261]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {data.events.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={ev.imageUrl}
                        alt={ev.title}
                        className="h-16 w-24 rounded-xl object-cover"
                      />
                      <div>
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            ev.status === "upcoming"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-purple-50 text-[#6B195A]"
                          }`}
                        >
                          {ev.status}
                        </span>
                        <h3 className="font-display mt-1 font-bold text-[#270C21]">
                          {ev.title}
                        </h3>
                        <p className="text-xs text-[#5f5261]">
                          {ev.date} • {ev.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingEvent(ev)}
                        className="rounded-lg bg-[#f8f0f6] px-3 py-1.5 text-xs font-bold text-[#6B195A]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteEvent(ev.id)}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROGRAMS TAB */}
          {tab === "programs" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                    Empowerment Programs
                  </h2>
                  <p className="text-sm text-[#5f5261]">
                    Manage program descriptions, goals, and cover images.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewProgram}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D81B8E] px-4 py-2.5 text-sm font-bold text-white"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Program</span>
                </button>
              </div>

              {editingProgram && (
                <form
                  onSubmit={saveProgram}
                  className="space-y-4 rounded-2xl border-2 border-[#6B195A] bg-white p-6 shadow-md"
                >
                  <h3 className="font-display text-lg font-extrabold text-[#6B195A]">
                    Program Editor
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={editingProgram.title}
                      onChange={(e) =>
                        setEditingProgram({ ...editingProgram, title: e.target.value })
                      }
                      placeholder="Program title *"
                      className="rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={editingProgram.subtitle}
                      onChange={(e) =>
                        setEditingProgram({ ...editingProgram, subtitle: e.target.value })
                      }
                      placeholder="Subtitle"
                      className="rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                    />
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                        Fundraising Goal (USD)
                      </label>
                      <input
                        type="number"
                        value={editingProgram.goalUsd}
                        onChange={(e) =>
                          setEditingProgram({
                            ...editingProgram,
                            goalUsd: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full rounded-xl border border-purple-200 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                        Raised So Far (USD)
                      </label>
                      <input
                        type="number"
                        value={editingProgram.raisedUsd}
                        onChange={(e) =>
                          setEditingProgram({
                            ...editingProgram,
                            raisedUsd: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full rounded-xl border border-purple-200 px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={editingProgram.description}
                    onChange={(e) =>
                      setEditingProgram({ ...editingProgram, description: e.target.value })
                    }
                    placeholder="Short card description"
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={3}
                    value={editingProgram.fullDescription}
                    onChange={(e) =>
                      setEditingProgram({
                        ...editingProgram,
                        fullDescription: e.target.value,
                      })
                    }
                    placeholder="Full program details for /programs page"
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />
                  <ImageUploadInput
                    label="Program Photo"
                    value={editingProgram.imageUrl}
                    onChange={(url) =>
                      setEditingProgram({ ...editingProgram, imageUrl: url })
                    }
                  />
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="rounded-xl bg-[#6B195A] px-5 py-2.5 text-sm font-bold text-white"
                    >
                      Save Program
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingProgram(null)}
                      className="rounded-xl border border-purple-200 px-5 py-2.5 text-sm font-bold text-[#5f5261]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {data.programs.map((prog) => (
                  <div
                    key={prog.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={prog.imageUrl}
                        alt={prog.title}
                        className="h-16 w-24 rounded-xl object-cover"
                      />
                      <div>
                        <h3 className="font-display font-bold text-[#270C21]">{prog.title}</h3>
                        <p className="text-xs text-[#5f5261]">
                          ${prog.raisedUsd} raised of ${prog.goalUsd} goal
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingProgram(prog)}
                        className="rounded-lg bg-[#f8f0f6] px-3 py-1.5 text-xs font-bold text-[#6B195A]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          persistPatch(
                            { programs: data.programs.filter((p) => p.id !== prog.id) },
                            "Program deleted."
                          )
                        }
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GALLERY TAB */}
          {tab === "gallery" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                    Photo Gallery
                  </h2>
                  <p className="text-sm text-[#5f5261]">
                    Upload new field photos or remove outdated ones.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewGallery}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D81B8E] px-4 py-2.5 text-sm font-bold text-white"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Photo</span>
                </button>
              </div>

              {editingGallery && (
                <form
                  onSubmit={saveGallery}
                  className="space-y-4 rounded-2xl border-2 border-[#6B195A] bg-white p-6 shadow-md"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={editingGallery.title}
                      onChange={(e) =>
                        setEditingGallery({ ...editingGallery, title: e.target.value })
                      }
                      placeholder="Photo title *"
                      className="rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                    />
                    <select
                      value={editingGallery.category}
                      onChange={(e) =>
                        setEditingGallery({
                          ...editingGallery,
                          category: e.target.value as GalleryItem["category"],
                        })
                      }
                      className="rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option value="Education">Education</option>
                      <option value="Health">Health</option>
                      <option value="Skills">Skills</option>
                      <option value="Community">Community</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={editingGallery.caption}
                    onChange={(e) =>
                      setEditingGallery({ ...editingGallery, caption: e.target.value })
                    }
                    placeholder="Short caption"
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />
                  <ImageUploadInput
                    label="Photo *"
                    value={editingGallery.imageUrl}
                    onChange={(url) => setEditingGallery({ ...editingGallery, imageUrl: url })}
                  />
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="rounded-xl bg-[#6B195A] px-5 py-2.5 text-sm font-bold text-white"
                    >
                      Save Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingGallery(null)}
                      className="rounded-xl border border-purple-200 px-5 py-2.5 text-sm font-bold text-[#5f5261]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid gap-4 sm:grid-cols-3">
                {data.gallery.map((g) => (
                  <div
                    key={g.id}
                    className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm"
                  >
                    <img src={g.imageUrl} alt={g.title} className="h-40 w-full object-cover" />
                    <div className="flex items-center justify-between p-3">
                      <div>
                        <p className="text-xs font-bold text-[#270C21]">{g.title}</p>
                        <p className="text-[11px] text-[#5f5261]">{g.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          persistPatch(
                            { gallery: data.gallery.filter((item) => item.id !== g.id) },
                            "Photo removed."
                          )
                        }
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* IMPACT & TESTIMONIALS TAB */}
          {tab === "impact" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                  Impact Numbers
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {data.impactStats.map((stat, i) => (
                    <div key={stat.id} className="rounded-xl border border-purple-100 p-4">
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => {
                          const next = [...data.impactStats];
                          next[i] = { ...stat, value: e.target.value };
                          setData({ ...data, impactStats: next });
                        }}
                        className="w-full rounded-lg border border-purple-200 px-3 py-2 text-base font-bold text-[#6B195A]"
                      />
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => {
                          const next = [...data.impactStats];
                          next[i] = { ...stat, label: e.target.value };
                          setData({ ...data, impactStats: next });
                        }}
                        className="mt-2 w-full rounded-lg border border-purple-200 px-3 py-2 text-xs text-[#5f5261]"
                      />
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    persistPatch({ impactStats: data.impactStats }, "Impact stats saved!")
                  }
                  className="mt-4 rounded-xl bg-[#6B195A] px-5 py-2.5 text-sm font-bold text-white"
                >
                  Save Impact Numbers
                </button>
              </div>

              <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                  Community Testimonials
                </h2>
                <div className="mt-4 space-y-4">
                  {data.testimonials.map((t, i) => (
                    <div key={t.id} className="rounded-xl border border-purple-100 p-4 space-y-2">
                      <textarea
                        rows={2}
                        value={t.quote}
                        onChange={(e) => {
                          const next = [...data.testimonials];
                          next[i] = { ...t, quote: e.target.value };
                          setData({ ...data, testimonials: next });
                        }}
                        className="w-full rounded-lg border border-purple-200 px-3 py-2 text-sm"
                      />
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={t.author}
                          onChange={(e) => {
                            const next = [...data.testimonials];
                            next[i] = { ...t, author: e.target.value };
                            setData({ ...data, testimonials: next });
                          }}
                          className="rounded-lg border border-purple-200 px-3 py-2 text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={t.role}
                          onChange={(e) => {
                            const next = [...data.testimonials];
                            next[i] = { ...t, role: e.target.value };
                            setData({ ...data, testimonials: next });
                          }}
                          className="rounded-lg border border-purple-200 px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    persistPatch({ testimonials: data.testimonials }, "Testimonials saved!")
                  }
                  className="mt-4 rounded-xl bg-[#6B195A] px-5 py-2.5 text-sm font-bold text-white"
                >
                  Save Testimonials
                </button>
              </div>
            </div>
          )}

          {/* INBOX & DONATIONS TAB */}
          {tab === "inbox" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                  Donation Pledges & Gifts ({data.donations.length})
                </h2>
                {data.donations.length === 0 ? (
                  <p className="mt-3 text-sm text-[#5f5261]">No donations recorded yet.</p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {data.donations.map((don) => (
                      <div
                        key={don.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-purple-100 p-4"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#270C21]">
                            {don.donorName} — {don.currency} {don.amount.toLocaleString()} (
                            {don.method})
                          </p>
                          <p className="text-xs text-[#5f5261]">
                            Ref: <span className="font-mono">{don.reference}</span> •{" "}
                            {don.programTitle} • {don.donorEmail}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              don.status === "completed"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {don.status}
                          </span>
                          {don.status === "pledged" && (
                            <button
                              type="button"
                              onClick={() => markDonationCompleted(don.id)}
                              className="rounded-lg bg-[#6B195A] px-3 py-1.5 text-xs font-bold text-white"
                            >
                              Mark Received
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                  Contact & Volunteer Inbox ({data.submissions.length})
                </h2>
                {data.submissions.length === 0 ? (
                  <p className="mt-3 text-sm text-[#5f5261]">No messages yet.</p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {data.submissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-xl border border-purple-100 p-4 text-sm"
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-bold text-[#270C21]">
                            {sub.name} ({sub.email})
                          </p>
                          <span className="rounded-full bg-[#f8f0f6] px-2.5 py-0.5 text-xs font-bold uppercase text-[#6B195A]">
                            {sub.type}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-semibold text-[#D81B8E]">{sub.subject}</p>
                        <p className="mt-2 text-xs text-[#4f4352]">{sub.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                  Newsletter Subscribers ({data.subscribers.length})
                </h2>
                <p className="mt-2 text-sm text-[#5f5261]">
                  {data.subscribers.length === 0
                    ? "No subscribers yet."
                    : data.subscribers.map((s) => s.email).join(", ")}
                </p>
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {tab === "settings" && (
            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm space-y-5">
              <h2 className="font-display text-xl font-extrabold text-[#270C21]">
                Organization, Contact & Mobile Money Settings
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                    Office Address
                  </label>
                  <input
                    type="text"
                    value={data.settings.address}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: { ...data.settings, address: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={data.settings.tagline}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: { ...data.settings, tagline: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                    MTN Mobile Money Number
                  </label>
                  <input
                    type="text"
                    value={data.settings.donationConfig.mtnMomoNumber}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: {
                          ...data.settings,
                          donationConfig: {
                            ...data.settings.donationConfig,
                            mtnMomoNumber: e.target.value,
                          },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                    Airtel Money Number
                  </label>
                  <input
                    type="text"
                    value={data.settings.donationConfig.airtelMoneyNumber}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: {
                          ...data.settings,
                          donationConfig: {
                            ...data.settings.donationConfig,
                            airtelMoneyNumber: e.target.value,
                          },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                    YouTube Channel URL (optional)
                  </label>
                  <input
                    type="url"
                    value={data.settings.socials.youtube}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: {
                          ...data.settings,
                          socials: { ...data.settings.socials, youtube: e.target.value },
                        },
                      })
                    }
                    placeholder="https://youtube.com/@..."
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#5f5261]">
                    Pesapal Payment Link (optional)
                  </label>
                  <input
                    type="url"
                    value={data.settings.donationConfig.pesapalPayLink}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: {
                          ...data.settings,
                          donationConfig: {
                            ...data.settings.donationConfig,
                            pesapalPayLink: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="https://..."
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => persistPatch({ settings: data.settings }, "Settings saved!")}
                className="rounded-xl bg-[#6B195A] px-6 py-3 text-sm font-bold text-white hover:bg-[#531246]"
              >
                Save All Settings
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
