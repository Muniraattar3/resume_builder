import multer from 'multer';

const storage = multer.diskStorage({});// specify the destination directory

const upload = multer({ storage });

export default upload;