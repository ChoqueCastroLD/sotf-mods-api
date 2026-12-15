/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_JoinInputs */

const en_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Join with SotF Mods Manager`)
};

const es_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unirse con SotF Mods Manager`)
};

const de_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mit SotF Mods Manager beitreten`)
};

const fr_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rejoindre avec SotF Mods Manager`)
};

const it_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entra con SotF Mods Manager`)
};

const nl_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meedoen met SotF Mods Manager`)
};

const pl_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dołącz przez SotF Mods Manager`)
};

const pt_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entrar com o SotF Mods Manager`)
};

const ru_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подключиться через SotF Mods Manager`)
};

const sv_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gå med via SotF Mods Manager`)
};

const tr_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Manager ile katıl`)
};

const zh_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`通过 SotF Mods Manager 加入`)
};

const ja_servers_join = /** @type {(inputs: Servers_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Manager で参加`)
};

/**
* | output |
* | --- |
* | "Join with SotF Mods Manager" |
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
