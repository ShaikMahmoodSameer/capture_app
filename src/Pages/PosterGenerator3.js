import React, { useState, useCallback } from "react";
import { TextField, Button, RadioGroup, Radio, Dialog, FormControlLabel } from "@mui/material";
import Cropper from "react-easy-crop";
import html2canvas from "html2canvas";
import { toPng } from 'html-to-image';
import ImageUploading from "react-images-uploading";
import styled from "styled-components";
import PosterTemp1 from "../Components/PosterTemp1";
import PosterTemp2 from "../Components/PosterTemp2";
import PosterTemp3 from "../Components/PosterTemp3";
import axios from "axios";
import BASE_API_URL from "../config/apiConfig";
import { Snackbar, Alert } from "@mui/material";

const posterTemplates = [
  { id: "poster1", postername: "Worlds Doctors Day Poster 1", src: "/Images/poster_1.jpg" },
  { id: "poster2", postername: "Worlds Nurse Day Poster 1", src: "/Images/poster_2.jpg" },
  { id: "poster3", postername: "Worlds Health Day Poster 1", src: "/Images/poster_3.jpg" }
];

export default function PosterGenerator3() {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [image, setImage] = useState(null);
  const [imageName, setImageName] = useState(""); // State for image name
  const [poster, setPoster] = useState(posterTemplates[0].id);
  const [croppedImage, setCroppedImage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    mr_id: "",
    selected_poster: "poster1"
  });
  const [message, setMessage] = useState(""); // Store message
  const [severity, setSeverity] = useState("success"); // 'success' or 'error'
  const [openSnackbar, setOpenSnackbar] = useState(false); // Control Snackbar visibility


  // Cropper states
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [showCropper, setShowCropper] = useState(false);

  // Handle image selection
  const handleImageUpload = (imageList) => {
    setImage(imageList[0]?.data_url);
    setImageName(imageList[0]?.file?.name || "Selected Image"); // Store image name
    setShowCropper(true); // Open cropper
  };

  // Handle cropping area
  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  // Function to crop image
  const getCroppedImg = async () => {
    if (!image || !croppedAreaPixels) return;

    const img = new Image();
    img.src = image;
    await img.decode();

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = croppedAreaPixels.width;
    canvas.height = croppedAreaPixels.height;

    ctx.drawImage(
      img,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      croppedAreaPixels.width,
      croppedAreaPixels.height
    );

    const croppedDataUrl = canvas.toDataURL("image/png");
    setCroppedImage(croppedDataUrl);
    setShowCropper(false); // Close cropper after cropping
  };

  // Generate and download poster
  const generatePoster = () => {
    const posterElement = document.getElementById("poster-preview");
    html2canvas(posterElement, {
      scale: 4, // Increases resolution (default is 1)
      useCORS: true, // Ensures external images load properly
      allowTaint: true,
    }).then((canvas) => {
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = "poster.png";
      link.click();
    });
  };

  // Map poster selection to the correct component
  const renderPosterComponent = () => {
    switch (poster) {
      case "poster1":
        return <PosterTemp1 name={name} id={id} croppedImage={croppedImage} />;
      case "poster2":
        return <PosterTemp2 name={name} id={id} croppedImage={croppedImage} />;
      case "poster3":
        return <PosterTemp3 name={name} id={id} croppedImage={croppedImage} />;
      default:
        return null;
    }
  };

  // Share this image to social
  const shareImage = async () => {
    const section = document.getElementById("poster-preview");
    const blob = await toPng(section, { cacheBust: true }).then((dataUrl) => {
      return fetch(dataUrl).then((res) => res.blob());
    });

    if (navigator.share) {
      const file = new File([blob], "section-image.png", { type: "image/png" });
      navigator
        .share({
          files: [file],
          title: "Section Image",
          text: "Check out this section image!",
        })
        .catch((err) => console.error("Share failed:", err));
    } else {
      alert("Sharing is not supported on your browser.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setName(formData.name);
    setId(formData.mr_id);
    const selectedPosterTemp = posterTemplates.find((item) => item.id === formData.selected_poster);

    const submitFormData = async () => {
      try {
        const response = await axios.post(`${BASE_API_URL}/user`, {
          name: formData.name,
          mr_id: formData.mr_id,
          selected_poster: selectedPosterTemp.postername
        });
        if (response.data.Status === "OK") {
          setMessage("Form submitted successfully! ✅");
          setSeverity("success");
        } else {
          setMessage("Submission failed. Please try again! ❌");
          setSeverity("error");
        }
      } catch (err) {
        console.log(err);
        setMessage("An error occurred. Please check your network! ❌");
        setSeverity("error");
      }

      setOpenSnackbar(true); // Show Snackbar
    }

    submitFormData();
  }

  return (
    <Wrapper className="p-md-0 p-1 py-3 d-flex-cc">
      <div className="container d-flex-cc">
        <div className="row w-100">
          <div className="col-md-4 py-5">
            <h2 className="mb-4 fw-bold text-uppercase">Create Your Poster</h2>

            <form onSubmit={e => handleSubmit(e)}>
              <TextField
                label="Enter Full Name"
                fullWidth
                variant="outlined"
                // onChange={(e) => setName(e.target.value)}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                color="warning"
                maxLength={25}
                required
              />
              <TextField
                label="Enter MR Id / MR Name"
                fullWidth
                variant="outlined"
                className="my-3"
                // onChange={(e) => setId(e.target.value)}
                onChange={(e) => setFormData({ ...formData, mr_id: e.target.value })}
                color="warning"
                maxLength={25}
                required
              />
              {/* Image Uploading */}
              <h6>Doctor's Photo</h6>
              <div className="border rounded p-2">
                <ImageUploading required value={image} onChange={handleImageUpload} dataURLKey="data_url">
                  {({ onImageUpload }) => (
                    <Button variant="contained" color="warning" onClick={onImageUpload}>
                      Choose File
                    </Button>
                  )}
                </ImageUploading> {imageName || "Upload Photo"} {/* Display uploaded image name */}
              </div>
              {/* Cropper Popup */}
              <Dialog open={showCropper} onClose={() => setShowCropper(false)} maxWidth="sm" fullWidth>
                <div style={{ width: "100%", height: 400, position: "relative" }}>
                  <Cropper
                    image={image}
                    crop={crop}
                    zoom={zoom}
                    aspect={1}
                    onCropChange={setCrop}
                    onZoomChange={setZoom}
                    onCropComplete={onCropComplete}
                  />
                </div>
                <Button variant="contained" color="primary" onClick={getCroppedImg} style={{ margin: 10 }}>
                  Crop & Save
                </Button>
              </Dialog>

              <h6 className="mt-3">Select a Poster Template</h6>

              <div className="px-3">
                {/* <RadioGroup row value={poster} onChange={(e) => setPoster(e.target.value)}> */}
                <RadioGroup
                  row
                  value={poster}
                  onChange={(e) => {
                    setFormData({ ...formData, selected_poster: e.target.value });
                    setPoster(e.target.value)
                  }}
                  required
                >
                  {posterTemplates.map((p) => (
                    <FormControlLabel
                      key={p.id}
                      value={p.id}
                      control={<Radio color="warning" />}
                      label={
                        <img
                          src={p.src}
                          alt={p.id}
                          width={80}
                          className={`p-1 border rounded opacity-75 ${poster === p.id && "selected-poster opacity-100"}`} // Highlight selected poster
                        />
                      }
                    />
                  ))}
                </RadioGroup>
              </div>

              <Button
                type="submit"
                variant="contained"
                size="small"
                color="warning"
                className="rounded-0 shadow-none w-50 mt-3 py-3"
              > Generate Poster </Button>
            </form>
          </div>

          <div className="col-md-8 d-flex flex-column align-items-center justify-content-center">
            <div className="shadow">
              <div className="posterWrpr">
                {renderPosterComponent()} {/* Render the selected poster component */}
              </div>
              <div className="d-flex bg-light btnsWrpt">
                <Button
                  variant="outlined"
                  size="small"
                  color="secondary"
                  className="rounded-0 shadow-none w-50"
                  onClick={shareImage}
                >
                  Share as Image
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  color="warning"
                  className="rounded-0 shadow-none w-50 fw-normal py-3"
                  onClick={generatePoster}>
                  Download Poster
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Snackbar to show success/error message */}
      <Snackbar open={openSnackbar} autoHideDuration={3000} onClose={() => setOpenSnackbar(false)}>
        <Alert onClose={() => setOpenSnackbar(false)} severity={severity} sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  min-height: 100vh;
  background-image: linear-gradient(to right, white 64%, #ffe6d4 36%);
  .MuiFormGroup-root .MuiButtonBase-root {
    position: absolute;
    opacity: 0;
  }

  /* Highlight the selected poster */
  .selected-poster {
    border: 2px solid orange !Important;
  }

  .posterWrpr{
    width: 350px;
    height: 595px;
  }
  .btnsWrpt{
    width: 350px;
  }

  @media only screen and (max-width: 670px){
    background: white;
    .posterWrpr{
      width: 350px;
      height: 595px;
    }
    .btnsWrpt{
      width: 350px;
    }

  }
`;
