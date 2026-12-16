/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Fact_PlatformInputs */

const en_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, Steam version of the game`)
};

const es_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, versión de Steam del juego`)
};

const de_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, Steam-Version des Spiels`)
};

const fr_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, version Steam du jeu`)
};

const it_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, versione Steam del gioco`)
};

const nl_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, Steam-versie van de game`)
};

const pl_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, wersja gry ze Steam`)
};

const pt_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, versão do jogo na Steam`)
};

const ru_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, Steam-версия игры`)
};

const sv_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, Steam-versionen av spelet`)
};

const tr_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows, oyunun Steam sürümü`)
};

const zh_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows，游戏的 Steam 版`)
};

const ja_launcher_fact_platform = /** @type {(inputs: Launcher_Fact_PlatformInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows、Steam 版のゲーム`)
};

/**
* | output |
* | --- |
* | "Windows, Steam version of the game" |
*
* @param {Launcher_Fact_PlatformInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_fact_platform = /** @type {((inputs?: Launcher_Fact_PlatformInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Fact_PlatformInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_fact_platform(inputs)
	if (locale === "de") return de_launcher_fact_platform(inputs)
	if (locale === "fr") return fr_launcher_fact_platform(inputs)
	if (locale === "it") return it_launcher_fact_platform(inputs)
	if (locale === "nl") return nl_launcher_fact_platform(inputs)
	if (locale === "pl") return pl_launcher_fact_platform(inputs)
	if (locale === "pt") return pt_launcher_fact_platform(inputs)
	if (locale === "ru") return ru_launcher_fact_platform(inputs)
	if (locale === "sv") return sv_launcher_fact_platform(inputs)
	if (locale === "tr") return tr_launcher_fact_platform(inputs)
	if (locale === "zh") return zh_launcher_fact_platform(inputs)
	if (locale === "ja") return ja_launcher_fact_platform(inputs)
	return en_launcher_fact_platform(inputs)
});
