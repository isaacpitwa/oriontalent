export default ({ config }) => {
    return {
      ...config,
      ios: {
        ...config.ios, // Include existing ios config
        bundleIdentifier: "com.orion.ecosystem", // Add your bundle identifier here
      },
      extra: {
        ...config.extra, // Include existing extra config
        apiUrl: process.env.API_URL,
        envr: process.env.ENVR,
      },
        owner: "orionexpo"
    };
  };
  