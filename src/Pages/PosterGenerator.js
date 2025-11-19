import React, { useState } from 'react';
import download from 'downloadjs';
import { toPng } from 'html-to-image';
import styled from 'styled-components';

function PosterGenerator() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [preview, setPreview] = useState(null);

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result); // Set the preview URL
            };
            reader.readAsDataURL(file);
        }
    };

    const openFileSelector = () => {
        const fileInput = document.getElementById("file-input");
        fileInput.click();
    };

    const openCamera = () => {
        const cameraInput = document.getElementById("camera-input");
        cameraInput.click();
    };

    const downloadImage = () => {
        const section = document.getElementById("output-section");
        toPng(section).then((dataUrl) => {
            download(dataUrl, "section-image.png");
        });
    };

    const shareImage = async () => {
        const section = document.getElementById("output-section");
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

    return (
        <Wrapper>
            <h1>Generate and Share Section</h1>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                }}
            >
                <div style={{ marginBottom: "10px" }}>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ marginLeft: "10px", padding: "5px" }}
                        required
                    />
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ marginLeft: "10px", padding: "5px" }}
                        required
                    />
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>Choose Image:</label>
                    <div style={{ marginTop: "10px" }}>
                        <button
                            type="button"
                            onClick={openFileSelector}
                            style={{ marginRight: "10px", padding: "10px" }}
                        >
                            Upload Photo
                        </button>
                        <button
                            type="button"
                            onClick={openCamera}
                            style={{ padding: "10px" }}
                        >
                            Capture Photo
                        </button>
                    </div>
                </div>
                <input
                    id="file-input"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: "none" }}
                />
                <input
                    id="camera-input"
                    type="file"
                    accept="image/*"
                    capture="user"
                    onChange={handleImageUpload}
                    style={{ display: "none" }}
                />
            </form>

            {name && email && preview && (
                <div
                    id="output-section"
                    style={{
                        // marginTop: "20px",
                        width: "400px",
                        height: "600px",
                        border: "2px solid black",
                        padding: "20px",
                        display: "inline-block",
                        textAlign: "center",
                        backgroundColor: "white",
                        backgroundImage: `url('./Images/AIgenGraphics.jpg')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        borderRadius: "10px",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                    }}
                >
                    <img
                        src={preview}
                        alt="Uploaded"
                        style={{ width: "350px", height: "75%", marginBottom: "10px", borderRadius: "15px", objectFit: "cover" }}
                    />
                    <h3>{name}</h3>
                    <p>{email}</p>
                </div>
            )}

            {name && email && preview && (
                <div style={{ marginTop: "20px" }}>
                    <button
                        onClick={downloadImage}
                        style={{ marginRight: "10px", padding: "10px 15px" }}
                    >
                        Download as Image
                    </button>
                    <button
                        onClick={shareImage}
                        style={{ padding: "10px 15px" }}
                    >
                        Share as Image
                    </button>
                </div>
            )}
        </Wrapper>
    )
}

export default PosterGenerator;

const Wrapper = styled.div`

`