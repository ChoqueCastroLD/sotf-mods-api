/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Not_AffiliatedInputs */

const en_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest is a game by Endnight Games. The launcher is not affiliated with Endnight Games.`)
};

const es_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest es un juego de Endnight Games. El launcher no está afiliado a Endnight Games.`)
};

const de_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest ist ein Spiel von Endnight Games. Der Launcher steht in keiner Verbindung zu Endnight Games.`)
};

const fr_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest est un jeu d’Endnight Games. Le launcher n’est pas affilié à Endnight Games.`)
};

const it_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest è un gioco di Endnight Games. Il launcher non è affiliato a Endnight Games.`)
};

const nl_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest is een game van Endnight Games. De launcher is niet verbonden aan Endnight Games.`)
};

const pl_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest to gra studia Endnight Games. Launcher nie jest powiązany z Endnight Games.`)
};

const pt_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest é um jogo da Endnight Games. O launcher não tem vínculo com a Endnight Games.`)
};

const ru_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest создана студией Endnight Games. Лаунчер не связан с Endnight Games.`)
};

const sv_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest är ett spel av Endnight Games. Launchern är inte knuten till Endnight Games.`)
};

const tr_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest, Endnight Games'in bir oyunudur. Başlatıcının Endnight Games ile bir bağlantısı yoktur.`)
};

const zh_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest 是 Endnight Games 开发的游戏。本启动器与 Endnight Games 无关。`)
};

const ja_launcher_not_affiliated = /** @type {(inputs: Launcher_Not_AffiliatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest は Endnight Games のゲームです。このランチャーは Endnight Games とは関係ありません。`)
};

/**
* | output |
* | --- |
* | "Sons of the Forest is a game by Endnight Games. The launcher is not affiliated with Endnight Games." |
*
* @param {Launcher_Not_AffiliatedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_not_affiliated = /** @type {((inputs?: Launcher_Not_AffiliatedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Not_AffiliatedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_not_affiliated(inputs)
	if (locale === "de") return de_launcher_not_affiliated(inputs)
	if (locale === "fr") return fr_launcher_not_affiliated(inputs)
	if (locale === "it") return it_launcher_not_affiliated(inputs)
	if (locale === "nl") return nl_launcher_not_affiliated(inputs)
	if (locale === "pl") return pl_launcher_not_affiliated(inputs)
	if (locale === "pt") return pt_launcher_not_affiliated(inputs)
	if (locale === "ru") return ru_launcher_not_affiliated(inputs)
	if (locale === "sv") return sv_launcher_not_affiliated(inputs)
	if (locale === "tr") return tr_launcher_not_affiliated(inputs)
	if (locale === "zh") return zh_launcher_not_affiliated(inputs)
	if (locale === "ja") return ja_launcher_not_affiliated(inputs)
	return en_launcher_not_affiliated(inputs)
});
