/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Profiles_TextInputs */

const en_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Separate mods, saves and settings per profile, like Minecraft installations, plus a Vanilla profile with no mods at all.`)
};

const es_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods, partidas guardadas y ajustes separados en cada perfil, como las instalaciones de Minecraft, además de un perfil Vanilla sin ningún mod.`)
};

const de_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Getrennte Mods, Spielstände und Einstellungen pro Profil, wie die Installationen in Minecraft, dazu ein Vanilla-Profil ganz ohne Mods.`)
};

const fr_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Des mods, des sauvegardes et des réglages séparés pour chaque profil, comme les installations de Minecraft, plus un profil Vanilla sans aucun mod.`)
};

const it_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod, salvataggi e impostazioni separati per ogni profilo, come le installazioni di Minecraft, più un profilo Vanilla senza nessuna mod.`)
};

const nl_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aparte mods, saves en instellingen per profiel, zoals installaties in Minecraft, plus een Vanilla-profiel helemaal zonder mods.`)
};

const pl_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Osobne mody, zapisy i ustawienia dla każdego profilu, jak instalacje w Minecraft, a do tego profil Vanilla bez żadnych modów.`)
};

const pt_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods, saves e configurações separados por perfil, como as instalações do Minecraft, além de um perfil Vanilla sem nenhum mod.`)
};

const ru_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отдельные моды, сохранения и настройки для каждого профиля, как установки в Minecraft, а также профиль Vanilla совсем без модов.`)
};

const sv_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Separata moddar, sparfiler och inställningar per profil, som installationer i Minecraft, plus en Vanilla-profil helt utan moddar.`)
};

const tr_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Minecraft kurulumlarında olduğu gibi her profil için ayrı modlar, kayıtlar ve ayarlar. Ayrıca hiç mod içermeyen bir Vanilla profili de var.`)
};

const zh_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`每个配置都有独立的模组、存档和设置，就像 Minecraft 的安装配置一样，另有一个完全不带模组的 Vanilla 配置。`)
};

const ja_launcher_feature_profiles_text = /** @type {(inputs: Launcher_Feature_Profiles_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Minecraft の起動構成のように、プロファイルごとに MOD、セーブデータ、設定を分けられます。MOD をまったく使わない Vanilla プロファイルもあります。`)
};

/**
* | output |
* | --- |
* | "Separate mods, saves and settings per profile, like Minecraft installations, plus a Vanilla profile with no mods at all." |
*
* @param {Launcher_Feature_Profiles_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_profiles_text = /** @type {((inputs?: Launcher_Feature_Profiles_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Profiles_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_profiles_text(inputs)
	if (locale === "de") return de_launcher_feature_profiles_text(inputs)
	if (locale === "fr") return fr_launcher_feature_profiles_text(inputs)
	if (locale === "it") return it_launcher_feature_profiles_text(inputs)
	if (locale === "nl") return nl_launcher_feature_profiles_text(inputs)
	if (locale === "pl") return pl_launcher_feature_profiles_text(inputs)
	if (locale === "pt") return pt_launcher_feature_profiles_text(inputs)
	if (locale === "ru") return ru_launcher_feature_profiles_text(inputs)
	if (locale === "sv") return sv_launcher_feature_profiles_text(inputs)
	if (locale === "tr") return tr_launcher_feature_profiles_text(inputs)
	if (locale === "zh") return zh_launcher_feature_profiles_text(inputs)
	if (locale === "ja") return ja_launcher_feature_profiles_text(inputs)
	return en_launcher_feature_profiles_text(inputs)
});
