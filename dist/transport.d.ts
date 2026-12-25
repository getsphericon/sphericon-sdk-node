export interface SphericonConfig {
    /** An API token of the Workspace, sent as `Authorization: Bearer <token>`. */
    token: string;
    /**
     * The API URL of an instance you host yourself, such as `https://crm.example.com/api`. Without it
     * every call goes to `https://api.sphericon.app`.
     */
    baseUrl?: string;
}
/** The latest version is the last value in the contract's ApiVersion enum. */
export declare const externalConfig: {
    baseUrl: string;
    token: string;
    version: "2026-12-10" | undefined;
};
/**
 * Gives every SDK call (`eventsCreate`, `contactsCreate`, ...) its token and, for an instance of your
 * own, its API URL. Every call names the API version the SDK was
 * generated against in `Sphericon-Version`.
 */
export declare function configure({ token, baseUrl }: SphericonConfig): void;
