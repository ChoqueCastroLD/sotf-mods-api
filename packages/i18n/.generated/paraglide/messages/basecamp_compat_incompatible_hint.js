/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Basecamp_Compat_Incompatible_HintInputs */

const en_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods that break when installed together with this one. SotF Mods Launcher warns players before installing either of them.`)
};

const es_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods que fallan si se instalan junto con este. SotF Mods Launcher avisa a los jugadores antes de instalar cualquiera de los dos.`)
};

const de_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods, die zusammen mit diesem nicht funktionieren. SotF Mods Launcher warnt Spieler vor der Installation.`)
};

const fr_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods qui ne fonctionnent pas avec celui-ci. SotF Mods Launcher prévient les joueurs avant l’installation.`)
};

const it_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod che non funzionano insieme a questo. SotF Mods Launcher avvisa i giocatori prima di installarli.`)
};

const nl_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods die niet samen met deze werken. SotF Mods Launcher waarschuwt spelers voor de installatie.`)
};

const pl_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mody, które psują się razem z tym. SotF Mods Launcher ostrzega graczy przed instalacją.`)
};

const pt_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods que quebram quando instalados junto com este. O SotF Mods Launcher avisa os jogadores antes de instalar.`)
};

const ru_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Моды, которые не работают вместе с этим. SotF Mods Launcher предупреждает игроков перед установкой.`)
};

const sv_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Moddar som inte fungerar tillsammans med den här. SotF Mods Launcher varnar spelare innan installation.`)
};

const tr_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bununla birlikte kurulduğunda bozulan modlar. SotF Mods Launcher kurulumdan önce oyuncuları uyarır.`)
};

const zh_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`与此模组一起安装会出问题的模组。SotF Mods Launcher 会在安装前提醒玩家。`)
};

const ja_basecamp_compat_incompatible_hint = /** @type {(inputs: Basecamp_Compat_Incompatible_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このModと一緒に入れると動かないMod。SotF Mods Launcherがインストール前に警告します。`)
};

/**
* | output |
* | --- |
* | "Mods that break when installed together with this one. SotF Mods Launcher warns players before installing either of them." |
*
* @param {Basecamp_Compat_Incompatible_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_compat_incompatible_hint = /** @type {((inputs?: Basecamp_Compat_Incompatible_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Compat_Incompatible_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_compat_incompatible_hint(inputs)
	if (locale === "de") return de_basecamp_compat_incompatible_hint(inputs)
	if (locale === "fr") return fr_basecamp_compat_incompatible_hint(inputs)
	if (locale === "it") return it_basecamp_compat_incompatible_hint(inputs)
	if (locale === "nl") return nl_basecamp_compat_incompatible_hint(inputs)
	if (locale === "pl") return pl_basecamp_compat_incompatible_hint(inputs)
	if (locale === "pt") return pt_basecamp_compat_incompatible_hint(inputs)
	if (locale === "ru") return ru_basecamp_compat_incompatible_hint(inputs)
	if (locale === "sv") return sv_basecamp_compat_incompatible_hint(inputs)
	if (locale === "tr") return tr_basecamp_compat_incompatible_hint(inputs)
	if (locale === "zh") return zh_basecamp_compat_incompatible_hint(inputs)
	if (locale === "ja") return ja_basecamp_compat_incompatible_hint(inputs)
	return en_basecamp_compat_incompatible_hint(inputs)
});
