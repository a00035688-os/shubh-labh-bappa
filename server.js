const express = require("express");
const multer = require("multer");
const { createCanvas, loadImage } = require("canvas");
const fs = require("fs");

const app = express();

app.use(express.static("public"));

const upload = multer({ dest: "uploads/" });

app.post("/generate", upload.single("photo"), async (req, res) => {

  const name = req.body.name;
  const number = req.body.number;

  const template = await loadImage("template-upload/poster-template.png");

  const posterWidth = 1080;
  const posterHeight = 1350;

  const canvas = createCanvas(posterWidth, posterHeight);
  const ctx = canvas.getContext("2d");

  ctx.drawImage(template, 0, 0, posterWidth, posterHeight);

  const photo = await loadImage(req.file.path);

  const centerX = 540;
  const centerY = 722;
  const diameter = 384;
  const radius = diameter / 2;

  // Circle crop
  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  ctx.drawImage(photo, centerX - radius, centerY - radius, diameter, diameter);

  ctx.restore();

  ctx.textAlign = "center";
  ctx.font = "bold 40px Arial";
  ctx.fillStyle = "#ff4d00";

  ctx.fillText(name, 540, 1000);
  ctx.fillText(number