/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_EmptyInputs */

const en_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launchers from version 1.6.3 send their data here. It appears once the first one starts.`)
};

const es_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Los launchers desde la versión 1.6.3 envían sus datos aquí. Aparecen en cuanto se inicia el primero.`)
};

const de_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher ab Version 1.6.3 senden ihre Daten hierher. Sie erscheinen, sobald der erste gestartet wurde.`)
};

const fr_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les launchers à partir de la version 1.6.3 envoient leurs données ici. Elles apparaissent dès que le premier démarre.`)
};

const it_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I launcher dalla versione 1.6.3 inviano i loro dati qui. Compaiono appena ne parte uno.`)
};

const nl_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launchers vanaf versie 1.6.3 sturen hun gegevens hierheen. Ze verschijnen zodra de eerste is gestart.`)
};

const pl_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launchery od wersji 1.6.3 wysyłają dane tutaj. Pojawią się, gdy uruchomi się pierwszy.`)
};

const pt_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Os launchers a partir da versão 1.6.3 enviam seus dados para cá. Eles aparecem assim que o primeiro for iniciado.`)
};

const ru_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лаунчеры версии 1.6.3 и новее присылают данные сюда. Они появятся, когда запустится первый.`)
};

const sv_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launchers från version 1.6.3 skickar sina data hit. De dyker upp när den första har startats.`)
};

const tr_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`1.6.3 sürümünden itibaren başlatıcılar verilerini buraya gönderir. İlki açıldığında görünür.`)
};

const zh_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`1.6.3 及以上版本的启动器会把数据发送到这里。第一个启动器运行后就会显示。`)
};

const ja_admin_launcher_empty = /** @type {(inputs: Admin_Launcher_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`バージョン 1.6.3 以降のランチャーがここにデータを送信します。最初の 1 台が起動すると表示されます。`)
};

/**
* | output |
* | --- |
* | "Launchers from version 1.6.3 send their data here. It appears once the first one starts." |
*
* @param {Admin_Launcher_EmptyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_empty = /** @type {((inputs?: Admin_Launcher_EmptyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_EmptyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_empty(inputs)
	if (locale === "de") return de_admin_launcher_empty(inputs)
	if (locale === "fr") return fr_admin_launcher_empty(inputs)
	if (locale === "it") return it_admin_launcher_empty(inputs)
	if (locale === "nl") return nl_admin_launcher_empty(inputs)
	if (locale === "pl") return pl_admin_launcher_empty(inputs)
	if (locale === "pt") return pt_admin_launcher_empty(inputs)
	if (locale === "ru") return ru_admin_launcher_empty(inputs)
	if (locale === "sv") return sv_admin_launcher_empty(inputs)
	if (locale === "tr") return tr_admin_launcher_empty(inputs)
	if (locale === "zh") return zh_admin_launcher_empty(inputs)
	if (locale === "ja") return ja_admin_launcher_empty(inputs)
	return en_admin_launcher_empty(inputs)
});
