/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Terms_DescriptionInputs */

const en_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A server whose title, MOTD, description or tags use one of these words is hidden from the directory until it changes them. Case and accents are ignored; whole words only.`)
};

const es_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un servidor cuyo título, MOTD, descripción o etiquetas usen una de estas palabras queda oculto en el directorio hasta que las cambie. No se distinguen mayúsculas ni acentos; solo cuentan palabras completas.`)
};

const de_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ein Server, dessen Titel, MOTD, Beschreibung oder Tags eines dieser Wörter enthalten, ist im Verzeichnis verborgen, bis er sie ändert. Groß- und Kleinschreibung sowie Akzente werden ignoriert; nur ganze Wörter zählen.`)
};

const fr_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un serveur dont le titre, le MOTD, la description ou les tags contiennent l’un de ces mots est masqué dans l’annuaire jusqu’à ce qu’il les modifie. La casse et les accents sont ignorés ; seuls les mots entiers comptent.`)
};

const it_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un server il cui titolo, MOTD, descrizione o tag usano una di queste parole viene nascosto dalla directory finché non le cambia. Maiuscole e accenti vengono ignorati; contano solo le parole intere.`)
};

const nl_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Een server waarvan de titel, MOTD, beschrijving of tags een van deze woorden bevatten, is verborgen in de lijst tot hij ze aanpast. Hoofdletters en accenten tellen niet mee; alleen hele woorden.`)
};

const pl_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwer, którego tytuł, MOTD, opis lub tagi zawierają jedno z tych słów, jest ukryty w katalogu, dopóki ich nie zmieni. Wielkość liter i znaki diakrytyczne są ignorowane; liczą się tylko całe słowa.`)
};

const pt_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Um servidor cujo título, MOTD, descrição ou tags usem uma destas palavras fica oculto no diretório até mudá-las. Maiúsculas e acentos são ignorados; só contam palavras inteiras.`)
};

const ru_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сервер, в названии, MOTD, описании или тегах которого есть одно из этих слов, скрывается из каталога, пока он их не изменит. Регистр и диакритические знаки не учитываются; совпадают только целые слова.`)
};

const sv_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En server vars titel, MOTD, beskrivning eller taggar innehåller något av de här orden döljs i katalogen tills den ändrar dem. Skiftläge och accenter ignoreras; bara hela ord räknas.`)
};

const tr_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Başlığında, MOTD’sinde, açıklamasında veya etiketlerinde bu kelimelerden birini kullanan sunucu, bunları değiştirene kadar dizinde gizlenir. Büyük/küçük harf ve aksanlar dikkate alınmaz; yalnızca tam kelimeler eşleşir.`)
};

const zh_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`标题、MOTD、描述或标签中使用了这些词的服务器会在目录中隐藏，直到其修改为止。不区分大小写和重音符号，只匹配完整的词。`)
};

const ja_admin_servers_terms_description = /** @type {(inputs: Admin_Servers_Terms_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`タイトル、MOTD、説明、タグのいずれかにこれらの語を含むサーバーは、変更されるまでディレクトリから非表示になります。大文字と小文字、アクセントは区別せず、単語単位でのみ一致します。`)
};

/**
* | output |
* | --- |
* | "A server whose title, MOTD, description or tags use one of these words is hidden from the directory until it changes them. Case and accents are ignored; whol..." |
*
* @param {Admin_Servers_Terms_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_terms_description = /** @type {((inputs?: Admin_Servers_Terms_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Terms_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_terms_description(inputs)
	if (locale === "de") return de_admin_servers_terms_description(inputs)
	if (locale === "fr") return fr_admin_servers_terms_description(inputs)
	if (locale === "it") return it_admin_servers_terms_description(inputs)
	if (locale === "nl") return nl_admin_servers_terms_description(inputs)
	if (locale === "pl") return pl_admin_servers_terms_description(inputs)
	if (locale === "pt") return pt_admin_servers_terms_description(inputs)
	if (locale === "ru") return ru_admin_servers_terms_description(inputs)
	if (locale === "sv") return sv_admin_servers_terms_description(inputs)
	if (locale === "tr") return tr_admin_servers_terms_description(inputs)
	if (locale === "zh") return zh_admin_servers_terms_description(inputs)
	if (locale === "ja") return ja_admin_servers_terms_description(inputs)
	return en_admin_servers_terms_description(inputs)
});
