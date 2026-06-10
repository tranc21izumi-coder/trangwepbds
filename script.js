// Hàm mở bảng chi tiết (Popup Modal)
function openModal(modalId) {
    document.getElementById(modalId).classList.add('open');
}

// Hàm đóng bảng chi tiết khi click ra ngoài vùng nền đen
function closeModal(event, modalId) {
    // Nếu điểm click trúng vào chính vùng nền đen (chứ không phải nội dung bên trong)
    if (event.target.id === modalId) {
        document.getElementById(modalId).classList.remove('open');
    }
}
    // 1. Hiển thị modal lên
    modal.classList.add('open');

    // 2. Tự động lấy thông tin tên nhà và giá tiền có sẵn trong Modal đó
    const tenNha = modal.querySelector('h3') ? modal.querySelector('h3').innerText : "Căn hộ";
    
    // Tìm dòng chứa thông tin giá thuê trong các thẻ <p>
    let giaNha = "";
    const lines = modal.querySelectorAll('.modal-info-details p');
    lines.forEach(p => {
        if (p.innerText.includes("Giá thuê:") || p.innerText.includes("¥")) {
            giaNha = p.innerText.replace("Giá thuê:", "").trim();
        }
    });

    // Nếu không tìm thấy trong danh sách chi tiết, lấy tạm ngoài card
    if (!giaNha) giaNha = "Hikone";

    // 3. Tạo nội dung tin nhắn tự động soạn sẵn cho khách hàng
    const textNoiDung = `Chào Century 21 Izumi, tôi muốn nhận tư vấn về căn hộ: ${tenNha} (${giaNha}).`;
    
    // Mã hóa đoạn chữ trên thành định dạng link hợp lệ của Facebook
    const textMaHoa = encodeURIComponent(textNoiDung);

    // 4. Kiểm tra và chèn nút Messenger thông minh vào góc dưới phải
    const modalContent = modal.querySelector('.modal-content');
    
    if (modalContent) {
        // Xóa nút cũ đi nếu có để cập nhật thông tin chính xác của căn mới bấm vào
        const oldBtn = modalContent.querySelector('.modal-messenger-btn');
        if (oldBtn) oldBtn.remove();

        // Tạo nút mới với đường link chứa nội dung soạn sẵn
        // Lưu ý: Thay "nhaosaka" bằng tên Fanpage chính xác của bạn
        // Thay thế đoạn chứa thẻ <a> cũ bằng đoạn link m.me chuẩn này:
const messengerBtnHTML = `
    <a href="https://m.me/nhaosaka?text=${textMaHoa}" target="_blank" class="modal-messenger-btn">
        <i class="fa-brands fa-facebook-messenger"></i> Tôi cần Tư Vấn Căn Nhà Này
    </a>
`;
        
        // Chèn vào góc dưới cùng bên phải của modal-content
        modalContent.insertAdjacentHTML('beforeend', messengerBtnHTML);
    }


// Giữ nguyên hàm đóng modal cũ của bạn
function closeModal(event, modalId) {
    if (event) event.stopPropagation();
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('open');
document.addEventListener("DOMContentLoaded", function () {

    const searchBtn = document.getElementById("searchBtn");

    function checkFilters() {
        const selects = document.querySelectorAll(
            "#khu-vuc-tim-kiem select"
        );

        const checkboxes = document.querySelectorAll(
            "#khu-vuc-tim-kiem input[type='checkbox']"
        );

        let hasValue = false;

        selects.forEach(select => {
            if (select.value !== "") {
                hasValue = true;
            }
        });

        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                hasValue = true;
            }
        });

        searchBtn.disabled = !hasValue;
    }

    document.querySelectorAll(
        "#khu-vuc-tim-kiem select, #khu-vuc-tim-kiem input[type='checkbox']"
    ).forEach(element => {
        element.addEventListener("change", checkFilters);
    });

    checkFilters();
});

const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

particlesJS("particles-js", {
    particles: {
        number: {
            value: 60,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#7da8e6"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.6
        },

        size: {
            value: 4,
            random: true
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#7da8e6",
            opacity: 0.35,
            width: 1
        },

        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "bounce",
            bounce: true
        }
    },

    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: false
            },
            onclick: {
                enable: false
            }
        }
    },

    retina_detect: true
});
// --- QUẢN LÝ POPUP MODAL ---
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Khóa cuộn trang khi mở modal
    }
}

