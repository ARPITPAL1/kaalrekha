"use client";

import { useState, useEffect } from "react";
import { useSiteContent } from "@/context/SiteContentContext";
import type { ResearchPaperItem, TalkMediaItem } from "@/lib/siteConfig";
import { scholarProfile } from "@/data/scholarProfile";
import {
  Save,
  Trash2,
  RotateCcw,
  Plus,
  Edit3,
  CheckCircle2,
  Upload,
  Layout,
  BookOpen,
  Mic,
  User,
  Globe,
} from "lucide-react";

interface FieldDef {
  key: string;
  label: string;
  defaultValue: string;
  multiline?: boolean;
  isImage?: boolean;
}

const DEFAULT_RESEARCH_PAPERS: ResearchPaperItem[] = [
  {
    id: "pdf-1",
    title: "Growth of Education in Balasore District from 1835 to 1947 AD: A Comprehensive Archival Study",
    category: "Modern Odisha History & Colonial Education",
    year: "2023",
    author: "Dr. Anjan Kumar Pal",
    fileName: "dr-anjan-pal-balasore-education-1835-1947.pdf",
    fileSize: "8.4 MB",
    commentary:
      "Doctoral dissertation monograph (Ph.D., Fakir Mohan University, Balasore) analyzing primary archival documents, colonial gazetteers, and vernacular school records documenting the institutional evolution of education in Balasore district from the Macaulay Minute to Independence.",
    driveUrl: "https://drive.google.com/file/d/1pal-balasore-education-1835-1947/view",
    uploadedAt: "Fakir Mohan University Ph.D. Dissertation Repository",
  },
];

const DEFAULT_TALKS: TalkMediaItem[] = [
  {
    id: "bbc-documentary-rome",
    title: "The Roman Supply Machine: Feeding an Empire (BBC Radio 4 / Television)",
    category: "DOCUMENTARY",
    event: "BBC History Series",
    location: "London & Ostia Antica",
    date: "October 2024",
    duration: "58 mins",
    description:
      "Exploring historical supply networks and archival records.",
    linkText: "Watch Episode",
  },
];

