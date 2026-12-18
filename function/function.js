const {
  ChannelSelectMenuBuilder,
  StringSelectMenuBuilder,
  RoleSelectMenuBuilder,
  UserSelectMenuBuilder,
  MentionableSelectMenuBuilder,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");

const {
  ModalBuilder,
  TextInputBuilder,
  LabelBuilder,
  FileUploadBuilder,
  RadioGroupBuilder,
  RadioGroupOptionBuilder,
  CheckboxGroupBuilder,
  CheckboxGroupOptionBuilder,
  CheckboxBuilder,
} = require("discord.js");

const {
  TextDisplayBuilder,
  ContainerBuilder,
  SectionBuilder,
  FileBuilder,
  SeparatorBuilder,
  MediaGalleryBuilder,
  ThumbnailBuilder,
  MediaGalleryItemBuilder,
} = require("discord.js");

//////////////////////////////////* Bar 🔄

function CreateBar(progress, max, options = {}) {
  const {
    length = 20,
    fill = "█",
    empty = "░",
    showPercent = true,
    left = "[",
    right = "]",
    partialChar = "",
  } = options;

  max = Math.max(max, 1);
  progress = Math.min(Math.max(progress, 0), max);

  const ratio = progress / max;
  const exactFilled = ratio * length;
  const filledLength = Math.floor(exactFilled);
  const partial = exactFilled % 1;

  let bar = left;

  bar += fill.repeat(filledLength);

  if (partial > 0 && filledLength < length) {
    bar += partialChar || (partial < 0.25 ? empty : partial < 0.75 ? "▒" : "▓");
  }

  const remaining = length - filledLength - (partial > 0 ? 1 : 0);
  bar += empty.repeat(Math.max(remaining, 0));

  bar += right;

  const percent = (ratio * 100).toFixed(2).replace(/\.?0+$/, "") + "%";
  return showPercent ? `${bar} ${percent}` : bar;
}

//////////////////////////////////* Wait 🕒

async function Wait({
  context,
  userId = null,
  type = "both",
  time = 60000,
  message_Wait = null,
  modalId = null,
}) {
  const channel = context.channel;
  if (!channel) throw new Error("context must contain a valid channel.");

  if (type === "message") {
    try {
      const collected = await channel.awaitMessages({
        filter: (m) => !userId || m.author.id === userId,
        time,
        max: 1,
      });
      return collected.first() || null;
    } catch {
      return null;
    }
  }

  if (type === "interaction" || type === "both") {
    return new Promise((resolve) => {
      const collectors = [];

      if (type === "both") {
        const msgCollector = channel.createMessageCollector({
          filter: (m) => !userId || m.author.id === userId,
          max: 1,
          time,
        });

        msgCollector.on("collect", (msg) => {
          cleanup();
          resolve(msg);
        });

        collectors.push(msgCollector);
      }

      if (message_Wait) {
        const btnCollector = message_Wait.createMessageComponentCollector({
          filter: (i) => !userId || i.user.id === userId,
          max: 1,
          time,
        });

        btnCollector.on("collect", (i) => {
          cleanup();
          resolve(i);
        });

        collectors.push(btnCollector);
      }

      const modalListener = (i) => {
        if (!i.isModalSubmit()) return;
        if (modalId && i.customId !== modalId) return;
        if (userId && i.user.id !== userId) return;
        cleanup();
        resolve(i);
      };

      context.client.on("interactionCreate", modalListener);
      collectors.push({
        stop: () =>
          context.client.removeListener("interactionCreate", modalListener),
      });

      const timer = setTimeout(() => {
        cleanup();
        resolve(null);
      }, time);
      if (typeof timer.unref === "function") timer.unref();

      function cleanup() {
        collectors.forEach((c) => c.stop?.());
        clearTimeout(timer);
      }
    });
  }

  return null;
}

//////////////////////////////////* Row creat 🔩

function CreateRow(components, rowOnly = false) {
  if (!Array.isArray(components)) {
    throw new Error("Components should be an array.");
  }

  let actionRows = [];

  components.forEach((component) => {
    if (!component.type) {
      const buttons = component.map((config) => {
        const buttonConfig = typeof config === "object" ? config : {};

        const but = new ButtonBuilder().setStyle(buttonConfig.style || 2);

        if (buttonConfig.style !== 5) {
          if (!buttonConfig.id)
            throw new Error("Button id is required for non-link buttons.");
          but.setCustomId(buttonConfig.id);
        }

        if (buttonConfig.emoji) but.setEmoji(buttonConfig.emoji);
        if (buttonConfig.label) but.setLabel(buttonConfig.label);
        if (Object.prototype.hasOwnProperty.call(buttonConfig, "disabled"))
          but.setDisabled(buttonConfig.disabled);
        if (buttonConfig.style === 5 && buttonConfig.url) {
          but.setURL(buttonConfig.url);
        }

        return but;
      });

      actionRows.push(new ActionRowBuilder().addComponents(buttons));
    } else if (component.type) {
      const { type, options } = component;
      const {
        placeholder = "Choose an option",
        description = false,
        data = [],
        label = false,
        emoji = false,
        value = false,
        id = "selectMenu",
        max = false,
        min = false,
        channelTypes = false,
        defaultValues = false,
        defaultUsers = false,
        defaultRoles = false,
      } = options;

      let selectMenu;
      if (type === "string") selectMenu = new StringSelectMenuBuilder();
      else if (type === "user") selectMenu = new UserSelectMenuBuilder();
      else if (type === "role") selectMenu = new RoleSelectMenuBuilder();
      else if (type === "channel") selectMenu = new ChannelSelectMenuBuilder();
      else if (type === "mentionable")
        selectMenu = new MentionableSelectMenuBuilder();
      else throw new Error(`Unsupported select menu type: ${type}`);

      selectMenu.setCustomId(id);
      selectMenu.setPlaceholder(placeholder);
      if (
        options.required !== undefined &&
        typeof selectMenu.setRequired === "function"
      ) {
        selectMenu.setRequired(options.required);
      }

      if (min) {
        const safeMin =
          type === "string" && data.length > 0
            ? Math.min(min, data.length)
            : min;
        selectMenu.setMinValues(safeMin);
      }
      if (max) {
        selectMenu.setMaxValues(max);
      } else if (min && type === "string" && data.length > 0) {
        selectMenu.setMaxValues(data.length);
      }

      if (type === "string" && Array.isArray(data)) {
        const selectOptions = data.map((item, index) => ({
          label: item[label] || `Option ${index + 1}`,
          description: item[description]?.slice(0, 100) || undefined,
          emoji: item[emoji] || undefined,
          value: item[value] || `${index}`,
          default: item.default || false,
        }));
        selectMenu.addOptions(selectOptions);
      }

      if (type === "channel" && Array.isArray(channelTypes)) {
        selectMenu.setChannelTypes(channelTypes);
      }

      if (defaultValues && Array.isArray(defaultValues)) {
        if (type === "user") selectMenu.setDefaultUsers(...defaultValues);
        else if (type === "role") selectMenu.setDefaultRoles(...defaultValues);
        else if (type === "channel")
          selectMenu.setDefaultChannels(...defaultValues);
        else if (type === "mentionable")
          selectMenu.setDefaultValues(...defaultValues);
      }
      if (type === "mentionable") {
        if (Array.isArray(defaultUsers) && defaultUsers.length)
          selectMenu.addDefaultUsers(...defaultUsers);
        if (Array.isArray(defaultRoles) && defaultRoles.length)
          selectMenu.addDefaultRoles(...defaultRoles);
      }

      if (Object.prototype.hasOwnProperty.call(options, "disabled")) {
        selectMenu.setDisabled(options.disabled);
      }

      if (rowOnly) {
        actionRows = selectMenu;
      } else {
        actionRows.push(new ActionRowBuilder().addComponents(selectMenu));
      }
    } else {
      throw new Error("Invalid component format");
    }
  });

  return actionRows;
}

//////////////////////////////////* MODAL creat 🔩

async function CreateModal(options) {
  const { id, title, components } = options;
  const clamp = (v, max) => {
    const s = String(v ?? "");
    return s.length > max ? s.slice(0, max) : s;
  };
  const modal = new ModalBuilder().setCustomId(id).setTitle(clamp(title, 45));

  for (const com of components) {
    if (com.type === "textInput") {
      for (const component of com.components) {
        const {
          label,
          description,
          id,
          style,
          placeholder,
          minLength,
          maxLength,
          required,
          value,
        } = component;
        const input = new TextInputBuilder().setCustomId(id).setStyle(style);
        if (placeholder) input.setPlaceholder(clamp(placeholder, 100));
        if (required !== undefined) input.setRequired(required);
        if (minLength) input.setMinLength(minLength);
        if (maxLength) input.setMaxLength(maxLength);
        if (value) input.setValue(clamp(value, 4000));
        const actionRow = new LabelBuilder()
          .setLabel(clamp(label, 45))
          .setTextInputComponent(input);
        if (description) actionRow.setDescription(clamp(description, 100));

        modal.addLabelComponents(actionRow);
      }
    } else if (com.type === "menu") {
      const { type, options } = com.components;

      const selectMenu = CreateRow(
        [
          {
            type: type,
            options: options,
          },
        ],
        true,
      );

      const menu = new LabelBuilder().setLabel(
        clamp(options.mine_label || options.label_title || "Select an option", 45),
      );
      if (type === "string") {
        menu.setStringSelectMenuComponent(selectMenu);
      } else if (type === "user") {
        menu.setUserSelectMenuComponent(selectMenu);
      } else if (type === "role") {
        menu.setRoleSelectMenuComponent(selectMenu);
      } else if (type === "channel") {
        menu.setChannelSelectMenuComponent(selectMenu);
      } else if (type === "mentionable") {
        menu.setMentionableSelectMenuComponent(selectMenu);
      }
      if (options.mine_description)
        menu.setDescription(clamp(options.mine_description, 100));

      modal.addLabelComponents(menu);
    } else if (com.type === "file") {
      const {
        id,
        label,
        description,
        required,
        min,
        minValues,
        max,
        maxValues,
        fileTypes,
      } = com.components;

      const fileUpload = new LabelBuilder().setLabel(clamp(label, 45));
      if (description) fileUpload.setDescription(clamp(description, 100));

      const uploader = new FileUploadBuilder()
        .setCustomId(id)
        .setRequired(required === undefined ? false : required);

      const minVal = minValues ?? min;
      const maxVal = maxValues ?? max;
      if (minVal !== undefined) uploader.setMinValues(minVal);
      if (maxVal !== undefined) uploader.setMaxValues(maxVal);
      if (Array.isArray(fileTypes) && fileTypes.length) {
        uploader.setFileTypes(fileTypes);
      }

      fileUpload.setFileUploadComponent(uploader);
      modal.addLabelComponents(fileUpload);
    } else if (com.type === "radio") {
      const {
        id,
        label,
        description,
        required,
        options: radioOpts = [],
      } = com.components;

      const radio = new RadioGroupBuilder().setCustomId(id);
      if (required !== undefined) radio.setRequired(required);

      const builtOpts = radioOpts.map((o) => {
        const opt = new RadioGroupOptionBuilder()
          .setLabel(clamp(o.label, 100))
          .setValue(clamp(o.value, 100));
        if (o.description) opt.setDescription(clamp(o.description, 100));
        if (o.default) opt.setDefault(true);
        return opt;
      });
      if (builtOpts.length) radio.addOptions(...builtOpts);

      const wrapper = new LabelBuilder()
        .setLabel(clamp(label, 45))
        .setRadioGroupComponent(radio);
      if (description) wrapper.setDescription(clamp(description, 100));

      modal.addLabelComponents(wrapper);
    } else if (com.type === "checkboxGroup") {
      const {
        id,
        label,
        description,
        required,
        min,
        minValues,
        max,
        maxValues,
        options: cbOpts = [],
      } = com.components;

      const group = new CheckboxGroupBuilder().setCustomId(id);
      if (required !== undefined) group.setRequired(required);
      const minVal = minValues ?? min;
      const maxVal = maxValues ?? max;
      if (minVal !== undefined) group.setMinValues(minVal);
      if (maxVal !== undefined) group.setMaxValues(maxVal);

      const builtOpts = cbOpts.map((o) => {
        const opt = new CheckboxGroupOptionBuilder()
          .setLabel(clamp(o.label, 100))
          .setValue(clamp(o.value, 100));
        if (o.description) opt.setDescription(clamp(o.description, 100));
        if (o.default) opt.setDefault(true);
        return opt;
      });
      if (builtOpts.length) group.addOptions(...builtOpts);

      const wrapper = new LabelBuilder()
        .setLabel(clamp(label, 45))
        .setCheckboxGroupComponent(group);
      if (description) wrapper.setDescription(clamp(description, 100));

      modal.addLabelComponents(wrapper);
    } else if (com.type === "checkbox") {
      const {
        id,
        label,
        description,
        default: isDefault = false,
      } = com.components;

      const cb = new CheckboxBuilder().setCustomId(id).setDefault(Boolean(isDefault));
      const wrapper = new LabelBuilder()
        .setLabel(clamp(label, 45))
        .setCheckboxComponent(cb);
      if (description) wrapper.setDescription(clamp(description, 100));

      modal.addLabelComponents(wrapper);
    } else if (com.type === "text") {
      const { content } = com.components;
      const text = new TextDisplayBuilder().setContent(clamp(content, 4000));

      modal.addTextDisplayComponents(text);
    }
  }
  return modal;
}

//////////////////////////////////* components creat 🔩

function parseAccentColor(colorValue) {
  if (typeof colorValue === "string") {
    const parsed = parseInt(colorValue.replace("#", "").slice(0, 6), 16);
    return Number.isNaN(parsed) ? null : parsed;
  }
  return typeof colorValue === "number" && !Number.isNaN(colorValue)
    ? colorValue
    : null;
}

async function CreateComponents(container, components) {
  let result;
  if (container === true) {
    result = new ContainerBuilder();
  } else {
    result = [];
  }

  for (const item of components) {
    if (item.type === "container" && container !== true) {
      const innerItems = [...(item.components || [])];
      if (item.color !== undefined) {
        innerItems.unshift({ type: "color", color: item.color });
      }
      if (item.spoiler) {
        innerItems.unshift({ type: "spoiler", spoiler: true });
      }
      const [builtContainer] = await CreateComponents(true, innerItems);
      result.push(builtContainer);
    } else if (item.type === "text") {
      const text = new TextDisplayBuilder().setContent(item.content);

      if (container !== true) {
        result.push(text);
      } else {
        result.addTextDisplayComponents(text);
      }
    } else if (item.type === "separator") {
      const separator = new SeparatorBuilder().setDivider(
        item.divider || false,
      );
      if (item.spacing) separator.setSpacing(item.spacing);

      if (container === true) {
        result.addSeparatorComponents(separator);
      } else {
        result.push(separator);
      }
    } else if (item.type === "media") {
      let items = [];
      item.links.forEach((link) => {
        if (typeof link === "string") {
          items.push(new MediaGalleryItemBuilder().setURL(link));
        } else {
          const mediaItem = new MediaGalleryItemBuilder().setURL(link.url);
          if (link.description) mediaItem.setDescription(link.description);
          if (link.spoiler) mediaItem.setSpoiler(true);
          items.push(mediaItem);
        }
      });
      const media = new MediaGalleryBuilder().addItems(items);
      if (container === true) {
        result.addMediaGalleryComponents(media);
      } else {
        result.push(media);
      }
    } else if (item.type === "file") {
      const file = new FileBuilder().setURL(item.url);
      if (item.spoiler) file.setSpoiler(true);
      if (container === true) {
        result.addFileComponents(file);
      } else {
        result.push(file);
      }
    } else if (item.type === "button") {
      const but = CreateRow(item.components);
      if (container === true) {
        result.addActionRowComponents(but);
      } else {
        result.push(...but);
      }
    } else if (item.type === "menu") {
      const menu_type = item.components.type;
      const options = item.components.options;

      const menu = CreateRow([
        {
          type: menu_type,
          options: options,
        },
      ]);
      if (container === true) {
        result.addActionRowComponents(menu);
      } else {
        result.push(...menu);
      }
    } else if (item.type === "section") {
      const section = new SectionBuilder();

      const texts = Array.isArray(item.content)
        ? item.content
        : item.content
          ? [item.content]
          : [];
      for (const contentStr of texts.slice(0, 3)) {
        section.addTextDisplayComponents(
          new TextDisplayBuilder().setContent(contentStr),
        );
      }

      if (item.accessory) {
        if (item.accessory.type === "button") {
          const btn = new ButtonBuilder().setStyle(item.accessory.style || 2);
          if (item.accessory.label) btn.setLabel(item.accessory.label);
          if (item.accessory.emoji) btn.setEmoji(item.accessory.emoji);
          if (
            Object.prototype.hasOwnProperty.call(item.accessory, "disabled")
          ) {
            btn.setDisabled(item.accessory.disabled);
          }
          if (item.accessory.style !== 5) {
            btn.setCustomId(item.accessory.id);
          } else if (item.accessory.url) {
            btn.setURL(item.accessory.url);
          }

          section.setButtonAccessory(btn);
        } else if (item.accessory.type === "thumbnail") {
          const thumb = new ThumbnailBuilder().setURL(item.accessory.url);
          if (item.accessory.description)
            thumb.setDescription(item.accessory.description);
          if (item.accessory.spoiler) thumb.setSpoiler(true);
          section.setThumbnailAccessory(thumb);
        }
      }

      if (container === true) {
        result.addSectionComponents(section);
      } else {
        result.push(section);
      }
    } else if (item.type === "color") {
      if (container === true) {
        const parsed = parseAccentColor(item.color);
        if (parsed !== null) {
          result.setAccentColor(parsed);
        }
        if (item.spoiler) {
          result.setSpoiler(true);
        }
      }
    } else if (item.type === "spoiler") {
      if (container === true) {
        result.setSpoiler(item.spoiler !== false);
      }
    }
  }

  if (container === true) {
    return [result];
  } else {
    return [...result];
  }
}

//////////////////////////////////* Get User 👀

async function GetUser(message) {
  const args = message.content.split(/\s+/).slice(1);
  let user = message.mentions.members?.first() || null;
  let new_args = args;

  if (!user && args[0] && message.guild) {
    const idMatch = args[0].match(/^(?:<@!?)?(\d{17,22})>?$/);
    const userId = idMatch ? idMatch[1] : args[0];
    user = await message.guild.members.fetch(userId).catch(() => null);
    new_args = args.slice(1);
  }

  if (!user && message.reference && message.guild) {
    const repliedMessage = await message.channel.messages
      .fetch(message.reference.messageId)
      .catch(() => null);

    if (repliedMessage) {
      user = await message.guild.members
        .fetch(repliedMessage.author.id)
        .catch(() => null);
    }
  }

  if (!user) return null;

  return {
    user,
    args: new_args,
  };
}

module.exports = {
  Wait,
  CreateBar,
  CreateRow,
  GetUser,
  CreateModal,
  CreateComponents,
};
