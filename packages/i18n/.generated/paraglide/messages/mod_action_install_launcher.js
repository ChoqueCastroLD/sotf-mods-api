/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Mod_Action_Install_LauncherInputs */

const en_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Install with SotF Mods Launcher`)
};

const es_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalar con SotF Mods Launcher`)
};

const de_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mit SotF Mods Launcher installieren`)
};

const fr_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installer avec SotF Mods Launcher`)
};

const it_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installa con SotF Mods Launcher`)
};

const nl_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installeren met SotF Mods Launcher`)
};

const pl_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zainstaluj przez SotF Mods Launcher`)
};

const pt_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalar com o SotF Mods Launcher`)
};

const ru_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установить через SotF Mods Launcher`)
};

const sv_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installera med SotF Mods Launcher`)
};

const tr_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher ile kur`)
};

const zh_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`用 SotF Mods Launcher 安装`)
};

const ja_mod_action_install_launcher = /** @type {(inputs: Mod_Action_Install_LauncherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher でインストール`)
};

/**
* | output |
* | --- |
* | "Install with SotF Mods Launcher" |
*
* @param {Mod_Action_Install_LauncherInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const mod_action_install_launcher = /** @type {((inputs?: Mod_Action_Install_LauncherInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_Action_Install_LauncherInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_mod_action_install_launcher(inputs)
	if (locale === "de") return de_mod_action_install_launcher(inputs)
	if (locale === "fr") return fr_mod_action_install_launcher(inputs)
	if (locale === "it") return it_mod_action_install_launcher(inputs)
	if (locale === "nl") return nl_mod_action_install_launcher(inputs)
	if (locale === "pl") return pl_mod_action_install_launcher(inputs)
	if (locale === "pt") return pt_mod_action_install_launcher(inputs)
	if (locale === "ru") return ru_mod_action_install_launcher(inputs)
	if (locale === "sv") return sv_mod_action_install_launcher(inputs)
	if (locale === "tr") return tr_mod_action_install_launcher(inputs)
	if (locale === "zh") return zh_mod_action_install_launcher(inputs)
	if (locale === "ja") return ja_mod_action_install_launcher(inputs)
	return en_mod_action_install_launcher(inputs)
});
