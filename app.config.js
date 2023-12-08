export default ({ config }) => {
    return {
      ...config,
      name: process.env.APP_ENV === 'production' ? 'Orion' : 'Orion (DEV)',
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
  