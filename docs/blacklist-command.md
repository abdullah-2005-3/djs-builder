# 🚫 Blacklist System — Complete /blacklist Slash Command

> ⬅️ [Back to Main README](../README.md#-blacklist-system)

### ⚡ Practical Example: Blacklist Command

You can create a slash command to manage the blacklist easily.

```js
const {
  addToBlacklist,
  removeFromBlacklist,
  isBlacklisted,
  getBlacklist,
} = require("djs-builder");
const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("blacklist")
    .setDescription("Manage the blacklist")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addSubcommand((sub) =>
      sub
        .setName("add")
        .setDescription("Add to blacklist")
        .addUserOption((opt) =>
          opt.setName("user").setDescription("User to blacklist")
        )
        .addRoleOption((opt) =>
          opt.setName("role").setDescription("Role to blacklist")
        )
        .addChannelOption((opt) =>
          opt.setName("channel").setDescription("Channel to blacklist")
        )
    )
    .addSubcommand((sub) =>
      sub
        .setName("remove")
        .setDescription("Remove from blacklist")
        .addUserOption((opt) =>
          opt.setName("user").setDescription("User to remove")
        )
        .addRoleOption((opt) =>
          opt.setName("role").setDescription("Role to remove")
        )
        .addChannelOption((opt) =>
          opt.setName("channel").setDescription("Channel to remove")
        )
    )
    .addSubcommand((sub) =>
      sub
        .setName("check")
        .setDescription("Check if a target is blacklisted")
        .addUserOption((opt) =>
          opt.setName("user").setDescription("User to check")
        )
        .addRoleOption((opt) =>
          opt.setName("role").setDescription("Role to check")
        )
        .addChannelOption((opt) =>
          opt.setName("channel").setDescription("Channel to check")
        )
    )
    .addSubcommand((sub) =>
      sub
        .setName("list")
        .setDescription("List all blacklisted items")
        .addStringOption((opt) =>
          opt
            .setName("type")
            .setDescription("Filter by type")
            .addChoices(
              { name: "User", value: "user" },
              { name: "Role", value: "role" },
              { name: "Channel", value: "channel" },
              { name: "All", value: "all" }
            )
        )
    ),
  async run(interaction) {
    const sub = interaction.options.getSubcommand();
    const user = interaction.options.getUser("user");
    const role = interaction.options.getRole("role");
    const channel = interaction.options.getChannel("channel");
    const guildId = interaction.guild.id;

    if (sub === "list") {
      const type = interaction.options.getString("type");
      if (type !== "all") {
        const list = await getBlacklist(guildId, type);

        if (!list.length)
          return interaction.reply({
            content: "✅ No blacklisted items found.",
            flags: 64,
          });

        const embed = new EmbedBuilder()
          .setTitle("🚫 Blacklist")
          .setColor("Red")
          .setDescription(
            list
              .map(
                (item) =>
                  `• **${item.type.toUpperCase()}**: <${
                    item.type === "channel"
                      ? "#"
                      : item.type === "role"
                      ? "@&"
                      : "@"
                  }${item.id}> (\`${item.id}\`)`
              )
              .join("\n")
              .slice(0, 4000)
          );

        return interaction.reply({ embeds: [embed], flags: 64 });
      } else {
        const list = await getBlacklist(guildId);
        if (!list.length)
          return interaction.reply({
            content: "✅ No blacklisted items found.",
            flags: 64,
          });

        const embeds = [];
        const roles = list.filter((i) => i.type === "role");
        const users = list.filter((i) => i.type === "user");
        const channels = list.filter((i) => i.type === "channel");

        if (users.length) {
          const userEmbed = new EmbedBuilder()
            .setTitle("🚫 Blacklisted Users")
            .setColor("Red")
            .setDescription(
              users
                .map((item) => `• <@${item.id}> (\`${item.id}\`)`)
                .join("\n")
                .slice(0, 4000)
            );
          embeds.push(userEmbed);
        }
        if (roles.length) {
          const roleEmbed = new EmbedBuilder()
            .setTitle("🚫 Blacklisted Roles")
            .setColor("Red")
            .setDescription(
              roles
                .map((item) => `• <@&${item.id}> (\`${item.id}\`)`)
                .join("\n")
                .slice(0, 4000)
            );
          embeds.push(roleEmbed);
        }
        if (channels.length) {
          const channelEmbed = new EmbedBuilder()
            .setTitle("🚫 Blacklisted Channels")
            .setColor("Red")
            .setDescription(
              channels
                .map((item) => `• <#${item.id}> (\`${item.id}\`)`)
                .join("\n")
                .slice(0, 4000)
            );
          embeds.push(channelEmbed);
        }
        return interaction.reply({ embeds, flags: 64 });
      }
    }

    if (!user && !role && !channel) {
      return interaction.reply({
        content:
          "⚠️ You must provide at least one option (User, Role, or Channel).",
        flags: 64,
      });
    }
    const target = user || role || channel;
    const type = user ? "user" : role ? "role" : "channel";
    const id = target.id;

    if (sub === "add") {
      const success = await addToBlacklist(guildId, type, id);
      if (success)
        interaction.reply(`✅ Added **${type}** ${target} to blacklist.`);
      else
        interaction.reply(`⚠️ **${type}** ${target} is already blacklisted.`);
    } else if (sub === "remove") {
      const success = await removeFromBlacklist(guildId, type, id);
      if (success)
        interaction.reply(`✅ Removed **${type}** ${target} from blacklist.`);
      else interaction.reply(`⚠️ **${type}** ${target} is not blacklisted.`);
    } else if (sub === "check") {
      const isBlocked = await isBlacklisted(guildId, type, id);
      if (isBlocked)
        interaction.reply(
          `🚫 **${type}** ${target} is currently **blacklisted**.`
        );
      else
        interaction.reply(`✅ **${type}** ${target} is **not** blacklisted.`);
    }
  },
};
```


