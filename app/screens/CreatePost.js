import React, { useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, TextInput, Keyboard } from 'react-native';
import { Avatar, IconButton, Text, Snackbar, ActivityIndicator } from 'react-native-paper';
import AppForm from '../components/forms/AppForm';
import FormMultipleMediaPicker from '../components/forms/FormMultipleMediaPicker';
import Screen from '../components/Screen';
import useAuth from "../auth/useAuth";
import * as yup from 'yup';

import feedApi from "../api/feed"
import SubmitButtonIcon from '../components/forms/SubmitButtonIcon';
import AppChip from '../components/AppChip';
import colours from '../config/colours';
import CategorySelectorModal from '../components/feed/CategorySelector';
import LocationPickModal from '../components/feed/LocationPickModal';
import UserAvatar from '../components/user/UserAvatar';
import { getRandomLocationData } from '../util/util';

function CreatePost() {

    const { user } = useAuth();
    const [locationmodalVisible, setLocationModalVisible] = useState(false);
    const [categoryModalVisible, setCategoryModalVisible] = useState(false)
    const [text, setText] = useState('');
    const [wordCount, setWordCount] = useState(0);
    const [selectedLocation, setSelectedLocation] = useState();
    const [postCategories, setPostCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [cameraVisible, setCameraVisible] = useState(false);
    const [height, setHeight] = useState(0); // dynamic height initialized to 0

    const cameraClicked = () => {
        setCameraVisible(!cameraVisible);
    }

    const onToggleSnackBar = () => setSnackbarVisible(!snackbarVisible);
    const onDismissSnackBar = () => setSnackbarVisible(false);

    const handleTextChange = (inputText) => {
        const words = inputText.trim().split(/\s+/).filter(Boolean); // Split by whitespace and filter out empty strings
        setText(inputText);

        if (words.length <= 50) { // Check if word count is less than or equal to 100
            setWordCount(words.length); // Update word count
        } else {
            setWordCount(50 - words.length); // Update word count
        }
    }

    const handleLocationSelect = () => {
        setLocationModalVisible(!locationmodalVisible);
    }

    const handleCategorySelect = () => {
        setCategoryModalVisible(!categoryModalVisible)
    }

    const handleSubmit = async ({ media }, { resetForm }) => {
        Keyboard.dismiss();
        const randomLocation = getRandomLocationData()
        // Basic form validation
        if (!text) {
            alert('Please enter some text before submitting.');
            return;
        }

        if (!selectedLocation) {
            // alert('Please select a location before submitting.');
            // return;
            setSelectedLocation(randomLocation)
        }

        if (postCategories.length === 0) {
            alert('Please select at least one category before submitting.');
            return;
        }

        if (!media || media.length === 0) {
            alert('Please add at least one image/video before submitting.');
            return;
        }

        setLoading(true);

        const post = {
            content: text,
            location: selectedLocation ?? randomLocation,
            categories: postCategories,
            media,
            author: user.user,
        }
        console.log("Post Data: ", post)
        const result = await feedApi.createFeed(post);
        setLoading(false);
        onToggleSnackBar();
        resetForm();
        setSelectedLocation(null);
        setPostCategories([]);
        setText('');
    }

    const selectedLocationCallback = (selectedLocationData) => {
        setSelectedLocation(selectedLocationData);
    }
    const removeLocationChip = () => {
        setSelectedLocation(null);
    }
    const selectedCategories = (selectedCategoryData) => {
        setPostCategories(selectedCategoryData);
    }
    const closeLocationModal = () => setLocationModalVisible(!locationmodalVisible)
    const closeCategoryModal = () => setCategoryModalVisible(!categoryModalVisible)

    const handleRemoveCategories = (category) => {
        setPostCategories((prevCategories) =>
            prevCategories.filter((item) => item !== category)
        );
    };

    return (
        <Screen testID='create-post-screen'>
            <AppForm
                initialValues={{
                    media: []
                }}
                onSubmit={handleSubmit}
            // validationSchema={validationSchema}
            >
                <View style={styles.main}>
                    <View style={styles.topSection}>
                        <View style={styles.profileImage}>
                            {!loading && user &&
                                <UserAvatar size={55}/>
                            }
                        </View>
                        <View style={styles.feedButtons}>
                            <View style={styles.buttonBox}>
                                <IconButton
                                    icon="camera"
                                    size={25}
                                    onPress={cameraClicked}
                                />
                                <IconButton
                                    icon="map-marker"
                                    size={25}
                                    onPress={handleLocationSelect}
                                />
                                <IconButton
                                    icon="table-of-contents"
                                    size={25}
                                    onPress={handleCategorySelect}
                                />
                            </View>
                            <View style={styles.postBox}>
                                {
                                    loading ? <ActivityIndicator size={33} animating={true} color={colours.primary} /> :
                                        <SubmitButtonIcon
                                            icon="rocket-launch"
                                            size={33}
                                        />
                                }
                            </View>
                        </View>
                    </View>

                    <View style={styles.bottomSection}>
                        <TextInput
                            style={[styles.textArea, {
                                height: Math.max(35, height),
                                maxHeight: 200
                            }]}
                            onChangeText={handleTextChange}
                            value={text}
                            multiline={true}
                            onContentSizeChange={(event) => {
                                setHeight(event.nativeEvent.contentSize.height + 10);
                            }}
                            placeholder="Type here..."
                        />

                        <View style={styles.wordCount}>
                            <Text variant="bodySmall">{wordCount}/50</Text>
                        </View>

                        {cameraVisible && <FormMultipleMediaPicker name={"media"} style={{ borderRadius: 10 }} />}

                        <View style={styles.locationSection}>
                            {
                                selectedLocation &&
                                <AppChip
                                    icon="map-marker"
                                    title={selectedLocation}
                                    closable={true}
                                    onPressClose={removeLocationChip}
                                />
                            }
                        </View>
                        <View style={styles.categoriesSection}>
                            {
                                postCategories &&
                                postCategories.map((category, index) => (
                                    <AppChip
                                        icon={'pound'}
                                        key={index}
                                        title={category}
                                        closable={true}
                                        onPressClose={() => handleRemoveCategories(category)}
                                    />
                                ))
                            }
                        </View>

                        <LocationPickModal
                            visible={locationmodalVisible}
                            onRequestClose={() => setLocationModalVisible(!locationmodalVisible)}
                            modalClose={closeLocationModal}
                            selectedLocationCallback={selectedLocationCallback}
                        />
                        {
                            user &&
                            <CategorySelectorModal
                                title={'Choose feed category'}
                                visible={categoryModalVisible}
                                categories={user.skill_categories}
                                onRequestClose={() => setCategoryModalVisible(!categoryModalVisible)}
                                modalClose={closeCategoryModal}
                                getSeletedCategories={selectedCategories}
                            />
                        }
                    </View>
                </View>
            </AppForm>
            <Snackbar
                visible={snackbarVisible}
                onDismiss={onDismissSnackBar}
                duration={3000}
                action={{
                    label: 'Dismiss',
                    onPress: () => {
                        onDismissSnackBar();
                    },
                }}
            >
                Yay! Your post has been created!
            </Snackbar>
        </Screen>
    );
}

const validationSchema = yup.object().shape({
    text: yup.string().required('Please enter some caption before submitting.'),
    selectedLocation: yup.object().required('Please select a location before submitting.'),
    postCategories: yup.array().min(1, 'Please select at least one category before submitting.'),
    images: yup.array().min(1, 'Please add at least one image before submitting.'),
});

const styles = StyleSheet.create({
    main: {
        flex: 1,
        flexDirection: "column",
    },
    chipStyle: {
        // height: 25,
        borderRadius: 50,
        padding: 0,
        margin: 0,
        fontSize: 5,
    },
    topSection: {
        height: "8%",
        flexDirection: "row",
    },
    bottomSection: {
        height: "85%",
        padding: 10,
    },
    profileImage: {
        width: "30%",
        justifyContent: "center",
        alignItems: "center",
    },
    feedButtons: {
        width: "70%",
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: "center",
        paddingLeft: "5%",
    },
    buttonBox: {
        flexDirection: 'row',
        flex: 1,
        width: "100%",
    },
    postBox: {
        flexDirection: "row",
        justifyContent: 'flex-end',
        paddingRight: "5%",
    },
    textArea: {
        height: 180,
        padding: 10,
        textAlignVertical: 'top'
    },
    wordCount: {
        flexDirection: "row",
        justifyContent: "flex-end",
        paddingRight: 10,
    },
    locationSection: {
        paddingTop: 20,
        flexDirection: "row",
        justifyContent: "flex-start",
        paddingRight: 10,
    },
    categoriesSection: {
        paddingTop: 20,
        flexDirection: "row",
        justifyContent: "flex-start",
        paddingRight: 10,
    }
})

export default CreatePost;
