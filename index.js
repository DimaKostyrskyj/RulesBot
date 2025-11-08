// index.js
require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder, PermissionsBitField } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

const CHANNEL_ID = process.env.CHANNEL_ID;

/**
 * Создаём несколько embed-сообщений с правилами
 */
function createEmbeds() {
  const embeds = [];

  // 1️⃣ Приветствие
  const welcome = new EmbedBuilder()
    .setColor(0x00AE86)
    .setTitle('🌟 ДОБРО ПОЖАЛОВАТЬ НА НАШ СЕРВЕР! 🌟')
    .setDescription(
      '🏡 **Приветствуем тебя в нашем уютном уголке виртуального мира!**\n\n' +
      'Здесь мы ценим **уважение, дружелюбие и открытость**. Пожалуйста, ознакомься с правилами ниже, чтобы всем было комфортно.\n\n' +
      '🤝 Участвуй в обсуждениях, задавай вопросы, делись опытом — у нас есть каналы на любой вкус!\n\n' +
      '👥 Каждый участник вносит свой вклад в атмосферу. Будь вежлив, поддерживай позитив и помогай другим.'
    )
    
    .setFooter({ text: '✨ Спасибо, что ты с нами!' });

  embeds.push(welcome);

  // 2️⃣ Основные правила
  const rulesMain = new EmbedBuilder()
    .setColor(0x5865F2)
    .setTitle('📌 ПРАВИЛА НАШЕГО DISCORD-СЕРВЕРА')
    .addFields(
      {
        name: '🫂 Уважение и общение',
        value:
          '• Относись ко всем с уважением.\n' +
          '• Запрещены: оскорбления, угрозы, троллинг, конфликты и токсичность.\n' +
          '• Мы здесь, чтобы **хорошо провести время**.'
      },
      {
        name: '🏷️ Никнейм и аватар',
        value:
          '• Не допускается оскорбительный, провокационный или NSFW-контент.\n' +
          '• Администрация может потребовать сменить ник/аватар.'
      },
      {
        name: '📢 Тематика каналов',
        value:
          '• Пиши по теме канала.\n' +
          '• Избегай флуда и оффтопа — уважай структуру сервера.'
      }
    )
    

  embeds.push(rulesMain);

  // 3️⃣ Запрещённый контент и реклама
  const contentRules = new EmbedBuilder()
    .setColor(0xE74C3C)
    .setTitle('🚫 Запрещённый контент и реклама')
    .addFields(
      {
        name: '❌ Контент под запретом',
        value:
          '• Нелегальные материалы\n' +
          '• Порнография / NSFW\n' +
          '• Насилие, дискриминация, шок-контент\n' +
          '• Всё, что нарушает законы и мораль'
      },
      {
        name: '📩 Реклама и спам',
        value:
          '• Запрещён спам и самореклама без разрешения.\n' +
          '• Реклама разрешена **только** в специально отведённом канале и с разрешения администрации.'
      }
    )
    

  embeds.push(contentRules);

  // 4️⃣ Поведение и наказания
  const behaviorRules = new EmbedBuilder()
    .setColor(0x2ECC71)
    .setTitle('⚖️ Поведение, модерация и обратная связь')
    .addFields(
      {
        name: '🔒 Конфиденциальность',
        value: '• Не разглашай личную информацию других участников.\n• Запрещён **доксинг** (публикация личных данных без согласия).'
      },
      {
        name: '🎤 Голосовые каналы',
        value: '• Не создавай шум и помехи.\n• Уважай других участников голосового чата.'
      },
      {
        name: '⚖️ Решения Администрации',
        value: '• Решения модераторов окончательны.\n• Если не согласен — пиши администрации в личные сообщения, а не в общий чат.'
      },
      {
        name: '💌 Обратная связь',
        value: '• Твои предложения и жалобы важны!\n• Пиши в канал обратной связи или напрямую модераторам.'
      },
      {
        name: '⚠️ Нарушения и наказания',
        value:
          '• Возможные меры:\n' +
          '  🔸 Предупреждение\n' +
          '  🔸 Временный мут/бан\n' +
          '  🔸 Перманентный бан\n\n' +
          '• Решение принимает администрация в зависимости от ситуации.'
      }
    )

    .setFooter({ text: '❤️ Соблюдай правила — и всем будет приятно!' });

  embeds.push(behaviorRules);

  return embeds;
}

/**
 * Основной запуск бота
 */
client.once('ready', async () => {
  console.log(`✅ Бот запущен как ${client.user.tag}`);

  try {
    const channel = await client.channels.fetch(CHANNEL_ID);

    if (!channel || !channel.isTextBased()) {
      console.error('❌ Указанный канал не найден или не текстовый.');
      return;
    }

    const me = await channel.guild.members.fetchMe();
    const hasPerms = channel.permissionsFor(me)?.has([
      PermissionsBitField.Flags.SendMessages,
      PermissionsBitField.Flags.EmbedLinks,
      PermissionsBitField.Flags.AttachFiles,
    ]);

    if (!hasPerms) {
      console.error('❌ У бота нет нужных прав.');
      return;
    }

    // Отправляем все embed-сообщения
    const embeds = createEmbeds();
    for (const embed of embeds) {
      await channel.send({ embeds: [embed] });
    }

    // 💡 После всех сообщений отправляем финальное фото (например, баннер с логотипом сервера)
    const finalImageURL = 'https://media.discordapp.net/attachments/1434592029265887233/1436427665610510568/Black_and_White_Modern_Streetwear_Sport_Logo_5.png?ex=691039c3&is=690ee843&hm=ec9fee869b22d271ebbf4df3ba737dbcb969dac8d238ec6ca58c2049ebba22a1&=&format=webp&quality=lossless'; // замени на свой баннер

    await channel.send({
      content: '💫 **Спасибо, что ознакомился с правилами!**\nДобро пожаловать в наше сообщество ❤️',
      files: [finalImageURL]
    });

    console.log('✅ Все правила и финальное фото успешно опубликованы!');
  } catch (err) {
    console.error('Ошибка при отправке правил:', err);
  }
});

client.login(process.env.DISCORD_TOKEN);
