

const isSameObjId = (obj_id1, obj_id2) => {
    return obj_id1 === obj_id2;
}

export default {
    isSameObjId
}
export const  LOCATION_DATA = ["Useless Loop", "Denham", "Ningaloo", "Coral Bay", "Carnarvon", "East Carnarvon", "Greys Plain", "South Plantation", "North West Cape", "Exmouth"]
export const getRandomLocationData = () => {
    return LOCATION_DATA[Math.floor(Math.random() * LOCATION_DATA.length)];
}