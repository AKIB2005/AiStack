import {
  Bookmark, Clapperboard, MousePointer, SquareStack, Loader, BrainCircuit, Briefcase, School, CalendarCheck, Heart, Workflow, Cloud, Shield, Braces, ScrollText, Smartphone, ChartBar, CreditCard, Accessibility, Bell, BellRing, Blocks, BookOpen, Bot, Brush, Bug, Code, Database, FileText, FlaskConical, Frame,
  GitPullRequest, Globe, GraduationCap, Hammer, Home, Image, Layers, LayoutTemplate, LibraryBig, Menu,
  MessagesSquare, MousePointerClick, Palette, PanelTop, PenLine, PenTool, Plug, Rocket, Search, Server,
  ShieldCheck, Sparkles, Square, Table, Tags, Terminal, TextCursorInput, Type, Wrench, Zap, Box, Music, WandSparkles, type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Bookmark, Clapperboard, MousePointer, SquareStack, Loader, BrainCircuit, Briefcase, School, CalendarCheck, Heart, Workflow, Cloud, Shield, Braces, ScrollText, Smartphone, ChartBar, CreditCard, Accessibility, Bell, BellRing, Blocks, BookOpen, Bot, Brush, Bug, Code, Database, FileText, FlaskConical, Frame,
  GitPullRequest, Globe, GraduationCap, Hammer, Home, Image, Layers, LayoutTemplate, LibraryBig, Menu,
  MessagesSquare, MousePointerClick, Palette, PanelTop, PenLine, PenTool, Plug, Rocket, Search, Server,
  ShieldCheck, Sparkles, Square, Table, Tags, Terminal, TextCursorInput, Type, Wrench, Zap, Box, Music, WandSparkles,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = ICONS[name] ?? Square;
  return <C className={className} aria-hidden />;
}
