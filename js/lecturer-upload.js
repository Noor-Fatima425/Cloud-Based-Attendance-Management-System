import { auth } from "../js/firebase.js";

const BASE_URL = "https://attendance-backend-qj36.onrender.com";

/* =========================
   LOAD COURSES
========================= */

async function loadCourses() {

  try {

    const res = await fetch(`${BASE_URL}/courses`);

    const courses = await res.json();

    const dropdown = document.getElementById("course");

    dropdown.innerHTML =
      `<option value="">-- Select Course --</option>`;

    courses.forEach(c => {

      const option = document.createElement("option");

      option.value = c.id;   // courseId

      option.textContent =
        `${c.name} (${c.id})`;

      dropdown.appendChild(option);

    });

  }

  catch (err) {

    console.error("Failed to load courses", err);

  }

}

document.addEventListener("DOMContentLoaded", loadCourses);

async function isImageBlurry(file) {

  return new Promise((resolve, reject) => {

    const img = new Image();

    const url = URL.createObjectURL(file);

    img.onload = () => {

      const maxDim = 300;

      let width = img.width;

      let height = img.height;

      if (width > maxDim || height > maxDim) {

        const scale = maxDim / Math.max(width, height);

        width = Math.round(width * scale);

        height = Math.round(height * scale);

      }

      const canvas = document.createElement("canvas");

      canvas.width = width;

      canvas.height = height;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(img, 0, 0, width, height);

      URL.revokeObjectURL(url);

      const imageData = ctx.getImageData(0, 0, width, height).data;

      const gray = new Float32Array(width * height);

      for (let i = 0, j = 0; i < imageData.length; i += 4, j++) {

        gray[j] = 0.299 * imageData[i] + 0.587 * imageData[i + 1] + 0.114 * imageData[i + 2];

      }

      let sum = 0;

      let sumSq = 0;

      let count = 0;

      for (let y = 1; y < height - 1; y++) {

        for (let x = 1; x < width - 1; x++) {

          const idx = y * width + x;

          const value =

            gray[idx - 1] +

            gray[idx + 1] +

            gray[idx - width] +

            gray[idx + width] -

            4 * gray[idx];

          sum += value;

          sumSq += value * value;

          count += 1;

        }

      }

      const mean = sum / count;

      const variance = sumSq / count - mean * mean;

      resolve(variance < 50);

    };

    img.onerror = () => {

      URL.revokeObjectURL(url);

      reject(new Error("Unable to load image for blur detection"));

    };

    img.src = url;

  });

}


/* =========================
   UPLOAD MULTIPLE PHOTOS
========================= */

window.uploadClassPhoto = async function () {

  const branch =
    document.getElementById("branch").value;

  const academicYear =
    document.getElementById("academicYear").value;

  const year =
    document.getElementById("year").value;

  const semester =
    document.getElementById("semester").value;

  const courseId =
    document.getElementById("course").value;

  const files =
    document.getElementById("photo").files;


  /* validation */

  if (
    !branch ||
    !academicYear ||
    !year ||
    !semester ||
    !courseId ||
    files.length === 0
  ) {

    alert("Please fill all fields and select images");

    return;

  }


  const user = auth.currentUser;

  if (!user) {

    alert("You are not logged in");

    return;

  }


  const formData = new FormData();


  /* form fields */

  formData.append("lecturerUid", user.uid);

  formData.append("branch", branch);

  formData.append("academicYear", academicYear);

  formData.append("year", year);

  formData.append("semester", semester);

  formData.append("course", courseId); // backend expects course


  /* multiple images */

  for (let i = 0; i < files.length; i++) {

    const blurry = await isImageBlurry(files[i]);

    if (blurry) {

      alert("Blurry class photo. Please choose a clearer photo and try again.");

      return;

    }

    formData.append(
      "photo",   // MUST match multer field name
      files[i]
    );

  }


  try {

    console.log("Uploading images...");


    const response = await fetch(

      `${BASE_URL}/upload-class-photo`,

      {

        method: "POST",

        body: formData

      }

    );


    const data = await response.json();


    if (!response.ok) {

      alert(
        data.error ||
        data.details ||
        "Upload failed"
      );

      return;

    }


    if (
      data.warnings &&
      data.warnings.length > 0
    ) {

      alert(

        "⚠ Some issues:\n\n" +

        data.warnings.join("\n")

      );

    }


    alert(

      `Uploaded ${files.length} image(s) successfully`

    );


    /* clear input */

    document.getElementById("photo").value = "";


  }

  catch (err) {

    console.error(

      "UPLOAD ERROR:",
      err
    );

    alert("Server error");

  }

};