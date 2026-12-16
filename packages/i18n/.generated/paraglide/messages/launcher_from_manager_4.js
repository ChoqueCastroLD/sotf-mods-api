/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_From_Manager_4Inputs */

const en_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A welcome card on the first start shows where everything went.`)
};

const es_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En el primer inicio, una tarjeta de bienvenida muestra dónde ha quedado todo.`)
};

const de_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Beim ersten Start zeigt eine Willkommenskarte, wo alles gelandet ist.`)
};

const fr_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Au premier lancement, une carte de bienvenue indique où tout se trouve.`)
};

const it_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Al primo avvio, una scheda di benvenuto mostra dove è finito tutto.`)
};

const nl_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bij de eerste start laat een welkomstkaart zien waar alles is gebleven.`)
};

const pl_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Przy pierwszym uruchomieniu karta powitalna pokazuje, gdzie wszystko trafiło.`)
};

const pt_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Na primeira inicialização, um cartão de boas-vindas mostra para onde foi cada coisa.`)
};

const ru_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`При первом запуске приветственная карточка покажет, где теперь всё находится.`)
};

const sv_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vid första starten visar ett välkomstkort var allt har hamnat.`)
};

const tr_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İlk açılışta bir karşılama kartı her şeyin nereye gittiğini gösterir.`)
};

const zh_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`首次启动时，欢迎卡片会告诉你各项内容的去向。`)
};

const ja_launcher_from_manager_4 = /** @type {(inputs: Launcher_From_Manager_4Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`初回起動時に表示されるウェルカムカードで、どこに何が移ったかを確認できます。`)
};

/**
* | output |
* | --- |
* | "A welcome card on the first start shows where everything went." |
*
* @param {Launcher_From_Manager_4Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_from_manager_4 = /** @type {((inputs?: Launcher_From_Manager_4Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_From_Manager_4Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_from_manager_4(inputs)
	if (locale === "de") return de_launcher_from_manager_4(inputs)
	if (locale === "fr") return fr_launcher_from_manager_4(inputs)
	if (locale === "it") return it_launcher_from_manager_4(inputs)
	if (locale === "nl") return nl_launcher_from_manager_4(inputs)
	if (locale === "pl") return pl_launcher_from_manager_4(inputs)
	if (locale === "pt") return pt_launcher_from_manager_4(inputs)
	if (locale === "ru") return ru_launcher_from_manager_4(inputs)
	if (locale === "sv") return sv_launcher_from_manager_4(inputs)
	if (locale === "tr") return tr_launcher_from_manager_4(inputs)
	if (locale === "zh") return zh_launcher_from_manager_4(inputs)
	if (locale === "ja") return ja_launcher_from_manager_4(inputs)
	return en_launcher_from_manager_4(inputs)
});
