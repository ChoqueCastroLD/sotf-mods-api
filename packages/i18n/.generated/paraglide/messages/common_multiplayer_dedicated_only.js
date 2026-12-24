/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Common_Multiplayer_Dedicated_OnlyInputs */

const en_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicated server only`)
};

const es_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Solo servidor dedicado`)
};

const de_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nur dedizierter Server`)
};

const fr_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveur dédié seulement`)
};

const it_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Solo server dedicato`)
};

const nl_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alleen dedicated server`)
};

const pl_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tylko serwer dedykowany`)
};

const pt_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Só servidor dedicado`)
};

const ru_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Только выделенный сервер`)
};

const sv_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bara dedikerad server`)
};

const tr_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yalnızca adanmış sunucu`)
};

const zh_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`仅限专用服务器`)
};

const ja_common_multiplayer_dedicated_only = /** @type {(inputs: Common_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`専用サーバーのみ`)
};

/**
* | output |
* | --- |
* | "Dedicated server only" |
*
* @param {Common_Multiplayer_Dedicated_OnlyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const common_multiplayer_dedicated_only = /** @type {((inputs?: Common_Multiplayer_Dedicated_OnlyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_Multiplayer_Dedicated_OnlyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_common_multiplayer_dedicated_only(inputs)
	if (locale === "de") return de_common_multiplayer_dedicated_only(inputs)
	if (locale === "fr") return fr_common_multiplayer_dedicated_only(inputs)
	if (locale === "it") return it_common_multiplayer_dedicated_only(inputs)
	if (locale === "nl") return nl_common_multiplayer_dedicated_only(inputs)
	if (locale === "pl") return pl_common_multiplayer_dedicated_only(inputs)
	if (locale === "pt") return pt_common_multiplayer_dedicated_only(inputs)
	if (locale === "ru") return ru_common_multiplayer_dedicated_only(inputs)
	if (locale === "sv") return sv_common_multiplayer_dedicated_only(inputs)
	if (locale === "tr") return tr_common_multiplayer_dedicated_only(inputs)
	if (locale === "zh") return zh_common_multiplayer_dedicated_only(inputs)
	if (locale === "ja") return ja_common_multiplayer_dedicated_only(inputs)
	return en_common_multiplayer_dedicated_only(inputs)
});
