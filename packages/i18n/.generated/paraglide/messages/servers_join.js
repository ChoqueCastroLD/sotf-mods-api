/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_JoinInputs */

const en_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Join with SotF Mods Launcher`)
};

const es_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unirse con SotF Mods Launcher`)
};

const de_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mit SotF Mods Launcher beitreten`)
};

const fr_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rejoindre avec SotF Mods Launcher`)
};

const it_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entra con SotF Mods Launcher`)
};

const nl_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meedoen met SotF Mods Launcher`)
};

const pl_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dołącz przez SotF Mods Launcher`)
};

const pt_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entrar com o SotF Mods Launcher`)
};

const ru_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подключиться через SotF Mods Launcher`)
};

const sv_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gå med via SotF Mods Launcher`)
};

const tr_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher ile katıl`)
};

const zh_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`通过 SotF Mods Launcher 加入`)
};

const ja_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher で参加`)
};

/**
* | output |
* | --- |
* | "Join with SotF Mods Launcher" |
*
* @param {Servers_JoinInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_join = /** @type {((inputs?: Servers_JoinInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_JoinInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_join(inputs)
	if (locale === "de") return de_servers_join(inputs)
	if (locale === "fr") return fr_servers_join(inputs)
	if (locale === "it") return it_servers_join(inputs)
	if (locale === "nl") return nl_servers_join(inputs)
	if (locale === "pl") return pl_servers_join(inputs)
	if (locale === "pt") return pt_servers_join(inputs)
	if (locale === "ru") return ru_servers_join(inputs)
	if (locale === "sv") return sv_servers_join(inputs)
	if (locale === "tr") return tr_servers_join(inputs)
	if (locale === "zh") return zh_servers_join(inputs)
	if (locale === "ja") return ja_servers_join(inputs)
	return en_servers_join(inputs)
});
