import { Video, Image } from 'react-native-compressor';

const compressVideo = (uri)=>{
    try {
        const compressVideo = async (uri) => {
            try {
                const compressed = await Video.compress(uri, {
                    compressionMethod: 'auto',
                    quality: 0.8,
                    outputFormat: 'mp4',
                    width: 400,
                    height: 400,
                });
                return compressed;
            } catch (error) {
                return null;
            }
        };
    } catch (error) {
        return null;
    }
}

const compressImage = async (uri)=>{
    try {
        const compressed =  await Image.compress(uri, {
            compressionMethod: 'auto',
            quality: 0.8,
            outputFormat: 'jpeg',
            width: 400,
            height: 400,
          });
          return compressed
    } catch (error) {
        return null;
    }
}

export  { compressVideo,compressImage}