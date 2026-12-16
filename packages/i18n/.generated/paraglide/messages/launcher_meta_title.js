/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Meta_TitleInputs */

const en_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: mods, modpacks and servers inside Sons of the Forest`)
};

const es_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: mods, modpacks y servidores dentro de Sons of the Forest`)
};

const de_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: Mods, Modpacks und Server direkt in Sons of the Forest`)
};

const fr_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher : mods, modpacks et serveurs dans Sons of the Forest`)
};

const it_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: mod, modpack e server dentro Sons of the Forest`)
};

const nl_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: mods, modpacks en servers in Sons of the Forest`)
};

const pl_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: mody, modpacki i serwery w Sons of the Forest`)
};

const pt_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: mods, modpacks e servidores dentro de Sons of the Forest`)
};

const ru_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: моды, модпаки и серверы прямо в Sons of the Forest`)
};

const sv_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: moddar, modpaket och servrar inne i Sons of the Forest`)
};

const tr_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher: Sons of the Forest içinde modlar, mod paketleri ve sunucular`)
};

const zh_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher：Sons of the Forest 内的模组、整合包和服务器`)
};

const ja_launcher_meta_title = /** @type {(inputs: Launcher_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher：Sons of the Forest の中で使える MOD、Modパック、サーバー`)
};

/**
* | output |
* | --- |
* | "SotF Mods Launcher: mods, modpacks and servers inside Sons of the Forest" |
*
* @param {Launcher_Meta_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_meta_title = /** @type {((inputs?: Launcher_Meta_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Meta_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_meta_title(inputs)
	if (locale === "de") return de_launcher_meta_title(inputs)
	if (locale === "fr") return fr_launcher_meta_title(inputs)
	if (locale === "it") return it_launcher_meta_title(inputs)
	if (locale === "nl") return nl_launcher_meta_title(inputs)
	if (locale === "pl") return pl_launcher_meta_title(inputs)
	if (locale === "pt") return pt_launcher_meta_title(inputs)
	if (locale === "ru") return ru_launcher_meta_title(inputs)
	if (locale === "sv") return sv_launcher_meta_title(inputs)
	if (locale === "tr") return tr_launcher_meta_title(inputs)
	if (locale === "zh") return zh_launcher_meta_title(inputs)
	if (locale === "ja") return ja_launcher_meta_title(inputs)
	return en_launcher_meta_title(inputs)
});
