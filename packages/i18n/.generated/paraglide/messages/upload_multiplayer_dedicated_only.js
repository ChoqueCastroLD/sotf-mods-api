/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Upload_Multiplayer_Dedicated_OnlyInputs */

const en_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicated server only`)
};

const es_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Solo servidor dedicado`)
};

const de_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nur dedizierter Server`)
};

const fr_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveur dédié seulement`)
};

const it_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Solo server dedicato`)
};

const nl_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alleen dedicated server`)
};

const pl_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tylko serwer dedykowany`)
};

const pt_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Só servidor dedicado`)
};

const ru_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Только выделенный сервер`)
};

const sv_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bara dedikerad server`)
};

const tr_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yalnızca adanmış sunucu`)
};

const zh_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`仅限专用服务器`)
};

const ja_upload_multiplayer_dedicated_only = /** @type {(inputs: Upload_Multiplayer_Dedicated_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`専用サーバーのみ`)
};

/**
* | output |
* | --- |
* | "Dedicated server only" |
*
* @param {Upload_Multiplayer_Dedicated_OnlyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const upload_multiplayer_dedicated_only = /** @type {((inputs?: Upload_Multiplayer_Dedicated_OnlyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Upload_Multiplayer_Dedicated_OnlyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_upload_multiplayer_dedicated_only(inputs)
	if (locale === "de") return de_upload_multiplayer_dedicated_only(inputs)
	if (locale === "fr") return fr_upload_multiplayer_dedicated_only(inputs)
	if (locale === "it") return it_upload_multiplayer_dedicated_only(inputs)
	if (locale === "nl") return nl_upload_multiplayer_dedicated_only(inputs)
	if (locale === "pl") return pl_upload_multiplayer_dedicated_only(inputs)
	if (locale === "pt") return pt_upload_multiplayer_dedicated_only(inputs)
	if (locale === "ru") return ru_upload_multiplayer_dedicated_only(inputs)
	if (locale === "sv") return sv_upload_multiplayer_dedicated_only(inputs)
	if (locale === "tr") return tr_upload_multiplayer_dedicated_only(inputs)
	if (locale === "zh") return zh_upload_multiplayer_dedicated_only(inputs)
	if (locale === "ja") return ja_upload_multiplayer_dedicated_only(inputs)
	return en_upload_multiplayer_dedicated_only(inputs)
});
