// FILE: result-filter.js (Đọc tham số URL và lọc nhà thực tế theo cấu trúc Tòa nhà > Phòng kiểu SUUMO)

window.addEventListener("DOMContentLoaded", function() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // 1. Phân tích bóc tách các thông số điều kiện từ URL gửi sang
    const filterTinh = urlParams.get('tinh') || "";
    const filterQuan = urlParams.get('quan') || "";
    const filterGa = urlParams.get('ga') || "";
    const rentMin = parseFloat(urlParams.get('rent_min')) || 0;
    const rentMax = parseFloat(urlParams.get('rent_max')) || Infinity;
    const layoutMinStr = urlParams.get('layout_min') || "";
    const layoutMaxStr = urlParams.get('layout_max') || "";

    const checkNoGuarantor = urlParams.get('no_guarantor') === "true";
    const checkZeroKey = urlParams.get('zero_key') === "true";
    const checkBathToilet = urlParams.get('bath_toilet') === "true";
    const checkWifiFree = urlParams.get('wifi_free') === "true";
    const checkAutoLock = urlParams.get('auto_lock') === "true";
    const checkWashingMachine = urlParams.get('washing_machine') === "true";

    // 2. Vẽ giao diện các thẻ "Tag" thông báo điều kiện đã chọn lên đầu trang
    const tagContainer = document.getElementById("selected-conditions-list");
    if (tagContainer) {
        tagContainer.innerHTML = ""; // Xóa dữ liệu cũ nếu có
        if(filterTinh) tagContainer.innerHTML += `<span class="tag">Khu vực: ${filterTinh.toUpperCase()}</span>`;
        if(filterQuan) tagContainer.innerHTML += `<span class="tag">Quận: ${filterQuan}</span>`;
        if(filterGa) tagContainer.innerHTML += `<span class="tag">Ga: ${filterGa}</span>`;
        if(rentMin || rentMax !== Infinity) tagContainer.innerHTML += `<span class="tag">Giá: ${rentMin}万 ~ ${rentMax === Infinity ? 'K giới hạn' : rentMax + '万'}</span>`;
        if(layoutMinStr || layoutMaxStr) tagContainer.innerHTML += `<span class="tag">Kiểu: ${layoutMinStr || '--'} ~ ${layoutMaxStr || '--'}</span>`;
        if(checkNoGuarantor) tagContainer.innerHTML += `<span class="tag tag-amenity">✓ Không người bảo lãnh</span>`;
        if(checkZeroKey) tagContainer.innerHTML += `<span class="tag tag-amenity">✓ Không cọc/lễ</span>`;
        if(checkBathToilet) tagContainer.innerHTML += `<span class="tag tag-amenity">✓ Toilet riêng</span>`;
        if(checkWifiFree) tagContainer.innerHTML += `<span class="tag tag-amenity">✓ Wifi miễn phí</span>`;
        if(checkAutoLock) tagContainer.innerHTML += `<span class="tag tag-amenity">✓ Có thang máy</span>`;
        if(checkWashingMachine) tagContainer.innerHTML += `<span class="tag tag-amenity">✓ Máy giặt</span>`;
        if(tagContainer.innerHTML === "") tagContainer.innerHTML = "<span>Hiển thị toàn bộ danh sách</span>";
    }

    // 3. Quy ước mảng thứ tự độ rộng các kiểu nhà Nhật Bản
    const layoutOrder = ["1R", "1K", "1DK", "1LDK", "2K", "2DK", "2LDK", "3K", "3DK", "3LDK"];
    const idxMin = layoutMinStr ? layoutOrder.indexOf(layoutMinStr) : 0;
    const idxMax = layoutMaxStr ? layoutOrder.indexOf(layoutMaxStr) : Infinity;

    // 4. Quét qua toàn bộ khối Tòa nhà lớn đang có trên trang kết quả
    const buildingCards = document.querySelectorAll(".suumo-building-card");
    let countTotalRoomsVisible = 0; // Đếm tổng số phòng hiển thị thực tế
    let countBuildingsVisible = 0;   // Đếm số tòa nhà hiển thị thực tế

    buildingCards.forEach(buildingCard => {
        // Lấy thông tin chung của tòa nhà (Tỉnh, Quận, Ga) đặt tại thẻ cha
        const bTinh = buildingCard.getAttribute("data-tinh") || "";
        const bQuan = buildingCard.getAttribute("data-quan") || "";
        const bGa = buildingCard.getAttribute("data-ga") || "";

        // Kiểm tra xem tòa nhà có khớp vùng địa lý không trước khi check sâu vào phòng
        const matchTinh = !filterTinh || bTinh.toLowerCase().includes(filterTinh.toLowerCase());
        const matchQuan = !filterQuan || bQuan.toLowerCase().includes(filterQuan.toLowerCase());
        const matchGa = !filterGa || bGa.toLowerCase().includes(filterGa.toLowerCase());

        // Lấy toàn bộ các hàng phòng (tr) trong bảng của tòa nhà này
        const roomRows = buildingCard.querySelectorAll(".suumo-rooms-table tbody tr");
        let visibleRoomsInBuilding = 0;

        roomRows.forEach(row => {
            // Lấy thông số chi tiết của riêng từng phòng qua attribute ở thẻ <tr>
            const rPrice = parseFloat(row.getAttribute("data-price")) || 0;
            const rLayout = row.getAttribute("data-layout") || "";
            const idxCardLayout = layoutOrder.indexOf(rLayout);

            const rNoGuarantor = row.getAttribute("data-no-guarantor") === "true";
            const rZeroKey = row.getAttribute("data-zero-key") === "true";
            const rBathToilet = row.getAttribute("data-bath-toilet") === "true";
            const rWifiFree = row.getAttribute("data-wifi-free") === "true";
            const rAutoLock = row.getAttribute("data-auto-lock") === "true";
            const rWashingMachine = row.getAttribute("data-washing-machine") === "true";

            // Thuật toán so khớp điều kiện phòng
            const matchPrice = rPrice >= rentMin && rPrice <= rentMax;
            const matchLayout = (idxCardLayout >= idxMin) && (idxMax === Infinity || idxCardLayout <= idxMax);

            const matchNoGuarantor = !checkNoGuarantor || rNoGuarantor === true;
            const matchZeroKey = !checkZeroKey || rZeroKey === true;
            const matchBathToilet = !checkBathToilet || rBathToilet === true;
            const matchWifiFree = !checkWifiFree || rWifiFree === true;
            const matchAutoLock = !checkAutoLock || rAutoLock === true;
            const matchWashingMachine = !checkWashingMachine || rWashingMachine === true;

            // Phòng hợp lệ khi khớp cả vị trí tòa nhà lẫn thông số phòng
            if (matchTinh && matchQuan && matchGa && matchPrice && matchLayout &&
                matchNoGuarantor && matchZeroKey && matchBathToilet && 
                matchWifiFree && matchAutoLock && matchWashingMachine) {
                row.style.display = ""; // Hiện hàng phòng này (mặc định table-row)
                visibleRoomsInBuilding++;
                countTotalRoomsVisible++;
            } else {
                row.style.display = "none"; // Ẩn hàng phòng này
            }
        });

        // 5. Kết luận ẩn hay hiện cả Tòa nhà lớn
        if (visibleRoomsInBuilding > 0) {
            buildingCard.style.display = "block"; // Còn phòng trống đạt điều kiện -> Hiện tòa nhà
            countBuildingsVisible++;
            
            // Ẩn/Hiện phần tiêu đề bảng (thead) tùy theo trạng thái
            const tableHead = buildingCard.querySelector(".suumo-rooms-table thead");
            if (tableHead) tableHead.style.display = "";
        } else {
            buildingCard.style.display = "none"; // Không có phòng nào thỏa mãn -> Ẩn sạch tòa nhà
        }
    });

    // 6. Cập nhật số lượng đếm kết quả tìm thấy lên màn hình hiển thị
    const countEl = document.getElementById("match-count");
    if (countEl) {
        // Hiển thị dạng: X tòa nhà (Y phòng) giống hệt SUUMO
        countEl.innerHTML = `<strong>${countBuildingsVisible}</strong> tòa nhà (<strong>${countTotalRoomsVisible}</strong> phòng)`;
    }

    // Hiển thị thông báo nếu lọc hết sạch và không tìm được căn nào
    const containerEl = document.getElementById("suumo-property-list");
    if (countBuildingsVisible === 0 && containerEl) {
        containerEl.innerHTML = `<div style="text-align: center; padding: 5px 0; color: #ff3300; width: 100%; font-size: 16px; font-weight: bold; clear: both;"><i class="fa-solid fa-circle-exclamation"></i> Rất tiếc! Không tìm thấy căn nhà nào thỏa mãn bộ điều kiện bạn lọc. Bạn hãy thử chọn lại nhé!</div>`;
    }
});