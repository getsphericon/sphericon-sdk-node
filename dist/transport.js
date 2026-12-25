import { ApiVersion } from './generated/external/models.js';
/** The contract's production server. */
const PRODUCTION_URL = 'https://api.sphericon.app';
/** The latest version is the last value in the contract's ApiVersion enum. */
export const externalConfig = {
    baseUrl: PRODUCTION_URL,
    token: '',
    version: Object.values(ApiVersion).at(-1),
};
/**
 * Gives every SDK call (`eventsCreate`, `contactsCreate`, ...) its token and, for an instance of your
 * own, its API URL. Every call names the API version the SDK was
 * generated against in `Sphericon-Version`.
 */
export function configure({ token, baseUrl = PRODUCTION_URL }) {
    externalConfig.baseUrl = baseUrl.replace(/\/$/u, '');
    externalConfig.token = token;
}
