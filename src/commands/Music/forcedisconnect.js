import { SlashCommandBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('forcedisconnect')
    .setDescription('Force the bot to disconnect from voice immediately')
    .setDefaultMemberPermissions(0);

export async function execute(interaction) {
    if (!interaction.guild) {
        return interaction.reply('This command can only be used in a server.');
    }

    const player = interaction.client.riffy?.players?.get(interaction.guild.id);
    
    if (!player) {
        return interaction.reply('Bot is not connected to any voice channel.');
    }

    try {
        player.destroy();
        return interaction.reply('✅ Bot disconnected from voice channel.');
    } catch (error) {
        return interaction.reply(`❌ Error disconnecting: ${error.message}`);
    }
}

