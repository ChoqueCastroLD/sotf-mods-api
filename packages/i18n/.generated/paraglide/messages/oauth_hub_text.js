/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Oauth_Hub_TextInputs */

const en_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Link your account with Hub of the Forest, the official Discord, so the server can give you roles and milestones for your mods. You sign in with Discord on their site and can unlink there at any time.`)
};

const es_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vincula tu cuenta con Hub of the Forest, el Discord oficial, para que el servidor te dé roles e hitos por tus mods. Inicias sesión con Discord en su sitio y puedes desvincularla allí cuando quieras.`)
};

const de_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verknüpfe dein Konto mit Hub of the Forest, dem offiziellen Discord, damit der Server dir Rollen und Meilensteine für deine Mods geben kann. Du meldest dich dort mit Discord an und kannst die Verknüpfung jederzeit dort lösen.`)
};

const fr_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Liez votre compte à Hub of the Forest, le Discord officiel, pour que le serveur vous attribue des rôles et des paliers selon vos mods. Vous vous connectez avec Discord sur leur site et pouvez délier le compte là-bas à tout moment.`)
};

const it_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Collega il tuo account a Hub of the Forest, il Discord ufficiale, così il server può darti ruoli e traguardi per le tue mod. Accedi con Discord sul loro sito e puoi scollegarlo lì quando vuoi.`)
};

const nl_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Koppel je account aan Hub of the Forest, de officiële Discord, zodat de server je rollen en mijlpalen voor je mods kan geven. Je logt daar in met Discord en kunt de koppeling daar altijd verbreken.`)
};

const pl_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Połącz konto z Hub of the Forest, oficjalnym Discordem, aby serwer mógł nadawać ci role i osiągnięcia za twoje mody. Logujesz się tam przez Discorda i w każdej chwili możesz tam rozłączyć konto.`)
};

const pt_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vincule sua conta ao Hub of the Forest, o Discord oficial, para que o servidor dê cargos e marcos pelos seus mods. Você entra com o Discord no site deles e pode desvincular lá quando quiser.`)
};

const ru_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Свяжите аккаунт с Hub of the Forest, официальным Discord, чтобы сервер выдавал вам роли и достижения за ваши моды. Вы входите через Discord на их сайте и можете отвязать аккаунт там в любой момент.`)
};

const sv_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Koppla ditt konto till Hub of the Forest, den officiella Discorden, så att servern kan ge dig roller och milstolpar för dina moddar. Du loggar in med Discord på deras sida och kan koppla bort kontot där när du vill.`)
};

const tr_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hesabını resmî Discord olan Hub of the Forest ile bağla; sunucu modların için sana roller ve kilometre taşları verebilsin. Onların sitesinde Discord ile giriş yaparsın ve bağlantıyı istediğin zaman orada kaldırabilirsin.`)
};

const zh_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`将账号关联到官方 Discord Hub of the Forest，服务器就能根据你的模组给你身份组和里程碑。你在他们的网站上用 Discord 登录，随时可以在那里解除关联。`)
};

const ja_oauth_hub_text = /** @type {(inputs: Oauth_Hub_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`公式 Discord の Hub of the Forest とアカウントを連携すると、サーバーで Mod に応じたロールや実績がもらえます。連携先のサイトで Discord にログインし、いつでもそこで連携を解除できます。`)
};

/**
* | output |
* | --- |
* | "Link your account with Hub of the Forest, the official Discord, so the server can give you roles and milestones for your mods. You sign in with Discord on th..." |
*
* @param {Oauth_Hub_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const oauth_hub_text = /** @type {((inputs?: Oauth_Hub_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Oauth_Hub_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_oauth_hub_text(inputs)
	if (locale === "de") return de_oauth_hub_text(inputs)
	if (locale === "fr") return fr_oauth_hub_text(inputs)
	if (locale === "it") return it_oauth_hub_text(inputs)
	if (locale === "nl") return nl_oauth_hub_text(inputs)
	if (locale === "pl") return pl_oauth_hub_text(inputs)
	if (locale === "pt") return pt_oauth_hub_text(inputs)
	if (locale === "ru") return ru_oauth_hub_text(inputs)
	if (locale === "sv") return sv_oauth_hub_text(inputs)
	if (locale === "tr") return tr_oauth_hub_text(inputs)
	if (locale === "zh") return zh_oauth_hub_text(inputs)
	if (locale === "ja") return ja_oauth_hub_text(inputs)
	return en_oauth_hub_text(inputs)
});
