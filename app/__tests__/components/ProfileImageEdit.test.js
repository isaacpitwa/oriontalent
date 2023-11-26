import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import ProfileImageEdit from "../../components/ProfileImageEdit";

describe("ProfileImageEdit", () => {
    it("renders without crashing", () => {
        render(<ProfileImageEdit />);
    });
});
