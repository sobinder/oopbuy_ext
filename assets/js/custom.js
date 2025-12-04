// ________ Script for Toggle
$(document).ready(function () {
  $(".flip_btn").click(function () {
    $(this).toggleClass("is_active");
    $(".flip-content").slideToggle("slow");
  });

  // ____________ Script for popup
  $(".template-popup").click(function () {
    $(".add-popup").fadeIn(500);
  });
  $(".closeing").click(function () {
    $(".popup").fadeOut(500);
  });
  $(".closed").click(function () {
    chrome.storage.local.set({ permissions: "disable" });
    $(".popup").fadeOut(500);
  });
  chrome.storage.local.get(["permissions"], function (result) {
    console.log(result);
    if (typeof result.permissions !== undefined || result.permissions == "")
      $(".terms-popup").hide();
  });
});
