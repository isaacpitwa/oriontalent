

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

export const formatProfileNumbers = (num) =>{
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    } else {
      return num.toString();
    }
  }
  