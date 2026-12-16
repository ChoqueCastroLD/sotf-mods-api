/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Install_3Inputs */

const en_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Press Play in Steam. The launcher opens.`)
};

const es_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pulsa Play en Steam. Se abre el launcher.`)
};

const de_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Drücke in Steam auf Play. Der Launcher öffnet sich.`)
};

const fr_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Appuyez sur Play dans Steam. Le launcher s’ouvre.`)
};

const it_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Premi Play su Steam. Si apre il launcher.`)
};

const nl_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Druk in Steam op Play. De launcher opent.`)
};

const pl_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kliknij Play w Steam. Otworzy się launcher.`)
};

const pt_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Clique em Play na Steam. O launcher abre.`)
};

const ru_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нажмите Play в Steam. Откроется лаунчер.`)
};

const sv_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tryck på Play i Steam. Launchern öppnas.`)
};

const tr_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam'de Play'e bas. Başlatıcı açılır.`)
};

const zh_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`在 Steam 中点击 Play，启动器随即打开。`)
};

const ja_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam で Play を押します。ランチャーが開きます。`)
};

/**
* | output |
* | --- |
* | "Press Play in Steam. The launcher opens." |
*
* @param {Launcher_Install_3Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_install_3 = /** @type {((inputs?: Launcher_Install_3Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_3Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_install_3(inputs)
	if (locale === "de") return de_launcher_install_3(inputs)
	if (locale === "fr") return fr_launcher_install_3(inputs)
	if (locale === "it") return it_launcher_install_3(inputs)
	if (locale === "nl") return nl_launcher_install_3(inputs)
	if (locale === "pl") return pl_launcher_install_3(inputs)
	if (locale === "pt") return pt_launcher_install_3(inputs)
	if (locale === "ru") return ru_launcher_install_3(inputs)
	if (locale === "sv") return sv_launcher_install_3(inputs)
	if (locale === "tr") return tr_launcher_install_3(inputs)
	if (locale === "zh") return zh_launcher_install_3(inputs)
	if (locale === "ja") return ja_launcher_install_3(inputs)
	return en_launcher_install_3(inputs)
});
