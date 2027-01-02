

export const uploadFile = async (req, res) => {
    try {
        // take the file from the request
        const file = req.file;

        // check if the file is present
        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a file"
            });
        }

        // return the file details in the response
        return res.status(200).json({
            success: true,
            message: "File uploaded successfully",
            data: {
                filename: file.filename,
                originalName: file.originalname,
                size: file.size,
                path: file.path
            }
        });

    } catch (error) {
        console.error("Upload error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};