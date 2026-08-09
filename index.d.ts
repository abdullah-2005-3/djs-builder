import { Client, Message, Role, GuildMember, TextChannel, VoiceState, Guild, User } from 'discord.js';

export interface LevelOptions {
    mode?: 'dashboard' | 'code';
    calculationType?: 'line' | 'exponential' | 'balanced' | 'custom';
    cooldown?: number;
    roleRewards?: { level: number, roleId: string }[];
    onLevelUp?: (message: Message, newLevel: number) => void;
    onRoleReward?: (message: Message, role: Role) => void;
    onXP?: (message: Message, xpAdded: number) => void;
}

export interface VoiceXPOptions {
    xpPerTick?: number;
    tickInterval?: number;
    ignoreMuted?: boolean;
    ignoreDeafened?: boolean;
}

export interface DashboardOptions {
    port?: number;
    clientSecret: string;
    redirectUri: string;
    sessionSecret?: string;
    viewsPath?: string;
}

export interface GiveawayOptions {
    messages?: {
        giveaway?: string;
        giveawayEnded?: string;
        inviteToParticipate?: string;
        winMessage?: string;
        noWinner?: string;
    };
    updateInterval?: number;
}

export interface SecurityOptions {
    antiSpam?: boolean;
    antiLink?: boolean;
    antiSelfBot?: boolean;
    antiRaid?: { enabled: boolean; joinLimit: number; timeWindow: number };
    maxWarningsBeforeBan?: number;
    logChannelId?: string;
}

export interface LogOptions {
    channelId: string;
    events?: {
        messageDelete?: boolean;
        messageUpdate?: boolean;
        channelCreate?: boolean;
        channelDelete?: boolean;
        roleCreate?: boolean;
        roleDelete?: boolean;
        guildBanAdd?: boolean;
        guildBanRemove?: boolean;
    };
}

export function setLevel(client: Client, options?: LevelOptions): void;
export function Level(client: Client, options?: LevelOptions): void;
export function levelGuild(guildId: string, options: any): void;
export function addXP(userId: string, guildId: string, amount: number): Promise<any>;
export function UserLevel(userId: string, guildId: string): Promise<any>;
export function leaderboard(guildId: string, limit?: number): Promise<any[]>;
export function getUserRank(userId: string, guildId: string): Promise<any>;
export function resetUser(userId: string, guildId: string): Promise<boolean>;
export function resetGuild(guildId: string): Promise<boolean>;
export function xpNeeded(level: number): number;
export function calculateLevel(xp: number): number;
export function getLevelInfo(xp: number): { level: number; needed: number };
export function getGuildConfig(guildId: string): Record<string, any>;
export function updateGuildConfig(guildId: string, newData: Record<string, any>): boolean;
export function deleteGuildConfig(guildId: string): boolean;
export function clearConfigCache(): void;

export function addVoiceXP(client: Client, options?: VoiceXPOptions): void;

export class dashboard {
    constructor(client: Client, options: DashboardOptions);
    start(): void;
    stop(): void;
}

export function giveaway(client: Client, options?: GiveawayOptions): void;
export function Gstart(channel: TextChannel, options: any): Promise<void>;
export function Gcheck(messageId: string): Promise<any>;
export function Greroll(messageId: string): Promise<any>;
export function Glist(guildId: string): Promise<any[]>;
export function Gpause(messageId: string): Promise<boolean>;
export function Gresume(messageId: string): Promise<boolean>;
export function Gdelete(messageId: string): Promise<boolean>;
export function GaddUser(messageId: string, userId: string): Promise<boolean>;
export function GremoveUser(messageId: string, userId: string): Promise<boolean>;
export function GaddTime(messageId: string, ms: number): Promise<boolean>;
export function GremoveTime(messageId: string, ms: number): Promise<boolean>;
export function Gdata(messageId: string): Promise<any>;

export function setupSecurity(client: Client, options?: SecurityOptions): void;

export function log(client: Client, options?: LogOptions): void;
export function Log(client: Client, options?: LogOptions): void;
export function getLogConfigData(guildId: string): any;

export declare const Blacklist: {
    add: (userId: string, reason?: string) => Promise<boolean>;
    remove: (userId: string) => Promise<boolean>;
    check: (userId: string) => Promise<boolean>;
    getAll: () => Promise<string[]>;
};
export function isBlacklisted(userId: string): Promise<boolean>;
export function addToBlacklist(userId: string, reason?: string): Promise<boolean>;
export function removeFromBlacklist(userId: string): Promise<boolean>;
export function getBlacklist(): Promise<string[]>;

export function Wait(options: { context: any; userId?: string | null; type?: "message" | "interaction" | "both"; time?: number; message_Wait?: any }): Promise<any>;
export function CreateBar(progress: number, max: number, options?: { length?: number; fill?: string; empty?: string; showPercent?: boolean; left?: string; right?: string; partialChar?: string }): string;
export function CreateRow(components: any[], rowOnly?: boolean): any[];
export function GetUser(message: Message): Promise<{ user: GuildMember; args: string[] } | null>;
export function CreateModal(options: { id: string; title: string; components: any[] }): any;
export function CreateComponents(container: boolean | any, components: any[]): any[];
