// Lưu trữ giá trị ban đầu
const originalText = "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
const originalBackground = 'url("")';

// Hàm cập nhật ảnh xem trước
function updatePreview(event) {
    console.log("Sự kiện được kích hoạt!");
    
    const previewPic = event.target;
    console.log("Thông tin ảnh:", {
        alt: previewPic.alt,
        src: previewPic.src,
        dataset: previewPic.dataset
    });

    // Lấy phần tử hiển thị ảnh
    const imageDisplay = document.getElementById('image-display');
    
    // Cập nhật văn bản
    imageDisplay.textContent = previewPic.alt;
    
    // Cập nhật hình nền
    const previewUrl = previewPic.dataset.preview || previewPic.src;
    imageDisplay.style.backgroundImage = `url("${previewUrl}")`;
    imageDisplay.style.color = 'transparent';
    
    console.log("Đã cập nhật ảnh xem trước:", previewUrl);
}

// Hàm hoàn tác
function undoPreview() {
    console.log("Hoàn tác được kích hoạt!");
    
    const imageDisplay = document.getElementById('image-display');
    
    // Khôi phục về giá trị ban đầu
    imageDisplay.textContent = originalText;
    imageDisplay.style.backgroundImage = originalBackground;
    imageDisplay.style.color = '#666';
    
    console.log("Đã hoàn tác về trạng thái ban đầu");
}

// Thêm sự kiện khi trang được tải
document.addEventListener('DOMContentLoaded', function() {
    console.log("Trang đã được tải!");
    
    // Lấy tất cả các ảnh thumbnail
    const thumbnails = document.querySelectorAll('.thumbnail');
    console.log("Tìm thấy", thumbnails.length, "thumbnail");
    
    // Thêm sự kiện mouseover cho mỗi thumbnail
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('mouseover', updatePreview);
    });
    
    // Thêm sự kiện click cho nút hoàn tác
    const undoButton = document.getElementById('undo-btn');
    undoButton.addEventListener('click', undoPreview);
    
    console.log("Tất cả sự kiện đã được thêm!");
});