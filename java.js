/*!
Swaying photo gallery - scroll event
Created on AUGUST 29, 2023
Copyright (c) 2023 by Wakana Y.K. (https://codepen.io/wakana-k/pen/WNLrWMm)
*/
/*
Related works : 
Portforio design @wakana-k - https://codepen.io/wakana-k/pen/BaxKKvE
Swaying photo gallery - hover event @wakana-k - https://codepen.io/wakana-k/pen/oNJxbPw
*/
"use strict";
(function () {
    window.onload = () => {
        const obj = document.querySelector("#gallery");

        function animStart() {
            // Xóa class để reset animation
            obj.classList.remove("active");
            // Force reflow để trình duyệt hiểu là class bị gỡ
            void obj.offsetWidth;
            // Thêm lại class để animation chạy từ đầu
            obj.classList.add("active");
        }

        // Gọi ngay lần đầu
        animStart();

        // Cứ 5 giây lặp lại
        setInterval(animStart, 5000);
    };
})();