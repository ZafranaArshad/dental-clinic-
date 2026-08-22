/**
 * @vitest-environment jsdom
 */

import { describe, test, expect } from "vitest";
import { App } from "../src/main/webapp/js/app.js";

describe("Sunrise Dental Clinic - App Utility Tests", () => {

    test("AT01 - formats a valid amount as LKR currency", () => {
        expect(App.money(1500)).toBe("LKR 1,500.00");
    });

    test("AT02 - handles zero amount correctly", () => {
        expect(App.money(0)).toBe("LKR 0.00");
    });

    test("AT03 - escapes HTML special characters", () => {
        expect(App.escape("<script>alert('XSS')</script>"))
            .toBe("&lt;script&gt;alert(&#39;XSS&#39;)&lt;/script&gt;");
    });

    test("AT04 - handles null values safely", () => {
        expect(App.escape(null)).toBe("");
    });

    test("AT05 - generates the correct scheduled appointment badge", () => {
        expect(App.badge("SCHEDULED"))
            .toBe('<span class="badge badge-scheduled">SCHEDULED</span>');
    });

    test("AT06 - generates the correct completed appointment badge", () => {
        expect(App.badge("COMPLETED"))
            .toBe('<span class="badge badge-completed">COMPLETED</span>');
    });

    test("AT07 - generates the correct cancelled appointment badge", () => {
        expect(App.badge("CANCELLED"))
            .toBe('<span class="badge badge-cancelled">CANCELLED</span>');
    });

    test("AT08 - generates an application URL correctly", () => {

        window.history.pushState(
            {},
            "",
            "/sunrise-dental-clinic/index.html"
        );

        expect(App.url("/dashboard.html"))
            .toBe("/sunrise-dental-clinic/dashboard.html");
    });

});