const SECTION_FIELDS: Record<string, { title: string; fields: FieldDef[] }> = {
  HOMEPAGE_HERO: {
    title: "Homepage — Hero Section",
    fields: [
      { key: "home.hero.eyebrow", label: "Eyebrow Tag", defaultValue: "EXPLORE · LEARN · CONNECT" },
      { key: "home.hero.headline", label: "Main Headline", defaultValue: "HISTORY LIVES IN" },
      { key: "home.hero.highlight", label: "Highlighted Word", defaultValue: "PEOPLE" },
      {
        key: "home.hero.subtitle",
        label: "Hero Subtitle",
        defaultValue:
          "Step into the timeline of human civilization. Explore civilizations, kingdoms, ideas, and individuals who shaped our world — from ancient roots to the modern age.",
        multiline: true,
      },
    ],
  },
  HOMEPAGE_ABOUT: {
    title: "Homepage — About the Historian",
    fields: [
      { key: "home.about.badge", label: "Section Badge", defaultValue: "DOCTOR OF PHILOSOPHY · HISTORIAN & EDUCATOR" },
      { key: "home.about.name", label: "Scholar Name", defaultValue: "Dr. Anjan Kumar Pal" },
      {
        key: "home.about.role",
        label: "Role / Subtitle",
        defaultValue: "College Principal, Historian & Ph.D. Scholar — Dedicated to Higher Education and Historical Research.",
      },
      {
        key: "home.about.para1",
        label: "Biography Paragraph 1",
        defaultValue:
          "Dr. Anjan Kumar Pal earned his Master's degree from Utkal University and subsequently completed his Doctor of Philosophy (Ph.D.) from Fakir Mohan University, Balasore. His doctoral scholarship examines the growth of education in Balasore district from 1835 to 1947 AD, bridging archival historiography with regional educational heritage.",
        multiline: true,
      },
      {
        key: "home.about.para2",
        label: "Biography Paragraph 2",
        defaultValue:
          "Having dedicated his entire career to the advancement of education, he serves as the Principal of a college, mentoring generations of students while fostering academic excellence, institutional leadership, and a deep appreciation for history.",
        multiline: true,
      },
      {
        key: "home.about.image",
        label: "Portrait Image URL or Upload",
        defaultValue: "/images/dr_anjan_kumar_pal_portrait.jpg",
        isImage: true,
      },
    ],
  },
  HOMEPAGE_OTHER: {
    title: "Homepage — Spotlight & Portal CTA",
    fields: [
      { key: "home.spotlight.title", label: "India & Odisha Spotlight Title", defaultValue: "Complete History of India & Odisha" },
      {
        key: "home.spotlight.desc",
        label: "India & Odisha Spotlight Description",
        defaultValue:
          "Exhaustive documentation spanning from prehistoric India and the Indus Valley to the Maurya, Gupta, Mughal, and Maratha empires, alongside Ancient Kalinga, Kharavela, Eastern Gangas, Gajapatis, Jagannath culture, and the 1817 Paika Rebellion. Features 360° Google Maps Street Views.",
        multiline: true,
      },
      { key: "home.portal.badge", label: "Portal Badge", defaultValue: "THE ARCHIVE PORTAL" },
      { key: "home.portal.headingMain", label: "Portal Heading", defaultValue: "The Past Still Has" },
      { key: "home.portal.headingItalic", label: "Portal Heading (Italic)", defaultValue: "Questions." },
      {
        key: "home.portal.subhead",
        label: "Portal Subhead",
        defaultValue:
          "Have a research inquiry, speaking invitation, curatorial proposal, or academic collaboration? Connect with the historian through the verified scholarly portal.",
        multiline: true,
      },
    ],
  },
  ABOUT_PAGE: {
    title: "About Page — Header & Story",
    fields: [
      { key: "about.badge", label: "Profile Badge", defaultValue: "ACADEMIC & SCHOLAR PROFILE" },
      { key: "about.name", label: "Display Name", defaultValue: scholarProfile.name },
      { key: "about.field", label: "Academic Field", defaultValue: scholarProfile.field },
      { key: "about.phdTopic", label: "Ph.D. Dissertation Topic", defaultValue: scholarProfile.phdTopic },
      { key: "about.phdUniversity", label: "Ph.D. University", defaultValue: scholarProfile.phdUniversity },
      {
        key: "about.storyTitle",
        label: "Story Section Heading",
        defaultValue: "A Journey of Knowledge, Leadership, and Dedication: The Story of Dr. Anjan Kumar Pal",
      },
    ],
  },
  FOOTER: {
    title: "Footer & Global Identity",
    fields: [
      { key: "footer.brandTitle", label: "Brand Title", defaultValue: "KAALREKHA (କାଳରେଖା)" },
      { key: "footer.scholarName", label: "Scholar Name", defaultValue: scholarProfile.name },
      { key: "footer.institution", label: "Institution", defaultValue: scholarProfile.institution },
      { key: "footer.coordinates", label: "Coordinates Line", defaultValue: `FAKIR MOHAN UNIVERSITY · ${scholarProfile.coordinates}` },
      {
        key: "footer.copyright",
        label: "Copyright Notice",
        defaultValue: "All rights reserved. Curated for scholarly non-commercial reference.",
      },
    ],
  },
};

