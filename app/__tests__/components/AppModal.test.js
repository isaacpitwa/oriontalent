import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import AppModal from "../../components/AppModal";
import { Text } from "react-native";

describe("AppModal", () => {
    it("renders children when visibility is true", () => {
        const { getByText } = render(
            <AppModal visibility={true}>
                <Text>Modal Content</Text>
            </AppModal>
        );

        expect(getByText("Modal Content")).toBeTruthy();
    });

    it("does not render children when visibility is false", () => {
        const { queryByText } = render(
            <AppModal visibility={false}>
                <Text>Modal Content</Text>
            </AppModal>
        );

        expect(queryByText("Modal Content")).toBeNull();
    });

    it("calls handleClose when modal is closed", () => {
        const handleClose = jest.fn();
        const { getByTestId } = render(
            <AppModal visibility={true} handleClose={handleClose}>
                <Text>Modal Content</Text>
            </AppModal>
        );

        fireEvent(getByTestId("modal"), "onRequestClose");

        expect(handleClose).toHaveBeenCalledTimes(1);
    });
});
