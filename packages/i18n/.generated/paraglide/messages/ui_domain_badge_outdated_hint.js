/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Ui_Domain_Badge_Outdated_HintInputs */

const en_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No longer works on the current version of the game`)
};

const es_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ya no funciona en la versión actual del juego`)
};

const de_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Funktioniert mit der aktuellen Spielversion nicht mehr`)
};

const fr_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ne fonctionne plus avec la version actuelle du jeu`)
};

const it_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Non funziona più con la versione attuale del gioco`)
};

const nl_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Werkt niet meer met de huidige versie van het spel`)
};

const pl_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie działa już w aktualnej wersji gry`)
};

const pt_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não funciona mais na versão atual do jogo`)
};

const ru_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Больше не работает в текущей версии игры`)
};

const sv_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fungerar inte längre med spelets nuvarande version`)
};

const tr_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oyunun güncel sürümünde artık çalışmıyor`)
};

const zh_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`在当前游戏版本中已无法使用`)
};

const ja_ui_domain_badge_outdated_hint = /** @type {(inputs: Ui_Domain_Badge_Outdated_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`現在のゲームバージョンでは動作しません`)
};

/**
* | output |
* | --- |
* | "No longer works on the current version of the game" |
*
* @param {Ui_Domain_Badge_Outdated_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ui_domain_badge_outdated_hint = /** @type {((inputs?: Ui_Domain_Badge_Outdated_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ui_Domain_Badge_Outdated_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ui_domain_badge_outdated_hint(inputs)
	if (locale === "de") return de_ui_domain_badge_outdated_hint(inputs)
	if (locale === "fr") return fr_ui_domain_badge_outdated_hint(inputs)
	if (locale === "it") return it_ui_domain_badge_outdated_hint(inputs)
	if (locale === "nl") return nl_ui_domain_badge_outdated_hint(inputs)
	if (locale === "pl") return pl_ui_domain_badge_outdated_hint(inputs)
	if (locale === "pt") return pt_ui_domain_badge_outdated_hint(inputs)
	if (locale === "ru") return ru_ui_domain_badge_outdated_hint(inputs)
	if (locale === "sv") return sv_ui_domain_badge_outdated_hint(inputs)
	if (locale === "tr") return tr_ui_domain_badge_outdated_hint(inputs)
	if (locale === "zh") return zh_ui_domain_badge_outdated_hint(inputs)
	if (locale === "ja") return ja_ui_domain_badge_outdated_hint(inputs)
	return en_ui_domain_badge_outdated_hint(inputs)
});
