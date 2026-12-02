/**
 * Icon registry.
 * Content files refer to icons by name (e.g. icon: "Server").
 * To use a new icon: find it on https://lucide.dev/icons, import it below and add it to the map.
 */
import {
  Activity, Archive, ArrowRight, Award, BadgeCheck, Bell, Binary, Boxes, Brain, BrickWall, Briefcase, Building2,
  Cable, Camera, Cloud, CloudCog, Code, Container, Cpu, Database, DatabaseBackup, Eye, FileCode, Fingerprint,
  FlaskConical, FolderGit2, Gauge, GitBranch, GitMerge, Globe, GraduationCap, HardDrive, Infinity as InfinityIcon,
  KeyRound, Laptop, Layers, LayoutGrid, ListChecks, Lock, Mail, MonitorSmartphone, Network, Package, PackageCheck,
  Radar, RefreshCw, Repeat, Rocket, Router, ScanEye, ScanSearch, ScrollText, Server, ServerCog, Settings, Share2,
  Shield, ShieldAlert, ShieldCheck, Siren, Sparkles, Split, Target, Terminal, TrendingUp, UserCheck, Users,
  Waypoints, Webhook, Wifi, Workflow, Wrench, Zap,
  type LucideIcon,
} from "lucide-react";

export const icons = {
  Activity, Archive, ArrowRight, Award, BadgeCheck, Bell, Binary, Boxes, Brain, BrickWall, Briefcase, Building2,
  Cable, Camera, Cloud, CloudCog, Code, Container, Cpu, Database, DatabaseBackup, Eye, FileCode, Fingerprint,
  FlaskConical, FolderGit2, Gauge, GitBranch, GitMerge, Globe, GraduationCap, HardDrive, Infinity: InfinityIcon,
  KeyRound, Laptop, Layers, LayoutGrid, ListChecks, Lock, Mail, MonitorSmartphone, Network, Package, PackageCheck,
  Radar, RefreshCw, Repeat, Rocket, Router, ScanEye, ScanSearch, ScrollText, Server, ServerCog, Settings, Share2,
  Shield, ShieldAlert, ShieldCheck, Siren, Sparkles, Split, Target, Terminal, TrendingUp, UserCheck, Users,
  Waypoints, Webhook, Wifi, Workflow, Wrench, Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;