export default function SiteContentManager() {
  const { config, refreshConfig } = useSiteContent();
  const [subTab, setSubTab] = useState<string>("HOMEPAGE_HERO");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // About Bio Paragraphs state
  const [bioParagraphs, setBioParagraphs] = useState<string[]>([]);
  const [newParagraph, setNewParagraph] = useState("");

  // Research Papers state
  const [papers, setPapers] = useState<ResearchPaperItem[]>([]);
  const [paperTitle, setPaperTitle] = useState("");
  const [paperCategory, setPaperCategory] = useState("Modern Odisha History");
  const [paperYear, setPaperYear] = useState("2026");
  const [paperCommentary, setPaperCommentary] = useState("");
  const [paperDriveUrl, setPaperDriveUrl] = useState("");
  const [editingPaperId, setEditingPaperId] = useState<string | null>(null);

  // Talks state
  const [talks, setTalks] = useState<TalkMediaItem[]>([]);
  const [talkTitle, setTalkTitle] = useState("");
  const [talkCategory, setTalkCategory] = useState<TalkMediaItem["category"]>("LECTURE");
  const [talkEvent, setTalkEvent] = useState("");
  const [talkLocation, setTalkLocation] = useState("");
  const [talkDate, setTalkDate] = useState("");
  const [talkDesc, setTalkDesc] = useState("");
  const [editingTalkId, setEditingTalkId] = useState<string | null>(null);

  useEffect(() => {
    setDrafts(config.contentOverrides || {});
    setBioParagraphs(
      Array.isArray(config.customBioParagraphs) ? config.customBioParagraphs : scholarProfile.fullBio
    );
    setPapers(
      Array.isArray(config.customResearchPapers) ? config.customResearchPapers : DEFAULT_RESEARCH_PAPERS
    );
    setTalks(Array.isArray(config.customTalks) ? config.customTalks : DEFAULT_TALKS);
  }, [config]);

  const notify = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3500);
  };

  const callConfigApi = async (payload: Record<string, unknown>, successText: string) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/site-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(data.error || "Failed to save changes.");
        return;
      }
      await refreshConfig();
      notify(successText);
    } catch {
      alert("Error communicating with server.");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSection = async (fields: FieldDef[]) => {
    const overridesToSave: Record<string, string> = {};
    for (const f of fields) {
      if (drafts[f.key] !== undefined) {
        overridesToSave[f.key] = drafts[f.key];
      }
    }
    await callConfigApi({ action: "updateContent", overrides: overridesToSave }, "Section content updated live!");
  };

  const handleDeleteField = async (key: string) => {
    await callConfigApi({ action: "deleteContentKey", key }, "Field content deleted from live page.");
  };

  const handleResetField = async (key: string) => {
    await callConfigApi({ action: "resetContentKey", key }, "Field reset to default.");
  };

  const handlePortraitUpload = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setDrafts((prev) => ({ ...prev, [key]: result }));
    };
    reader.readAsDataURL(file);
  };

  // Bio Paragraphs CRUD
  const saveBioParagraphs = async (next: string[]) => {
    setBioParagraphs(next);
    await callConfigApi({ action: "updateBioParagraphs", paragraphs: next }, "About page paragraphs updated!");
  };

  // Research Papers CRUD
  const handleSavePaper = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paperTitle.trim()) return;
    let next: ResearchPaperItem[];
    if (editingPaperId) {
      next = papers.map((p) =>
        p.id === editingPaperId
          ? {
              ...p,
              title: paperTitle.trim(),
              category: paperCategory.trim(),
              year: paperYear.trim(),
              commentary: paperCommentary.trim(),
              driveUrl: paperDriveUrl.trim() || undefined,
            }
          : p
      );
    } else {
      next = [
        {
          id: `pdf_${Date.now()}`,
          title: paperTitle.trim(),
          category: paperCategory.trim(),
          year: paperYear.trim(),
          author: "Dr. Anjan Kumar Pal",
          fileName: "research-paper.pdf",
          fileSize: "PDF",
          commentary: paperCommentary.trim(),
          driveUrl: paperDriveUrl.trim() || undefined,
          uploadedAt: "Admin Published",
        },
        ...papers,
      ];
    }
    setPapers(next);
    setPaperTitle("");
    setPaperCommentary("");
    setPaperDriveUrl("");
    setEditingPaperId(null);
    await callConfigApi({ action: "updateResearchPapers", papers: next }, "Research papers updated live!");
  };

  const handleDeletePaper = async (id: string) => {
    const next = papers.filter((p) => p.id !== id);
    setPapers(next);
    await callConfigApi({ action: "updateResearchPapers", papers: next }, "Research paper deleted!");
  };

  // Talks CRUD
  const handleSaveTalk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!talkTitle.trim()) return;
    let next: TalkMediaItem[];
    if (editingTalkId) {
      next = talks.map((t) =>
        t.id === editingTalkId
          ? {
              ...t,
              title: talkTitle.trim(),
              category: talkCategory,
              event: talkEvent.trim(),
              location: talkLocation.trim(),
              date: talkDate.trim(),
              description: talkDesc.trim(),
            }
          : t
      );
    } else {
      next = [
        {
          id: `talk_${Date.now()}`,
          title: talkTitle.trim(),
          category: talkCategory,
          event: talkEvent.trim() || "Academic Lecture",
          location: talkLocation.trim() || "Odisha, India",
          date: talkDate.trim() || "2026",
          duration: "45 mins",
          description: talkDesc.trim(),
          linkText: "View Details",
        },
        ...talks,
      ];
    }
    setTalks(next);
    setTalkTitle("");
    setTalkEvent("");
    setTalkLocation("");
    setTalkDate("");
    setTalkDesc("");
    setEditingTalkId(null);
    await callConfigApi({ action: "updateTalks", talks: next }, "Talks & Media updated live!");
  };

  const handleDeleteTalk = async (id: string) => {
    const next = talks.filter((t) => t.id !== id);
    setTalks(next);
    await callConfigApi({ action: "updateTalks", talks: next }, "Talk deleted!");
  };

  const section = SECTION_FIELDS[subTab];

  return (
    <div className="space-y-6">
      {statusMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-mono font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Sub-navigation for every page/section */}
      <div className="flex flex-wrap gap-2 bg-museum-parchment/70 p-2 rounded-2xl border border-museum-stone">
        {[
          { id: "HOMEPAGE_HERO", label: "Home: Hero", icon: Layout },
          { id: "HOMEPAGE_ABOUT", label: "Home: About Bio", icon: User },
          { id: "HOMEPAGE_OTHER", label: "Home: Spotlight & CTA", icon: Globe },
          { id: "ABOUT_PAGE", label: "About Page", icon: User },
          { id: "RESEARCH_PAPERS", label: "Research Papers", icon: BookOpen },
          { id: "TALKS_MEDIA", label: "Talks & Media", icon: Mic },
          { id: "FOOTER", label: "Footer & Global", icon: Globe },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                subTab === tab.id
                  ? "bg-[#8A3324] text-white shadow-xs"
                  : "bg-museum-ivory text-museum-charcoal border border-museum-stone hover:border-[#8A3324]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Text / Image Field Editor for Standard Sections */}
      {section && (
        <div className="bg-museum-parchment/50 border border-museum-stone rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-museum-stone pb-4">
            <h3 className="font-serif text-2xl font-bold text-museum-charcoal">{section.title}</h3>
            <button
              onClick={() => handleSaveSection(section.fields)}
              disabled={saving}
              className="px-5 py-2.5 bg-[#8A3324] hover:bg-museum-mutedRed text-white rounded-xl text-xs font-mono font-bold uppercase flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving..." : "Save Section Changes"}</span>
            </button>
          </div>

          <div className="space-y-5">
            {section.fields.map((field) => {
              const isDeleted = config.deletedKeys.includes(field.key);
              const currentValue =
                drafts[field.key] !== undefined ? drafts[field.key] : field.defaultValue;

              return (
                <div key={field.key} className="bg-museum-ivory border border-museum-stone rounded-xl p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-mono font-bold uppercase text-museum-charcoal">
                      {field.label}
                      {isDeleted && (
                        <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 rounded text-[10px]">
                          DELETED
                        </span>
                      )}
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleResetField(field.key)}
                        className="px-2.5 py-1 text-[10px] font-mono bg-museum-parchment border border-museum-stone rounded-lg hover:border-[#8A3324] flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteField(field.key)}
                        className="px-2.5 py-1 text-[10px] font-mono bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>

                  {field.multiline ? (
                    <textarea
                      rows={3}
                      value={currentValue}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [field.key]: e.target.value }))}
                      className="w-full bg-museum-parchment border border-museum-stone rounded-xl p-3 text-sm text-museum-charcoal focus:border-[#8A3324] focus:outline-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={currentValue}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [field.key]: e.target.value }))}
                      className="w-full bg-museum-parchment border border-museum-stone rounded-xl p-3 text-sm text-museum-charcoal focus:border-[#8A3324] focus:outline-none"
                    />
                  )}

                  {field.isImage && (
                    <div className="flex items-center gap-3 pt-1">
                      <label className="inline-flex items-center gap-2 px-3 py-1.5 bg-museum-parchment border border-museum-stone rounded-lg text-xs font-mono cursor-pointer hover:border-[#8A3324]">
                        <Upload className="w-3.5 h-3.5 text-[#8A3324]" />
                        <span>Upload New Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handlePortraitUpload(field.key, e)}
                          className="hidden"
                        />
                      </label>
                      {currentValue && (
                        <img
                          src={currentValue}
                          alt="Preview"
                          className="w-12 h-12 rounded-lg object-cover border border-museum-stone"
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* About Page: Add / Edit / Delete Bio Paragraphs */}
      {subTab === "ABOUT_PAGE" && (
        <div className="bg-museum-parchment/50 border border-museum-stone rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between border-b border-museum-stone pb-3">
            <h3 className="font-serif text-2xl font-bold text-museum-charcoal">
              About Page — Biography Paragraphs (Add / Edit / Delete)
            </h3>
            <button
              onClick={() => saveBioParagraphs(bioParagraphs)}
              disabled={saving}
              className="px-4 py-2 bg-[#8A3324] text-white rounded-xl text-xs font-mono font-bold uppercase cursor-pointer"
            >
              Save Paragraphs
            </button>
          </div>

          <div className="space-y-3">
            {bioParagraphs.map((para, idx) => (
              <div key={idx} className="flex gap-3 items-start bg-museum-ivory p-3 rounded-xl border border-museum-stone">
                <textarea
                  rows={3}
                  value={para}
                  onChange={(e) => {
                    const next = [...bioParagraphs];
                    next[idx] = e.target.value;
                    setBioParagraphs(next);
                  }}
                  className="flex-1 bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm text-museum-charcoal"
                />
                <button
                  type="button"
                  onClick={() => saveBioParagraphs(bioParagraphs.filter((_, i) => i !== idx))}
                  className="p-2 text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                  title="Delete paragraph"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            <textarea
              rows={2}
              value={newParagraph}
              onChange={(e) => setNewParagraph(e.target.value)}
              placeholder="Write a new biography paragraph to add..."
              className="flex-1 bg-museum-ivory border border-museum-stone rounded-xl p-3 text-sm"
            />
            <button
              type="button"
              onClick={() => {
                if (!newParagraph.trim()) return;
                const next = [...bioParagraphs, newParagraph.trim()];
                setNewParagraph("");
                saveBioParagraphs(next);
              }}
              className="px-4 py-2 bg-museum-charcoal text-white rounded-xl text-xs font-mono font-bold uppercase flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Paragraph</span>
            </button>
          </div>
        </div>
      )}

      {/* Research Papers Manager */}
      {subTab === "RESEARCH_PAPERS" && (
        <div className="bg-museum-parchment/50 border border-museum-stone rounded-2xl p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-2xl font-bold text-museum-charcoal border-b border-museum-stone pb-3">
            Research Papers & PDF Dossiers (Add / Edit / Delete)
          </h3>

          <form onSubmit={handleSavePaper} className="bg-museum-ivory p-5 rounded-xl border border-museum-stone space-y-3 text-xs">
            <div className="font-mono font-bold uppercase text-[#8A3324]">
              {editingPaperId ? "Edit Research Paper" : "Add New Research Paper"}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={paperTitle}
                onChange={(e) => setPaperTitle(e.target.value)}
                placeholder="Paper Title *"
                required
                className="sm:col-span-2 bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
              />
              <input
                type="text"
                value={paperYear}
                onChange={(e) => setPaperYear(e.target.value)}
                placeholder="Year"
                className="bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={paperCategory}
                onChange={(e) => setPaperCategory(e.target.value)}
                placeholder="Category"
                className="bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
              />
              <input
                type="text"
                value={paperDriveUrl}
                onChange={(e) => setPaperDriveUrl(e.target.value)}
                placeholder="PDF / Google Drive URL"
                className="bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
              />
            </div>
            <textarea
              rows={2}
              value={paperCommentary}
              onChange={(e) => setPaperCommentary(e.target.value)}
              placeholder="Abstract / Commentary"
              className="w-full bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-4 py-2 bg-[#8A3324] text-white rounded-lg font-mono font-bold uppercase cursor-pointer"
              >
                {editingPaperId ? "Update Paper" : "Add Paper"}
              </button>
              {editingPaperId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingPaperId(null);
                    setPaperTitle("");
                    setPaperCommentary("");
                    setPaperDriveUrl("");
                  }}
                  className="px-4 py-2 bg-museum-parchment border border-museum-stone rounded-lg font-mono cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3">
            {papers.map((p) => (
              <div key={p.id} className="bg-museum-ivory p-4 rounded-xl border border-museum-stone flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono text-[#8A3324] font-bold">
                    {p.year} · {p.category}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-museum-charcoal">{p.title}</h4>
                  <p className="text-xs text-museum-charcoalLight mt-1">{p.commentary}</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPaperId(p.id);
                      setPaperTitle(p.title);
                      setPaperCategory(p.category);
                      setPaperYear(p.year);
                      setPaperCommentary(p.commentary);
                      setPaperDriveUrl(p.driveUrl || "");
                    }}
                    className="p-2 bg-museum-parchment border border-museum-stone rounded-lg hover:border-[#8A3324] cursor-pointer"
                    title="Edit"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeletePaper(p.id)}
                    className="p-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Talks & Media Manager */}
      {subTab === "TALKS_MEDIA" && (
        <div className="bg-museum-parchment/50 border border-museum-stone rounded-2xl p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-2xl font-bold text-museum-charcoal border-b border-museum-stone pb-3">
            Talks & Media (Add / Edit / Delete)
          </h3>

          <form onSubmit={handleSaveTalk} className="bg-museum-ivory p-5 rounded-xl border border-museum-stone space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={talkTitle}
                onChange={(e) => setTalkTitle(e.target.value)}
                placeholder="Talk / Media Title *"
                required
                className="sm:col-span-2 bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
              />
              <select
                value={talkCategory}
                onChange={(e) => setTalkCategory(e.target.value as TalkMediaItem["category"])}
                className="bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
              >
                <option value="LECTURE">LECTURE</option>
                <option value="KEYNOTE">KEYNOTE</option>
                <option value="DOCUMENTARY">DOCUMENTARY</option>
                <option value="PODCAST">PODCAST</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={talkEvent}
                onChange={(e) => setTalkEvent(e.target.value)}
                placeholder="Event / Series"
                className="bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
              />
              <input
                type="text"
                value={talkLocation}
                onChange={(e) => setTalkLocation(e.target.value)}
                placeholder="Location"
                className="bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
              />
              <input
                type="text"
                value={talkDate}
                onChange={(e) => setTalkDate(e.target.value)}
                placeholder="Date (e.g. Dec 2026)"
                className="bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
              />
            </div>
            <textarea
              rows={2}
              value={talkDesc}
              onChange={(e) => setTalkDesc(e.target.value)}
              placeholder="Description"
              className="w-full bg-museum-parchment border border-museum-stone rounded-lg p-2.5 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#8A3324] text-white rounded-lg font-mono font-bold uppercase cursor-pointer"
            >
              {editingTalkId ? "Update Talk" : "Add Talk"}
            </button>
          </form>

          <div className="space-y-3">
            {talks.map((t) => (
              <div key={t.id} className="bg-museum-ivory p-4 rounded-xl border border-museum-stone flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono text-[#8A3324] font-bold">
                    {t.category} · {t.date} · {t.location}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-museum-charcoal">{t.title}</h4>
                  <p className="text-xs text-museum-charcoalLight mt-1">{t.description}</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingTalkId(t.id);
                      setTalkTitle(t.title);
                      setTalkCategory(t.category);
                      setTalkEvent(t.event);
                      setTalkLocation(t.location);
                      setTalkDate(t.date);
                      setTalkDesc(t.description);
                    }}
                    className="p-2 bg-museum-parchment border border-museum-stone rounded-lg hover:border-[#8A3324] cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTalk(t.id)}
                    className="p-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
