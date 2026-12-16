/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_DescriptionInputs */

const en_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modded Sons of the Forest servers online now: players, mode and the exact mods each one runs. Join with SotF Mods Launcher.`)
};

const es_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores de Sons of the Forest con mods en línea: jugadores, modo y los mods exactos de cada uno. Únete con SotF Mods Launcher.`)
};

const de_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server für Sons of the Forest mit Mods, die gerade online sind: Spieler, Modus und genau welche Mods laufen. Tritt mit SotF Mods Launcher bei.`)
};

const fr_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveurs Sons of the Forest moddés en ligne : joueurs, mode et mods exacts de chacun. Rejoignez-les avec SotF Mods Launcher.`)
};

const it_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server di Sons of the Forest con mod online ora: giocatori, modalità e le mod esatte di ognuno. Entra con SotF Mods Launcher.`)
};

const nl_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest-servers met mods die nu online zijn: spelers, modus en precies welke mods ze draaien. Doe mee met SotF Mods Launcher.`)
};

const pl_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery Sons of the Forest z modami dostępne teraz: gracze, tryb i dokładna lista modów. Dołącz przez SotF Mods Launcher.`)
};

const pt_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores de Sons of the Forest com mods online agora: jogadores, modo e os mods exatos de cada um. Entre com o SotF Mods Launcher.`)
};

const ru_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы Sons of the Forest с модами, которые сейчас онлайн: игроки, режим и точный список модов. Подключайтесь через SotF Mods Launcher.`)
};

const sv_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Moddade Sons of the Forest-servrar online nu: spelare, läge och exakt vilka moddar de kör. Gå med via SotF Mods Launcher.`)
};

const tr_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Şu anda çevrim içi modlu Sons of the Forest sunucuları: oyuncular, mod ve her birinin kullandığı modlar. SotF Mods Launcher ile katıl.`)
};

const zh_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`当前在线的 Sons of the Forest 模组服务器：玩家数、模式以及每个服务器使用的模组。用 SotF Mods Launcher 加入。`)
};

const ja_servers_description = /** @type {(inputs: Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`現在オンラインの Mod 入り Sons of the Forest サーバー。プレイヤー数、モード、導入されている Mod を確認し、SotF Mods Launcher で参加できます。`)
};

/**
* | output |
* | --- |
* | "Modded Sons of the Forest servers online now: players, mode and the exact mods each one runs. Join with SotF Mods Launcher." |
*
* @param {Servers_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_description = /** @type {((inputs?: Servers_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_description(inputs)
	if (locale === "de") return de_servers_description(inputs)
	if (locale === "fr") return fr_servers_description(inputs)
	if (locale === "it") return it_servers_description(inputs)
	if (locale === "nl") return nl_servers_description(inputs)
	if (locale === "pl") return pl_servers_description(inputs)
	if (locale === "pt") return pt_servers_description(inputs)
	if (locale === "ru") return ru_servers_description(inputs)
	if (locale === "sv") return sv_servers_description(inputs)
	if (locale === "tr") return tr_servers_description(inputs)
	if (locale === "zh") return zh_servers_description(inputs)
	if (locale === "ja") return ja_servers_description(inputs)
	return en_servers_description(inputs)
});
