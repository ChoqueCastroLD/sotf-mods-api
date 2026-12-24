/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Ranger_Flag_Dependency_UndeclaredInputs */

const en_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Undeclared dependency`)
};

const es_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dependencia sin declarar`)
};

const de_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nicht angegebene Abhängigkeit`)
};

const fr_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dépendance non déclarée`)
};

const it_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dipendenza non dichiarata`)
};

const nl_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Niet opgegeven afhankelijkheid`)
};

const pl_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Niezadeklarowana zależność`)
};

const pt_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dependência não declarada`)
};

const ru_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Необъявленная зависимость`)
};

const sv_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ej angivet beroende`)
};

const tr_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bildirilmemiş bağımlılık`)
};

const zh_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`未声明的依赖`)
};

const ja_ranger_flag_dependency_undeclared = /** @type {(inputs: Ranger_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`未宣言の依存関係`)
};

/**
* | output |
* | --- |
* | "Undeclared dependency" |
*
* @param {Ranger_Flag_Dependency_UndeclaredInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ranger_flag_dependency_undeclared = /** @type {((inputs?: Ranger_Flag_Dependency_UndeclaredInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Flag_Dependency_UndeclaredInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ranger_flag_dependency_undeclared(inputs)
	if (locale === "de") return de_ranger_flag_dependency_undeclared(inputs)
	if (locale === "fr") return fr_ranger_flag_dependency_undeclared(inputs)
	if (locale === "it") return it_ranger_flag_dependency_undeclared(inputs)
	if (locale === "nl") return nl_ranger_flag_dependency_undeclared(inputs)
	if (locale === "pl") return pl_ranger_flag_dependency_undeclared(inputs)
	if (locale === "pt") return pt_ranger_flag_dependency_undeclared(inputs)
	if (locale === "ru") return ru_ranger_flag_dependency_undeclared(inputs)
	if (locale === "sv") return sv_ranger_flag_dependency_undeclared(inputs)
	if (locale === "tr") return tr_ranger_flag_dependency_undeclared(inputs)
	if (locale === "zh") return zh_ranger_flag_dependency_undeclared(inputs)
	if (locale === "ja") return ja_ranger_flag_dependency_undeclared(inputs)
	return en_ranger_flag_dependency_undeclared(inputs)
});
