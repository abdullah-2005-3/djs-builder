import type { Server } from 'node:http';
import type { Client, Message, GuildMember, Guild } from 'discord.js';

export interface StarterOptions {
  bot: {
    token: string;
    ownerId?: string;
  };
  terminal?: boolean;
  Status?: {
    status?: 'online' | 'idle' | 'dnd' | 'invisible';
    activities?: string | string[];
    type?: number;
    time?: number;
    url?: string;
  };
  prefix?: {
    path: string;
    prefix?: string;
    custom_prefix?: Record<string, string>;
    log?: string;
  };
  slash?: {
    path: string;
    log?: string;
  };
  events?: {
    path: string;
  };
  database?: {
    url: string;
    dbName?: string;
  };
  dashboard?: DashboardOptions;
  anticrash?: {
    url?: string;
    mention_id?: string;
  };
}

export interface DashboardOptions {
  clientSecret: string;
  callbackURL?: string;
  port?: number;
  admins?: string[];
  defaultLang?: 'ar' | 'en';
  Dashboard?: boolean;
  prefix?: string;
  clientID?: string;
}

export interface LevelGuildOption {
  id: string;
  Dashboard?: boolean;
  minXP?: number;
  maxXP?: number;
  xpMultiplier?: number;
  maxLevel?: number | null;
  cooldown?: number;
  roleReward?: Record<number, string>;
  blacklistedChannels?: string[];
  disabled?: boolean;
  leveling?: {
    type?: 'line' | 'exponential' | 'balanced' | 'custom';
    amount?: number;
    a?: number;
    b?: number;
    c?: number;
    customLevels?: Record<number, number>;
  };
}

export interface LevelCallbacks {
  onXP?: (msg: Message, result: any) => Promise<void> | void;
  onLevelUp?: (msg: Message, result: any) => Promise<void> | void;
  onRoleReward?: (msg: Message, result: any, role: { level: number; roleId: string }) => Promise<void> | void;
}

export interface LogGuildConfig {
  guildId: string;
  channelId?: string;
  channels?: Record<string, string>;
  colors?: Record<string, string | number>;
  disable?: string[];
  ignoreBots?: boolean;
  ignoreChannels?: string[];
  ignoreRoles?: string[];
  trackInvites?: boolean;
  archiveImages?: boolean;
  maxImageMemoryMB?: number;
}

export type LogOptions =
  | LogGuildConfig[]
  | { database: true; ignoreBots?: boolean; trackInvites?: boolean; archiveImages?: boolean; maxImageMemoryMB?: number }
  | { Data: LogGuildConfig[]; ignoreBots?: boolean; trackInvites?: boolean; archiveImages?: boolean; maxImageMemoryMB?: number };

export interface LogEventTypeMeta {
  value: string;
  ar: string;
  en: string;
  icon: string;
}

export function starter(client: Client, options: StarterOptions): Promise<void>;
export function reload(client: Client, type: 'prefix' | 'slash' | 'events' | 'all'): Promise<void>;
export function dashboard(client: Client, options: DashboardOptions): Server;

export function setLevel(client: Client, guilds: LevelGuildOption[], callbacks?: LevelCallbacks): Promise<void>;
export const Level: any;
export const levelGuild: any;
export function addXP(userId: string, guildId: string, options?: Record<string, any>): Promise<any>;
export function UserLevel(userId: string, guildId: string): Promise<{ text: number; voice: number; totalXP: number; level: number }>;
export function leaderboard(guildId: string, type?: 'totalXP' | 'text' | 'voice' | 'level', limit?: number): Promise<any[]>;
export function getUserRank(userId: string, guildId: string, type?: 'totalXP' | 'text' | 'voice' | 'level'): Promise<number | null>;
export function resetUser(userId: string, guildId: string): Promise<any>;
export function resetGuild(guildId: string): Promise<any>;
export function xpNeeded(level: number, config?: Record<string, any>): number;
export function calculateLevel(totalXP: number, config?: Record<string, any>): number;
export function getLevelInfo(level: number, config?: Record<string, any>): { level: number; xpNeeded: number; xpForNext: number; xpDifference: number };
export function getGuildConfig(guildId: string): Promise<any>;
export function updateGuildConfig(guildId: string, updates: Record<string, any>): Promise<any>;
export function deleteGuildConfig(guildId: string): Promise<any>;
export function clearConfigCache(guildId?: string): void;

export const giveaway: any;
export function Gstart(options: Record<string, any>): Promise<any>;
export function Gcheck(client: Client): Promise<void>;
export function Greroll(client: Client, messageId: string): Promise<any>;
export function Glist(type?: 'all' | 'active' | 'paused' | 'ended', guildId?: string | null): Promise<any[]>;
export function Gpause(client: Client, messageId: string): Promise<any>;
export function Gresume(client: Client, messageId: string): Promise<any>;
export function Gdelete(messageId: string): Promise<any>;
export function GaddUser(messageId: string, userId: string, guild?: Guild): Promise<any>;
export function GremoveUser(messageId: string, userId: string): Promise<any>;
export function GaddTime(messageId: string, client: Client, time: number): Promise<any>;
export function GremoveTime(messageId: string, client: Client, time: number): Promise<any>;
export function Gdata(messageId: string): Promise<any>;

export function log(client: Client, options: LogOptions): Promise<void>;
export const Log: any;
export const LOG_EVENT_TYPES: LogEventTypeMeta[];
export function getLogConfigData(client?: Client): { databaseEnabled: boolean; configs: LogGuildConfig[]; clearCache?: (guildId?: string) => void };

export const Blacklist: any;
export function isBlacklisted(guildId: string | null, type: 'user' | 'role' | 'channel', id: string): Promise<any>;
export function checkMemberBlacklist(guildId: string | null, userId: string, roleIds?: string[], channelId?: string | null): Promise<any>;
export function addToBlacklist(guildId: string | null, type: 'user' | 'role' | 'channel', id: string): Promise<boolean>;
export function removeFromBlacklist(guildId: string | null, type: 'user' | 'role' | 'channel', id: string): Promise<boolean>;
export function getBlacklist(guildId: string | null, type?: 'user' | 'role' | 'channel'): Promise<any[]>;

export function Wait(options: { context: any; userId?: string | null; type?: 'message' | 'interaction' | 'both'; time?: number; message_Wait?: any; modalId?: string | null }): Promise<any>;
export function CreateBar(progress: number, max: number, options?: { length?: number; fill?: string; empty?: string; showPercent?: boolean; left?: string; right?: string; partialChar?: string }): string;
export function CreateRow(components: any[], rowOnly?: boolean): any[];
export function GetUser(message: Message): Promise<{ user: GuildMember; args: string[] } | null>;
export function CreateModal(options: { id: string; title: string; components: any[] }): Promise<any>;
export function CreateComponents(container: boolean, components: any[]): Promise<any[]>;
