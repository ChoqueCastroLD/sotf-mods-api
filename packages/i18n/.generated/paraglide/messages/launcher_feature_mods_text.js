/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Mods_TextInputs */

const en_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Browse every mod on this site, install it with its dependencies, update it, turn it on or off and change its settings.`)
};

const es_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Explora todos los mods de este sitio, instálalos con sus dependencias, actualízalos, actívalos o desactívalos y cambia sus ajustes.`)
};

const de_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Durchsuche alle Mods dieser Seite, installiere sie mit ihren Abhängigkeiten, aktualisiere sie, schalte sie ein oder aus und ändere ihre Einstellungen.`)
};

const fr_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Parcourez tous les mods de ce site, installez-les avec leurs dépendances, mettez-les à jour, activez-les ou désactivez-les et modifiez leurs réglages.`)
};

const it_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sfoglia tutte le mod di questo sito, installale con le loro dipendenze, aggiornale, attivale o disattivale e cambia le loro impostazioni.`)
};

const nl_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Blader door alle mods op deze site, installeer ze met hun afhankelijkheden, werk ze bij, zet ze aan of uit en pas hun instellingen aan.`)
};

const pl_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Przeglądaj wszystkie mody z tej strony, instaluj je razem z zależnościami, aktualizuj, włączaj i wyłączaj oraz zmieniaj ich ustawienia.`)
};

const pt_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Navegue por todos os mods deste site, instale-os com as dependências, atualize, ative ou desative e mude as configurações deles.`)
};

const ru_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Просматривайте все моды с этого сайта, устанавливайте их вместе с зависимостями, обновляйте, включайте и выключайте, меняйте их настройки.`)
};

const sv_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bläddra bland alla moddar på sajten, installera dem med sina beroenden, uppdatera dem, slå på eller av dem och ändra deras inställningar.`)
};

const tr_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu sitedeki tüm modlara göz at, bağımlılıklarıyla birlikte kur, güncelle, aç ya da kapat ve ayarlarını değiştir.`)
};

const zh_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`浏览本站的所有模组，连同依赖一起安装，更新、启用或停用模组，并修改它们的设置。`)
};

const ja_launcher_feature_mods_text = /** @type {(inputs: Launcher_Feature_Mods_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このサイトのすべての MOD を閲覧し、依存関係ごとインストール、更新、有効化・無効化、設定の変更ができます。`)
};

/**
* | output |
* | --- |
* | "Browse every mod on this site, install it with its dependencies, update it, turn it on or off and change its settings." |
*
* @param {Launcher_Feature_Mods_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_mods_text = /** @type {((inputs?: Launcher_Feature_Mods_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Mods_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_mods_text(inputs)
	if (locale === "de") return de_launcher_feature_mods_text(inputs)
	if (locale === "fr") return fr_launcher_feature_mods_text(inputs)
	if (locale === "it") return it_launcher_feature_mods_text(inputs)
	if (locale === "nl") return nl_launcher_feature_mods_text(inputs)
	if (locale === "pl") return pl_launcher_feature_mods_text(inputs)
	if (locale === "pt") return pt_launcher_feature_mods_text(inputs)
	if (locale === "ru") return ru_launcher_feature_mods_text(inputs)
	if (locale === "sv") return sv_launcher_feature_mods_text(inputs)
	if (locale === "tr") return tr_launcher_feature_mods_text(inputs)
	if (locale === "zh") return zh_launcher_feature_mods_text(inputs)
	if (locale === "ja") return ja_launcher_feature_mods_text(inputs)
	return en_launcher_feature_mods_text(inputs)
});
