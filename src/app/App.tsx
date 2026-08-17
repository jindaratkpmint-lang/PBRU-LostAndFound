import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend,
} from "recharts";
import {
  Search, MapPin, Clock, Phone, ArrowRight, Plus, X, CheckCircle,
  RotateCcw, ShieldCheck, Menu, ChevronRight, Lock, LogOut,
  LayoutDashboard, Package, BarChart2, Settings, Eye,
  ThumbsUp, ThumbsDown, Trash2, GraduationCap, Bell, AlertCircle, User,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Page = "home" | "admin-login" | "admin";
type AdminTab = "overview" | "items" | "reports" | "settings";
type ItemStatus = "pending" | "approved" | "resolved" | "rejected";

interface Item {
  id: number;
  type: "lost" | "found";
  status: ItemStatus;
  title: string;
  desc: string;
  location: string;
  date: string;
  contact: string;
  studentId: string;
  reward?: string;
  img: string;
  tag: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const FH = { fontFamily: "'Prompt', 'Sarabun', sans-serif" };
const FB = { fontFamily: "'Sarabun', 'Prompt', sans-serif" };
const FM = { fontFamily: "'DM Mono', monospace" };

const CAMPUS_LOCS = [
  "สำนักวิทยบริการและเทคโนโลยีสารสนเทศ", "อาคารนิวัตสโมสร", "คณะมนุษยศาสตร์และสังคมศาสตร์", "คณะครุศาสตร์",
  "คณะพยาบาลศาสตร์และวิทยาการสุขภาพ", "คณะวิศวกรรมศาสตร์", "คณะวิทยาการจัดการ",
  "คณะวิทยาศาสตร์และเทคโนโลยี", "คณะเทคโนโลยีสารสนเทศ", "สนามกีฬาจุฬานนท์กีฬาสถาน",
  "หอพักเพชรไพลิน", "หอพักเพชรสายรุ้ง", "คณะเทคโนโลยีการเกษตร",
  "วิทยาลัยนวัตกรรมอาหารและอุตสาหกรรมบริการ", "รถรับส่งมหาวิทยาลัย", "อื่นๆ",
];

const CATS = [
  "ทั้งหมด", "กระเป๋า", "อิเล็กทรอนิกส์", "กุญแจ",
  "กระเป๋าสตางค์", "เอกสาร", "หนังสือ", "เสื้อผ้า", "อื่นๆ",
];

const TAG_CLR: Record<string, string> = {
  กระเป๋า: "bg-emerald-100 text-emerald-800",
  อิเล็กทรอนิกส์: "bg-blue-100 text-blue-800",
  กุญแจ: "bg-amber-100 text-amber-800",
  "กระเป๋าสตางค์": "bg-purple-100 text-purple-800",
  เอกสาร: "bg-red-100 text-red-800",
  หนังสือ: "bg-orange-100 text-orange-800",
  เสื้อผ้า: "bg-pink-100 text-pink-800",
  "อื่นๆ": "bg-gray-100 text-gray-700",
};

const ST: Record<ItemStatus, string> = {
  pending: "bg-amber-100 text-amber-700 border border-amber-200",
  approved: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  resolved: "bg-blue-100 text-blue-700 border border-blue-200",
  rejected: "bg-red-100 text-red-700 border border-red-200",
};

const SL: Record<ItemStatus, string> = {
  pending: "รออนุมัติ",
  approved: "อนุมัติแล้ว",
  resolved: "คืนสำเร็จ",
  rejected: "ปฏิเสธ",
};

const WEEKLY = [
  { day: "จ", lost: 4, found: 6 },
  { day: "อ", lost: 7, found: 3 },
  { day: "พ", lost: 5, found: 8 },
  { day: "พฤ", lost: 3, found: 5 },
  { day: "ศ", lost: 9, found: 4 },
  { day: "ส", lost: 2, found: 3 },
  { day: "อา", lost: 1, found: 2 },
];

// ─── Seed Data ────────────────────────────────────────────────────────────────

const INIT: Item[] = [
  {
    id: 1, type: "lost", status: "approved",
    title: "กระเป๋าเป้สีดำ",
    desc: "กระเป๋าเป้ผ้าสีดำ มีพวงกุญแจรูปลิงห้อยอยู่ ภายในมีสมุดจดและแล็ปท็อป Lenovo อยู่ด้วย",
    location: "อาคารราชพฤกษ์ (อาคาร 26) ชั้น 2", date: "10 ส.ค. 2569",
    contact: "081-111-2222", studentId: "65102001", reward: "500 บาท",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=260&fit=crop&auto=format",
    tag: "กระเป๋า",
  },
  {
    id: 2, type: "lost", status: "pending",
    title: "บัตรนักศึกษา รหัส 65102345",
    desc: "บัตรนักศึกษาชื่อ นายอนุวัฒน์ สมใจ คณะวิศวกรรมศาสตร์ ปีที่ 3 หายในช่วงพักกลางวัน",
    location: "อาคารนิวัตสโมสร", date: "9 ส.ค. 2569",
    contact: "089-222-3333", studentId: "65102345",
    img: "https://images.unsplash.com/photo-1568667256549-094cd1b1b9d6?w=400&h=260&fit=crop&auto=format",
    tag: "เอกสาร",
  },
  {
    id: 3, type: "lost", status: "approved",
    title: "แล็ปท็อป Lenovo ThinkPad X1",
    desc: "แล็ปท็อปสีดำ Lenovo ThinkPad X1 Carbon มีสติกเกอร์ทีมโปรแกรมมิ่งติดอยู่ที่ฝาหลัง",
    location: "ห้องปฏิบัติการคอมพิวเตอร์ 26201", date: "8 ส.ค. 2569",
    contact: "092-333-4444", studentId: "64103222", reward: "1,000 บาท",
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=260&fit=crop&auto=format",
    tag: "อิเล็กทรอนิกส์",
  },
  {
    id: 4, type: "lost", status: "resolved",
    title: "กุญแจหอพักนักศึกษา",
    desc: "พวงกุญแจมีกุญแจ 3 ดอก พวงกุญแจสีเขียวรูปใบไม้ มีสายเชือกถักสีเหลืองผูกอยู่",
    location: "สนามกีฬาจุฬานนท์กีฬาสถาน", date: "7 ส.ค. 2569",
    contact: "095-444-5555", studentId: "66101050",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=260&fit=crop&auto=format",
    tag: "กุญแจ",
  },
  {
    id: 5, type: "found", status: "approved",
    title: "โทรศัพท์ iphone 11",
    desc: "พบโทรศัพท์ iphone 11 สีดำ หน้าจอล็อค มีเคสโปร่งใส เก็บรักษาไว้แล้วที่เเม่บ้าน",
    location: "อาคารเรียน SU ห้อง SU-403", date: "9 ส.ค. 2569",
    contact: "088-555-6666", studentId: "แม่บ้าน",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=260&fit=crop&auto=format",
    tag: "อิเล็กทรอนิกส์",
  },
  {
    id: 6, type: "found", status: "approved",
    title: "หูฟัง",
    desc: "พบ หูฟัง วางอยู่บนโต๊ะในโรงอาหาร แจ้งเจ้าหน้าที่แล้ว ติดต่อรับคืนได้เลย",
    location: "โรงอาหาร ชั้น 2", date: "8 ส.ค. 2569",
    contact: "083-666-7777", studentId: "65204010",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=260&fit=crop&auto=format",
    tag: "อิเล็กทรอนิกส์",
  },
  {
    id: 7, type: "found", status: "pending",
    title: "กระเป๋าสตางค์หนังสีน้ำตาล",
    desc: "พบกระเป๋าสตางค์บนรถรับส่งมหาวิทยาลัย มีบัตรนักศึกษาและเงินสดอยู่ภายใน",
    location: "รถรับส่งมหาวิทยาลัย", date: "7 ส.ค. 2569",
    contact: "090-777-8888", studentId: "65305210",
    img: "https://images.unsplash.com/photo-1580828343064-fde4fc206bc6?w=400&h=260&fit=crop&auto=format",
    tag: "กระเป๋าสตางค์",
  },
  {
    id: 8, type: "found", status: "resolved",
    title: "หนังสือตำราเรียน Calculus II",
    desc: "พบหนังสือ Calculus ฉบับภาษาไทย มีชื่อและรหัสนักศึกษาเขียนไว้หน้าแรก คืนเจ้าของเรียบร้อยแล้ว",
    location: "คณะวิทยาศาสตร์และเทคโนโลยี ห้อง SC-205", date: "6 ส.ค. 2569",
    contact: "093-888-9999", studentId: "64301005",
    img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=260&fit=crop&auto=format",
    tag: "หนังสือ",
  },
  {
    id: 9, type: "lost", status: "pending",
    title: "แว่นตา Ray-Ban กรอบดำ",
    desc: "แว่นตากรอบดำ ยี่ห้อ Ray-Ban รุ่น Wayfarer อยู่ในซองผ้าสีน้ำเงิน หายระหว่างเรียน",
    location: "คณะวิทยาการจัดการ ห้อง 18302", date: "10 ส.ค. 2569",
    contact: "086-999-0000", studentId: "65401299",
    img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=260&fit=crop&auto=format",
    tag: "อื่นๆ",
  },
  {
    id: 10, type: "found", status: "approved",
    title: "เสื้อแจ็กเก็ต",
    desc: "พบแจ็กเก็ตไซส์ L ลืมไว้บนเก้าอี้ในห้อง เก็บรักษาไว้แล้ว",
    location: "ห้อง 33508", date: "5 ส.ค. 2569",
    contact: "02-xxx-xxxx ต่อ 1234", studentId: "งานอนามัย",
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=260&fit=crop&auto=format",
    tag: "เสื้อผ้า",
  },
];

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [items, setItems] = useState<Item[]>(INIT);

  // Home state
  const [tab, setTab] = useState<"lost" | "found">("lost");
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("ทั้งหมด");
  const [modal, setModal] = useState<null | "lost" | "found">(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [detailItem, setDetailItem] = useState<Item | null>(null);
  const [form, setForm] = useState({
    title: "", desc: "", location: "", tag: "", date: "", contact: "", studentId: "", reward: "",
  });

  // Admin state
  const [adminTab, setAdminTab] = useState<AdminTab>("overview");
  const [loginForm, setLoginForm] = useState({ u: "", p: "" });
  const [loginError, setLoginError] = useState(false);
  const [adminSearch, setAdminSearch] = useState("");
  const [adminStatus, setAdminStatus] = useState<"all" | ItemStatus>("all");
  const [adminType, setAdminType] = useState<"all" | "lost" | "found">("all");

  // ── Computed ──────────────────────────────────────────────────────────────

  const publicItems = items.filter(
    (i) =>
      i.status === "approved" &&
      i.type === tab &&
      (cat === "ทั้งหมด" || i.tag === cat) &&
      (search === "" || i.title.includes(search) || i.location.includes(search) || i.tag.includes(search))
  );

  const adminItems = items.filter(
    (i) =>
      (adminType === "all" || i.type === adminType) &&
      (adminStatus === "all" || i.status === adminStatus) &&
      (adminSearch === "" ||
        i.title.includes(adminSearch) ||
        i.studentId.includes(adminSearch) ||
        i.location.includes(adminSearch))
  );

  const stats = {
    total: items.length,
    pending: items.filter((i) => i.status === "pending").length,
    resolved: items.filter((i) => i.status === "resolved").length,
    lost: items.filter((i) => i.type === "lost").length,
    found: items.filter((i) => i.type === "found").length,
  };

  // ── Handlers ─────────────────────────────────────────────────────────────

  const approve = (id: number) =>
    setItems((p) => p.map((i) => (i.id === id ? { ...i, status: "approved" as ItemStatus } : i)));
  const reject = (id: number) =>
    setItems((p) => p.map((i) => (i.id === id ? { ...i, status: "rejected" as ItemStatus } : i)));
  const resolve = (id: number) =>
    setItems((p) => p.map((i) => (i.id === id ? { ...i, status: "resolved" as ItemStatus } : i)));
  const remove = (id: number) => setItems((p) => p.filter((i) => i.id !== id));

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.u === "admin" && loginForm.p === "admin123") {
      setPage("admin");
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const openModal = (type: "lost" | "found") => {
    setModal(type);
    setSubmitted(false);
    setForm({ title: "", desc: "", location: "", tag: "", date: "", contact: "", studentId: "", reward: "" });
  };

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: Item = {
      id: Date.now(),
      type: modal!,
      status: "pending",
      title: form.title,
      desc: form.desc,
      location: form.location,
      date: new Date().toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" }),
      contact: form.contact,
      studentId: form.studentId,
      reward: form.reward || undefined,
      img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=260&fit=crop&auto=format",
      tag: form.tag || "อื่นๆ",
    };
    setItems((p) => [newItem, ...p]);
    setSubmitted(true);
    setTimeout(() => { setModal(null); setSubmitted(false); }, 2800);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  // ══════════════════════════════════════════════════════════════════════════
  // ADMIN LOGIN
  // ══════════════════════════════════════════════════════════════════════════

  if (page === "admin-login") {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center p-4" style={FB}>
        <div className="w-full max-w-sm">
          <button
            onClick={() => setPage("home")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            กลับหน้าหลัก
          </button>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-border">
            <div className="bg-primary px-6 py-8 text-center">
              <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Lock className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-lg font-bold text-white" style={FH}>เข้าสู่ระบบแอดมิน</h2>
              <p className="text-white/55 text-xs mt-1">ระบบจัดการของหาย-พบ PBRU</p>
            </div>

            <form onSubmit={handleLogin} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                  ชื่อผู้ใช้
                </label>
                <input
                  type="text" required
                  value={loginForm.u}
                  onChange={(e) => setLoginForm({ ...loginForm, u: e.target.value })}
                  placeholder="username"
                  className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors"
                  style={FB}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                  รหัสผ่าน
                </label>
                <input
                  type="password" required
                  value={loginForm.p}
                  onChange={(e) => setLoginForm({ ...loginForm, p: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors"
                  style={FB}
                />
              </div>

              {loginError && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2.5 rounded-xl">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-emerald-800 transition-colors text-sm"
                style={FH}
              >
                เข้าสู่ระบบ
              </button>

              <p className="text-center text-xs text-muted-foreground">
                ทดสอบ: <span style={FM}>admin</span> /{" "}
                <span style={FM}>admin123</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════════
  // ADMIN DASHBOARD
  // ══════════════════════════════════════════════════════════════════════════

  if (page === "admin") {
    return (
      <div className="flex h-screen bg-secondary overflow-hidden" style={FB}>

        {/* ─── Sidebar ─── */}
        <aside className="w-64 bg-primary flex flex-col flex-shrink-0 overflow-y-auto">
          <div className="px-5 py-5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center flex-shrink-0">
                <RotateCcw className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <div className="text-white font-bold text-sm leading-tight" style={FH}>PBRU Lost & Found</div>
                <div className="text-white/45 text-xs">ระบบผู้ดูแล</div>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-3 py-5 space-y-1">
            {(
              [
                { id: "overview" as AdminTab, label: "ภาพรวม", icon: <LayoutDashboard className="w-4 h-4" /> },
                { id: "items" as AdminTab, label: "จัดการรายการ", icon: <Package className="w-4 h-4" />, badge: stats.pending },
                { id: "reports" as AdminTab, label: "รายงานสถิติ", icon: <BarChart2 className="w-4 h-4" /> },
                { id: "settings" as AdminTab, label: "ตั้งค่าระบบ", icon: <Settings className="w-4 h-4" /> },
              ] as const
            ).map((nav) => (
              <button
                key={nav.id}
                onClick={() => setAdminTab(nav.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  adminTab === nav.id
                    ? "bg-white/15 text-white"
                    : "text-white/55 hover:bg-white/8 hover:text-white/80"
                }`}
              >
                {nav.icon}
                <span className="flex-1 text-left">{nav.label}</span>
                {"badge" in nav && nav.badge > 0 && (
                  <span className="bg-amber-400 text-amber-900 text-xs font-bold px-1.5 py-0.5 rounded-full">
                    {nav.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 mb-3 px-1">
              <div className="w-8 h-8 bg-white/15 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-white text-xs font-semibold">ผู้ดูแลระบบ</div>
                <div className="text-white/45 text-xs truncate">admin@utb.ac.th</div>
              </div>
            </div>
            <button
              onClick={() => { setPage("home"); setAdminTab("overview"); }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/55 hover:text-white/80 hover:bg-white/8 text-xs transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              ออกจากระบบ
            </button>
          </div>
        </aside>

        {/* ─── Main ─── */}
        <main className="flex-1 overflow-y-auto flex flex-col">

          {/* Top bar */}
          <div className="bg-white border-b border-border px-8 py-4 flex items-center justify-between sticky top-0 z-10 flex-shrink-0">
            <div>
              <h1 className="text-lg font-bold text-foreground leading-tight" style={FH}>
                {adminTab === "overview" && "ภาพรวมระบบ"}
                {adminTab === "items" && "จัดการรายการของหาย-เจอ"}
                {adminTab === "reports" && "รายงานสถิติ"}
                {adminTab === "settings" && "ตั้งค่าระบบ"}
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                มหาวิทยาลัยราชภัฎเพชรบุรี (PBRU) •{" "}
                {new Date().toLocaleDateString("th-TH", { dateStyle: "long" })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPage("home")}
                className="text-xs text-muted-foreground hover:text-primary border border-border px-3 py-1.5 rounded-lg transition-colors"
              >
                ดูหน้าหลัก
              </button>
              <button className="relative p-2 rounded-xl hover:bg-secondary transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                {stats.pending > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-400 rounded-full" />
                )}
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-8">

            {/* ── OVERVIEW ── */}
            {adminTab === "overview" && (
              <div className="space-y-6">

                {/* Stat cards */}
                <div className="grid grid-cols-2 xl:grid-cols-5 gap-4">
                  {[
                    { label: "รายการทั้งหมด", value: stats.total, clr: "bg-primary/10 text-primary", icon: <Package className="w-5 h-5" /> },
                    { label: "รออนุมัติ", value: stats.pending, clr: "bg-amber-100 text-amber-700", icon: <AlertCircle className="w-5 h-5" /> },
                    { label: "คืนสำเร็จ", value: stats.resolved, clr: "bg-blue-100 text-blue-700", icon: <CheckCircle className="w-5 h-5" /> },
                    { label: "ของหาย", value: stats.lost, clr: "bg-red-100 text-red-700", icon: <Search className="w-5 h-5" /> },
                    { label: "ของเจอ", value: stats.found, clr: "bg-emerald-100 text-emerald-700", icon: <ThumbsUp className="w-5 h-5" /> },
                  ].map((s) => (
                    <div key={s.label} className="bg-white rounded-2xl p-5 border border-border">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.clr}`}>
                        {s.icon}
                      </div>
                      <div className="text-2xl font-bold text-foreground mb-0.5" style={FH}>{s.value}</div>
                      <div className="text-xs text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Chart + Pending queue */}
                <div className="grid lg:grid-cols-[1fr_360px] gap-6">

                  <div className="bg-white rounded-2xl p-6 border border-border">
                    <div className="mb-5">
                      <h3 className="font-bold text-foreground" style={FH}>รายการรายสัปดาห์</h3>
                      <p className="text-xs text-muted-foreground">สัปดาห์ที่ 32 ปี 2569</p>
                    </div>
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={WEEKLY} barGap={4} barSize={16}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(26,92,50,0.08)" />
                        <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#4b7a5a" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "#4b7a5a" }} axisLine={false} tickLine={false} width={28} />
                        <Tooltip
                          contentStyle={{ borderRadius: "12px", border: "1px solid rgba(26,92,50,0.12)", fontSize: "12px", fontFamily: "'Sarabun',sans-serif" }}
                          formatter={(val: any, name: any) => [val, name === "lost" ? "ของหาย" : "ของเจอ"]}
                        />
                        <Legend formatter={(v) => (v === "lost" ? "ของหาย" : "ของเจอ")} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "12px" }} />
                        <Bar dataKey="lost" fill="#ef4444" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="found" fill="#1a5c32" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-border flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-foreground" style={FH}>รออนุมัติ</h3>
                      <button onClick={() => { setAdminTab("items"); setAdminStatus("pending"); }} className="text-xs text-primary hover:underline">
                        ดูทั้งหมด
                      </button>
                    </div>
                    <div className="space-y-2.5 flex-1">
                      {items.filter((i) => i.status === "pending").slice(0, 5).map((item) => (
                        <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-secondary hover:bg-amber-50 transition-colors cursor-pointer" onClick={() => setDetailItem(item)}>
                          <img src={item.img} alt={item.title} className="w-10 h-10 rounded-lg object-cover bg-muted flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-semibold text-foreground truncate">{item.title}</div>
                            <div className="text-xs text-muted-foreground">{item.location}</div>
                          </div>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${item.type === "lost" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}>
                            {item.type === "lost" ? "หาย" : "เจอ"}
                          </span>
                        </div>
                      ))}
                      {stats.pending === 0 && (
                        <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground py-8">
                          ไม่มีรายการรออนุมัติ
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom KPI strip */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "อัตราคืนสำเร็จ", value: `${Math.round((stats.resolved / Math.max(stats.total, 1)) * 100)}%`, sub: "ของรายการทั้งหมด" },
                    { label: "รายการใหม่วันนี้", value: "5", sub: "รายการ" },
                    { label: "เวลาตอบสนองเฉลี่ย", value: "18 ชม.", sub: "ต่อรายการ" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white rounded-2xl p-5 border border-border text-center">
                      <div className="text-2xl font-bold text-primary mb-1" style={FH}>{s.value}</div>
                      <div className="text-sm font-semibold text-foreground">{s.label}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{s.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── ITEMS MANAGEMENT ── */}
            {adminTab === "items" && (
              <div className="space-y-5">

                {/* Filter bar */}
                <div className="bg-white rounded-2xl p-4 border border-border flex flex-wrap gap-3 items-center">
                  <div className="flex items-center gap-2 bg-secondary rounded-xl px-3.5 py-2.5 flex-1 min-w-52">
                    <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <input
                      type="text"
                      placeholder="ค้นหาชื่อสิ่งของ, รหัสนักศึกษา, สถานที่..."
                      value={adminSearch}
                      onChange={(e) => setAdminSearch(e.target.value)}
                      className="bg-transparent text-sm outline-none flex-1 placeholder-muted-foreground"
                      style={FB}
                    />
                    {adminSearch && (
                      <button onClick={() => setAdminSearch("")}>
                        <X className="w-3.5 h-3.5 text-muted-foreground" />
                      </button>
                    )}
                  </div>

                  <select
                    value={adminType}
                    onChange={(e) => setAdminType(e.target.value as any)}
                    className="px-3.5 py-2.5 border border-border rounded-xl text-sm bg-white outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer"
                    style={FB}
                  >
                    <option value="all">ทุกประเภท</option>
                    <option value="lost">ของหาย</option>
                    <option value="found">ของเจอ</option>
                  </select>

                  <div className="flex bg-secondary rounded-xl p-1 gap-1 flex-wrap">
                    {(["all", "pending", "approved", "resolved", "rejected"] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setAdminStatus(s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                          adminStatus === s ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {s === "all" ? "ทั้งหมด" : SL[s as ItemStatus]}
                        {s === "pending" && stats.pending > 0 && (
                          <span className="ml-1.5 bg-amber-400 text-amber-900 text-xs px-1.5 rounded-full">{stats.pending}</span>
                        )}
                      </button>
                    ))}
                  </div>

                  <span className="text-xs text-muted-foreground ml-auto">{adminItems.length} รายการ</span>
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl border border-border overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm" style={FB}>
                      <thead>
                        <tr className="border-b border-border bg-secondary/40">
                          {["สิ่งของ", "ประเภท", "สถานที่", "รหัสผู้แจ้ง", "วันที่", "สถานะ", "การดำเนินการ"].map((h) => (
                            <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {adminItems.map((item, idx) => (
                          <tr
                            key={item.id}
                            className={`border-b border-border last:border-0 hover:bg-secondary/20 transition-colors ${idx % 2 !== 0 ? "bg-secondary/10" : ""}`}
                          >
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <img src={item.img} alt={item.title} className="w-10 h-10 rounded-lg object-cover bg-muted flex-shrink-0" />
                                <div className="min-w-0">
                                  <div className="font-semibold text-foreground text-sm line-clamp-1">{item.title}</div>
                                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${TAG_CLR[item.tag] ?? "bg-gray-100 text-gray-700"}`}>
                                    {item.tag}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${item.type === "lost" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}>
                                {item.type === "lost" ? "ของหาย" : "ของเจอ"}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1 text-xs text-muted-foreground max-w-36">
                                <MapPin className="w-3 h-3 flex-shrink-0 text-primary" />
                                <span className="truncate">{item.location}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-xs bg-secondary px-2 py-1 rounded-lg" style={FM}>
                                {item.studentId}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">{item.date}</td>
                            <td className="px-4 py-3">
                              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${ST[item.status]}`}>
                                {SL[item.status]}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1.5">
                                {item.status === "pending" && (
                                  <>
                                    <button
                                      onClick={() => approve(item.id)}
                                      title="อนุมัติ"
                                      className="p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-700 transition-colors"
                                    >
                                      <ThumbsUp className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => reject(item.id)}
                                      title="ปฏิเสธ"
                                      className="p-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 transition-colors"
                                    >
                                      <ThumbsDown className="w-3.5 h-3.5" />
                                    </button>
                                  </>
                                )}
                                {item.status === "approved" && (
                                  <button
                                    onClick={() => resolve(item.id)}
                                    title="คืนสำเร็จ"
                                    className="p-1.5 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 transition-colors"
                                  >
                                    <CheckCircle className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                <button
                                  onClick={() => setDetailItem(item)}
                                  title="ดูรายละเอียด"
                                  className="p-1.5 rounded-lg bg-secondary hover:bg-muted text-muted-foreground transition-colors"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => remove(item.id)}
                                  title="ลบ"
                                  className="p-1.5 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-600 transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {adminItems.length === 0 && (
                          <tr>
                            <td colSpan={7} className="text-center py-16 text-muted-foreground text-sm">
                              ไม่พบรายการ
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ── REPORTS ── */}
            {adminTab === "reports" && (
              <div className="space-y-6 max-w-4xl">
                <div className="bg-white rounded-2xl p-6 border border-border">
                  <div className="mb-5">
                    <h3 className="font-bold text-foreground" style={FH}>สถิติรายสัปดาห์</h3>
                    <p className="text-xs text-muted-foreground">สัปดาห์ที่ 32 ปี 2569</p>
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={WEEKLY} barGap={6} barSize={22}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(26,92,50,0.08)" />
                      <XAxis dataKey="day" tick={{ fontSize: 13, fill: "#4b7a5a" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: "#4b7a5a" }} axisLine={false} tickLine={false} width={30} />
                      <Tooltip
                        contentStyle={{ borderRadius: "12px", border: "1px solid rgba(26,92,50,0.12)", fontSize: "13px", fontFamily: "'Sarabun',sans-serif" }}
                        formatter={(val: any, name: any) => [val, name === "lost" ? "ของหาย" : "ของเจอ"]}
                      />
                      <Legend formatter={(v) => (v === "lost" ? "ของหาย" : "ของเจอ")} iconType="circle" iconSize={10} wrapperStyle={{ fontSize: "13px" }} />
                      <Bar dataKey="lost" fill="#ef4444" radius={[5, 5, 0, 0]} />
                      <Bar dataKey="found" fill="#1a5c32" radius={[5, 5, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-6 border border-border">
                    <h3 className="font-bold text-foreground mb-5" style={FH}>ประเภทของที่หายบ่อย</h3>
                    <div className="space-y-4">
                      {[
                        { cat: "อิเล็กทรอนิกส์", count: 34, pct: 35 },
                        { cat: "กระเป๋า", count: 28, pct: 28 },
                        { cat: "กุญแจ", count: 18, pct: 18 },
                        { cat: "เอกสาร", count: 12, pct: 12 },
                        { cat: "อื่นๆ", count: 7, pct: 7 },
                      ].map(({ cat, count, pct }) => (
                        <div key={cat} className="flex items-center gap-4">
                          <div className="w-24 text-sm text-foreground flex-shrink-0">{cat}</div>
                          <div className="flex-1 bg-secondary rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <div className="w-16 text-right text-xs text-muted-foreground">{count} รายการ</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-border">
                    <h3 className="font-bold text-foreground mb-5" style={FH}>จุดที่พบของบ่อยที่สุด</h3>
                    <div className="space-y-3">
                      {[
                        { loc: "อาคารนิวัตสโมสร", count: 22 },
                        { loc: "สำนักวิทยบริการและเทคโนโลยีสารสนเทศ", count: 18 },
                        { loc: "คณะมนุษยศาสตร์และสังคมศาสตร์", count: 15 },
                        { loc: "สนามกีฬาจุฬานนท์กีฬาสถาน", count: 11 },
                        { loc: "รถรับส่ง", count: 8 },
                      ].map(({ loc, count }, i) => (
                        <div key={loc} className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-primary">{i + 1}</span>
                          </div>
                          <div className="flex-1 text-sm text-foreground">{loc}</div>
                          <div className="text-xs font-semibold text-primary">{count}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── SETTINGS ── */}
            {adminTab === "settings" && (
              <div className="max-w-lg space-y-5">
                <div className="bg-white rounded-2xl p-6 border border-border">
                  <h3 className="font-bold text-foreground mb-4" style={FH}>ข้อมูลระบบ</h3>
                  <div className="space-y-0">
                    {[
                      { label: "ชื่อระบบ", value: "PBRU Lost & Found" },
                      { label: "มหาวิทยาลัย", value: "มหาวิทยาลัยราชภัฎเพชรบุรี" },
                      { label: "อีเมลติดต่อ", value: "lostandfound@pbru.ac.th" },
                      { label: "เบอร์โทรศัพท์", value: "02-xxx-xxxx ต่อ 1234" },
                      { label: "เวอร์ชันระบบ", value: "1.0.0" },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                        <span className="text-sm text-muted-foreground">{label}</span>
                        <span className="text-sm font-semibold text-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-border">
                  <h3 className="font-bold text-foreground mb-4" style={FH}>เปลี่ยนรหัสผ่าน</h3>
                  <div className="space-y-3">
                    {["รหัสผ่านเดิม", "รหัสผ่านใหม่", "ยืนยันรหัสผ่านใหม่"].map((label) => (
                      <div key={label}>
                        <label className="block text-xs text-muted-foreground mb-1.5">{label}</label>
                        <input
                          type="password"
                          className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors"
                          style={FB}
                        />
                      </div>
                    ))}
                    <button
                      className="w-full py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-emerald-800 transition-colors text-sm mt-1"
                      style={FH}
                    >
                      บันทึกรหัสผ่าน
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>

        {/* ─── Admin Item Detail Modal ─── */}
        {detailItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
          >
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
              <div className="relative bg-muted">
                <img src={detailItem.img} alt={detailItem.title} className="w-full h-44 object-cover" />
                <button
                  onClick={() => setDetailItem(null)}
                  className="absolute top-3 right-3 w-8 h-8 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${detailItem.type === "lost" ? "bg-red-500 text-white" : "bg-primary text-white"}`}>
                    {detailItem.type === "lost" ? "ของหาย" : "ของเจอ"}
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${ST[detailItem.status]}`}>
                    {SL[detailItem.status]}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-foreground mb-2" style={FH}>{detailItem.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{detailItem.desc}</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm mb-4">
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">สถานที่</div>
                    <div className="font-semibold text-foreground">{detailItem.location}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">วันที่แจ้ง</div>
                    <div className="font-semibold text-foreground">{detailItem.date}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">รหัสผู้แจ้ง</div>
                    <div className="font-semibold text-foreground" style={FM}>{detailItem.studentId}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">เบอร์ติดต่อ</div>
                    <div className="font-semibold text-foreground">{detailItem.contact}</div>
                  </div>
                  {detailItem.reward && (
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">รางวัล</div>
                      <div className="font-bold text-amber-600">{detailItem.reward}</div>
                    </div>
                  )}
                </div>
                {detailItem.status === "pending" && (
                  <div className="flex gap-2 pt-2 border-t border-border">
                    <button
                      onClick={() => { approve(detailItem.id); setDetailItem(null); }}
                      className="flex-1 py-2.5 bg-primary text-white font-bold rounded-xl text-sm hover:bg-emerald-800 transition-colors"
                      style={FH}
                    >
                      อนุมัติ
                    </button>
                    <button
                      onClick={() => { reject(detailItem.id); setDetailItem(null); }}
                      className="flex-1 py-2.5 bg-red-500 text-white font-bold rounded-xl text-sm hover:bg-red-600 transition-colors"
                      style={FH}
                    >
                      ปฏิเสธ
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════════
  // HOME PAGE (PUBLIC)
  // ══════════════════════════════════════════════════════════════════════════

  return (
    <div className="min-h-screen bg-background text-foreground" style={FB}>

      {/* ─── Navbar ─── */}
      <header className="fixed top-0 inset-x-0 z-50 bg-white/96 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("top")}>
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm">
                <GraduationCap className="w-4 h-4 text-white" strokeWidth={2} />
              </div>
              <div>
                <div className="font-bold text-sm text-primary leading-tight" style={FH}>PBRU Lost & Found</div>
                <div className="text-xs text-muted-foreground leading-tight hidden sm:block">ระบบค้นหาของหาย-พบ มรภ.เพชรบุรี</div>
              </div>
            </div>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-7">
              {[
                { label: "ของหาย", action: () => { setTab("lost"); scrollTo("listings"); } },
                { label: "ของเจอ", action: () => { setTab("found"); scrollTo("listings"); } },
                { label: "วิธีใช้", action: () => scrollTo("how") },
                { label: "ติดต่อ", action: () => scrollTo("contact") },
              ].map(({ label, action }) => (
                <button key={label} onClick={action} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {label}
                </button>
              ))}
            </nav>

            {/* Right actions */}
            <div className="hidden md:flex items-center gap-2.5">
              <button
                onClick={() => openModal("lost")}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-primary border border-primary rounded-xl hover:bg-primary hover:text-white transition-all"
              >
                <Plus className="w-4 h-4" /> แจ้งของหาย
              </button>
              <button
                onClick={() => openModal("found")}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold bg-primary text-white rounded-xl hover:bg-emerald-800 transition-all shadow-sm"
              >
                <CheckCircle className="w-4 h-4" /> แจ้งของเจอ
              </button>
              <button
                onClick={() => setPage("admin-login")}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-muted-foreground border border-border rounded-xl hover:border-primary hover:text-primary transition-all"
              >
                <Lock className="w-3.5 h-3.5" /> แอดมิน
              </button>
            </div>

            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2 rounded-lg hover:bg-secondary">
              {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenu && (
          <div className="md:hidden bg-white border-t border-border px-4 py-4 space-y-1">
            {[
              { label: "ของหาย", action: () => { setTab("lost"); scrollTo("listings"); } },
              { label: "ของเจอ", action: () => { setTab("found"); scrollTo("listings"); } },
              { label: "วิธีใช้", action: () => scrollTo("how") },
              { label: "ติดต่อ", action: () => scrollTo("contact") },
            ].map(({ label, action }) => (
              <button key={label} onClick={action} className="flex w-full items-center py-2.5 px-3 text-sm font-medium rounded-lg hover:bg-secondary hover:text-primary transition-colors">
                {label}
              </button>
            ))}
            <div className="flex gap-2 pt-3 border-t border-border">
              <button onClick={() => { openModal("lost"); setMobileMenu(false); }} className="flex-1 py-2.5 text-sm font-semibold text-primary border border-primary rounded-xl">แจ้งของหาย</button>
              <button onClick={() => { openModal("found"); setMobileMenu(false); }} className="flex-1 py-2.5 text-sm font-semibold bg-primary text-white rounded-xl">แจ้งของเจอ</button>
            </div>
            <button onClick={() => { setPage("admin-login"); setMobileMenu(false); }} className="flex w-full items-center justify-center gap-1.5 py-2.5 text-sm text-muted-foreground border border-border rounded-xl">
              <Lock className="w-3.5 h-3.5" /> เข้าระบบแอดมิน
            </button>
          </div>
        )}
      </header>

      {/* ─── Hero ─── */}
      <section id="top" className="pt-16">
        <div className="grid lg:grid-cols-[56%_44%] min-h-[85vh]">

          {/* Green panel */}
          <div className="bg-primary flex flex-col justify-center px-8 md:px-14 lg:px-20 py-20">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-white/10 text-white/70 text-xs font-medium px-3 py-1.5 rounded-full mb-8 border border-white/15">
                <GraduationCap className="w-3.5 h-3.5" />
                มหาวิทยาลัยราชภัฎเพชรบุรี
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5" style={FH}>
                ของหายใน<br />
                <span className="text-accent">มหาวิทยาลัย?</span>
              </h1>
              <p className="text-white/65 text-lg leading-relaxed mb-10 max-w-md">
                ระบบกลางสำหรับนักศึกษาและบุคลากร แจ้งของหาย ค้นหาของที่พบ และติดต่อคืนของได้ทันที
              </p>

              {/* Search bar */}
              <div className="bg-white rounded-2xl p-1.5 flex items-center gap-2 shadow-xl mb-5">
                <Search className="w-5 h-5 text-muted-foreground ml-3 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="ค้นหาชื่อสิ่งของ หรือสถานที่ในมหาวิทยาลัย..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && scrollTo("listings")}
                  className="flex-1 py-2.5 text-sm bg-transparent outline-none placeholder-muted-foreground text-foreground"
                  style={FB}
                />
                <button
                  className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-emerald-800 transition-colors flex-shrink-0"
                  onClick={() => scrollTo("listings")}
                >
                  ค้นหา
                </button>
              </div>

              <div className="flex flex-wrap gap-3">
                <button onClick={() => openModal("lost")} className="flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/18 text-white rounded-xl text-sm font-medium transition-all border border-white/20">
                  <Plus className="w-4 h-4" /> แจ้งของหาย
                </button>
                <button onClick={() => openModal("found")} className="flex items-center gap-2 px-5 py-3 bg-accent hover:bg-green-400 text-white rounded-xl text-sm font-medium transition-all shadow-sm">
                  <CheckCircle className="w-4 h-4" /> แจ้งของเจอ
                </button>
              </div>
            </div>
          </div>

          {/* Photo mosaic */}
          <div className="hidden lg:flex items-center justify-center bg-secondary px-8 py-12">
            <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
              {[
                { src: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=280&h=200&fit=crop&auto=format", alt: "กระเป๋า", mt: "" },
                { src: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=280&h=200&fit=crop&auto=format", alt: "โทรศัพท์", mt: "mt-8" },
                { src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=280&h=200&fit=crop&auto=format", alt: "หูฟัง", mt: "-mt-8" },
                { src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=280&h=200&fit=crop&auto=format", alt: "แล็ปท็อป", mt: "" },
              ].map(({ src, alt, mt }) => (
                <div key={alt} className={`rounded-2xl overflow-hidden bg-muted shadow-md ${mt}`}>
                  <img src={src} alt={alt} className="w-full h-36 object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ─── Listings ─── */}
      <section id="listings" className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground" style={FH}>รายการล่าสุด</h2>
              <p className="text-muted-foreground mt-1 text-sm">แสดงเฉพาะรายการที่ผ่านการตรวจสอบแล้ว</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex bg-white rounded-xl p-1 border border-border shadow-sm">
                <button onClick={() => setTab("lost")} className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${tab === "lost" ? "bg-red-500 text-white shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                  ของหาย
                </button>
                <button onClick={() => setTab("found")} className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${tab === "found" ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                  ของเจอ
                </button>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-xl px-3.5 py-2.5 border border-border shadow-sm">
                <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  placeholder="ค้นหา..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="text-sm bg-transparent outline-none w-36 placeholder-muted-foreground"
                  style={FB}
                />
                {search && <button onClick={() => setSearch("")}><X className="w-3.5 h-3.5 text-muted-foreground" /></button>}
              </div>
            </div>
          </div>

          {/* Category pills */}
          <div className="flex gap-2 flex-wrap mb-8">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  cat === c
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          {publicItems.length > 0 ? (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {publicItems.map((item) => (
                  <div
                    key={item.id}
                    className="group bg-white rounded-2xl overflow-hidden border border-border hover:border-primary hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => setDetailItem(item)}
                  >
                    <div className="relative overflow-hidden bg-muted">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${TAG_CLR[item.tag] ?? "bg-gray-100 text-gray-700"}`}>
                          {item.tag}
                        </span>
                      </div>
                      {item.reward && (
                        <div className="absolute top-3 right-3 bg-amber-400 text-amber-900 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                          รางวัล {item.reward}
                        </div>
                      )}
                      <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${item.type === "lost" ? "bg-red-400" : "bg-primary"}`} />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground text-sm mb-1.5 line-clamp-1" style={FH}>{item.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3.5 leading-relaxed">{item.desc}</p>
                      <div className="space-y-1.5 mb-4">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3 flex-shrink-0 text-primary" />
                          <span className="truncate">{item.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3 flex-shrink-0 text-primary" />
                          {item.date}
                        </div>
                      </div>
                      <div className="pt-3 border-t border-border flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Phone className="w-3 h-3" />
                          <span className="truncate max-w-24">{item.contact}</span>
                        </div>
                        <button className="text-xs font-bold text-white bg-primary hover:bg-emerald-800 px-3.5 py-1.5 rounded-lg transition-colors">
                          ติดต่อ
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-12">
                <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-white border-2 border-border rounded-2xl text-sm font-bold text-foreground hover:border-primary hover:text-primary transition-all shadow-sm">
                  ดูรายการทั้งหมด <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-24">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Search className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="font-bold text-foreground mb-1" style={FH}>ไม่พบรายการ</p>
              <p className="text-sm text-muted-foreground">ลองเปลี่ยนคำค้นหา หรือประเภทสิ่งของ</p>
              <button onClick={() => { setSearch(""); setCat("ทั้งหมด"); }} className="mt-5 text-sm font-medium text-primary hover:underline">
                ล้างตัวกรอง
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section id="how" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={FH}>วิธีการใช้งาน</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">ใช้งานง่ายเพียง 3 ขั้นตอน</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: "01", icon: <Plus className="w-6 h-6 text-primary" />, title: "แจ้งของหาย หรือของเจอ", desc: "กรอกรายละเอียดสิ่งของ สถานที่ภายในมหาวิทยาลัย และข้อมูลติดต่อ ระบบจะส่งข้อมูลให้แอดมินตรวจสอบ" },
              { step: "02", icon: <ShieldCheck className="w-6 h-6 text-primary" />, title: "แอดมินตรวจสอบและอนุมัติ", desc: "เจ้าหน้าที่จะตรวจสอบข้อมูลและอนุมัติให้แสดงในระบบ เพื่อความถูกต้องและปลอดภัย" },
              { step: "03", icon: <CheckCircle className="w-6 h-6 text-primary" />, title: "ติดต่อและรับของคืน", desc: "ติดต่อผู้แจ้งโดยตรง นัดหมายรับของคืนในมหาวิทยาลัย และยืนยันผ่านระบบ" },
            ].map(({ step, icon, title, desc }, idx) => (
              <div key={step} className="relative">
                <div className="bg-secondary rounded-2xl p-8 relative overflow-hidden">
                  <div className="text-6xl font-black text-primary/8 absolute top-4 right-6 select-none" style={FH}>{step}</div>
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 relative z-10">{icon}</div>
                  <h3 className="text-lg font-bold text-foreground mb-3" style={FH}>{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:flex absolute top-1/2 -right-3.5 z-10 -translate-y-1/2">
                    <div className="w-7 h-7 bg-white border border-border rounded-full flex items-center justify-center shadow-sm">
                      <ChevronRight className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer id="contact" className="bg-foreground text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-white" strokeWidth={2} />
                </div>
                <span className="font-bold text-xl" style={FH}>PBRU Lost & Found</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-2">
                ระบบของหาย-ของที่พบ มหาวิทยาลัยราชภัฎเพชรบุรี
              </p>
              <p className="text-white/35 text-xs">คณะเทคโนโลยีสารสนเทศ มหาวิทยาลัยราชภัฏเพชรบุรี</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white/75 text-sm" style={FH}>บริการ</h4>
              <ul className="space-y-2.5 text-sm text-white/40">
                {["แจ้งของหาย", "แจ้งของเจอ", "ค้นหาสิ่งของ", "ติดตามสถานะ"].map((l) => (
                  <li key={l} className="hover:text-white/70 cursor-pointer transition-colors">{l}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white/75 text-sm" style={FH}>ติดต่อ</h4>
              <ul className="space-y-2 text-sm text-white/40">
                <li>โทร: 02-xxx-xxxx ต่อ 1234</li>
                <li>อีเมล: lostandfound@pbru.ac.th</li>
                <li>LINE : @pbru-findback</li>
                <li>เวลา: จ–ศ 08:30–16:30 น.</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-3">
            <p className="text-xs text-white/25">© 2569 มหาวิทยาลัยราชภัฎเพชรบุรี. สงวนลิขสิทธิ์ทั้งหมด</p>
            <button onClick={() => setPage("admin-login")} className="flex items-center gap-1.5 text-xs text-white/25 hover:text-white/50 transition-colors">
              <Lock className="w-3 h-3" /> เข้าระบบแอดมิน
            </button>
          </div>
        </div>
      </footer>

      {/* ─── Item Detail Modal (Public) ─── */}
      {detailItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
        >
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="relative bg-muted">
              <img src={detailItem.img} alt={detailItem.title} className="w-full h-48 object-cover" />
              <button
                onClick={() => setDetailItem(null)}
                className="absolute top-3 right-3 w-8 h-8 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center"
              >
                <X className="w-4 h-4 text-white" />
              </button>
              <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${detailItem.type === "lost" ? "bg-red-500 text-white" : "bg-primary text-white"}`}>
                {detailItem.type === "lost" ? "ของหาย" : "ของเจอ"}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-foreground mb-2" style={FH}>{detailItem.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{detailItem.desc}</p>
              <div className="grid grid-cols-2 gap-3 text-sm mb-5">
                <div>
                  <div className="text-xs text-muted-foreground mb-0.5">สถานที่</div>
                  <div className="font-semibold">{detailItem.location}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-0.5">วันที่</div>
                  <div className="font-semibold">{detailItem.date}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-0.5">เบอร์ติดต่อ</div>
                  <div className="font-semibold text-primary">{detailItem.contact}</div>
                </div>
                {detailItem.reward && (
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">รางวัล</div>
                    <div className="font-bold text-amber-600">{detailItem.reward}</div>
                  </div>
                )}
              </div>
              <a
                href={`tel:${detailItem.contact}`}
                className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-white font-bold rounded-xl text-sm hover:bg-emerald-800 transition-colors"
                style={FH}
              >
                <Phone className="w-4 h-4" /> ติดต่อผู้แจ้ง
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ─── Report Modal ─── */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
        >
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">

            <div className={`px-6 py-5 flex items-center justify-between border-b ${modal === "lost" ? "bg-red-50 border-red-100" : "bg-emerald-50 border-emerald-100"}`}>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${modal === "lost" ? "bg-red-100" : "bg-emerald-100"}`}>
                  {modal === "lost" ? <Search className="w-5 h-5 text-red-600" /> : <CheckCircle className="w-5 h-5 text-emerald-600" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground leading-tight" style={FH}>
                    {modal === "lost" ? "แจ้งของหาย" : "แจ้งของเจอ"}
                  </h3>
                  <p className="text-xs text-muted-foreground">รายการจะผ่านการตรวจสอบก่อนเผยแพร่</p>
                </div>
              </div>
              <button onClick={() => setModal(null)} className="p-1.5 rounded-lg hover:bg-black/8">
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2" style={FH}>แจ้งสำเร็จแล้ว!</h4>
                <p className="text-muted-foreground text-sm max-w-xs">ข้อมูลของคุณถูกส่งให้แอดมินตรวจสอบแล้ว จะแสดงในระบบภายหลังได้รับการอนุมัติ</p>
              </div>
            ) : (
              <form onSubmit={handleReport} className="p-6 space-y-4 overflow-y-auto" style={{ maxHeight: "72vh" }}>
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                      ชื่อสิ่งของ <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text" required
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="เช่น กระเป๋าเป้สีดำ, iPhone 15, กุญแจหอพัก"
                      className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary"
                      style={FB}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                      รายละเอียด <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      value={form.desc}
                      onChange={(e) => setForm({ ...form, desc: e.target.value })}
                      placeholder="อธิบายลักษณะสิ่งของให้ชัดเจน เช่น สี ยี่ห้อ รุ่น สิ่งที่บรรจุอยู่..."
                      rows={3}
                      className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary resize-none"
                      style={FB}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                      ประเภทสิ่งของ
                    </label>
                    <select
                      value={form.tag}
                      onChange={(e) => setForm({ ...form, tag: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary bg-white cursor-pointer"
                      style={FB}
                    >
                      <option value="">เลือกประเภท</option>
                      {CATS.slice(1).map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                      วันที่ <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date" required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary"
                      style={FB}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                      สถานที่ <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary bg-white cursor-pointer"
                      style={FB}
                    >
                      <option value="">เลือกสถานที่ในมหาวิทยาลัย</option>
                      {CAMPUS_LOCS.map((l) => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                      รหัสนักศึกษา <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text" required
                      value={form.studentId}
                      onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                      placeholder="เช่น 684244105"
                      className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary"
                      style={FM}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                      เบอร์ติดต่อ <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel" required
                      value={form.contact}
                      onChange={(e) => setForm({ ...form, contact: e.target.value })}
                      placeholder="0XX-XXX-XXXX"
                      className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary"
                      style={FB}
                    />
                  </div>
                  {modal === "lost" && (
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                        รางวัล (ถ้ามี)
                      </label>
                      <input
                        type="text"
                        value={form.reward}
                        onChange={(e) => setForm({ ...form, reward: e.target.value })}
                        placeholder="เช่น 200 บาท, 500 บาท"
                        className="w-full px-3.5 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary"
                        style={FB}
                      />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-emerald-800 transition-colors text-sm shadow-sm"
                  style={FH}
                >
                  {modal === "lost" ? "ยืนยันแจ้งของหาย" : "ยืนยันแจ้งของเจอ"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
