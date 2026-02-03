let booksId = [];
let booksName = [];
let bookStatus = [];

const statusMap = {
    1: "Hỏng nhẹ",
    2: "Hỏng nặng",
    3: "Cần sửa gấp",
    4: "Đã sửa xong",
    5: "Loại bỏ"
};

let bookCount = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

if (bookCount > 0) {
    for (let i = 0; i < bookCount; i++) {
        let id = prompt(`Mã sách thứ ${i + 1}:`);
        let name = prompt(`Tên sách thứ ${i + 1}:`);
        let statusChoice = prompt(`Tình trạng (1-Hỏng nhẹ, 2-Hỏng nặng, 3-Cần sửa gấp):`);
        
        booksId.push(id);
        booksName.push(name);
        bookStatus.push(statusMap[statusChoice] || "Chưa xác định");
    }

    console.log("--- Danh sách sách hiện tại ---");
    for (let i = 0; i < booksId.length; i++) {
        console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
    }

    let action;
    do {
        action = prompt("Bạn muốn làm gì? \n1: Sửa trạng thái \n2: Loại bỏ sách \n0: Thoát và in báo cáo");

        if (action === "1") {
            let searchId = prompt("Nhập mã sách cần sửa:");
            let foundIndex = -1;
            for (let i = 0; i < booksId.length; i++) {
                if (booksId[i] === searchId) {
                    foundIndex = i;
                    break;
                }
            }

            if (foundIndex !== -1) {
                let newStatus = prompt("Chọn trạng thái mới (1-5): \n1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp, 4: Đã sửa xong, 5: Loại bỏ");
                bookStatus[foundIndex] = statusMap[newStatus];
                console.log(`Cập nhật thành công sách ${searchId}`);
            } else {
                console.log("Không tìm thấy mã sách này!");
            }

        } else if (action === "2") {
            let removeId = prompt("Nhập mã sách cần xóa:");
            let removeIndex = -1;
            for (let i = 0; i < booksId.length; i++) {
                if (booksId[i] === removeId) {
                    removeIndex = i;
                    break;
                }
            }

            if (removeIndex !== -1) {
                booksId.splice(removeIndex, 1);
                booksName.splice(removeIndex, 1);
                bookStatus.splice(removeIndex, 1);
                console.log(`Đã xóa sách ${removeId} khỏi danh sách.`);
            } else {
                console.log("Không tìm thấy mã sách để xóa!");
            }
        }
        if (action !== "0") {
            console.log("--- Danh sách cập nhật ---");
            for (let i = 0; i < booksId.length; i++) {
                console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
            }
        }

    } while (action !== "0");

    let fixedCount = 0;
    let removedStatusCount = 0;
    for (let status of bookStatus) {
        if (status === "Đã sửa xong") fixedCount++;
        if (status === "Loại bỏ") removedStatusCount++;
    }

    console.log("--- BÁO CÁO CUỐI CÙNG ---");
    console.log(`Tổng số sách còn lại: ${booksId.length}`);
    console.log(`Số sách đã "Đã sửa xong": ${fixedCount}`);
    console.log(`Số sách "Loại bỏ": ${removedStatusCount}`);

} else {
    console.log("Số lượng không hợp lệ.");
}