function closeModal(event, modalId) {
    // Chỉ đóng khi click ngoài vùng nội dung trắng
    if (event.target.classList.contains('modal')) {
        closeModalDirect(modalId);
    }
}

function closeModalDirect(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // Mở lại cuộn trang
    }
}
    // 4. Sự kiện khi click Tìm kiếm
    if (searchBtn) {
        searchBtn.addEventListener("click", function () {
            const result = {
                tinh: selectTinh.value,
                quan: selectQuan.value,
                ga: selectGa.value,
                rent_min: document.getElementById("rent_min").value,
                rent_max: document.getElementById("rent_max").value,
                layout_min: document.getElementById("layout_min").value,
                layout_max: document.getElementById("layout_max").value
            };
            alert("Hệ thống đang tìm kiếm theo bộ lọc: " + JSON.stringify(result));
        });
    }
// Hàm chuyển đổi ảnh riêng biệt cho hộp thoại Modal chi tiết
function moveModalSlide(containerId, direction) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const images = container.getElementsByClassName('modal-img');
    if (images.length <= 1) return; // Không cần chuyển nếu có 1 hình

    let activeIndex = -1;
    for (let i = 0; i < images.length; i++) {
        if (images[i].classList.contains('active')) {
            activeIndex = i;
            break;
        }
    }

    // Xóa trạng thái active của ảnh cũ
    images[activeIndex].classList.remove('active');

    // Tính vị trí ảnh tiếp theo theo vòng lặp tròn
    let nextIndex = activeIndex + direction;
    if (nextIndex >= images.length) {
        nextIndex = 0;
    } else if (nextIndex < 0) {
        nextIndex = images.length - 1;
    }

    // Kích hoạt hiển thị ảnh mới
    images[nextIndex].classList.add('active');
}

/* ==========================================================================
   FILE: script-modal.js (XỬ LÝ ĐÓNG MỞ POPUP VÀ SLIDESHOW ẢNH TRÊN TRANG CHỦ)
   ========================================================================== */

// 1. Hàm Mở Popup khi click vào Card nhà
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "flex"; // Hiển thị popup dạng flex để căn giữa màn hình
        document.body.style.overflow = "hidden"; // Khóa cuộn trang nền ở dưới
        
        // Reset slideshow về ảnh đầu tiên khi mới mở popup lên
        const slideContainer = modal.querySelector('.modal-slides');
        if (slideContainer) {
            slideContainer.dataset.currentIdx = 0;
            showModalImage(slideContainer, 0);
        }
    }
}

// 2. Hàm Đóng Popup trực tiếp bằng dấu X
function closeModalDirect(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; // Mở lại cuộn trang nền
    }
}

// 3. Hàm Đóng Popup khi click ra vùng xám bên ngoài
function closeModal(event, modalId) {
    const modal = document.getElementById(modalId);
    // Nếu điểm click trùng vào chính vùng nền modal (vùng xám bao quanh) thì đóng
    if (event.target === modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// 4. Hàm điều hướng ảnh (Bấm nút mũi tên Trái / Phải)
function moveModalSlide(containerId, direction) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const images = container.getElementsByClassName("modal-img");
    if (images.length === 0) return;

    // Lấy vị trí ảnh hiện tại (mặc định ban đầu nếu chưa có là 0)
    let currentIdx = parseInt(container.dataset.currentIdx || "0");

    // Tính toán vị trí ảnh tiếp theo
    currentIdx += direction;

    // Vòng lặp: Nếu vượt quá ảnh cuối thì về ảnh đầu, nếu lùi quá ảnh đầu thì tới ảnh cuối
    if (currentIdx >= images.length) {
        currentIdx = 0;
    } else if (currentIdx < 0) {
        currentIdx = images.length - 1;
    }

    // Lưu lại vị trí mới vào bộ nhớ tạm của container
    container.dataset.currentIdx = currentIdx;

    // Hiển thị ảnh tương ứng
    showModalImage(container, currentIdx);
}

// 5. Hàm phụ trách ẩn/hiển thị lớp active cho ảnh trong Slide
function showModalImage(container, targetIdx) {
    const images = container.getElementsByClassName("modal-img");
    for (let i = 0; i < images.length; i++) {
        images[i].classList.remove("active");
        images[i].style.display = "none"; // Ẩn các ảnh khác đi
    }
    
    if (images[targetIdx]) {
        images[targetIdx].classList.add("active");
        images[targetIdx].style.display = "block"; // Hiển thị ảnh được chọn
    }
}

// 6. TÍNH NĂNG BỔ TRỢ: Vuốt màn hình (Swipe) trên điện thoại
document.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll('.modal-slideshow-wrapper').forEach(wrapper => {
        let touchStartX = 0;
        let touchEndX = 0;
        const container = wrapper.querySelector('.modal-slides');
        
        if (!container) return;

        wrapper.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        wrapper.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            const swipeDistance = touchEndX - touchStartX;
            
            // Nếu vuốt sang trái từ phải qua (xem ảnh tiếp theo)
            if (swipeDistance < -50) {
                moveModalSlide(container.id, 1);
            }
            // Nếu vuốt sang phải từ trái qua (xem ảnh trước đó)
            if (swipeDistance > 50) {
                moveModalSlide(container.id, -1);
            }
        }, { passive: true });
    });
});


