import { Strategy } from 'passport-linkedin-oauth2';
declare const LinkedinStrategy_base: new (...args: [options: import("passport-linkedin-oauth2").StrategyOption] | [options: import("passport-linkedin-oauth2").StrategyOptionWithRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class LinkedinStrategy extends LinkedinStrategy_base {
    constructor();
    validate(accessToken: string, refreshToken: string, profile: any, done: any): Promise<any>;
}
export {};
