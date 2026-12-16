/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Modpacks_TextInputs */

const en_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A modpack installs as its own profile in one click. Builds are placed with BuildShare.`)
};

const es_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un modpack se instala como un perfil propio con un clic. Las builds se colocan con BuildShare.`)
};

const de_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ein Modpack wird mit einem Klick als eigenes Profil installiert. Builds werden mit BuildShare platziert.`)
};

const fr_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un modpack s’installe dans son propre profil en un clic. Les builds se placent avec BuildShare.`)
};

const it_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un modpack si installa come profilo a sé con un clic. Le build si piazzano con BuildShare.`)
};

const nl_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Een modpack installeer je met één klik als een eigen profiel. Builds plaats je met BuildShare.`)
};

const pl_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack instaluje się jednym kliknięciem jako osobny profil. Buildy umieszcza się za pomocą BuildShare.`)
};

const pt_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Um modpack é instalado como um perfil próprio com um clique. As builds são posicionadas com o BuildShare.`)
};

const ru_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Модпак устанавливается отдельным профилем в один клик. Постройки размещаются через BuildShare.`)
};

const sv_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ett modpaket installeras som en egen profil med ett klick. Byggen placeras med BuildShare.`)
};

const tr_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bir mod paketi tek tıkla kendi profili olarak kurulur. Yapılar BuildShare ile yerleştirilir.`)
};

const zh_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`整合包一键安装为独立的配置。建筑通过 BuildShare 放置。`)
};

const ja_launcher_feature_modpacks_text = /** @type {(inputs: Launcher_Feature_Modpacks_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modパックはワンクリックで専用のプロファイルとしてインストールされます。建築は BuildShare で配置します。`)
};

/**
* | output |
* | --- |
* | "A modpack installs as its own profile in one click. Builds are placed with BuildShare." |
*
* @param {Launcher_Feature_Modpacks_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_modpacks_text = /** @type {((inputs?: Launcher_Feature_Modpacks_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Modpacks_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_modpacks_text(inputs)
	if (locale === "de") return de_launcher_feature_modpacks_text(inputs)
	if (locale === "fr") return fr_launcher_feature_modpacks_text(inputs)
	if (locale === "it") return it_launcher_feature_modpacks_text(inputs)
	if (locale === "nl") return nl_launcher_feature_modpacks_text(inputs)
	if (locale === "pl") return pl_launcher_feature_modpacks_text(inputs)
	if (locale === "pt") return pt_launcher_feature_modpacks_text(inputs)
	if (locale === "ru") return ru_launcher_feature_modpacks_text(inputs)
	if (locale === "sv") return sv_launcher_feature_modpacks_text(inputs)
	if (locale === "tr") return tr_launcher_feature_modpacks_text(inputs)
	if (locale === "zh") return zh_launcher_feature_modpacks_text(inputs)
	if (locale === "ja") return ja_launcher_feature_modpacks_text(inputs)
	return en_launcher_feature_modpacks_text(inputs)
});
