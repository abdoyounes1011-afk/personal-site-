import React, { useState, useEffect } from 'react';
import {
  Download,
  Copy,
  Check,
  Sparkles,
  Brain,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  HeartHandshake,
  FileCode2,
  FolderArchive,
  Eye,
  X,
  Terminal,
  BookOpenCheck,
  Layers,
  UploadCloud,
  ClipboardList,
  Lock,
  MessageCircle,
} from 'lucide-react';
import { GEM_TOOLS, TOOLS_SUMMARY, TOOLS_FINAL_NOTE } from '../data/gems';
import type { GemTool, HoverTheme } from '../types.ts';
import {
  buildSkillMarkdown,
  downloadSkillMarkdownFile,
  downloadSkillZipPackage,
  downloadAllSkillsBundle,
} from '../utils/skillExporter';

type GuideTab = 'upload' | 'manual' | 'workflow';

export const ToolsSection: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeGuideTab, setActiveGuideTab] = useState<GuideTab>('upload');
  const [selectedSkill, setSelectedSkill] = useState<GemTool | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSkill(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyFullSkill = async (tool: GemTool, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (tool.locked) return;
    const content = buildSkillMarkdown(tool);
    await navigator.clipboard.writeText(content);
    setCopiedId(tool.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleCopyText = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const buildWhatsappUrl = (toolTitle: string) =>
    `https://wa.me/201225211153?text=${encodeURIComponent(
      `السلام عليكم، أرغب في الحصول على المهارة المدفوعة: ${toolTitle}`
    )}`;

  const getHoverClasses = (
    theme: HoverTheme
  ): {
    containerHover: string;
    accentText: string;
    useBoxBg: string;
    bulletDot: string;
  } => {
    switch (theme) {
      case 'yellow':
        return {
          containerHover:
            'hover:bg-[#FFFDF3] hover:border-[#EAB308] hover:shadow-md hover:shadow-amber-200/30',
          accentText: 'text-[#B45309]',
          useBoxBg: 'bg-[#FEF9E7]/70 border-[#F6E05E]/60',
          bulletDot: 'bg-[#D97706]',
        };
      case 'orange':
        return {
          containerHover:
            'hover:bg-[#FFF8F3] hover:border-[#F97316] hover:shadow-md hover:shadow-orange-200/30',
          accentText: 'text-[#C2410C]',
          useBoxBg: 'bg-[#FFF3E8]/70 border-[#FDBA74]/60',
          bulletDot: 'bg-[#EA580C]',
        };
      case 'baby-blue':
        return {
          containerHover:
            'hover:bg-[#F2FAFF] hover:border-[#38BDF8] hover:shadow-md hover:shadow-sky-200/30',
          accentText: 'text-[#0284C7]',
          useBoxBg: 'bg-[#EFF8FF]/70 border-[#7DD3FC]/60',
          bulletDot: 'bg-[#0284C7]',
        };
    }
  };

  return (
    <section id="gems" className="py-14 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-10" dir="rtl">
        <p className="text-xs font-semibold text-[#8C6D3F] tracking-wide mb-2 font-cairo">
          Gemini Skills Ecosystem · بديل أدوات الـ Gems بعد التحديث الجديد
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#24211D] tracking-tight max-w-3xl mx-auto leading-snug text-balance">
          مهارات المذاكرة الطبية لـ Gemini (Skills)
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#5C5243] max-w-2xl mx-auto font-cairo leading-relaxed">
          بعد إيقاف روابط الـ Gems القديمة في تحديث Google Gemini الجديد، حوّلنا جميع الأدوات إلى{' '}
          <strong className="text-[#24211D]">Skills</strong> بصيغة{' '}
          <code className="font-mono text-xs bg-[#EFE7D8] px-1.5 py-0.5 rounded text-[#5A4D39]">
            SKILL.md
          </code>{' '}
          لتتمكن من إضافتها لحسابك واستخدامها أو دمجها معاً داخل أي محادثة في Gemini.
        </p>

        {/* Primary Global Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 font-cairo">
          <button
            type="button"
            onClick={() => downloadAllSkillsBundle(GEM_TOOLS)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2D2A26] hover:bg-[#1A1816] text-[#FAF7F2] text-xs sm:text-sm font-bold shadow-xs transition-transform active:scale-98 cursor-pointer whitespace-nowrap shrink-0"
          >
            <FolderArchive className="w-4 h-4 text-[#E6C994]" />
            <span>تحميل المهارات المجانية (.zip)</span>
          </button>

          <a
            href="https://gemini.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EFE7D8] hover:bg-[#E5DBCA] text-[#2D2A26] border border-[#DACBB5] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>فتح Gemini الآن</span>
            <ArrowUpRight className="w-4 h-4 text-[#8C6D3F]" />
          </a>
        </div>
      </div>

      {/* Interactive Setup & Usage Guide Panel */}
      <div
        id="skills-guide"
        className="mb-10 rounded-3xl bg-[#FBF8F2] border border-[#DFD3C2] p-5 sm:p-7 shadow-2xs font-cairo text-right"
        dir="rtl"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E8DFD1]">
          <div>
            <div className="flex items-center gap-2 text-[#8C6D3F] text-xs font-bold mb-1">
              <BookOpenCheck className="w-4 h-4" />
              <span>دليل التفعيل والاستخدام العملي</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#24211D]">
              إزاي تضيف المهارات على حسابك في Gemini وتستفاد منها بأقصى شكل؟
            </h3>
          </div>

          {/* Segmented Method Switcher */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFE7D8] border border-[#DFD3C2] self-start lg:self-auto"
            role="tablist"
            aria-label="طرق تفعيل واستخدام Gemini Skills"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGuideTab === 'upload'}
              onClick={() => setActiveGuideTab('upload')}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeGuideTab === 'upload'
                  ? 'bg-[#2D2A26] text-[#FAF7F2] shadow-xs'
                  : 'text-[#5A4D39] hover:text-[#24211D]'
              }`}
            >
              1. الرفع بالملف (الأسرع)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeGuideTab === 'manual'}
              onClick={() => setActiveGuideTab('manual')}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeGuideTab === 'manual'
                  ? 'bg-[#2D2A26] text-[#FAF7F2] shadow-xs'
                  : 'text-[#5A4D39] hover:text-[#24211D]'
              }`}
            >
              2. النسخ اليدوي (للموبايل)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeGuideTab === 'workflow'}
              onClick={() => setActiveGuideTab('workflow')}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeGuideTab === 'workflow'
                  ? 'bg-[#2D2A26] text-[#FAF7F2] shadow-xs'
                  : 'text-[#5A4D39] hover:text-[#24211D]'
              }`}
            >
              3. إزاي تستفاد بها؟
            </button>
          </div>
        </div>

        {/* Tab 1: Upload SKILL.md / ZIP */}
        {activeGuideTab === 'upload' && (
          <div className="pt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#F5ECE0]/70 border border-[#E6D9C7]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] mb-2">
                <Download className="w-4 h-4" />
                <span>الخطوة 01 · تحميل المهارة</span>
              </div>
              <h4 className="font-bold text-sm text-[#24211D] mb-1.5">نزّل ملف المهارة</h4>
              <p className="text-xs sm:text-sm text-[#4A3F31] leading-relaxed">
                اختر المهارة التي تريدها بالأسفل واضغط على{' '}
                <strong className="text-[#24211D]">تحميل SKILL.md</strong> أو{' '}
                <strong className="text-[#24211D]">تحميل .zip</strong> (أو نزّل حزمة المهارات
                المجانية بالكامل وفك ضغطها).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5ECE0]/70 border border-[#E6D9C7]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] mb-2">
                <UploadCloud className="w-4 h-4" />
                <span>الخطوة 02 · فتح Skills في Gemini</span>
              </div>
              <h4 className="font-bold text-sm text-[#24211D] mb-1.5">ادخل على إعدادات Skills</h4>
              <p className="text-xs sm:text-sm text-[#4A3F31] leading-relaxed">
                افتح{' '}
                <a
                  href="https://gemini.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold text-[#24211D]"
                >
                  gemini.google.com
                </a>{' '}
                ← من القائمة الجانبية اضغط <strong className="text-[#24211D]">Customize</strong>{' '}
                (أو <strong className="text-[#24211D]">More</strong>) ← اختر{' '}
                <strong className="text-[#24211D]">Skills</strong> ثم اضغط{' '}
                <strong className="text-[#24211D]">Create / Add Skill</strong>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5ECE0]/70 border border-[#E6D9C7]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] mb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>الخطوة 03 · الرفع والتفعيل</span>
              </div>
              <h4 className="font-bold text-sm text-[#24211D] mb-1.5">ارفع الملف واحفظ</h4>
              <p className="text-xs sm:text-sm text-[#4A3F31] leading-relaxed">
                اختر <strong className="text-[#24211D]">Upload File / ZIP</strong> وارفع ملف{' '}
                <code className="font-mono text-xs bg-white/80 px-1 rounded">SKILL.md</code> أو ملف
                الـ ZIP مباشرة. سيقرأ Gemini الاسم والوصف والتعليمات تلقائياً—اضغط{' '}
                <strong className="text-[#24211D]">Save</strong>!
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Manual Setup */}
        {activeGuideTab === 'manual' && (
          <div className="pt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#F5ECE0]/70 border border-[#E6D9C7]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] mb-2">
                <ClipboardList className="w-4 h-4" />
                <span>الخطوة 01 · فتح المعاينة</span>
              </div>
              <h4 className="font-bold text-sm text-[#24211D] mb-1.5">اضغط «معاينة وإعداد يدوي»</h4>
              <p className="text-xs sm:text-sm text-[#4A3F31] leading-relaxed">
                في بطاقة أي مهارة بالأسفل اضغط على زر{' '}
                <strong className="text-[#24211D]">معاينة وإعداد يدوي</strong>، لتظهر لك خانات
                الاسم والوصف والتعليمات بأزرار نسخ منفصلة.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5ECE0]/70 border border-[#E6D9C7]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] mb-2">
                <Sparkles className="w-4 h-4" />
                <span>الخطوة 02 · إنشاء يدوي في Gemini</span>
              </div>
              <h4 className="font-bold text-sm text-[#24211D] mb-1.5">Create Manually</h4>
              <p className="text-xs sm:text-sm text-[#4A3F31] leading-relaxed">
                افتح تطبيق Gemini أو الموقع ← القائمة ←{' '}
                <strong className="text-[#24211D]">Customize → Skills → Create Manually</strong>{' '}
                (أو اطلب من Gemini إنشاء Skill والصق له كود{' '}
                <code className="font-mono text-xs bg-white/80 px-1 rounded">SKILL.md</code>).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5ECE0]/70 border border-[#E6D9C7]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] mb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>الخطوة 03 · الصق الحقول الـ 3</span>
              </div>
              <h4 className="font-bold text-sm text-[#24211D] mb-1.5">الاسم + الوصف + التعليمات</h4>
              <p className="text-xs sm:text-sm text-[#4A3F31] leading-relaxed">
                انسخ <strong className="text-[#24211D]">Name</strong> و{' '}
                <strong className="text-[#24211D]">Description</strong> (مهم للتفعيل التلقائي) و{' '}
                <strong className="text-[#24211D]">Instructions</strong> ثم اضغط{' '}
                <strong className="text-[#24211D]">Save</strong>.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: How to Use & Stack Skills */}
        {activeGuideTab === 'workflow' && (
          <div className="pt-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#F5ECE0]/70 border border-[#E6D9C7]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] mb-2">
                  <Terminal className="w-4 h-4" />
                  <span>طريقة التشغيل داخل أي شات</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#4A3F31] leading-relaxed">
                  <li>
                    <strong className="text-[#24211D]">1. الاستدعاء المباشر بـ @ أو /:</strong>{' '}
                    افتح أي محادثة جديدة في Gemini، اكتب{' '}
                    <code className="font-mono bg-white px-1.5 py-0.5 rounded text-xs">@</code> أو{' '}
                    <code className="font-mono bg-white px-1.5 py-0.5 rounded text-xs">/</code> ثم
                    اختر المهارة (مثلاً{' '}
                    <code dir="ltr" className="font-mono bg-white px-1.5 py-0.5 rounded text-xs">
                      @disease-zaytouna-eval
                    </code>
                    ) واكتب اسم المرض أو ارفع الملف بدون أي Prompt معقد.
                  </li>
                  <li>
                    <strong className="text-[#24211D]">2. التفعيل التلقائي:</strong> كل مهارة مزوّدة
                    بوصف ذكي؛ بمجرد ما ترفع محاضرة أو تكتب اسم مرض، Gemini هيعرف يشغّل المهارة
                    المناسبة تلقائياً.
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#F5ECE0]/70 border border-[#E6D9C7]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] mb-2">
                  <Layers className="w-4 h-4" />
                  <span>أقوى ميزة جديدة: دمج المهارات (Skill Stacking)</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A3F31] leading-relaxed mb-2">
                  على عكس الـ Gems القديمة، تقدر في <strong className="text-[#24211D]">نفس المحادثة</strong>{' '}
                  ترفع المحاضرة أو الفيديو مرة واحدة وتشغّل عليها المهارات بالترتيب:
                </p>
                <div className="text-xs text-[#3A3226] space-y-1 bg-white/75 p-2.5 rounded-xl border border-[#E6D9C7]">
                  <div>
                    1) <span className="font-mono font-bold">@video-to-script</span> ← تفريغ شرح الفيديو لسكريبت منظم
                  </div>
                  <div>
                    2) <span className="font-mono font-bold">@visual-highlights-mapper</span> ← تحويل النقاط لمخطط بصري
                  </div>
                  <div>
                    3) <span className="font-mono font-bold">@video-to-qa-recall</span> ← اختبار فهمك بأسئلة وأجوبة
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick link to Instant Studio right on this site */}
        <div className="mt-5 pt-4 border-t border-[#E8DFD1] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#685E4F]">
          <span>
            تقدر كمان تعالج محاضرتك فوراً من غير أي إعدادات عبر{' '}
            <a href="#lecture-studio" className="font-bold text-[#8C6D3F] hover:underline">
              استوديو معالجة المحاضرات الفوري
            </a>{' '}
            الموجود أعلى الصفحة.
          </span>
          <span className="text-[#8A7D6B]">متوافق مع Gemini الويب وتطبيق الموبايل</span>
        </div>
      </div>

      {/* 7 Skills Stacked Vertically */}
      <div className="space-y-6">
        {GEM_TOOLS.map((tool, index) => {
          const styleConfig = getHoverClasses(tool.hoverColor);
          const isLocked = Boolean(tool.locked);
          const whatsappUrl = buildWhatsappUrl(tool.arabicTitle);

          return (
            <div
              key={tool.id}
              className={`group relative rounded-2xl border p-5 sm:p-7 transition-all duration-200 ease-out shadow-2xs ${
                isLocked
                  ? 'bg-[#F8F3E9] border-[#D9CBB5] hover:border-[#C2AE8E]'
                  : `bg-[#FBF8F2] border-[#E3D9C9] ${styleConfig.containerHover}`
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                {/* Main Content Area */}
                <div className="flex-1 font-cairo text-right" dir="rtl">
                  {/* Unboxed Clean Metadata Line (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#736653] mb-2.5 font-medium">
                    <span className="font-bold text-[#4A3E2F]">مهارة #{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-semibold ${styleConfig.accentText}`}>{tool.category}</span>
                    <span aria-hidden="true">·</span>
                    {isLocked ? (
                      <span className="inline-flex items-center gap-1 font-bold text-[#8C6D3F]">
                        <Lock className="w-3.5 h-3.5" />
                        <span>مهارة مدفوعة (مقفولة)</span>
                      </span>
                    ) : (
                      <code
                        dir="ltr"
                        className="font-mono text-[11px] text-[#5C4F3B] bg-[#F2EAE0] px-1.5 py-0.5 rounded"
                      >
                        @{tool.skillSlug}
                      </code>
                    )}
                  </div>

                  {/* Skill Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#24211D] tracking-tight group-hover:text-black transition-colors mb-3">
                    {tool.arabicTitle}
                  </h3>

                  {/* Overview Text */}
                  <div className="text-sm sm:text-base text-[#3A3226] leading-relaxed mb-3 whitespace-pre-line font-medium">
                    {tool.arabicOverview}
                  </div>

                  {/* Bulleted Breakdown */}
                  {tool.arabicBreakdown && tool.arabicBreakdown.length > 0 && (
                    <ul className="space-y-2 mb-4 pr-1 text-sm text-[#473E31]">
                      {tool.arabicBreakdown.map((item, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${styleConfig.bulletDot}`} />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* "تستخدمها إمتى؟" Box */}
                  <div className={`p-4 rounded-xl border ${styleConfig.useBoxBg} mt-3`}>
                    <div className="flex items-center gap-1.5 font-bold text-sm text-[#2E271F] mb-2">
                      <Clock className={`w-4 h-4 ${styleConfig.accentText}`} />
                      <span>تستخدمها إمتى؟</span>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#4A3F31]">
                      {tool.whenToUse.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${styleConfig.accentText}`} />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Locked Paywall Notice OR Quick Usage Prompt Example */}
                  {isLocked ? (
                    <div className="mt-4 p-4 rounded-xl bg-[#EFE5D5] border border-[#D8C2A2] flex items-start gap-2.5">
                      <Lock className="w-4 h-4 text-[#8C6D3F] shrink-0 mt-1" />
                      <p className="text-xs sm:text-sm font-bold text-[#2D2A26] leading-relaxed">
                        المهارة مدفوعة للحصول على المحتوى، يُرجى التواصل مباشرة عبر{' '}
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-extrabold text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
                        >
                          اضغط هنا للتواصل عبر واتساب
                        </a>
                      </p>
                    </div>
                  ) : (
                    <div className="mt-3 p-3 rounded-xl bg-[#F4EDE1]/80 border border-[#E5D9C5] flex items-center justify-between gap-3">
                      <div className="text-xs text-[#3D3325] leading-relaxed">
                        <span className="font-bold text-[#8C6D3F] ml-1.5">مثال الاستخدام في الشات:</span>
                        <span>{tool.skillQuickCommand}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText(`cmd-${tool.id}`, `@${tool.skillSlug}`)}
                        className="shrink-0 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#FAF7F2] border border-[#DACBB5] text-[11px] font-mono font-semibold text-[#3D3325] cursor-pointer transition-colors"
                        title="نسخ أمر استدعاء المهارة"
                      >
                        {copiedField === `cmd-${tool.id}` ? 'تم النسخ' : `@${tool.skillSlug}`}
                      </button>
                    </div>
                  )}
                </div>

                {/* Action Buttons Column (Desktop & Mobile) */}
                <div className="flex flex-col items-stretch gap-2.5 shrink-0 md:w-52 pt-1 font-cairo" dir="rtl">
                  {isLocked ? (
                    <>
                      <div className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E8DCC8] text-[#5C4C34] border border-[#D4C0A1] text-xs font-bold whitespace-nowrap">
                        <Lock className="w-3.5 h-3.5 text-[#8C6D3F]" />
                        <span>المهارة مقفولة</span>
                      </div>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>تواصل عبر واتساب</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => downloadSkillMarkdownFile(tool)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2D2A26] hover:bg-[#1A1816] text-[#FAF7F2] text-xs font-bold shadow-xs transition-all cursor-pointer whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5 text-[#E6C994]" />
                        <span>تحميل SKILL.md</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => downloadSkillZipPackage(tool)}
                        className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-[#EFE7D8] hover:bg-[#E5DBCA] text-[#2D2A26] border border-[#DACBB5] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <FolderArchive className="w-3.5 h-3.5 text-[#8C6D3F]" />
                        <span>تحميل حزمة .zip</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleCopyFullSkill(tool, e)}
                        className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF6EE] text-[#423727] border border-[#DACBB5] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copiedId === tool.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            <span className="text-emerald-800 font-bold">تم نسخ SKILL.md!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#7A6E5D]" />
                            <span>نسخ كود المهارة</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedSkill(tool)}
                        className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-transparent hover:bg-[#F2EAE0] text-[#5A4D39] border border-transparent hover:border-[#DFD3C2] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#8C6D3F]" />
                        <span>معاينة وإعداد يدوي</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quranic Verse directly after the last Skill */}
      <div className="text-center py-8 my-6 opacity-80" style={{ opacity: 0.8 }} dir="rtl">
        <p className="font-cairo text-lg sm:text-2xl font-bold text-[#2D2A26] tracking-wide leading-relaxed">
          " وَاللَّهُ يَدْعُو إِلَىٰ دَارِ السَّلَامِ وَيَهْدِي مَن يَشَاءُ إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ "
        </p>
      </div>

      {/* Final Advice Card */}
      <div className="mb-8 p-6 sm:p-7 rounded-2xl bg-[#F6EFE3] border border-[#DDCFBC] text-center font-cairo" dir="rtl">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EADCC7] text-[#7A6237] mb-3">
          <HeartHandshake className="w-5 h-5 text-[#8C6D3F]" />
        </div>
        <p className="text-base sm:text-lg font-bold text-[#24211D] leading-relaxed max-w-2xl mx-auto">
          {TOOLS_FINAL_NOTE.text.split('\n\n')[0]}
        </p>
        <p className="mt-3 text-base sm:text-lg font-extrabold text-[#8C6D3F]">
          {TOOLS_FINAL_NOTE.text.split('\n\n')[1]}
        </p>
      </div>

      {/* Cognitive Architecture Summary Card */}
      <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#F5ECE0] to-[#EFE5D5] border border-[#DACBB5] shadow-xs relative overflow-hidden">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-2xl bg-[#E7DAC6] border border-[#DACBB5] flex items-center justify-center text-[#594C39] shrink-0 mt-0.5">
            <Brain className="w-5 h-5 text-[#8C6D3F]" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#8C6D3F] tracking-wide mb-1">
              Cognitive Architecture Overview
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#24211D] mb-3">
              {TOOLS_SUMMARY.title}
            </h3>
            <div className="text-sm sm:text-base text-[#564C3D] leading-relaxed font-normal space-y-3">
              {TOOLS_SUMMARY.description.split('\n\n').map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[#4B3F2E]">
              <span>✓ Open SKILL.md Standard</span>
              <span aria-hidden="true">·</span>
              <span>✓ Stack Multiple Skills in One Chat</span>
              <span aria-hidden="true">·</span>
              <span>✓ Auto-Trigger + Manual @ Mention</span>
            </div>
          </div>
        </div>
      </div>

      {/* Skill Inspector & Manual Setup Modal */}
      {selectedSkill && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-modal-title"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl bg-[#FAF7F2] border border-[#DACBB5] shadow-2xl overflow-hidden font-cairo"
            dir="rtl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#F3ECE0] border-b border-[#E2D6C3]">
              <div>
                <div className="text-xs font-bold text-[#8C6D3F] flex items-center gap-1.5">
                  <FileCode2 className="w-4 h-4" />
                  <span>إعداد ومحتوى المهارة (SKILL.md)</span>
                </div>
                <h3 id="skill-modal-title" className="text-lg font-extrabold text-[#24211D] mt-0.5">
                  {selectedSkill.arabicTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="إغلاق نافذة المهارة"
                className="w-9 h-9 rounded-xl bg-white/80 hover:bg-white border border-[#DACBB5] flex items-center justify-center text-[#4A3E2F] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-right">
              <p className="text-xs sm:text-sm text-[#5C5243] leading-relaxed">
                لو بتضيف المهارة يدوياً من الموبايل أو الكمبيوتر داخل{' '}
                <strong className="text-[#24211D]">Gemini → Customize → Skills → Create Manually</strong>
                ، انسخ الحقول الثلاثة التالية بالترتيب، أو حمّل ملف{' '}
                <code className="font-mono text-xs bg-[#EFE7D8] px-1 rounded">SKILL.md</code> جاهزاً:
              </p>

              {/* Field 1: Skill Name */}
              <div className="rounded-2xl bg-white border border-[#E3D9C9] p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[#24211D]">1. اسم المهارة (Name)</span>
                  <button
                    type="button"
                    onClick={() => handleCopyText('modal-name', selectedSkill.skillSlug)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EFE7D8] hover:bg-[#E5DBCA] text-[11px] font-bold text-[#3D3325] cursor-pointer"
                  >
                    {copiedField === 'modal-name' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>نسخ الاسم</span>
                      </>
                    )}
                  </button>
                </div>
                <code dir="ltr" className="block font-mono text-xs sm:text-sm text-[#24211D] select-all">
                  {selectedSkill.skillSlug}
                </code>
              </div>

              {/* Field 2: Description */}
              <div className="rounded-2xl bg-white border border-[#E3D9C9] p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[#24211D]">
                    2. الوصف (Description — مهم للتشغيل التلقائي)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyText('modal-desc', selectedSkill.skillDescription)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EFE7D8] hover:bg-[#E5DBCA] text-[11px] font-bold text-[#3D3325] cursor-pointer"
                  >
                    {copiedField === 'modal-desc' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>نسخ الوصف</span>
                      </>
                    )}
                  </button>
                </div>
                <p dir="auto" className="font-mono text-xs text-[#3A3226] leading-relaxed select-all">
                  {selectedSkill.skillDescription}
                </p>
              </div>

              {/* Field 3: Instructions */}
              <div className="rounded-2xl bg-white border border-[#E3D9C9] p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[#24211D]">3. التعليمات (Instructions)</span>
                  <button
                    type="button"
                    onClick={() => handleCopyText('modal-inst', selectedSkill.skillInstructions)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EFE7D8] hover:bg-[#E5DBCA] text-[11px] font-bold text-[#3D3325] cursor-pointer"
                  >
                    {copiedField === 'modal-inst' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>نسخ التعليمات</span>
                      </>
                    )}
                  </button>
                </div>
                <pre
                  dir="auto"
                  className="font-mono text-xs text-[#2E271F] bg-[#FAF7F2] p-3.5 rounded-xl border border-[#EAE0D0] whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto select-all"
                >
                  {selectedSkill.skillInstructions}
                </pre>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#F3ECE0] border-t border-[#E2D6C3]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => downloadSkillMarkdownFile(selectedSkill)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2D2A26] hover:bg-[#1A1816] text-[#FAF7F2] text-xs font-bold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#E6C994]" />
                  <span>تحميل SKILL.md</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadSkillZipPackage(selectedSkill)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] text-[#2D2A26] border border-[#DACBB5] text-xs font-bold cursor-pointer"
                >
                  <FolderArchive className="w-3.5 h-3.5 text-[#8C6D3F]" />
                  <span>تحميل .zip</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyFullSkill(selectedSkill)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] text-[#2D2A26] border border-[#DACBB5] text-xs font-bold cursor-pointer"
                >
                  {copiedId === selectedSkill.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>تم نسخ الملف كاملاً</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#8C6D3F]" />
                      <span>نسخ ملف SKILL.md كاملاً</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href="https://gemini.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8C6D3F] hover:bg-[#745932] text-white text-xs font-bold"
              >
                <span>فتح Gemini Skills</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
