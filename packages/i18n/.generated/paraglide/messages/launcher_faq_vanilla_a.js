/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Vanilla_AInputs */

const en_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yes. Switch to the Vanilla profile and no mod loads.`)
};

const es_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sí. Cambia al perfil Vanilla y no se carga ningún mod.`)
};

const de_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ja. Wechsle zum Profil Vanilla, dann wird keine Mod geladen.`)
};

const fr_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oui. Passez au profil Vanilla et aucun mod ne se charge.`)
};

const it_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sì. Passa al profilo Vanilla e non viene caricata nessuna mod.`)
};

const nl_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ja. Schakel over naar het profiel Vanilla en er laadt geen enkele mod.`)
};

const pl_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tak. Przełącz się na profil Vanilla i żaden mod się nie wczyta.`)
};

const pt_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sim. Mude para o perfil Vanilla e nenhum mod é carregado.`)
};

const ru_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Да. Переключитесь на профиль Vanilla, и ни один мод не загрузится.`)
};

const sv_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ja. Byt till profilen Vanilla så laddas ingen modd.`)
};

const tr_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Evet. Vanilla profiline geç, hiçbir mod yüklenmez.`)
};

const zh_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`可以。切换到 Vanilla 配置后不会加载任何模组。`)
};

const ja_launcher_faq_vanilla_a = /** @type {(inputs: Launcher_Faq_Vanilla_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`はい。Vanilla プロファイルに切り替えれば MOD は読み込まれません。`)
};

/**
* | output |
* | --- |
* | "Yes. Switch to the Vanilla profile and no mod loads." |
*
* @param {Launcher_Faq_Vanilla_AInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_vanilla_a = /** @type {((inputs?: Launcher_Faq_Vanilla_AInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Vanilla_AInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_vanilla_a(inputs)
	if (locale === "de") return de_launcher_faq_vanilla_a(inputs)
	if (locale === "fr") return fr_launcher_faq_vanilla_a(inputs)
	if (locale === "it") return it_launcher_faq_vanilla_a(inputs)
	if (locale === "nl") return nl_launcher_faq_vanilla_a(inputs)
	if (locale === "pl") return pl_launcher_faq_vanilla_a(inputs)
	if (locale === "pt") return pt_launcher_faq_vanilla_a(inputs)
	if (locale === "ru") return ru_launcher_faq_vanilla_a(inputs)
	if (locale === "sv") return sv_launcher_faq_vanilla_a(inputs)
	if (locale === "tr") return tr_launcher_faq_vanilla_a(inputs)
	if (locale === "zh") return zh_launcher_faq_vanilla_a(inputs)
	if (locale === "ja") return ja_launcher_faq_vanilla_a(inputs)
	return en_launcher_faq_vanilla_a(inputs)
});
