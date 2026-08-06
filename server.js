const express = require("express");
const multer = require("multer");
const cors = require("cors");
const ffmpeg = require("fluent-ffmpeg");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.static("public"));

app.use("/downloads", express.static("output"));


if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

if (!fs.existsSync("output")) {
    fs.mkdirSync("output");
}


const upload = multer({
    dest:"uploads/"
});


app.post("/convert", upload.single("file"), (req,res)=>{

    const inputFile = req.file.path;

    const filename =
        Date.now()+".mp3";

    const outputFile =
        path.join(
            __dirname,
            "output",
            filename
        );


    ffmpeg(inputFile)
        .audioCodec("libmp3lame")
        .save(outputFile)

        .on("end",()=>{

            fs.unlinkSync(inputFile);

            res.json({
                success:true,
                url:
                "/downloads/"+filename
            });

        })

        .on("error",(err)=>{

            res.status(500).json({
                error:err.message
            });

        });

});


app.listen(3000,()=>{
    console.log(
      "Running on port 3000"
    );
});