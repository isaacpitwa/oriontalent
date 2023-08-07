


const SettingsDetailsScreen = ({ route }) => {

    const { detialPage } = route.params;

    return (
        <View style={styles.container}>
            <Text>Settings Details Screen  </Text>
            <Text style={styles.text}>You are in the {detailPage} Settings page.</Text>
        </View>
    );
};

export default SettingsDetailsScreen;