/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_From_Manager_1Inputs */

const en_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Your current mods become the Default profile, exactly as they were. Mods you had turned off stay off.`)
};

const es_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tus mods actuales pasan a ser el perfil Default, tal como estaban. Los mods que tenías desactivados siguen desactivados.`)
};

const de_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Deine aktuellen Mods werden zum Profil Default, genau so, wie sie waren. Mods, die du ausgeschaltet hattest, bleiben aus.`)
};

const fr_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vos mods actuels deviennent le profil Default, exactement comme ils étaient. Les mods que vous aviez désactivés le restent.`)
};

const it_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Le tue mod attuali diventano il profilo Default, esattamente com’erano. Le mod che avevi disattivato restano disattivate.`)
};

const nl_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Je huidige mods worden het profiel Default, precies zoals ze waren. Mods die je had uitgezet, blijven uit.`)
};

const pl_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Twoje obecne mody stają się profilem Default, dokładnie takie, jakie były. Wyłączone mody pozostają wyłączone.`)
};

const pt_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Seus mods atuais viram o perfil Default, exatamente como estavam. Os mods que você tinha desativado continuam desativados.`)
};

const ru_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ваши текущие моды становятся профилем Default в том же виде. Выключенные моды остаются выключенными.`)
};

const sv_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dina nuvarande moddar blir profilen Default, precis som de var. Moddar som du hade stängt av förblir avstängda.`)
};

const tr_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mevcut modların olduğu gibi Default profili olur. Kapattığın modlar kapalı kalır.`)
};

const zh_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`你现有的模组会原样成为 Default 配置。之前停用的模组仍保持停用。`)
};

const ja_launcher_from_manager_1 = /** @type {(inputs: Launcher_From_Manager_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`今の MOD はそのまま Default プロファイルになります。無効にしていた MOD は無効のままです。`)
};

/**
* | output |
* | --- |
* | "Your current mods become the Default profile, exactly as they were. Mods you had turned off stay off." |
*
* @param {Launcher_From_Manager_1Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_from_manager_1 = /** @type {((inputs?: Launcher_From_Manager_1Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_From_Manager_1Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_from_manager_1(inputs)
	if (locale === "de") return de_launcher_from_manager_1(inputs)
	if (locale === "fr") return fr_launcher_from_manager_1(inputs)
	if (locale === "it") return it_launcher_from_manager_1(inputs)
	if (locale === "nl") return nl_launcher_from_manager_1(inputs)
	if (locale === "pl") return pl_launcher_from_manager_1(inputs)
	if (locale === "pt") return pt_launcher_from_manager_1(inputs)
	if (locale === "ru") return ru_launcher_from_manager_1(inputs)
	if (locale === "sv") return sv_launcher_from_manager_1(inputs)
	if (locale === "tr") return tr_launcher_from_manager_1(inputs)
	if (locale === "zh") return zh_launcher_from_manager_1(inputs)
	if (locale === "ja") return ja_launcher_from_manager_1(inputs)
	return en_launcher_from_manager_1(inputs)
});
