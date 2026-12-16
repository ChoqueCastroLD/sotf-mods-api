export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Install_RedloaderInputs = {};
/**
* | output |
* | --- |
* | "Already using RedLoader 0.8.6? Replacing _Redloader/net6/RedLoader.dll with the RedLoader.dll of the release is enough. Keep a copy of the old file if you wa..." |
*
* @param {Launcher_Install_RedloaderInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_install_redloader: ((inputs?: Launcher_Install_RedloaderInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_RedloaderInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
