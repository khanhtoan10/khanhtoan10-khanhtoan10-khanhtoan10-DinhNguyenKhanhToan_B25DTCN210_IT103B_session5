let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let readerCount = parseInt(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

if (readerCount > 0) {
    for (let i = 0; i < readerCount; i++) {
        console.log(`--- Nhập thông tin bạn đọc thứ ${i + 1} ---`);
        
        let cardId;
        while (true) {
            cardId = prompt("Mã thẻ bạn đọc (duy nhất):");
            if (cardId && !readerCardIds.includes(cardId)) break;
            alert("Mã thẻ không được để trống và không được trùng lặp!");
        }

        let name = prompt(`Tên bạn đọc (Mã ${cardId}):`);
        let bookCodes = prompt("Chuỗi mã sách đang mượn (cách nhau bởi dấu phẩy):");
        let days = parseInt(prompt("Số ngày quá hạn (>= 0):"));

        readerCardIds.push(cardId);
        readerNames.push(name);
        borrowedBookCodes.push(bookCodes);
        overdueDays.push(days);
    }

    let highOverdueCount = 0;
    for (let days of overdueDays) {
        if (days >= 10) highOverdueCount++;
    }

    let specificReaders = [];
    for (let i = 0; i < borrowedBookCodes.length; i++) {
        let codes = borrowedBookCodes[i];
        if (codes.includes("JS") && codes.includes("PYT")) {
            specificReaders.push(readerCardIds[i]);
        }
    }

    let maxIndex = 0;
    for (let i = 1; i < overdueDays.length; i++) {
        if (overdueDays[i] > overdueDays[maxIndex]) {
            maxIndex = i;
        }
    }

    let warningCount = 0;
    for (let days of overdueDays) {
        if (days >= 7) warningCount++;
    }

    console.log("--- BÁO CÁO TÌNH HÌNH QUÁ HẠN ---");
    console.log(`Tổng số bạn đọc quá hạn >= 10 ngày: ${highOverdueCount} người`);
    console.log(`Các bạn đọc đang mượn cả sách JS* và PYT*: ${specificReaders.length > 0 ? specificReaders.join(", ") : "Không có"}`);
    console.log(`Bạn đọc có số ngày quá hạn cao nhất: ${readerNames[maxIndex]} (${overdueDays[maxIndex]} ngày)`);

    if (warningCount === 0) {
        console.log("Tình hình trả sách hôm nay khá tốt!");
    } else if (warningCount >= 1 && warningCount <= 4) {
        console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
    } else {
        console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
    }

} else {
    console.log("Không có dữ liệu để xử lý.");
}