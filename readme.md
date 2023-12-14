## Orion Ecosystem

* Description will go here.

Sure, here's a template for a "Getting Started" section in your README for an Expo project. This assumes that your project is using Expo for React Native development and is managed with Git.

---

# Getting Started

Follow these steps to get the project up and running on your local machine.

## Prerequisites

Before you begin, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 18.12.1)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

## Clone the Repository

```bash
git clone https://gitlab.com/Malith077/orionmobile.git
cd orion-mobile
```

## Install Dependencies

```bash
npm install
# or
yarn
```

## Start the Expo Development Server

```bash
expo start
```

This will open the Expo Developer Tools in your default web browser. You can choose to run the app in an emulator/simulator or on a physical device.

- Press `a` to open in an Android emulator or `i` to open in an iOS simulator.
- Scan the QR code with the Expo Go app on your physical device.

## Project Structure

- `app/`: Source code of your Expo project.
- `app.json`: Expo configuration file.
- `package.json`: Node.js package configuration.


## Available Scripts

In the project directory, you can run the following scripts:

- `npm start` or `expo start`: Starts the development server.
- `npm run android` or `expo start --android`: Starts the app on an Android emulator/simulator.
- `npm run ios` or `expo start --ios`: Starts the app on an iOS emulator/simulator.


### Release
To generate a release build using EAS and Expo for both iOS and Android, follow these steps:

1. Install EAS CLI by running the following command:
    ```bash
    npm install -g eas-cli
    ```

2. Initialize EAS in your project directory:
    ```bash
    eas init
    ```

3. Build the app for iOS:
    ```bash
    eas build --platform ios --profile production
    ```

4. Build the app for Android:
    ```bash
    eas build --platform android --profile production
    ```

5. Once the build process is complete, you can find the generated release builds in the EAS Build dashboard.

6. Configure necessary certificates and provisioning profiles for iOS and signing configurations for Android:
     - For iOS, follow the Expo documentation on [Setting up iOS credentials](https://docs.expo.dev/distribution/app-signing/#1-starting-from-scratch).
    - For Android, follow the Expo documentation on [Setting up Android credentials](https://docs.expo.dev/distribution/app-signing/#1-starting-from-scratch).

7. Submitting to App Stores:
    - For iOS, follow the Expo documentation on [Submitting your app to the App Store](https://docs.expo.dev/distribution/app-stores/#submitting-your-app-to-the-app-store). Use the following command to submit your app:
        ```
        eas submit --platform ios --profile production
        ```

    - For Android, follow the Expo documentation on [Submitting your app to Google Play Store](https://docs.expo.dev/distribution/app-stores/#submitting-your-app-to-google-play-store). Use the following command to submit your app:
        ```bash
        eas submit --platform android --profile production
        ```

Note: Make sure you have completed all the necessary configurations and have the required credentials before running the build commands.
