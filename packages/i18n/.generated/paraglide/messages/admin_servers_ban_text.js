/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Ban_TextInputs */

const en_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Every server sent from this address is hidden from the directory, now and later. You can lift the ban from the list below.`)
};

const es_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Todos los servidores enviados desde esta dirección quedan ocultos en el directorio, ahora y en el futuro. Puedes levantar el bloqueo en la lista de abajo.`)
};

const de_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jeder Server, der von dieser Adresse gemeldet wird, ist im Verzeichnis verborgen, jetzt und in Zukunft. Die Sperre lässt sich in der Liste unten aufheben.`)
};

const fr_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tous les serveurs envoyés depuis cette adresse sont masqués dans l’annuaire, maintenant et à l’avenir. Vous pouvez lever le bannissement dans la liste ci-dessous.`)
};

const it_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ogni server inviato da questo indirizzo viene nascosto dalla directory, ora e in futuro. Puoi revocare il ban dall’elenco qui sotto.`)
};

const nl_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Elke server die vanaf dit adres wordt gestuurd, is verborgen in de lijst, nu en later. Je kunt de ban opheffen in de lijst hieronder.`)
};

const pl_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Każdy serwer wysłany z tego adresu zostanie ukryty w katalogu, teraz i w przyszłości. Blokadę możesz zdjąć na liście poniżej.`)
};

const pt_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Todos os servidores enviados deste endereço ficam ocultos no diretório, agora e depois. Você pode remover o bloqueio na lista abaixo.`)
};

const ru_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все серверы, отправленные с этого адреса, скрываются из каталога, сейчас и в будущем. Снять блокировку можно в списке ниже.`)
};

const sv_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alla servrar som skickas från den här adressen döljs i katalogen, nu och framöver. Du kan häva spärren i listan nedan.`)
};

const tr_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu adresten gönderilen tüm sunucular, şimdi ve ileride, dizinde gizlenir. Yasağı aşağıdaki listeden kaldırabilirsin.`)
};

const zh_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`从此地址发送的所有服务器都会在目录中隐藏，现在和以后都是如此。你可以在下方列表中解除封禁。`)
};

const ja_admin_servers_ban_text = /** @type {(inputs: Admin_Servers_Ban_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このアドレスから送信されたサーバーは、今後も含めてすべてディレクトリから非表示になります。禁止は下の一覧から解除できます。`)
};

/**
* | output |
* | --- |
* | "Every server sent from this address is hidden from the directory, now and later. You can lift the ban from the list below." |
*
* @param {Admin_Servers_Ban_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_ban_text = /** @type {((inputs?: Admin_Servers_Ban_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Ban_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_ban_text(inputs)
	if (locale === "de") return de_admin_servers_ban_text(inputs)
	if (locale === "fr") return fr_admin_servers_ban_text(inputs)
	if (locale === "it") return it_admin_servers_ban_text(inputs)
	if (locale === "nl") return nl_admin_servers_ban_text(inputs)
	if (locale === "pl") return pl_admin_servers_ban_text(inputs)
	if (locale === "pt") return pt_admin_servers_ban_text(inputs)
	if (locale === "ru") return ru_admin_servers_ban_text(inputs)
	if (locale === "sv") return sv_admin_servers_ban_text(inputs)
	if (locale === "tr") return tr_admin_servers_ban_text(inputs)
	if (locale === "zh") return zh_admin_servers_ban_text(inputs)
	if (locale === "ja") return ja_admin_servers_ban_text(inputs)
	return en_admin_servers_ban_text(inputs)
});
