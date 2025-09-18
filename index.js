const fileInput = document.getElementById("fileInput");
const generateBtn = document.getElementById("generateBtn");
const resultBox = document.getElementById("resultBox");
const resultImg = document.getElementById("resultImg");
const downloadBtn = document.getElementById("downloadBtn");

generateBtn.addEventListener("click", async () => {
  const file = fileInput.files[0];
  if (!file) {
    alert("Pilih foto dulu!");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch("https://api.sxtream.xyz/maker/figure", {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      alert("Gagal membuat gambar!");
      return;
    }

    // API akan kembalikan gambar (blob)
    const blob = await response.blob();
    const imageUrl = URL.createObjectURL(blob);

    resultImg.src = imageUrl;
    downloadBtn.href = imageUrl;
    resultBox.style.display = "block";
  } catch (err) {
    console.error(err);
    alert("Terjadi error saat generate gambar!");
  }
});
