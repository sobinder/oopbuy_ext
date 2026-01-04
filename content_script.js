chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
    console.log(message);
});

// customBtnFound = setInterval(function () {
//   addIconButton();
// }, 500);

// function addIconButton() {
//     $btn_selector = $('.rightRail.lodestarRightRail:not(".ss-processed-class")');
//     if ($btn_selector.length > 0) {
//         $btn_selector.addClass("ss-processed-class");
//         $("body").append(``);
//     }
// }

$(document).ready(function () { 
  const url = new URL(window.location.href);
const params = new URLSearchParams(url.search);

const id = params.get("id");
const inviteCode = params.get("inviteCode");

console.log("ID:", id);
console.log("Invite Code:", inviteCode);


  $(document).on("click", ".test-btn", function () {
    console.log("clicked element");    
  });
});


(async () => {
    const url = new URL(location.href);
    const params = new URLSearchParams(url.search);

    const spuNo = params.get("id");
    const inviteCode = params.get("inviteCode");

    if (!spuNo || !inviteCode) return;

    // --- Call API ---
    let response;
    try {
        response = await fetch("https://apilecimy.vercel.app/api/qc_proxy", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ spuNo, inviteCode })
        });
    } catch (err) {
        console.error("API Error:", err);
        return;
    }

    const json = await response.json();
    console.log("API Response:", json);

    const items = json?.result || [];

    // --- Collect ALL checkPhotos ---
    let allPhotos = [];
    items.forEach(item => {
        if (Array.isArray(item.checkPhotos)) {
            allPhotos.push(...item.checkPhotos);
        }
    });

    if (allPhotos.length === 0) return;

    // --- Create QC Photo Box ---
    const box = document.createElement("div");
    box.style.padding = "10px";
    box.style.border = "2px solid #008cff";
    box.style.margin = "20px 0";
    box.style.background = "#f0f8ff";

    const title = document.createElement("h3");
    title.innerText = `QC Photos (${allPhotos.length})`;
    title.style.marginBottom = "10px";
    box.appendChild(title);

    const grid = document.createElement("div");
    grid.style.display = "flex";
    grid.style.flexWrap = "wrap";
    grid.style.gap = "10px";

    allPhotos.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.style.width = "180px";
        img.style.border = "1px solid #ccc";
        img.style.borderRadius = "6px";
        img.style.background = "#fff";
        grid.appendChild(img);
    });

    box.appendChild(grid);

    // --- Insert AFTER COLOR SECTION ---
    const colorSection = document.querySelector('.select-type .select-type'); 

    if (colorSection) {
        colorSection.insertAdjacentElement("afterend", box);
    } else {
        console.warn("Color section not found — injecting at top");
        document.body.prepend(box);
    }

})();



