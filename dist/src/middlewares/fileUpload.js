import multer from "multer";
import path from "path";
import fs from "fs";
const baseDir = path.join(process.cwd(), "uploads");
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        let subfolder = "files";
        if (file.fieldname === "image")
            subfolder = "images";
        if (file.fieldname === "file")
            subfolder = "files";
        if (file.fieldname === "vocal")
            subfolder = "audio";
        const uploadDir = path.join(baseDir, subfolder);
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname);
        const base = path.basename(file.originalname, ext)
            .replace(/\s+/g, "-")
            .replace(/[^a-zA-Z0-9-_\.]/g, "");
        const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}-${base}${ext}`;
        cb(null, filename);
    }
});
export const upload = multer({ storage });
