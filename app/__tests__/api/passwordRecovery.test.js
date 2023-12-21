import passwordRecovery from "../../api/passwordRecovery";
import apiClient from "../../api/client";

jest.mock("../../api/client");

describe("passwordRecovery", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("requestDigits", () => {
        it("should make a POST request to /api/recovery/requestdigits with the email", async () => {
            const email = "test@example.com";
            const response = { data: { digits: "123456" } };
            apiClient.post.mockResolvedValueOnce(response);

            const result = await passwordRecovery.requestDigits(email);

            expect(apiClient.post).toHaveBeenCalledWith("/api/recovery/requestdigits", { email });
            expect(result).toEqual({data: { digits: "123456" } });
        });
    });

    describe("verifyDigits", () => {
        it("should make a POST request to /api/recovery/verifydigits with the email and digits", async () => {
            const email = "test@example.com";
            const digits = "123456";
            const response = { data: { success: true } };
            apiClient.post.mockResolvedValueOnce(response);

            const result = await passwordRecovery.verifyDigits(email, digits);

            expect(apiClient.post).toHaveBeenCalledWith("/api/recovery/verifydigits", { email, digits });
            expect(result).toEqual({data: { success: true } });
        });
    });

    describe("setNewPassword", () => {
        it("should make a POST request to /api/recovery/resetpassword with the email and password", async () => {
            const email = "test@example.com";
            const password = "newpassword";
            const response = { data: { success: true } };
            apiClient.post.mockResolvedValueOnce(response);

            const result = await passwordRecovery.setNewPassword(email, password);

            expect(apiClient.post).toHaveBeenCalledWith("/api/recovery/resetpassword", { email, password });
            expect(result).toEqual({data: { success: true }});
        });
    });
});
