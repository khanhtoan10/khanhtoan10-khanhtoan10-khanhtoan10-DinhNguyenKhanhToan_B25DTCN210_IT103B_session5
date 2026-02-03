let lateBooks = [];

let bookCount = parseInt(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?"));

if (bookCount > 0) {
    for (let i = 1; i <= bookCount; i++) {
        let bookTitle = prompt(`Nhập tên cuốn sách bị trả muộn thứ ${i}:`);
        
        lateBooks.push(bookTitle);
    }

    console.log("Tổng số sách bị trả muộn: " + lateBooks.length);

    let longTitleCount = 0;

    console.log("Danh sách sách bị trả muộn:");
    for (let i = 0; i < lateBooks.length; i++) {
        console.log(`${i + 1}- ${lateBooks[i]}`);

        if (lateBooks[i].length > 20) {
            longTitleCount++;
        }
    }

    console.log("Số lượng sách có tên dài hơn 20 ký tự: " + longTitleCount);

} else {
    console.log("Số lượng nhập vào không hợp lệ.");
}