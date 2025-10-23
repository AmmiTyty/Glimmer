// ==== FITTING ROOM CAMERA LOGIC ====
const camera = document.getElementById("camera");
const startCamBtn = document.getElementById("startCam");
const captureBtn = document.getElementById("capturePhoto");
const uploadInput = document.getElementById("uploadImage");
const canvas = document.getElementById("snapshot");

let stream = null;

// Start Camera
if (startCamBtn) {
  startCamBtn.addEventListener("click", async () => {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true });
      camera.srcObject = stream;
      camera.style.display = "block";
      console.log("Camera started successfully!");
    } catch (error) {
      console.error("Camera access denied or not available:", error);
      alert("Unable to access camera. Please allow permission or check your device.");
    }
  });
}

// Capture Photo
if (captureBtn) {
  captureBtn.addEventListener("click", () => {
    if (!stream) {
      alert("Please start the camera first!");
      return;
    }
    const context = canvas.getContext("2d");
    canvas.width = camera.videoWidth;
    canvas.height = camera.videoHeight;
    context.drawImage(camera, 0, 0, canvas.width, canvas.height);

    // Display captured image instead of live camera
    const capturedImage = new Image();
    capturedImage.src = canvas.toDataURL("image/png");
    camera.style.display = "none";
    canvas.style.display = "none"; // keep hidden or show if needed
    document.body.appendChild(capturedImage);
    capturedImage.classList.add("captured-photo");

    // Stop camera stream after capture
    stream.getTracks().forEach(track => track.stop());
  });
}

// Upload Photo Instead of Camera
if (uploadInput) {
  uploadInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const uploadedImg = new Image();
      uploadedImg.src = e.target.result;
      camera.style.display = "none";
      document.body.appendChild(uploadedImg);
      uploadedImg.classList.add("captured-photo");
    };
    reader.readAsDataURL(file);
  });
}

// ==== TRY-ON OVERLAYS ====
function toggleItem(itemId) {
  const item = document.getElementById(itemId);
  if (!item) return;
  item.style.display = (item.style.display === "none" || item.style.display === "") ? "block" : "none";
}

// ==== CLEAR ALL ====
function clearAll() {
  const overlays = document.querySelectorAll(".overlay");
  overlays.forEach(overlay => overlay.style.display = "none");
  const capturedPhotos = document.querySelectorAll(".captured-photo");
  capturedPhotos.forEach(photo => photo.remove());
  camera.style.display = "block";
  console.log("All items cleared.");
}

// ==== Add to Cart Functionality ====
document.addEventListener("DOMContentLoaded", () => {
  const cartButtons = document.querySelectorAll(".add-cart");

  cartButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      const productCard = e.target.closest(".trend-card");
      const name = productCard.querySelector("p").textContent;
      const price = productCard.querySelector(".price").textContent.replace("#", "");
      const image = productCard.querySelector("img").src;

      // Create an item object
      const item = { name, price, image };

      // Get existing cart from localStorage
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));

      // Notify user
      alert(`${name} has been added to your cart!`);

      // Redirect to cart.html
      window.location.href = "cart.html";
    });
  });
});