/* ==========================================================================
   QUẢN LÝ CAPTCHA TỰ ĐỘNG ĐỔI SỐ KHI NHẬP SAI (ĐOẠN DUY NHẤT GIỮ LẠI)
   ========================================================================== */
(function() {
    let correctResult = 0;

    // Hàm sinh phép tính ngẫu nhiên
    function generateCaptcha() {
        const num1 = Math.floor(Math.random() * 9) + 1; // Số ngẫu nhiên từ 1 đến 9
        const num2 = Math.floor(Math.random() * 9) + 1;
        correctResult = num1 + num2;

        const txtElement = document.getElementById('captchaText');
        if (txtElement) {
            txtElement.innerText = num1 + " + " + num2 + " =";
        }
    }

    // Hàm kiểm tra kết quả khi bấm nút "Gửi Ngay"
    window.validateCaptcha = function(event) {
        event.preventDefault(); // Chặn hành vi tải lại trang mặc định để check kết quả
        
        const inputElement = document.getElementById('captchaInput');
        const userInput = parseInt(inputElement.value.trim(), 10);

        if (userInput === correctResult) {
            alert("お問い合わせが送信されました。ありがとうございます！ (Yêu cầu của bạn đã gửi thành công!)");
            
            // Tìm form chính và thực hiện submit gửi toàn bộ dữ liệu đi thật
            const mainForm = document.getElementById('jpContactForm');
            if (mainForm) {
                mainForm.submit(); 
            }
            return true;
        } else {
            alert("計算結果が正しくありません。もう一度お試しください! (Sai rồi! Hệ thống sẽ tự động đổi phép tính mới.)");
            
            inputElement.value = ""; // Xóa dữ liệu cũ người dùng gõ sai
            generateCaptcha();       // Tự động đổi số ngẫu nhiên khác
            inputElement.focus();    // Đưa con trỏ chuột quay lại ô nhập liệu luôn
            
            return false;
        }
    };

    // Chạy kích hoạt hiển thị phép tính ngay khi trang web sẵn sàng
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", generateCaptcha);
    } else {
        generateCaptcha();
    }
})();
// chống spam submit nhanh
let lastSubmitTime = 0;

