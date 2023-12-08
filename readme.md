## Orion Ecosystem

* Description will go here.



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
