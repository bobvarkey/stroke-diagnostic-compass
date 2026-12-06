import React from "react";
import { 
  AlertTriangle,
  Activity,
  Brain,
  Heart,
  HeartPulse,
  Waves,
  TestTube,
  Calculator,
  ClipboardList,
  FileText,
  Search,
  Scale,
  Target,
  Zap,
  Beaker,
  BookOpen,
  Pill,
  ChevronUp,
  ChevronDown,
  Home,
  Stethoscope,
  Droplets,
  Syringe,
  Crosshair,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { NAVIGATE_SECTION_EVENT } from "@/lib/sectionTabs";
import { ScrollArea } from "@/components/ui/scroll-area";

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface NavGroup {
  title: string;
  items: NavItem[];
  defaultOpen?: boolean;
}

const navGroups: NavGroup[] = [
  {
    title: "Acute Management",
    defaultOpen: true,
    items: [
      { 
        id: "stroke-code", 
        label: "⚡ STROKE CODE", 
        icon: <Zap className="h-4 w-4 text-red-500 animate-pulse" /> 
      },
      { 
        id: "acute-algorithm", 
        label: "Acute Stroke Algorithm", 
        icon: <AlertTriangle className="h-4 w-4 text-red-500" /> 
      },
      { 
        id: "tpa-eligibility", 
        label: "tPA Eligibility", 
        icon: <Zap className="h-4 w-4 text-amber-500" /> 
      },
      {
        id: "ivt-ais",
        label: "IV Thrombolysis",
        icon: <Syringe className="h-4 w-4 text-sky-400" />
      },
      { 
        id: "minor-non-disabling-stroke", 
        label: "Minor Non-Disabling Stroke", 
        icon: <Activity className="h-4 w-4 text-teal-500" /> 
      },
      { 
        id: "thrombolytics-anticoag", 
        label: "Thrombolytics & Anticoag", 
        icon: <Beaker className="h-4 w-4 text-amber-600" /> 
      },
      {
        id: "factor-xia-inhibitors",
        label: "Asundexian and milvexian",
        icon: <Pill className="h-4 w-4 text-violet-400" />
      },
      { 
        id: "post-ivt-hemorrhage", 
        label: "Post IVT-ICH", 
        icon: <Droplets className="h-4 w-4 text-red-600" /> 
      },
      { 
        id: "cvt-management", 
        label: "CVT Management", 
        icon: <Brain className="h-4 w-4 text-purple-600" /> 
      },
      { 
        id: "cvt-intraclot-thrombolysis", 
        label: "CVT Intraclot Dosing", 
        icon: <Syringe className="h-4 w-4 text-rose-500" /> 
      },
      { 
        id: "cvt-procedural-techniques", 
        label: "CVT Procedures", 
        icon: <Crosshair className="h-4 w-4 text-teal-500" /> 
      },
      {
        id: "cvt-endovascular-techniques",
        label: "CVT Endovascular",
        icon: <Target className="h-4 w-4 text-orange-500" />
      },
      {
        id: "cvt-fogarty-balloon",
        label: "Fogarty balloon",
        icon: <Target className="h-4 w-4 text-orange-500" />
      },
      {
        id: "carotid-revascularisation",
        label: "Carotid Revascularisation",
        icon: <HeartPulse className="h-4 w-4 text-teal-500" />
      },
      {
        id: "acetazolamide-asl-cvr",
        label: "Acetazolamide MRI-ASL CVR",
        icon: <Activity className="h-4 w-4 text-teal-500" />
      },
      {
        id: "tcd-bhi-cvr",
        label: "TCD BHI CVR",
        icon: <Waves className="h-4 w-4 text-sky-500" />
      },
      {
        id: "lvo-dashboard",
        label: "LVO Dashboard", 
        icon: <Target className="h-4 w-4 text-purple-500" /> 
      },
      { 
        id: "treatment-decision", 
        label: "Treatment Decisions", 
        icon: <Scale className="h-4 w-4 text-blue-500" /> 
      },
      { 
        id: "mevo-oriental", 
        label: "MeVO (ORIENTAL)", 
        icon: <Target className="h-4 w-4 text-violet-500" /> 
      },
      { 
        id: "vessel-occlusion-spectrum", 
        label: "Occlusion Spectrum", 
        icon: <Brain className="h-4 w-4 text-indigo-500" /> 
      },
    ]
  },
  {
    title: "Imaging & Assessment",
    defaultOpen: true,
    items: [
      { 
        id: "ctp-penumbra", 
        label: "CTP Penumbra", 
        icon: <Brain className="h-4 w-4 text-purple-500" /> 
      },
      { 
        id: "aspects-calculator", 
        label: "ASPECTS Calculator", 
        icon: <Brain className="h-4 w-4 text-cyan-500" /> 
      },
      { 
        id: "vascular-anatomy", 
        label: "Vascular Anatomy", 
        icon: <Heart className="h-4 w-4 text-pink-500" /> 
      },
    ]
  },
  {
    title: "Clinical Scores",
    defaultOpen: false,
    items: [
      { 
        id: "nihss-calculator", 
        label: "NIHSS Calculator", 
        icon: <Calculator className="h-4 w-4 text-green-500" /> 
      },
      { 
        id: "gcs-calculator", 
        label: "GCS Calculator", 
        icon: <Brain className="h-4 w-4 text-blue-500" /> 
      },
      { 
        id: "prevent-score", 
        label: "PREVENT Score", 
        icon: <Activity className="h-4 w-4 text-emerald-500" /> 
      },
    ]
  },
  {
    title: "Risk Assessment",
    defaultOpen: false,
    items: [
      { 
        id: "kdigo-heatmap", 
        label: "KDIGO Heat Map", 
        icon: <Activity className="h-4 w-4 text-rose-500" /> 
      },
      { 
        id: "prime-tool", 
        label: "PRIME Tool", 
        icon: <AlertTriangle className="h-4 w-4 text-orange-500" /> 
      },
      { 
        id: "lipid-risk", 
        label: "Lipid Risk", 
        icon: <TestTube className="h-4 w-4 text-yellow-500" /> 
      },
    ]
  },
  {
    title: "Documentation",
    defaultOpen: false,
    items: [
      {
        id: "rope-pascal",
        label: "RoPE–PASCAL",
        icon: <Heart className="h-4 w-4 text-rose-400" />,
      },
      {
        id: "pfo",
        label: "PFO closure",
        icon: <Heart className="h-4 w-4 text-teal-500" />,
      },
      { 
        id: "stroke-history", 
        label: "Stroke History", 
        icon: <ClipboardList className="h-4 w-4 text-orange-500" /> 
      },
      { 
        id: "stroke-phenotyping", 
        label: "Stroke Phenotyping", 
        icon: <FileText className="h-4 w-4 text-indigo-500" /> 
      },
      { id: "fca-reference", label: "Focal cerebral arteriopathy (FCA)", icon: <FileText className="h-4 w-4 text-purple-500" /> },
      { id: "radiation-vasculopathy", label: "Radiation vasculopathy", icon: <Activity className="h-4 w-4 text-teal-600" /> },
      { id: "drug-induced-disease", label: "Drug-induced disease", icon: <Pill className="h-4 w-4 text-amber-600" /> },
      {
        id: "esus",
        label: "ESUS",
        icon: <Search className="h-4 w-4 text-amber-500" />
      },
      {
        id: "atrial-cardiopathy",
        label: "Atrial cardiopathy",
        icon: <Heart className="h-4 w-4 text-rose-400" />
      },
      { 
        id: "workup-checklist", 
        label: "Workup Checklist", 
        icon: <ClipboardList className="h-4 w-4 text-slate-500" /> 
      },
    ]
  },
];

interface AppSidebarProps {
  activeSection?: string;
  onSectionClick?: (sectionId: string) => void;
}

export function AppSidebar({ activeSection, onSectionClick }: AppSidebarProps) {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed";

  const handleClick = (sectionId: string) => {
    onSectionClick?.(sectionId);

    if (isMobile) {
      setOpenMobile(false);
    }

    // Switch workup tab first (CVT/ICH/SAH live on unmounted TabsContent).
    window.dispatchEvent(new CustomEvent(NAVIGATE_SECTION_EVENT, { detail: sectionId }));

    window.dispatchEvent(new CustomEvent('force-mount-section', { detail: sectionId }));

    const headerOffset = 80;
    const scrollToTarget = (behavior: ScrollBehavior = 'smooth') => {
      const element = document.getElementById(sectionId);
      if (!element) return;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior });
    };

    // Repeat corrections to handle layout shifts as lazy content mounts
    setTimeout(() => scrollToTarget('instant'), 100);
    setTimeout(() => scrollToTarget('instant'), 400);
    setTimeout(() => scrollToTarget('smooth'), 800);
    setTimeout(() => scrollToTarget('smooth'), 1500);
    setTimeout(() => scrollToTarget('smooth'), 2500);
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-800 bg-slate-950/95 shadow-lg shadow-slate-950/10">
      <SidebarHeader className="border-b border-slate-800/80 bg-slate-950/95 p-3 sm:p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 ring-1 ring-slate-700/60">
            <Stethoscope className="h-5 w-5 text-sky-400" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-slate-100">Stroke Workup</span>
              <span className="text-xs text-slate-500">Quick navigation</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <ScrollArea className="h-[calc(100vh-148px)] px-2 py-3">
          {navGroups.map((group) => (
            <Collapsible key={group.title} defaultOpen={group.defaultOpen} className="group/collapsible mb-3 last:mb-0">
              <SidebarGroup>
                <CollapsibleTrigger asChild>
                  <SidebarGroupLabel className="cursor-pointer rounded-2xl px-3 py-2 text-xs uppercase tracking-[0.24em] font-semibold text-slate-500 transition-colors hover:bg-slate-900 hover:text-slate-100">
                    <span>{group.title}</span>
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                  </SidebarGroupLabel>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.items.map((item) => (
                        <SidebarMenuItem key={item.id}>
                          <SidebarMenuButton
                            onClick={() => handleClick(item.id)}
                            isActive={activeSection === item.id}
                            tooltip={item.label}
                            aria-current={activeSection === item.id ? "page" : undefined}
                            className={cn(
                              "group/menu-button rounded-2xl px-3 py-3 text-sm font-medium text-slate-300 transition duration-200",
                              "hover:bg-slate-900/80 hover:text-slate-100",
                              activeSection === item.id &&
                                "bg-slate-900 text-slate-100 font-semibold shadow-[0_0_0_2px_rgba(56,189,248,0.12)]",
                            )}
                          >
                            <span className={cn("flex h-10 w-10 items-center justify-center rounded-2xl transition", activeSection === item.id ? "bg-slate-800 text-sky-300" : "bg-slate-900 text-slate-400")}>{item.icon}</span>
                            <span className="truncate text-left">{item.label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          ))}
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-800/70 p-3">
        {!collapsed && (
          <div className="text-xs text-slate-500 text-center font-medium">
            Guided workflow · low-glare palette
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}

export default AppSidebar;