function validateCaptcha(event) {
    event.preventDefault();

    const now = Date.now();
    if (now - lastSubmitTime < 5000) {
        alert("Vui lòng đợi 5 giây trước khi gửi lại!");
        return false;
    }

    lastSubmitTime = now;

    ...
}
if (document.querySelector('[name="website"]').value !== "") {
    return false; // bot
}
document.addEventListener("DOMContentLoaded", function () {
    const popup = document.getElementById("global-popup");
    const thumbs = document.querySelectorAll(".property-thumb");

    if (!popup) {
        console.error("Hệ thống chưa tìm thấy thẻ #global-popup ở cuối trang.");
        return;
    }

    thumbs.forEach(thumb => {
        thumb.addEventListener("mouseenter", function () {
            const card = thumb.closest(".property-card");
            if (!card) return;
            
            // 1. Trích xuất thông tin động từ form HTML giữ nguyên của bạn
            const nameEl = card.querySelector(".property-name");
            const priceEl = card.querySelector(".property-price span");
            const linkEl = card.querySelector(".btn-view-house");

            const name = nameEl ? nameEl.textContent.trim() : "Căn hộ";
            const price = priceEl ? priceEl.textContent.trim() : "0円";
            const link = linkEl ? linkEl.getAttribute("href") : "#";
            
            // 2. Duyệt bảng trích xuất thông tin chi tiết phòng
            let address = "", station = "", layout = "", year = "";
            const rows = card.querySelectorAll(".property-table tr");
            
            rows.forEach(row => {
                const thText = row.querySelector("th")?.textContent.trim();
                const tdText = row.querySelector("td")?.textContent.trim();
                
                if (thText === "所在地") address = tdText;
                if (thText === "最寄駅") station = tdText;
                if (thText === "間取り") layout = tdText;
                if (thText === "築年数") year = tdText;
            });

            // 3. Phân tách chuỗi danh sách ảnh phụ
            const imagesAttr = thumb.getAttribute("data-images");
            let images = [];
            if (imagesAttr && imagesAttr.trim() !== "") {
                images = imagesAttr.split(",");
            } else {
                images = [thumb.querySelector("img").src];
            }

            // 4. Cập nhật dữ liệu vào cấu trúc hiển thị của Popup
            document.getElementById("popup-name").textContent = name;
            document.getElementById("popup-price").textContent = price;
            document.getElementById("popup-address").textContent = address;
            document.getElementById("popup-station").textContent = station;
            document.getElementById("popup-layout").textContent = layout;
            document.getElementById("popup-year").textContent = year;
            
            const mainLinkBtn = document.getElementById("popup-link");
            if (mainLinkBtn) mainLinkBtn.setAttribute("href", link);

            // 5. Cập nhật hiển thị ảnh chính và ảnh phụ dạng slider
            const mainImg = document.getElementById("popup-main-img");
            if (mainImg) mainImg.src = images[0].trim();

            const thumbSlider = document.getElementById("popup-thumb-slider");
            if (thumbSlider) {
                thumbSlider.innerHTML = ""; 
                images.forEach((imgUrl, index) => {
                    const imgThumb = document.createElement("img");
                    imgThumb.src = imgUrl.trim();
                    imgThumb.classList.add("thumb-item");
                    if (index === 0) imgThumb.classList.add("active");

                    imgThumb.addEventListener("click", function () {
                        if (mainImg) mainImg.src = this.src;
                        thumbSlider.querySelectorAll(".thumb-item").forEach(t => t.classList.remove("active"));
                        this.classList.add("active");
                    });
                    thumbSlider.appendChild(imgThumb);
                });
            }

            // 6. Tích hợp tính năng tự động soạn tin nhắn Messenger của hệ thống
            const textNoiDung = `Chào Century 21 Izumi, tôi muốn nhận tư vấn về căn hộ: ${name} (Giá thuê: ${price}).`;
            const textMaHoa = encodeURIComponent(textNoiDung);
            
            // Tìm hoặc tự động tạo nút gửi tin nhắn nhanh trong vùng popup-info
            const popupInfo = popup.querySelector(".popup-info");
            if (popupInfo) {
                const oldBtn = popupInfo.querySelector(".modal-messenger-btn");
                if (oldBtn) oldBtn.remove();

                const messengerBtnHTML = `
                    <a href="https://m.me/nhaosaka?text=${textMaHoa}" target="_blank" class="modal-messenger-btn" style="display: block; text-align: center; background: #0084ff; color: #fff; padding: 10px; border-radius: 6px; text-decoration: none; margin-top: 10px; font-weight: bold;">
                        <i class="fa-brands fa-facebook-messenger"></i> Tôi cần Tư Vấn Căn Nhà Này
                    </a>
                `;
                popupInfo.insertAdjacentHTML('beforeend', messengerBtnHTML);
            }

            // 7. Đồng bộ cơ chế hiển thị hiển thị (Hỗ trợ cả class .show và style.display)
            popup.classList.add("show");
            popup.style.display = "flex";
            document.body.style.overflow = 'hidden'; // Khóa cuộn trang nền tương tự openModal
        });
    });

    // Ẩn popup khi chuột rời khỏi vùng nội dung chi tiết
    popup.addEventListener("mouseleave", function () {
        popup.classList.remove("show");
        popup.style.display = "none";
        document.body.style.overflow = ''; // Trả lại trạng thái cuộn trang
    });
});
// Thay thế toàn bộ đoạn code xử lý click mở popup bằng đoạn này:
document.addEventListener("click", function (event) {
    // Tìm xem điểm click có nằm trong khối .property-thumb hay không
    const thumb = event.target.closest(".property-thumb");
    
    // Nếu click vào đúng vùng ảnh
    if (thumb) {
        event.preventDefault(); // Chặn đứng việc nhảy trang (nếu ảnh nằm trong thẻ <a>)
        event.stopPropagation(); // Ngăn chặn xung đột với các hàm mở modal khác

        const popup = document.getElementById("global-popup");
        if (!popup) {
            console.error("LỖI: Trình duyệt không tìm thấy khung HTML `#global-popup` ở cuối trang!");
            alert("Lỗi hệ thống: Thiếu khung hiển thị Popup. Hãy kiểm tra lại HTML cuối trang!");
            return;
        }

        const card = thumb.closest(".property-card");
        if (!card) return;
        
        // 1. Trích xuất thông tin
        const name = card.querySelector(".property-name")?.textContent.trim() || "Căn hộ";
        const price = card.querySelector(".property-price span")?.textContent.trim() || "0円";
        
        let address = "", station = "", layout = "", year = "";
        const rows = card.querySelectorAll(".property-table tr");
        rows.forEach(row => {
            const thText = row.querySelector("th")?.textContent.trim();
            const tdText = row.querySelector("td")?.textContent.trim();
            if (thText === "所在地") address = tdText;
            if (thText === "最寄駅") station = tdText;
            if (thText === "間取り") layout = tdText;
            if (thText === "築年数") year = tdText;
        });

        // 2. Phân tách danh sách ảnh
        const imagesAttr = thumb.getAttribute("data-images");
        let images = imagesAttr ? imagesAttr.split(",") : [thumb.querySelector("img").src];

        // 3. Đổ dữ liệu vào bảng popup
        document.getElementById("popup-name").textContent = name;
        document.getElementById("popup-price").textContent = price;
        document.getElementById("popup-address").textContent = address;
        document.getElementById("popup-station").textContent = station;
        document.getElementById("popup-layout").textContent = layout;
        document.getElementById("popup-year").textContent = year;

        // 4. Hiển thị ảnh lớn
        const mainImg = document.getElementById("popup-main-img");
        if (mainImg) mainImg.src = images[0].trim();

        // 5. Sinh danh sách ảnh nhỏ slider
        const thumbSlider = document.getElementById("popup-thumb-slider");
        if (thumbSlider) {
            thumbSlider.innerHTML = ""; 
            images.forEach((imgUrl, index) => {
                const imgThumb = document.createElement("img");
                imgThumb.src = imgUrl.trim();
                imgThumb.classList.add("thumb-item");
                if (index === 0) imgThumb.classList.add("active");

                imgThumb.addEventListener("click", function (e) {
                    e.stopPropagation();
                    if (mainImg) mainImg.src = this.src;
                    thumbSlider.querySelectorAll(".thumb-item").forEach(t => t.classList.remove("active"));
                    this.classList.add("active");
                });
                thumbSlider.appendChild(imgThumb);
            });
        }

        // 6. Kích hoạt hiện popup lên giữa màn hình
        popup.classList.add("show");
        popup.style.setProperty("display", "flex", "important"); // Ép buộc hiển thị đè CSS khác
        document.body.style.overflow = 'hidden'; 
    }
});

// Logic đóng popup khi bấm nút X hoặc click ra ngoài vùng trắng
document.addEventListener("click", function (event) {
    const popup = document.getElementById("global-popup");
    if (!popup || !popup.classList.contains("show")) return;

    if (event.target.id === "close-popup-btn" || event.target === popup) {
        popup.classList.remove("show");
        popup.style.setProperty("display", "none", "important");
        document.body.style.overflow = '';
    }
});